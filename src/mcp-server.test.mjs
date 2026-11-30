// End-to-end stdio JSON-RPC 2.0 tests for `src/mcp-server.mjs`.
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

test('MCP server supports initialize, tools/list, all 5 tools, atomic persistence, and stale revision conflicts', async () => {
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

    // 8. Verify atomic persistence on disk & no leftover temp files.
    const persisted = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(persisted.revision, 4)
    assert.equal(persisted.activeGradePreset, 'kodak_2383')
    const dirEntries = fs.readdirSync(path.dirname(stateFile))
    assert.deepEqual(dirEntries, ['studio-state.json'])
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})
