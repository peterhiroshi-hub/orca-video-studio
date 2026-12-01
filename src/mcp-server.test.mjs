// End-to-end stdio JSON-RPC 2.0 tests, OVS-7 Round 1 contract alignment, live HTTP bridge proxy,
// and P1 lock-fence/concurrency regressions for `src/mcp-server.mjs`.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createDefaultTrialProject } from './bridge-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SERVER_PATH = path.resolve(__dirname, 'mcp-server.mjs')

function startMcpClient(stateFile, extraEnv = {}) {
  const child = spawn(process.execPath, [SERVER_PATH], {
    env: {
      ...process.env,
      OVS_STATE_FILE: stateFile,
      OVS_ENABLE_LIVE_BRIDGE: '0',
      ...extraEnv
    },
    stdio: ['pipe', 'pipe', 'pipe']
  })

  const pending = new Map()
  let stderrText = ''

  const rl = readline.createInterface({ input: child.stdout })
  rl.on('line', (line) => {
    const trimmed = line.trim()
    if (!trimmed) return
    const msg = JSON.parse(trimmed)
    if (msg.id !== undefined && pending.has(msg.id)) {
      const { resolve } = pending.get(msg.id)
      pending.delete(msg.id)
      resolve(msg)
    }
  })

  child.stderr.on('data', (chunk) => {
    stderrText += chunk.toString('utf8')
  })

  let nextId = 1

  function request(method, params) {
    const id = nextId++
    const payload = { jsonrpc: '2.0', id, method, ...(params !== undefined ? { params } : {}) }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id)
        reject(new Error(`Timed out waiting for MCP response to ${method}. stderr: ${stderrText}`))
      }, 5000)
      pending.set(id, {
        resolve: (msg) => {
          clearTimeout(timer)
          resolve(msg)
        }
      })
      child.stdin.write(`${JSON.stringify(payload)}\n`)
    })
  }

  function notify(method, params) {
    const payload = { jsonrpc: '2.0', method, ...(params !== undefined ? { params } : {}) }
    child.stdin.write(`${JSON.stringify(payload)}\n`)
  }

  async function close() {
    rl.close()
    child.stdin.end()
    await new Promise((resolve) => {
      child.once('exit', resolve)
      setTimeout(() => {
        child.kill('SIGTERM')
        resolve()
      }, 1000)
    })
  }

  return { request, notify, close, pid: child.pid, getStderr: () => stderrText }
}

async function waitForFile(filePath, timeoutMs = 2000) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    if (fs.existsSync(filePath)) return
    await new Promise((r) => setTimeout(r, 10))
  }
  throw new Error(`Timed out waiting for file ${filePath}`)
}

test('OVS-7 Round 1: MCP server exposes all 6 aligned tools, complete OvsBridgeV1State, [0,1] scores, P0 UNAUTHORIZED_APPLY guardrail, REVISION_CONFLICT, ANCHOR_KIND_MISMATCH, and safe-revision bound', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-mcp-test-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const client = startMcpClient(stateFile)

  try {
    // 1. initialize + notifications/initialized
    const initRes = await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'ovs-test-client', version: '1.0.0' }
    })
    assert.equal(initRes.error, undefined)
    assert.equal(initRes.result.serverInfo.name, 'orca-video-studio')
    client.notify('notifications/initialized', {})

    // 2. tools/list -> exact 6 OvsBridgeV1OperationSchema MCP tool names
    const listRes = await client.request('tools/list', {})
    const toolNames = listRes.result.tools.map((t) => t.name)
    assert.deepEqual(toolNames, [
      'ovs_get_state',
      'ovs_get_selection',
      'ovs_propose_generation',
      'ovs_promote_take',
      'ovs_update_grade',
      'ovs_export_plan'
    ])

    // 3. ovs_get_state -> full OvsBridgeV1State completeness & default port 5178
    const stateRes = await client.request('tools/call', {
      name: 'ovs_get_state',
      arguments: {}
    })
    assert.equal(stateRes.result.isError, false)
    const initialState = stateRes.result.structuredContent
    assert.equal(initialState.schemaVersion, 'ovs.bridge.v1')
    assert.equal(initialState.coreSchemaVersion, '1.0.0')
    assert.equal(initialState.revision, 1)
    assert.equal(initialState.bridge.workbenchUrl, 'http://127.0.0.1:5178')
    assert.deepEqual(initialState.playhead, { value: 0, rate: 24 })
    assert.equal(initialState.selectionAnchor.anchorKind, 'saved_clip')
    assert.equal(initialState.tracks[0].id, 'V1')
    assert.equal(initialState.tracks[0].coreTrackId, 'track-v1')
    assert.deepEqual(
      initialState.tracks[0].clipIds,
      initialState.tracks[0].clips.map((c) => c.clipId)
    )
    assert.equal(initialState.activeTakes.clip_v1_intro_01, null)

    // 4. ovs_get_selection
    const selRes = await client.request('tools/call', {
      name: 'ovs_get_selection',
      arguments: {}
    })
    assert.equal(selRes.result.isError, false)
    assert.equal(selRes.result.structuredContent.selectionAnchor.anchorKind, 'saved_clip')
    assert.equal(selRes.result.structuredContent.revision, 1)

    // 5a. Default ovs_propose_generation (actor="orca-plugin", applyMode="propose_only") returns proposal WITHOUT mutating state or revision!
    const propGenRes = await client.request('tools/call', {
      name: 'ovs_propose_generation',
      arguments: {
        prompt: 'High-speed drone tracking shot over neon wet asphalt',
        models: ['veo', 'kling', 'runway']
      }
    })
    assert.equal(propGenRes.result.isError, false)
    assert.equal(propGenRes.result.structuredContent.ok, true)
    assert.equal(propGenRes.result.structuredContent.committed, false)
    assert.ok(propGenRes.result.structuredContent.proposal)
    assert.equal(propGenRes.result.structuredContent.state.revision, 1)
    assert.equal(propGenRes.result.structuredContent.state.batches.length, 0)
    for (const take of propGenRes.result.structuredContent.batch.takes) {
      assert.ok(take.score >= 0 && take.score <= 1, `take.score ${take.score} must be in [0, 1]`)
      assert.ok(take.variantId.length > 0)
      assert.equal(take.providerId, take.model)
    }

    // 5b. P0 Guardrail: actor="orca-plugin" + applyMode="commit" on ovs_propose_generation -> UNAUTHORIZED_APPLY!
    const unauthGen = await client.request('tools/call', {
      name: 'ovs_propose_generation',
      arguments: {
        prompt: 'Attempted unauthorized commit',
        models: ['veo'],
        actor: 'orca-plugin',
        applyMode: 'commit'
      }
    })
    assert.equal(unauthGen.result.isError, true)
    assert.equal(unauthGen.result.structuredContent.ok, false)
    assert.equal(unauthGen.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(unauthGen.result.structuredContent.committed, false)

    // 5c. Explicit human-workbench commit creates batch & bumps rev to 2.
    const batchRes = await client.request('tools/call', {
      name: 'ovs_propose_generation',
      arguments: {
        prompt: 'High-speed drone tracking shot over neon wet asphalt',
        models: ['veo', 'kling', 'runway'],
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })
    assert.equal(batchRes.result.isError, false)
    assert.equal(batchRes.result.structuredContent.committed, true)
    const { state: afterBatch, batch } = batchRes.result.structuredContent
    assert.equal(afterBatch.revision, 2)
    assert.equal(batch.status, 'completed')
    assert.deepEqual(batch.providers, ['veo', 'kling', 'runway'])
    assert.equal(batch.takes.length, 3)
    for (const take of batch.takes) {
      assert.ok(take.score >= 0 && take.score <= 1)
    }

    // 6a. P0 Guardrail: actor="orca-plugin" + applyMode="commit" on ovs_promote_take -> UNAUTHORIZED_APPLY, V1 untouched, rev still 2!
    const unauthPromote = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 2,
        actor: 'orca-plugin',
        applyMode: 'commit'
      }
    })
    assert.equal(unauthPromote.result.isError, true)
    assert.equal(unauthPromote.result.structuredContent.ok, false)
    assert.equal(unauthPromote.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(unauthPromote.result.structuredContent.committed, false)
    const diskAfterUnauth = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(diskAfterUnauth.revision, 2)
    assert.equal(diskAfterUnauth.tracks.find((t) => t.trackId === 'V1').clips.length, 3)
    assert.equal(diskAfterUnauth.batches[0].takes[0].status, 'ready')

    // 6b. Default ovs_promote_take (orca-plugin + propose_only) returns proposal without mutating V1 or revision.
    const proposePromote = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 2
      }
    })
    assert.equal(proposePromote.result.isError, false)
    assert.equal(proposePromote.result.structuredContent.committed, false)
    assert.ok(proposePromote.result.structuredContent.proposal)
    assert.equal(proposePromote.result.structuredContent.state.revision, 2)

    // 6c. Stale expectedRevision (1 instead of 2) -> REVISION_CONFLICT with currentRevision: 2!
    const stalePromoteRes = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 1
      }
    })
    assert.equal(stalePromoteRes.result.isError, true)
    assert.equal(stalePromoteRes.result.structuredContent.ok, false)
    assert.equal(stalePromoteRes.result.structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(stalePromoteRes.result.structuredContent.currentRevision, 2)
    assert.equal(stalePromoteRes.result.structuredContent.actualRevision, undefined)

    // 6d. Safe revision bound: expectedRevision = Number.MAX_SAFE_INTEGER -> INVARIANT_VIOLATION.
    const unsafeRevRes = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: Number.MAX_SAFE_INTEGER
      }
    })
    assert.equal(unsafeRevRes.result.isError, true)
    assert.equal(unsafeRevRes.result.structuredContent.code, 'INVARIANT_VIOLATION')

    // 6e. Explicit human-workbench commit promotes take onto V1 (rev 3).
    const promoteRes = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 2,
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })
    assert.equal(promoteRes.result.isError, false)
    assert.equal(promoteRes.result.structuredContent.committed, true)
    const { state: afterPromote, clip } = promoteRes.result.structuredContent
    assert.equal(afterPromote.revision, 3)
    assert.equal(clip.entityKind, 'saved_clip')
    assert.equal(afterPromote.activeTakes[clip.clipId], batch.takes[0].takeId)

    // 6f. Duplicate promotion at NEW revision (3) -> ANCHOR_KIND_MISMATCH!
    const dupPromoteRes = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 3,
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })
    assert.equal(dupPromoteRes.result.isError, true)
    assert.equal(dupPromoteRes.result.structuredContent.code, 'ANCHOR_KIND_MISMATCH')
    assert.equal(dupPromoteRes.result.structuredContent.existingClipId, clip.clipId)

    // 7a. P0 Guardrail on ovs_update_grade: actor="orca-plugin" + applyMode="commit" -> UNAUTHORIZED_APPLY!
    const unauthGrade = await client.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: {
        gradePreset: 'kodak_2383',
        expectedRevision: 3,
        actor: 'orca-plugin',
        applyMode: 'commit'
      }
    })
    assert.equal(unauthGrade.result.isError, true)
    assert.equal(unauthGrade.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(unauthGrade.result.structuredContent.committed, false)

    // 7b. Stale expectedRevision on ovs_update_grade -> REVISION_CONFLICT + currentRevision: 3.
    const staleGradeRes = await client.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: {
        gradePreset: 'kodak_2383',
        expectedRevision: 2
      }
    })
    assert.equal(staleGradeRes.result.isError, true)
    assert.equal(staleGradeRes.result.structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(staleGradeRes.result.structuredContent.currentRevision, 3)

    // 7c. Explicit human-workbench commit updates grade (rev 4).
    const gradeRes = await client.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: {
        gradePreset: 'kodak_2383',
        expectedRevision: 3,
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })
    assert.equal(gradeRes.result.isError, false)
    assert.equal(gradeRes.result.structuredContent.committed, true)
    assert.equal(gradeRes.result.structuredContent.state.revision, 4)
    assert.equal(gradeRes.result.structuredContent.state.activeGradePreset, 'kodak_2383')

    // 8. ovs_export_plan
    const otioRes = await client.request('tools/call', {
      name: 'ovs_export_plan',
      arguments: { format: 'otio', expectedRevision: 4 }
    })
    assert.equal(otioRes.result.isError, false)
    const plan = otioRes.result.structuredContent
    assert.equal(plan.format, 'otio')
    assert.equal(plan.otioVersion, '0.16.0')
    assert.equal(plan.revision, 4)
    assert.equal(plan.clipCount, 7)

    // 9. Verify atomic persistence on disk & no leftover temp or lock files.
    const persisted = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(persisted.revision, 4)
    assert.equal(persisted.activeGradePreset, 'kodak_2383')
    assert.equal(persisted.tracks.find((t) => t.trackId === 'V1').clips.length, 4)
    assert.deepEqual(fs.readdirSync(path.dirname(stateFile)), ['studio-state.json'])
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('Finding #10: MCP server proxies all /api/bridge/v1/* routes to local loopback workbench and propagates 403/409 without silent standalone fallback', async () => {
  const liveState = createDefaultTrialProject({
    now: 1764517200000,
    projectEpoch: 'mcp_live',
    projectId: 'proj_mcp_live_bridge'
  })
  const routesHit = []

  const server = http.createServer((req, res) => {
    const chunks = []
    req.on('data', (c) => chunks.push(c))
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8')
      const body = raw ? JSON.parse(raw) : null
      routesHit.push(`${req.method} ${req.url}`)
      const json = (status, payload) => {
        res.writeHead(status, { 'content-type': 'application/json' })
        res.end(JSON.stringify(payload))
      }

      if (req.method === 'GET' && req.url === '/api/bridge/v1/health') {
        return json(200, { ok: true })
      }
      if (req.method === 'GET' && req.url === '/api/bridge/v1/state') {
        return json(200, { ok: true, state: liveState })
      }
      if (req.method === 'GET' && req.url === '/api/bridge/v1/selection') {
        return json(200, {
          schemaVersion: 'ovs.bridge.v1',
          coreSchemaVersion: '1.0.0',
          projectId: liveState.projectId,
          revision: liveState.revision,
          playhead: liveState.playhead,
          selectionAnchor: liveState.selectionAnchor
        })
      }
      if (req.method === 'POST' && req.url === '/api/bridge/v1/propose_generation') {
        if (body?.actor === 'orca-plugin' && body?.applyMode === 'commit') {
          return json(403, {
            ok: false,
            code: 'UNAUTHORIZED_APPLY',
            committed: false,
            message: 'Core rejected direct commit from orca-plugin.'
          })
        }
        return json(200, {
          ok: true,
          committed: false,
          proposal: { operation: 'propose_generation', prompt: body?.prompt },
          state: liveState
        })
      }
      if (req.method === 'POST' && req.url === '/api/bridge/v1/promote_take') {
        if (body?.actor === 'orca-plugin' && body?.applyMode === 'commit') {
          return json(403, {
            ok: false,
            code: 'UNAUTHORIZED_APPLY',
            committed: false,
            message: 'Core rejected direct promote commit from orca-plugin.'
          })
        }
        if (body?.expectedRevision !== liveState.revision) {
          return json(409, {
            ok: false,
            code: 'REVISION_CONFLICT',
            currentRevision: liveState.revision,
            message: 'Core revision conflict'
          })
        }
        return json(200, {
          ok: true,
          committed: false,
          proposal: { operation: 'promote_take', takeId: body?.takeId },
          state: liveState
        })
      }
      if (req.method === 'POST' && req.url === '/api/bridge/v1/update_grade') {
        if (body?.expectedRevision !== liveState.revision) {
          return json(409, {
            ok: false,
            code: 'REVISION_CONFLICT',
            currentRevision: liveState.revision,
            message: 'Core grade revision conflict'
          })
        }
        return json(200, {
          ok: true,
          committed: false,
          proposal: { operation: 'update_grade', gradePreset: body?.gradePreset },
          state: liveState
        })
      }
      if (req.method === 'POST' && req.url === '/api/bridge/v1/export_plan') {
        return json(200, {
          ok: true,
          schemaVersion: 'ovs.bridge.v1',
          coreSchemaVersion: '1.0.0',
          format: body?.format ?? 'otio',
          otioVersion: '0.16.0',
          projectId: liveState.projectId,
          projectName: liveState.projectName,
          revision: liveState.revision,
          fps: liveState.fps,
          trackCount: 4,
          clipCount: 6,
          totalDurationSec: 15,
          otioJson: '{}'
        })
      }
      return json(404, { ok: false })
    })
  })

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const port = server.address().port
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-mcp-live-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const client = startMcpClient(stateFile, {
    OVS_ENABLE_LIVE_BRIDGE: '1',
    OVS_WORKBENCH_URL: `http://127.0.0.1:${port}`
  })

  try {
    const stateRes = await client.request('tools/call', { name: 'ovs_get_state', arguments: {} })
    assert.equal(stateRes.result.isError, false)
    assert.equal(stateRes.result.structuredContent.projectId, 'proj_mcp_live_bridge')
    assert.equal(stateRes.result.structuredContent.bridge.mode, 'core-linked')

    const selRes = await client.request('tools/call', { name: 'ovs_get_selection', arguments: {} })
    assert.equal(selRes.result.structuredContent.projectId, 'proj_mcp_live_bridge')

    const genRes = await client.request('tools/call', {
      name: 'ovs_propose_generation',
      arguments: { prompt: 'Live MCP batch', models: ['veo'] }
    })
    assert.equal(genRes.result.isError, false)
    assert.equal(genRes.result.structuredContent.committed, false)

    // HTTP 403 UNAUTHORIZED_APPLY MUST propagate directly without standalone fallback!
    const unauthRes = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: 'b1',
        takeId: 't1',
        expectedRevision: 1,
        actor: 'orca-plugin',
        applyMode: 'commit'
      }
    })
    assert.equal(unauthRes.result.isError, true)
    assert.equal(unauthRes.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(unauthRes.result.structuredContent.committed, false)
    assert.match(unauthRes.result.structuredContent.message, /Core rejected/)

    // HTTP 409 REVISION_CONFLICT + currentRevision MUST propagate directly!
    const conflictRes = await client.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: { gradePreset: 'teal_orange', expectedRevision: 99 }
    })
    assert.equal(conflictRes.result.isError, true)
    assert.equal(conflictRes.result.structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(conflictRes.result.structuredContent.currentRevision, 1)

    const planRes = await client.request('tools/call', {
      name: 'ovs_export_plan',
      arguments: { format: 'otio' }
    })
    assert.equal(planRes.result.isError, false)
    assert.equal(planRes.result.structuredContent.projectId, 'proj_mcp_live_bridge')

    // Local standalone state file MUST NOT have been created because live bridge handled all calls!
    assert.equal(fs.existsSync(stateFile), false)
    assert.ok(routesHit.includes('GET /api/bridge/v1/state'))
    assert.ok(routesHit.includes('GET /api/bridge/v1/selection'))
    assert.ok(routesHit.includes('POST /api/bridge/v1/propose_generation'))
    assert.ok(routesHit.includes('POST /api/bridge/v1/promote_take'))
    assert.ok(routesHit.includes('POST /api/bridge/v1/update_grade'))
    assert.ok(routesHit.includes('POST /api/bridge/v1/export_plan'))
  } finally {
    await client.close()
    await new Promise((resolve) => server.close(resolve))
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('P1-2 regression: two concurrent MCP processes sharing OVS_STATE_FILE serialize via file lock with zero lost updates', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-mcp-race-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const clientA = startMcpClient(stateFile)
  const clientB = startMcpClient(stateFile)

  try {
    await Promise.all([
      clientA.request('initialize', {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: { name: 'bot-a', version: '1.0.0' }
      }),
      clientB.request('initialize', {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: { name: 'bot-b', version: '1.0.0' }
      })
    ])

    await clientA.request('tools/call', { name: 'ovs_get_state', arguments: {} })
    const batchRes = await clientA.request('tools/call', {
      name: 'ovs_propose_generation',
      arguments: {
        prompt: 'Cross-process lock stress test',
        models: ['veo', 'kling'],
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })
    const batch = batchRes.result.structuredContent.batch
    let currentRev = batchRes.result.structuredContent.state.revision
    assert.equal(currentRev, 2)

    const presetPairs = [
      ['teal_orange', 'kodak_2383'],
      ['bw_contrast', 'rec709'],
      ['kodak_2383', 'teal_orange'],
      ['rec709', 'bw_contrast'],
      ['teal_orange', 'bw_contrast']
    ]

    for (const [presetA, presetB] of presetPairs) {
      const [resA, resB] = await Promise.all([
        clientA.request('tools/call', {
          name: 'ovs_update_grade',
          arguments: {
            gradePreset: presetA,
            expectedRevision: currentRev,
            actor: 'human-workbench',
            applyMode: 'commit'
          }
        }),
        clientB.request('tools/call', {
          name: 'ovs_update_grade',
          arguments: {
            gradePreset: presetB,
            expectedRevision: currentRev,
            actor: 'human-workbench',
            applyMode: 'commit'
          }
        })
      ])

      const results = [resA.result, resB.result]
      const winners = results.filter((r) => r.isError === false)
      const losers = results.filter((r) => r.isError === true)

      assert.equal(winners.length, 1, `Expected exactly 1 winner at rev ${currentRev}`)
      assert.equal(losers.length, 1, `Expected exactly 1 conflict loser at rev ${currentRev}`)
      assert.equal(losers[0].structuredContent.code, 'REVISION_CONFLICT')
      assert.equal(losers[0].structuredContent.expectedRevision, currentRev)
      assert.equal(losers[0].structuredContent.currentRevision, currentRev + 1)

      const persisted = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
      assert.equal(persisted.revision, currentRev + 1)
      assert.equal(persisted.activeGradePreset, winners[0].structuredContent.state.activeGradePreset)
      currentRev += 1
    }

    const [promA, promB] = await Promise.all([
      clientA.request('tools/call', {
        name: 'ovs_promote_take',
        arguments: {
          batchId: batch.batchId,
          takeId: batch.takes[0].takeId,
          targetTrackId: 'V1',
          expectedRevision: currentRev,
          actor: 'human-workbench',
          applyMode: 'commit'
        }
      }),
      clientB.request('tools/call', {
        name: 'ovs_promote_take',
        arguments: {
          batchId: batch.batchId,
          takeId: batch.takes[1].takeId,
          targetTrackId: 'V1',
          expectedRevision: currentRev,
          actor: 'human-workbench',
          applyMode: 'commit'
        }
      })
    ])

    const promResults = [promA.result, promB.result]
    assert.equal(promResults.filter((r) => !r.isError).length, 1)
    assert.equal(promResults.filter((r) => r.isError).length, 1)
    assert.equal(promResults.find((r) => r.isError).structuredContent.code, 'REVISION_CONFLICT')

    const finalOnDisk = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(finalOnDisk.revision, currentRev + 1)
    assert.equal(finalOnDisk.tracks.find((t) => t.trackId === 'V1').clips.length, 4)
    assert.deepEqual(fs.readdirSync(path.dirname(stateFile)), ['studio-state.json'])
  } finally {
    await Promise.all([clientA.close(), clientB.close()])
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('P1 lock-fence regression: live PID lock is never stolen past stale mtime, dead PID lock is reclaimed, and displaced writer aborts rename & preserves successor lock', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-mcp-fence-'))
  const stateDir = path.join(tempDir, '.ovs')
  const stateFile = path.join(stateDir, 'studio-state.json')
  const lockFile = `${stateFile}.lock`
  fs.mkdirSync(stateDir, { recursive: true })

  const seedClient = startMcpClient(stateFile)
  try {
    const init = await seedClient.request('tools/call', {
      name: 'ovs_get_state',
      arguments: {}
    })
    assert.equal(init.result.structuredContent.revision, 1)
  } finally {
    await seedClient.close()
  }

  const liveLockRecord = {
    pid: process.pid,
    token: 'live-holder-token-001',
    acquiredAt: Date.now() - 60_000
  }
  fs.writeFileSync(lockFile, `${JSON.stringify(liveLockRecord)}\n`, 'utf8')
  const pastTime = new Date(Date.now() - 60_000)
  fs.utimesSync(lockFile, pastTime, pastTime)

  const waiterClient = startMcpClient(stateFile, {
    OVS_STALE_LOCK_MS: '50',
    OVS_LOCK_TIMEOUT_MS: '250'
  })
  try {
    const blockedRes = await waiterClient.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: {
        gradePreset: 'teal_orange',
        expectedRevision: 1,
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })
    assert.equal(blockedRes.result.isError, true)
    assert.equal(blockedRes.result.structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(blockedRes.result.structuredContent.reason, 'lock_timeout')

    const intactLock = JSON.parse(fs.readFileSync(lockFile, 'utf8'))
    assert.equal(intactLock.token, 'live-holder-token-001')
    const stateAfterBlocked = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(stateAfterBlocked.revision, 1)
  } finally {
    await waiterClient.close()
  }

  const deadPid = 99999999
  assert.throws(() => process.kill(deadPid, 0), { code: 'ESRCH' })
  fs.writeFileSync(
    lockFile,
    `${JSON.stringify({ pid: deadPid, token: 'dead-holder-token', acquiredAt: Date.now() - 60_000 })}\n`,
    'utf8'
  )
  const reclaimClient = startMcpClient(stateFile, { OVS_STALE_LOCK_MS: '50' })
  try {
    const reclaimedRes = await reclaimClient.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: {
        gradePreset: 'teal_orange',
        expectedRevision: 1,
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })
    assert.equal(reclaimedRes.result.isError, false)
    assert.equal(reclaimedRes.result.structuredContent.state.revision, 2)
    assert.deepEqual(fs.readdirSync(stateDir), ['studio-state.json'])
  } finally {
    await reclaimClient.close()
  }

  const delayedWriterA = startMcpClient(stateFile, {
    OVS_TEST_DELAY_BEFORE_RENAME_MS: '350'
  })
  try {
    const writerAPromise = delayedWriterA.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: {
        gradePreset: 'bw_contrast',
        expectedRevision: 2,
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })

    await waitForFile(lockFile)
    const successorLock = {
      pid: process.pid,
      token: 'successor-writer-b-token',
      acquiredAt: Date.now()
    }
    fs.writeFileSync(lockFile, `${JSON.stringify(successorLock)}\n`, 'utf8')

    const currentOnDisk = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    fs.writeFileSync(
      stateFile,
      `${JSON.stringify({ ...currentOnDisk, revision: 3, activeGradePreset: 'kodak_2383' }, null, 2)}\n`,
      'utf8'
    )

    const writerARes = await writerAPromise
    assert.equal(writerARes.result.isError, true)
    assert.equal(writerARes.result.structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(writerARes.result.structuredContent.reason, 'lock_lost')
    assert.equal(writerARes.result.structuredContent.currentRevision, 3)

    const finalState = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(finalState.revision, 3)
    assert.equal(finalState.activeGradePreset, 'kodak_2383')
    assert.deepEqual(fs.readdirSync(stateDir).sort(), ['studio-state.json', 'studio-state.json.lock'])
  } finally {
    await delayedWriterA.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('P1 Round 3 regression: live reclaim lock with token is never evicted past staleLockMs and prevents double-commit during dead-lock recovery', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-mcp-reclaim-'))
  const stateDir = path.join(tempDir, '.ovs')
  const stateFile = path.join(stateDir, 'studio-state.json')
  const lockFile = `${stateFile}.lock`
  const reclaimLockFile = `${lockFile}.reclaim.lock`
  fs.mkdirSync(stateDir, { recursive: true })

  const seedClient = startMcpClient(stateFile)
  try {
    const init = await seedClient.request('tools/call', {
      name: 'ovs_get_state',
      arguments: {}
    })
    assert.equal(init.result.structuredContent.revision, 1)
  } finally {
    await seedClient.close()
  }

  const deadPid = 99999999
  assert.throws(() => process.kill(deadPid, 0), { code: 'ESRCH' })
  fs.writeFileSync(
    lockFile,
    `${JSON.stringify({ pid: deadPid, token: 'dead-primary-token', acquiredAt: Date.now() - 60_000 })}\n`,
    'utf8'
  )

  const writerA = startMcpClient(stateFile, {
    OVS_STALE_LOCK_MS: '50',
    OVS_LOCK_TIMEOUT_MS: '2500',
    OVS_TEST_DELAY_BEFORE_RECLAIM_UNLINK_MS: '300'
  })
  const writerB = startMcpClient(stateFile, {
    OVS_STALE_LOCK_MS: '50',
    OVS_LOCK_TIMEOUT_MS: '2500'
  })

  try {
    const promiseA = writerA.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: {
        gradePreset: 'teal_orange',
        expectedRevision: 1,
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })

    await waitForFile(reclaimLockFile)
    const reclaimRec = JSON.parse(fs.readFileSync(reclaimLockFile, 'utf8'))
    assert.equal(reclaimRec.pid, writerA.pid)
    assert.ok(reclaimRec.token.length > 0)

    await new Promise((r) => setTimeout(r, 90))
    const promiseB = writerB.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: {
        gradePreset: 'kodak_2383',
        expectedRevision: 1,
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })

    await new Promise((r) => setTimeout(r, 80))
    const reclaimRecDuringB = JSON.parse(fs.readFileSync(reclaimLockFile, 'utf8'))
    assert.equal(reclaimRecDuringB.token, reclaimRec.token)

    const [resA, resB] = await Promise.all([promiseA, promiseB])
    const results = [resA.result, resB.result]
    const winners = results.filter((r) => r.isError === false)
    const losers = results.filter((r) => r.isError === true)

    assert.equal(winners.length, 1)
    assert.equal(losers.length, 1)
    assert.equal(losers[0].structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(losers[0].structuredContent.currentRevision, 2)

    const persisted = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(persisted.revision, 2)
    assert.deepEqual(fs.readdirSync(stateDir), ['studio-state.json'])
  } finally {
    await Promise.all([writerA.close(), writerB.close()])
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})
