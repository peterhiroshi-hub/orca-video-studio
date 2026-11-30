// End-to-end stdio JSON-RPC 2.0 tests & P1 concurrency/duplicate-promotion regressions for `src/mcp-server.mjs`.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SERVER_PATH = path.resolve(__dirname, 'mcp-server.mjs')

function startMcpClient(stateFile) {
  const child = spawn(process.execPath, [SERVER_PATH], {
    env: { ...process.env, OVS_STATE_FILE: stateFile },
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

  return { request, notify, close, getStderr: () => stderrText }
}

test('MCP server supports initialize, tools/list, all 5 tools, atomic persistence, stale revision conflicts, and P1-3 duplicate promotion rejection', async () => {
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
    assert.ok(initRes.result.capabilities.tools)
    client.notify('notifications/initialized', {})

    // 2. tools/list
    const listRes = await client.request('tools/list', {})
    const toolNames = listRes.result.tools.map((t) => t.name)
    assert.deepEqual(toolNames, [
      'ovs_get_project_state',
      'ovs_dispatch_ai_batch',
      'ovs_promote_take_to_timeline',
      'ovs_apply_lut_or_grade',
      'ovs_export_otio_summary'
    ])

    // 3. ovs_get_project_state
    const stateRes = await client.request('tools/call', {
      name: 'ovs_get_project_state',
      arguments: {}
    })
    assert.equal(stateRes.result.isError, false)
    const initialState = stateRes.result.structuredContent
    assert.equal(initialState.schemaVersion, 'ovs.bridge.v1')
    assert.equal(initialState.revision, 1)
    assert.equal(initialState.projectName, 'AI Product Launch 15s')

    // 4. ovs_dispatch_ai_batch
    const batchRes = await client.request('tools/call', {
      name: 'ovs_dispatch_ai_batch',
      arguments: {
        prompt: 'High-speed drone tracking shot over neon wet asphalt',
        models: ['veo', 'kling', 'runway']
      }
    })
    assert.equal(batchRes.result.isError, false)
    const { state: afterBatch, batch } = batchRes.result.structuredContent
    assert.equal(afterBatch.revision, 2)
    assert.equal(batch.takes.length, 3)
    assert.equal(batch.takes[0].entityKind, 'candidate_take')
    assert.equal(batch.takes[0].status, 'ready')

    // 5a. ovs_promote_take_to_timeline with STALE expectedRevision (1 instead of 2) -> conflict error
    const stalePromoteRes = await client.request('tools/call', {
      name: 'ovs_promote_take_to_timeline',
      arguments: {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 1
      }
    })
    assert.equal(stalePromoteRes.result.isError, true)
    assert.equal(stalePromoteRes.result.structuredContent.code, 'conflict')
    assert.equal(stalePromoteRes.result.structuredContent.expectedRevision, 1)
    assert.equal(stalePromoteRes.result.structuredContent.actualRevision, 2)

    // 5b. ovs_promote_take_to_timeline with current expectedRevision (2) -> succeeds
    const promoteRes = await client.request('tools/call', {
      name: 'ovs_promote_take_to_timeline',
      arguments: {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 2
      }
    })
    assert.equal(promoteRes.result.isError, false)
    const { state: afterPromote, clip } = promoteRes.result.structuredContent
    assert.equal(afterPromote.revision, 3)
    assert.equal(clip.entityKind, 'saved_clip')
    assert.equal(clip.trackId, 'V1')
    assert.equal(clip.sourceTakeId, batch.takes[0].takeId)

    // 5c. P1-3 regression: promoting the SAME (batchId, takeId) again at NEW revision (3) must fail!
    const dupPromoteRes = await client.request('tools/call', {
      name: 'ovs_promote_take_to_timeline',
      arguments: {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 3
      }
    })
    assert.equal(dupPromoteRes.result.isError, true)
    assert.equal(dupPromoteRes.result.structuredContent.code, 'conflict')
    assert.equal(dupPromoteRes.result.structuredContent.reason, 'take_already_promoted')
    assert.equal(dupPromoteRes.result.structuredContent.existingClipId, clip.clipId)

    // 6a. ovs_apply_lut_or_grade with STALE expectedRevision (2 instead of 3) -> conflict error
    const staleGradeRes = await client.request('tools/call', {
      name: 'ovs_apply_lut_or_grade',
      arguments: {
        gradePreset: 'kodak_2383',
        expectedRevision: 2
      }
    })
    assert.equal(staleGradeRes.result.isError, true)
    assert.equal(staleGradeRes.result.structuredContent.code, 'conflict')
    assert.equal(staleGradeRes.result.structuredContent.actualRevision, 3)

    // 6b. ovs_apply_lut_or_grade with current expectedRevision (3) -> succeeds
    const gradeRes = await client.request('tools/call', {
      name: 'ovs_apply_lut_or_grade',
      arguments: {
        gradePreset: 'kodak_2383',
        expectedRevision: 3
      }
    })
    assert.equal(gradeRes.result.isError, false)
    assert.equal(gradeRes.result.structuredContent.state.revision, 4)
    assert.equal(gradeRes.result.structuredContent.state.activeGradePreset, 'kodak_2383')

    // 7. ovs_export_otio_summary
    const otioRes = await client.request('tools/call', {
      name: 'ovs_export_otio_summary',
      arguments: {}
    })
    assert.equal(otioRes.result.isError, false)
    const otioSummary = otioRes.result.structuredContent
    assert.equal(otioSummary.otioVersion, '0.16.0')
    assert.equal(otioSummary.revision, 4)
    assert.equal(otioSummary.clipCount, 7)
    const parsedOtio = JSON.parse(otioSummary.otioJson)
    assert.equal(parsedOtio.OTIO_SCHEMA, 'Timeline.1')
    assert.equal(parsedOtio.metadata.ovs.activeGradePreset, 'kodak_2383')

    // 8. Verify atomic persistence on disk & no leftover temp or lock files.
    const persisted = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(persisted.revision, 4)
    assert.equal(persisted.activeGradePreset, 'kodak_2383')
    assert.equal(persisted.tracks.find((t) => t.trackId === 'V1').clips.length, 4)
    const dirEntries = fs.readdirSync(path.dirname(stateFile))
    assert.deepEqual(dirEntries, ['studio-state.json'])
  } finally {
    await client.close()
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

    // Seed initial state + batch via clientA (reaches rev 2).
    await clientA.request('tools/call', { name: 'ovs_get_project_state', arguments: {} })
    const batchRes = await clientA.request('tools/call', {
      name: 'ovs_dispatch_ai_batch',
      arguments: { prompt: 'Cross-process lock stress test', models: ['veo', 'kling'] }
    })
    const batch = batchRes.result.structuredContent.batch
    let currentRev = batchRes.result.structuredContent.state.revision
    assert.equal(currentRev, 2)

    // Run 5 back-to-back concurrent cross-process grade races at the same expectedRevision.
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
          name: 'ovs_apply_lut_or_grade',
          arguments: { gradePreset: presetA, expectedRevision: currentRev }
        }),
        clientB.request('tools/call', {
          name: 'ovs_apply_lut_or_grade',
          arguments: { gradePreset: presetB, expectedRevision: currentRev }
        })
      ])

      const results = [resA.result, resB.result]
      const winners = results.filter((r) => r.isError === false)
      const losers = results.filter((r) => r.isError === true)

      assert.equal(winners.length, 1, `Expected exactly 1 winner at rev ${currentRev}`)
      assert.equal(losers.length, 1, `Expected exactly 1 conflict loser at rev ${currentRev}`)
      assert.equal(losers[0].structuredContent.code, 'conflict')
      assert.equal(losers[0].structuredContent.expectedRevision, currentRev)
      assert.equal(losers[0].structuredContent.actualRevision, currentRev + 1)

      const persisted = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
      assert.equal(persisted.revision, currentRev + 1)
      assert.equal(persisted.activeGradePreset, winners[0].structuredContent.state.activeGradePreset)
      currentRev += 1
    }

    // Also test a cross-process concurrent promoteTake race targeting two takes at the same revision.
    const [promA, promB] = await Promise.all([
      clientA.request('tools/call', {
        name: 'ovs_promote_take_to_timeline',
        arguments: {
          batchId: batch.batchId,
          takeId: batch.takes[0].takeId,
          targetTrackId: 'V1',
          expectedRevision: currentRev
        }
      }),
      clientB.request('tools/call', {
        name: 'ovs_promote_take_to_timeline',
        arguments: {
          batchId: batch.batchId,
          takeId: batch.takes[1].takeId,
          targetTrackId: 'V1',
          expectedRevision: currentRev
        }
      })
    ])

    const promResults = [promA.result, promB.result]
    assert.equal(promResults.filter((r) => !r.isError).length, 1)
    assert.equal(promResults.filter((r) => r.isError).length, 1)
    assert.equal(promResults.find((r) => r.isError).structuredContent.code, 'conflict')

    const finalOnDisk = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(finalOnDisk.revision, currentRev + 1)
    assert.equal(finalOnDisk.tracks.find((t) => t.trackId === 'V1').clips.length, 4)

    // Ensure lockfile and temp files are completely cleaned up.
    assert.deepEqual(fs.readdirSync(path.dirname(stateFile)), ['studio-state.json'])
  } finally {
    await Promise.all([clientA.close(), clientB.close()])
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})
