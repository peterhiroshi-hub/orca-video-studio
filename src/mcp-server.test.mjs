// End-to-end stdio JSON-RPC 2.0 tests, OVS-7 Round 1/2 contract alignment, P1-1 actor lock,
// P2 schema bounds + live-bridge upstream error propagation, and lock-fence regressions for `src/mcp-server.mjs`.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  BridgeContractError,
  createDefaultTrialProject,
  promoteTakeState,
  proposeGenerationState,
  updateGradeState
} from './bridge-core.mjs'
import {
  fetchLiveBridgeSelection,
  fetchLiveBridgeState,
  postLivePromoteTake,
  postLiveProposeGeneration,
  postLiveUpdateGrade
} from './live-bridge.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SERVER_PATH = path.resolve(__dirname, 'mcp-server.mjs')

function startMcpClient(stateFile, extraEnv = {}) {
  const child = spawn(process.execPath, [SERVER_PATH], {
    env: {
      ...process.env,
      OVS_STATE_FILE: stateFile,
      OVS_STATE_DIR: path.join(path.dirname(path.dirname(stateFile)), 'state-dir'),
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

function writeSeedState(stateFile, state) {
  fs.mkdirSync(path.dirname(stateFile), { recursive: true })
  fs.writeFileSync(stateFile, `${JSON.stringify(state, null, 2)}\n`, 'utf8')
}

test('OVS-7 Round 1 + Round 2 (P1-1 & P2-2): MCP tools/list safe-integer bounds, locked actor="orca-plugin", actor spoofing rejection, REVISION_CONFLICT, and ANCHOR_KIND_MISMATCH', async () => {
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
    assert.equal(initRes.result.serverInfo.name, 'video-studio')
    client.notify('notifications/initialized', {})

    // 2. tools/list -> exact aligned tool names, safe-integer revision bounds and locked actor.
    const listRes = await client.request('tools/list', {})
    const tools = listRes.result.tools
    const toolNames = tools.map((t) => t.name)
    assert.deepEqual(toolNames, [
      'ovs_get_state',
      'ovs_get_selection',
      'ovs_propose_generation',
      'ovs_promote_take',
      'ovs_update_grade',
      'ovs_export_plan',
      'ovs_upsert_asset_lock',
      'ovs_upsert_voice_profile',
      'ovs_propose_av_sync',
      'ovs_list_external_connectors',
      'ovs_invoke_external_connector',
      'ovs_apply_bot_patch',
      'ovs_github_sync_action',
      'ovs_timeline_inspect',
      'ovs_propose_timeline_edit',
      'ovs_get_active_session',
      'ovs_list_studio_bots',
      'ovs_send_room_message',
      'ovs_post_room_message',
      'ovs_sync_needs_me',
      'ovs_select_shot_model',
      'ovs_list_transitions',
      'ovs_apply_transition',
      'ovs_apply_motion_graphic',
      'ovs_apply_ae_template',
      'ovs_list_3d_motion',
      'ovs_apply_3d_motion',
      'ovs_list_programmatic_motion',
      'ovs_apply_programmatic_motion',
      'ovs_probe_manim_connector',
      'ovs_list_math_explainer_templates',
      'ovs_apply_math_explainer',
      'ovs_probe_external_video_engines',
      'ovs_import_rendered_clip',
      'ovs_extract_aesthetic_contact_sheet',
      'ovs_manage_aesthetic_sim',
      'ovs_search_provider_models',
      'ovs_get_provider_model_schema',
      'ovs_invoke_provider_model',
      'ovs_manage_timelines',
      'ovs_git_version_control',
      'ovs_analyze_audio_waveform',
      'ovs_transcribe_word_timestamps',
      'ovs_cut_dead_air',
      'ovs_decompose_image_layers',
      'ovs_track_object_mask',
      'ovs_outline_motion_scene',
      'ovs_patch_motion_element',
      'ovs_verify_motion_determinism',
      'ovs_doctor',
      'ovs_surgical_edit_shot',
      'ovs_list_workflows',
      'ovs_get_workflow_schema',
      'ovs_estimate_workflow_cost',
      'ovs_run_workflow',
      'ovs_reframe_timeline',
      'ovs_score_timeline_sfx',
      'ovs_manage_shared_creative_memory',
      'ovs_manage_brandkit',
      'ovs_generate_cover_variants',
      'ovs_import_product_url',
      'ovs_evaluate_virality_and_attention'
    ])

    const toolsWithRevision = [
      'ovs_propose_generation',
      'ovs_promote_take',
      'ovs_update_grade',
      'ovs_export_plan',
      'ovs_upsert_asset_lock',
      'ovs_upsert_voice_profile',
      'ovs_propose_av_sync',
      'ovs_invoke_external_connector',
      'ovs_apply_bot_patch',
      'ovs_github_sync_action',
      'ovs_apply_transition',
      'ovs_apply_motion_graphic',
      'ovs_apply_ae_template',
      'ovs_apply_3d_motion',
      'ovs_apply_programmatic_motion',
      'ovs_apply_math_explainer',
      'ovs_manage_timelines',
      'ovs_git_version_control'
    ]
    for (const name of toolsWithRevision) {
      const tool = tools.find((t) => t.name === name)
      assert.ok(tool, `Expected tool ${name}`)
      assert.equal(tool.inputSchema.properties.expectedRevision.type, 'integer')
      assert.equal(tool.inputSchema.properties.expectedRevision.minimum, 0)
      assert.equal(
        tool.inputSchema.properties.expectedRevision.maximum,
        9007199254740990,
        `${name}.expectedRevision.maximum must equal Number.MAX_SAFE_INTEGER - 1`
      )
      assert.deepEqual(tool.inputSchema.properties.actor.enum, ['orca-plugin'])
    }

    // 3. ovs_get_state -> full OvsBridgeV1State completeness & default port 5178
    const stateRes = await client.request('tools/call', {
      name: 'ovs_get_state',
      arguments: {}
    })
    assert.equal(stateRes.result.isError, false)
    const blankState = stateRes.result.structuredContent
    assert.equal(blankState.schemaVersion, 'ovs.bridge.v1')
    assert.equal(blankState.coreSchemaVersion, '1.0.0')
    assert.equal(blankState.revision, 1)
    assert.equal(blankState.bridge.workbenchUrl, 'http://127.0.0.1:5178')
    assert.deepEqual(blankState.playhead, { value: 0, rate: 24 })
    assert.equal(blankState.projectName, '未命名工程')
    assert.equal(blankState.selectionAnchor, null)
    assert.equal(blankState.tracks[0].id, 'V1')
    assert.equal(blankState.tracks[0].coreTrackId, 'trk_v1')
    assert.deepEqual(blankState.tracks[0].clipIds, [])
    assert.deepEqual(blankState.tracks.flatMap((track) => track.clips), [])

    const blankInspect = await client.request('tools/call', {
      name: 'ovs_timeline_inspect',
      arguments: {}
    })
    assert.equal(blankInspect.result.isError, false)
    const blankTimeline = blankInspect.result.structuredContent
    assert.equal(blankTimeline.durationFrames, 0)
    assert.deepEqual(blankTimeline.tracks.flatMap((track) => track.clips), [])
    assert.deepEqual(blankTimeline.beatMarkers, [])

    // The timeline operations below require a pre-existing clip fixture.
    writeSeedState(stateFile, createDefaultTrialProject())
    const seeded = await client.request('tools/call', { name: 'ovs_get_state', arguments: {} })
    const initialState = seeded.result.structuredContent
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

    // 5c. P1-1 Security: spoofing actor="human-workbench" on ovs_propose_generation -> UNAUTHORIZED_APPLY!
    const spoofGen = await client.request('tools/call', {
      name: 'ovs_propose_generation',
      arguments: {
        prompt: 'Spoofed human-workbench generation',
        models: ['veo'],
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })
    assert.equal(spoofGen.result.isError, true)
    assert.equal(spoofGen.result.structuredContent.ok, false)
    assert.equal(spoofGen.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(spoofGen.result.structuredContent.committed, false)
    assert.equal(
      spoofGen.result.structuredContent.message,
      'MCP callers cannot impersonate actor "human-workbench"; host actor is locked to "orca-plugin".'
    )

    // Seed a trusted workbench batch commit (rev 2) directly on disk via trustedHostActor option.
    const batchCommit = proposeGenerationState(
      initialState,
      {
        prompt: 'High-speed drone tracking shot over neon wet asphalt',
        models: ['veo', 'kling', 'runway'],
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { trustedHostActor: 'human-workbench' }
    )
    assert.equal(batchCommit.state.revision, 2)
    const batch = batchCommit.batch
    writeSeedState(stateFile, batchCommit.state)

    // 6a. P1-1 Security: ovs_promote_take with actor="human-workbench", applyMode="commit" -> UNAUTHORIZED_APPLY, rev unchanged, V1 unchanged!
    const spoofPromote = await client.request('tools/call', {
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
    assert.equal(spoofPromote.result.isError, true)
    assert.equal(spoofPromote.result.structuredContent.ok, false)
    assert.equal(spoofPromote.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(spoofPromote.result.structuredContent.committed, false)
    assert.equal(
      spoofPromote.result.structuredContent.message,
      'MCP callers cannot impersonate actor "human-workbench"; host actor is locked to "orca-plugin".'
    )
    const diskAfterSpoofPromote = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(diskAfterSpoofPromote.revision, 2)
    assert.equal(diskAfterSpoofPromote.tracks.find((t) => t.trackId === 'V1').clips.length, 3)
    assert.equal(diskAfterSpoofPromote.batches[0].takes[0].status, 'ready')

    // 6b. P0 Guardrail: actor="orca-plugin" + applyMode="commit" on ovs_promote_take -> UNAUTHORIZED_APPLY!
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
    assert.equal(unauthPromote.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(unauthPromote.result.structuredContent.committed, false)

    // 6c. Default ovs_promote_take (orca-plugin + propose_only) returns proposal without mutating V1 or revision.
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

    // 6d. Stale expectedRevision (1 instead of 2) -> REVISION_CONFLICT with currentRevision: 2!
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

    // 6e. Safe revision bound: expectedRevision = Number.MAX_SAFE_INTEGER -> INVARIANT_VIOLATION.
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

    // Seed a trusted workbench promotion commit (rev 3) to verify duplicate promotion rejection.
    const promoteCommit = promoteTakeState(
      batchCommit.state,
      {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 2,
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { trustedHostActor: 'human-workbench' }
    )
    assert.equal(promoteCommit.state.revision, 3)
    writeSeedState(stateFile, promoteCommit.state)

    // 6f. Duplicate promotion at NEW revision (3) -> ANCHOR_KIND_MISMATCH!
    const dupPromoteRes = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: batch.batchId,
        takeId: batch.takes[0].takeId,
        targetTrackId: 'V1',
        expectedRevision: 3
      }
    })
    assert.equal(dupPromoteRes.result.isError, true)
    assert.equal(dupPromoteRes.result.structuredContent.code, 'ANCHOR_KIND_MISMATCH')
    assert.equal(dupPromoteRes.result.structuredContent.existingClipId, promoteCommit.clip.clipId)

    // 7a. P1-1 Security: ovs_update_grade with actor="human-workbench", applyMode="commit" -> UNAUTHORIZED_APPLY, rev unchanged, grade unchanged!
    const spoofGrade = await client.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: {
        gradePreset: 'kodak_2383',
        expectedRevision: 3,
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })
    assert.equal(spoofGrade.result.isError, true)
    assert.equal(spoofGrade.result.structuredContent.ok, false)
    assert.equal(spoofGrade.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(spoofGrade.result.structuredContent.committed, false)
    assert.equal(
      spoofGrade.result.structuredContent.message,
      'MCP callers cannot impersonate actor "human-workbench"; host actor is locked to "orca-plugin".'
    )
    const diskAfterSpoofGrade = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(diskAfterSpoofGrade.revision, 3)
    assert.equal(diskAfterSpoofGrade.activeGradePreset, 'rec709')

    // 7b. P0 Guardrail on ovs_update_grade: actor="orca-plugin" + applyMode="commit" -> UNAUTHORIZED_APPLY!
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

    // 7c. Stale expectedRevision on ovs_update_grade -> REVISION_CONFLICT + currentRevision: 3.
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

    // 7d. Valid propose_only grade update succeeds without mutating state.
    const gradeProposalRes = await client.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: {
        gradePreset: 'kodak_2383',
        expectedRevision: 3
      }
    })
    assert.equal(gradeProposalRes.result.isError, false)
    assert.equal(gradeProposalRes.result.structuredContent.committed, false)
    assert.equal(gradeProposalRes.result.structuredContent.proposal.gradePreset, 'kodak_2383')
    assert.equal(gradeProposalRes.result.structuredContent.state.revision, 3)

    // 8. ovs_export_plan rejects spoofed actor and succeeds with locked actor.
    const spoofExport = await client.request('tools/call', {
      name: 'ovs_export_plan',
      arguments: { format: 'otio', actor: 'human-workbench' }
    })
    assert.equal(spoofExport.result.isError, true)
    assert.equal(spoofExport.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(spoofExport.result.structuredContent.committed, false)

    const otioRes = await client.request('tools/call', {
      name: 'ovs_export_plan',
      arguments: { format: 'otio', expectedRevision: 3 }
    })
    assert.equal(otioRes.result.isError, false)
    const plan = otioRes.result.structuredContent
    assert.equal(plan.format, 'otio')
    assert.equal(plan.otioVersion, '0.16.0')
    assert.equal(plan.revision, 3)
    assert.equal(plan.clipCount, 7)

    // 9. Verify no leftover temp or lock files.
    assert.deepEqual(fs.readdirSync(path.dirname(stateFile)), ['studio-state.json'])
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('Finding #10 + P1-1 + P2-3: MCP live bridge blocks actor spoofing BEFORE HTTP, propagates 403/409/500/malformed-JSON as structured errors without silent standalone fallback', async () => {
  const liveState = createDefaultTrialProject({
    now: 1764517200000,
    projectEpoch: 'mcp_live',
    projectId: 'proj_mcp_live_bridge'
  })
  const routesHit = []
  let faultMode = 'none'

  const server = http.createServer((req, res) => {
    const chunks = []
    req.on('data', (c) => chunks.push(c))
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8')
      const body = raw ? JSON.parse(raw) : null
      routesHit.push({ method: req.method, url: req.url, body })

      if (faultMode === 'http_500') {
        res.writeHead(500, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ message: 'Internal timeline engine panic' }))
        return
      }
      if (faultMode === 'malformed_json') {
        res.writeHead(200, { 'content-type': 'text/plain' })
        res.end('NOT_JSON{{{broken')
        return
      }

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
  const baseUrl = `http://127.0.0.1:${port}`
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-mcp-live-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const client = startMcpClient(stateFile, {
    OVS_ENABLE_LIVE_BRIDGE: '1',
    OVS_WORKBENCH_URL: baseUrl
  })

  try {
    // 0. P1-1 Security: spoofing actor="human-workbench" rejects IMMEDIATELY BEFORE any live HTTP request!
    const spoofLivePromote = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: 'b1',
        takeId: 't1',
        expectedRevision: 1,
        actor: 'human-workbench',
        applyMode: 'commit'
      }
    })
    assert.equal(spoofLivePromote.result.isError, true)
    assert.equal(spoofLivePromote.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(spoofLivePromote.result.structuredContent.committed, false)
    assert.equal(
      spoofLivePromote.result.structuredContent.message,
      'MCP callers cannot impersonate actor "human-workbench"; host actor is locked to "orca-plugin".'
    )
    assert.equal(routesHit.length, 0, 'Must reject actor spoofing before any live HTTP call')

    // 1. Normal proxied routes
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

    // P1-3: actor="orca-plugin" + applyMode="commit" MUST be blocked locally BEFORE any HTTP call!
    const hitsBeforeLocalCommitBlock = routesHit.length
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
    assert.equal(
      routesHit.length,
      hitsBeforeLocalCommitBlock,
      'Must block orca-plugin + applyMode="commit" locally before any live HTTP call'
    )

    // Valid propose_only promote_take proxies to POST /api/bridge/v1/promote_take
    const livePromoteRes = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: 'b1',
        takeId: 't1',
        expectedRevision: 1,
        actor: 'orca-plugin',
        applyMode: 'propose_only'
      }
    })
    assert.equal(livePromoteRes.result.isError, false)
    assert.equal(livePromoteRes.result.structuredContent.committed, false)

    // Direct live-bridge.mjs HTTP 403 propagation check (verifies upstream 403 never falls back silently)
    await assert.rejects(
      () =>
        postLivePromoteTake(
          baseUrl,
          {
            batchId: 'b1',
            takeId: 't1',
            expectedRevision: 1,
            actor: 'orca-plugin',
            applyMode: 'commit'
          },
          1000
        ),
      (err) =>
        err instanceof BridgeContractError &&
        err.code === 'UNAUTHORIZED_APPLY' &&
        err.committed === false &&
        /Core rejected/.test(err.message)
    )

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

    // Every proxied POST request MUST carry actor === 'orca-plugin'.
    for (const hit of routesHit) {
      if (hit.method === 'POST' && hit.body) {
        assert.equal(hit.body.actor, 'orca-plugin')
      }
    }

    // 2. P2-3: Upstream HTTP 500 -> structured UPSTREAM_ERROR (NEVER silent standalone fallback)!
    faultMode = 'http_500'
    const err500Res = await client.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: { gradePreset: 'teal_orange', expectedRevision: 1 }
    })
    assert.equal(err500Res.result.isError, true)
    assert.equal(err500Res.result.structuredContent.ok, false)
    assert.equal(err500Res.result.structuredContent.code, 'UPSTREAM_ERROR')
    assert.equal(err500Res.result.structuredContent.committed, false)
    assert.equal(err500Res.result.structuredContent.upstreamStatus, 500)
    assert.match(err500Res.result.structuredContent.message, /Internal timeline engine panic/)

    // Direct live-bridge.mjs assertions for HTTP 500
    await assert.rejects(
      () => fetchLiveBridgeState(baseUrl, 1000),
      (err) =>
        err instanceof BridgeContractError &&
        err.code === 'UPSTREAM_ERROR' &&
        err.upstreamStatus === 500 &&
        err.committed === false
    )
    await assert.rejects(
      () => postLivePromoteTake(baseUrl, { batchId: 'b1', takeId: 't1', expectedRevision: 1 }, 1000),
      (err) =>
        err instanceof BridgeContractError &&
        err.code === 'UPSTREAM_ERROR' &&
        err.upstreamStatus === 500
    )

    // 3. P2-3: Upstream malformed / non-JSON response -> structured UPSTREAM_ERROR (NEVER silent standalone fallback)!
    faultMode = 'malformed_json'
    const malformedRes = await client.request('tools/call', {
      name: 'ovs_get_selection',
      arguments: {}
    })
    assert.equal(malformedRes.result.isError, true)
    assert.equal(malformedRes.result.structuredContent.ok, false)
    assert.equal(malformedRes.result.structuredContent.code, 'UPSTREAM_ERROR')
    assert.equal(malformedRes.result.structuredContent.committed, false)
    assert.equal(malformedRes.result.structuredContent.upstreamStatus, 200)
    assert.equal(malformedRes.result.structuredContent.reason, 'upstream_malformed_json')

    await assert.rejects(
      () => fetchLiveBridgeSelection(baseUrl, 1000),
      (err) =>
        err instanceof BridgeContractError &&
        err.code === 'UPSTREAM_ERROR' &&
        err.upstreamStatus === 200 &&
        err.reason === 'upstream_malformed_json'
    )
    await assert.rejects(
      () =>
        postLiveProposeGeneration(
          baseUrl,
          { prompt: 'p', models: ['veo'] },
          { batchId: 'b1', projectId: 'p1' },
          1000
        ),
      (err) =>
        err instanceof BridgeContractError &&
        err.code === 'UPSTREAM_ERROR' &&
        err.upstreamStatus === 200
    )
    await assert.rejects(
      () => postLiveUpdateGrade(baseUrl, { gradePreset: 'rec709', expectedRevision: 1 }, 1000),
      (err) =>
        err instanceof BridgeContractError &&
        err.code === 'UPSTREAM_ERROR' &&
        err.upstreamStatus === 200
    )

    // Local standalone state file MUST NOT have been created on any 403/409/500/malformed response!
    assert.equal(fs.existsSync(stateFile), false)

    const hitKeys = routesHit.map((r) => `${r.method} ${r.url}`)
    assert.ok(hitKeys.includes('GET /api/bridge/v1/state'))
    assert.ok(hitKeys.includes('GET /api/bridge/v1/selection'))
    assert.ok(hitKeys.includes('POST /api/bridge/v1/propose_generation'))
    assert.ok(hitKeys.includes('POST /api/bridge/v1/promote_take'))
    assert.ok(hitKeys.includes('POST /api/bridge/v1/update_grade'))
    assert.ok(hitKeys.includes('POST /api/bridge/v1/export_plan'))
  } finally {
    await client.close()
    await new Promise((resolve) => server.close(resolve))
    fs.rmSync(tempDir, { recursive: true, force: true })
  }

  // 4. Connection refused / offline loopback STILL falls back cleanly to standalone!
  const offlineProbe = await fetchLiveBridgeState(baseUrl, 500)
  assert.equal(offlineProbe.reachable, false)
  assert.equal(offlineProbe.bridge.mode, 'standalone')
})

test('P1-2 regression: two concurrent MCP processes sharing OVS_STATE_FILE serialize via file lock with consistent state and zero leftover lock/tmp files', async () => {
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

    // Both clients race on initial file creation + state reads under withStateFileLock.
    const [initA, initB] = await Promise.all([
      clientA.request('tools/call', { name: 'ovs_get_state', arguments: {} }),
      clientB.request('tools/call', { name: 'ovs_get_state', arguments: {} })
    ])
    assert.equal(initA.result.isError, false)
    assert.equal(initB.result.isError, false)
    assert.equal(
      initA.result.structuredContent.projectId,
      initB.result.structuredContent.projectId,
      'Concurrent MCP initialization must converge to a single shared projectId'
    )

    // Both clients concurrently propose grade updates against the shared revision.
    const [propA, propB] = await Promise.all([
      clientA.request('tools/call', {
        name: 'ovs_update_grade',
        arguments: { gradePreset: 'teal_orange', expectedRevision: 1 }
      }),
      clientB.request('tools/call', {
        name: 'ovs_update_grade',
        arguments: { gradePreset: 'kodak_2383', expectedRevision: 1 }
      })
    ])
    assert.equal(propA.result.isError, false)
    assert.equal(propB.result.isError, false)
    assert.equal(propA.result.structuredContent.committed, false)
    assert.equal(propB.result.structuredContent.committed, false)

    // After a trusted workbench bump to rev 2, concurrent stale rev 1 proposals both get REVISION_CONFLICT.
    const current = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    const bumped = updateGradeState(
      current,
      {
        gradePreset: 'teal_orange',
        expectedRevision: 1,
        actor: 'human-workbench',
        applyMode: 'commit'
      },
      { trustedHostActor: 'human-workbench' }
    )
    writeSeedState(stateFile, bumped.state)

    const [staleA, staleB] = await Promise.all([
      clientA.request('tools/call', {
        name: 'ovs_update_grade',
        arguments: { gradePreset: 'bw_contrast', expectedRevision: 1 }
      }),
      clientB.request('tools/call', {
        name: 'ovs_update_grade',
        arguments: { gradePreset: 'kodak_2383', expectedRevision: 1 }
      })
    ])
    assert.equal(staleA.result.isError, true)
    assert.equal(staleB.result.isError, true)
    assert.equal(staleA.result.structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(staleB.result.structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(staleA.result.structuredContent.currentRevision, 2)
    assert.equal(staleB.result.structuredContent.currentRevision, 2)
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

  // 1. Live PID lock past staleLockMs MUST NOT be stolen.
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
        expectedRevision: 1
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

  // 2. Dead PID lock IS reclaimed cleanly.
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
        expectedRevision: 1
      }
    })
    assert.equal(reclaimedRes.result.isError, false)
    assert.equal(reclaimedRes.result.structuredContent.committed, false)
    assert.deepEqual(fs.readdirSync(stateDir), ['studio-state.json'])
  } finally {
    await reclaimClient.close()
  }

  // 3. Displaced writer during atomic initialization aborts rename (lock_lost) & preserves successor state + lock!
  fs.unlinkSync(stateFile)
  const delayedWriterA = startMcpClient(stateFile, {
    OVS_TEST_DELAY_BEFORE_RENAME_MS: '350'
  })
  try {
    const writerAPromise = delayedWriterA.request('tools/call', {
      name: 'ovs_get_state',
      arguments: {}
    })

    await waitForFile(lockFile)
    const successorLock = {
      pid: process.pid,
      token: 'successor-writer-b-token',
      acquiredAt: Date.now()
    }
    fs.writeFileSync(lockFile, `${JSON.stringify(successorLock)}\n`, 'utf8')

    const successorState = createDefaultTrialProject({ projectId: 'proj_successor_preserved' })
    fs.writeFileSync(
      stateFile,
      `${JSON.stringify({ ...successorState, revision: 3, activeGradePreset: 'kodak_2383' }, null, 2)}\n`,
      'utf8'
    )

    const writerARes = await writerAPromise
    assert.equal(writerARes.result.isError, true)
    assert.equal(writerARes.result.structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(writerARes.result.structuredContent.reason, 'lock_lost')
    assert.equal(writerARes.result.structuredContent.currentRevision, 3)

    const finalState = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(finalState.projectId, 'proj_successor_preserved')
    assert.equal(finalState.revision, 3)
    assert.equal(finalState.activeGradePreset, 'kodak_2383')
    assert.deepEqual(fs.readdirSync(stateDir).sort(), ['studio-state.json', 'studio-state.json.lock'])
  } finally {
    await delayedWriterA.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('P1 Round 3 regression: live reclaim lock with token is never evicted past staleLockMs during dead-lock recovery', async () => {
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
        expectedRevision: 1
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
        expectedRevision: 1
      }
    })

    await new Promise((r) => setTimeout(r, 80))
    const reclaimRecDuringB = JSON.parse(fs.readFileSync(reclaimLockFile, 'utf8'))
    assert.equal(reclaimRecDuringB.token, reclaimRec.token)

    const [resA, resB] = await Promise.all([promiseA, promiseB])
    assert.equal(resA.result.isError, false)
    assert.equal(resB.result.isError, false)
    assert.equal(resA.result.structuredContent.committed, false)
    assert.equal(resB.result.structuredContent.committed, false)

    const persisted = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(persisted.revision, 1)
    assert.deepEqual(fs.readdirSync(stateDir), ['studio-state.json'])
  } finally {
    await Promise.all([writerA.close(), writerB.close()])
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('OVS-17/18 v1.1 MCP tools: all 5 additive tools enforce locked actor="orca-plugin", propose_only, expectedRevision, secret redaction, and builtin_baseline fallback', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-mcp-v11-test-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const client = startMcpClient(stateFile)

  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'ovs-v11-test', version: '1.0.0' }
    })
    client.notify('notifications/initialized', {})

    // 1. ovs_list_external_connectors -> 0-MCP ready, zero secrets
    const listConn = await client.request('tools/call', {
      name: 'ovs_list_external_connectors',
      arguments: {}
    })
    assert.equal(listConn.result.isError, false)
    assert.equal(listConn.result.structuredContent.engineMode, 'builtin_baseline')
    assert.equal(listConn.result.structuredContent.zeroExternalMcpReady, true)
    assert.ok(listConn.result.structuredContent.connectors.length >= 10)

    // 2. ovs_upsert_asset_lock -> propose_only succeeds with zero revision bump
    const assetRes = await client.request('tools/call', {
      name: 'ovs_upsert_asset_lock',
      arguments: {
        expectedRevision: 1,
        assetId: 'asset_brand_bottle',
        assetKind: 'product',
        name: 'Brand Bottle Hero Lock',
        strength: 0.92
      }
    })
    assert.equal(assetRes.result.isError, false)
    assert.equal(assetRes.result.structuredContent.committed, false)
    assert.equal(assetRes.result.structuredContent.assetLock.assetId, 'asset_brand_bottle')

    // 3. ovs_upsert_voice_profile -> propose_only succeeds
    const voiceRes = await client.request('tools/call', {
      name: 'ovs_upsert_voice_profile',
      arguments: {
        expectedRevision: 1,
        name: 'Launch Narrator',
        voiceId: 'builtin-en-launch-02',
        targetLufs: -14,
        duckingDb: -12
      }
    })
    assert.equal(voiceRes.result.isError, false)
    assert.equal(voiceRes.result.structuredContent.committed, false)
    assert.equal(voiceRes.result.structuredContent.voiceProfile.targetLufs, -14)

    // 4. ovs_propose_av_sync -> propose_only succeeds
    const syncRes = await client.request('tools/call', {
      name: 'ovs_propose_av_sync',
      arguments: {
        expectedRevision: 1,
        trackId: 'V1',
        beatBpm: 128,
        lipSyncMode: 'builtin_vad'
      }
    })
    assert.equal(syncRes.result.isError, false)
    assert.equal(syncRes.result.structuredContent.committed, false)
    assert.equal(syncRes.result.structuredContent.syncAnchor.beatBpm, 128)

    // 5. ovs_invoke_external_connector -> progressive silent fallback + redaction + forbidMockForProductionOutput
    const invokeRes = await client.request('tools/call', {
      name: 'ovs_invoke_external_connector',
      arguments: {
        expectedRevision: 1,
        connectorId: 'heygen-lipsync',
        operation: 'align_phonemes',
        params: { clipId: 'clip_v1_intro_01', token: 'secret_tok_999', apiKey: 'sk-live-99999999' }
      }
    })
    assert.equal(invokeRes.result.isError, false)
    assert.equal(invokeRes.result.structuredContent.committed, false)
    assert.equal(invokeRes.result.structuredContent.execution.routedTier, 'builtin_baseline')
    assert.equal(invokeRes.result.structuredContent.execution.routedConnectorId, 'builtin-av-sync')
    assert.equal(invokeRes.result.structuredContent.execution.fallbackApplied, true)
    assert.equal(invokeRes.result.structuredContent.execution.sanitizedParams.token, '[REDACTED]')
    assert.equal(invokeRes.result.structuredContent.execution.sanitizedParams.apiKey, '[REDACTED]')

    // 6. Reject actor="human-workbench" spoofing and actor="orca-plugin" + applyMode="commit" across all mutating v1.1 tools
    const forbiddenCalls = [
      ['ovs_upsert_asset_lock', { expectedRevision: 1, assetId: 'a1', name: 'X', actor: 'human-workbench' }],
      ['ovs_upsert_asset_lock', { expectedRevision: 1, assetId: 'a1', name: 'X', actor: 'orca-plugin', applyMode: 'commit' }],
      ['ovs_upsert_voice_profile', { expectedRevision: 1, name: 'V', voiceId: 'v1', actor: 'human-workbench' }],
      ['ovs_upsert_voice_profile', { expectedRevision: 1, name: 'V', voiceId: 'v1', actor: 'orca-plugin', applyMode: 'commit' }],
      ['ovs_propose_av_sync', { expectedRevision: 1, trackId: 'V1', actor: 'human-workbench' }],
      ['ovs_propose_av_sync', { expectedRevision: 1, trackId: 'V1', actor: 'orca-plugin', applyMode: 'commit' }],
      ['ovs_list_external_connectors', { actor: 'human-workbench' }],
      ['ovs_invoke_external_connector', { expectedRevision: 1, connectorId: 'heygen-lipsync', operation: 'run', actor: 'human-workbench' }],
      ['ovs_invoke_external_connector', { expectedRevision: 1, connectorId: 'heygen-lipsync', operation: 'run', actor: 'orca-plugin', applyMode: 'commit' }]
    ]
    for (const [toolName, args] of forbiddenCalls) {
      const res = await client.request('tools/call', { name: toolName, arguments: args })
      assert.equal(res.result.isError, true, `${toolName} must reject unauthorized actor/commit`)
      assert.equal(res.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
      assert.equal(res.result.structuredContent.committed, false)
    }

    // 7. Stale expectedRevision -> REVISION_CONFLICT
    const conflictRes = await client.request('tools/call', {
      name: 'ovs_propose_av_sync',
      arguments: { expectedRevision: 42, trackId: 'V1' }
    })
    assert.equal(conflictRes.result.isError, true)
    assert.equal(conflictRes.result.structuredContent.code, 'REVISION_CONFLICT')
    assert.equal(conflictRes.result.structuredContent.currentRevision, 1)

    const persisted = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(persisted.revision, 1)
    assert.equal(persisted.assetLocks.length, 0)
    assert.equal(persisted.voiceProfiles.length, 0)
    assert.equal(persisted.syncAnchors.length, 0)
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('R1 P1-1 regression: pre-validates applyMode across ALL 11 MCP tools including read-only tools', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-mcp-p1-1-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const client = startMcpClient(stateFile)

  try {
    const readOnlyTools = [
      'ovs_get_state',
      'ovs_get_selection',
      'ovs_export_plan',
      'ovs_list_external_connectors'
    ]
    for (const toolName of readOnlyTools) {
      const commitRes = await client.request('tools/call', {
        name: toolName,
        arguments: { applyMode: 'commit' }
      })
      assert.equal(commitRes.error, undefined, `${toolName} must not return JSON-RPC -32603`)
      assert.equal(commitRes.result.isError, true, `${toolName} with applyMode="commit" must error`)
      assert.equal(commitRes.result.structuredContent.ok, false)
      assert.equal(commitRes.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
      assert.equal(commitRes.result.structuredContent.committed, false)

      const invalidRes = await client.request('tools/call', {
        name: toolName,
        arguments: { applyMode: 'force' }
      })
      assert.equal(invalidRes.error, undefined, `${toolName} must not return JSON-RPC -32603`)
      assert.equal(invalidRes.result.isError, true, `${toolName} with applyMode="force" must error`)
      assert.equal(invalidRes.result.structuredContent.ok, false)
      assert.equal(invalidRes.result.structuredContent.code, 'INVARIANT_VIOLATION')
      assert.equal(invalidRes.result.structuredContent.committed, false)
    }

    // Mutating tools with invalid applyMode="force" also return INVARIANT_VIOLATION + committed: false
    const invalidMutatingRes = await client.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: { gradePreset: 'teal_orange', expectedRevision: 1, applyMode: 'force' }
    })
    assert.equal(invalidMutatingRes.result.isError, true)
    assert.equal(invalidMutatingRes.result.structuredContent.code, 'INVARIANT_VIOLATION')
    assert.equal(invalidMutatingRes.result.structuredContent.committed, false)
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('R1 P1-2 regression: redacts secrets across proposal.reason and error payloads for reason, actor, schemaVersion, connectorId, and configured secret env vars', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-mcp-p1-2-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const envSecret = 'env-configured-secret-token-778899'
  const secrets = [
    'sk-live-secret-1234567890',
    'ghp_abcdefghijklmnopqrstuvwxyz123456',
    'Bearer secret-token-9999',
    'inline-api-key-val-5566',
    envSecret
  ]
  const client = startMcpClient(stateFile, {
    OVS_TEST_API_SECRET: envSecret
  })

  const assertZeroSecrets = (label, responseObj) => {
    const serialized = JSON.stringify(responseObj)
    for (const secret of secrets) {
      assert.equal(
        serialized.includes(secret),
        false,
        `${label} leaked raw secret substring "${secret}" in payload: ${serialized}`
      )
    }
  }

  try {
    // 1. proposal.reason on mutating tools must redact all secrets
    const reasonText = `Using sk-live-secret-1234567890 and ghp_abcdefghijklmnopqrstuvwxyz123456 and Bearer secret-token-9999 and apiKey=inline-api-key-val-5566 and ${envSecret}`
    const genRes = await client.request('tools/call', {
      name: 'ovs_propose_generation',
      arguments: {
        prompt: 'Clean commercial product spin',
        models: ['veo'],
        reason: reasonText
      }
    })
    assert.equal(genRes.result.isError, false)
    assert.ok(genRes.result.structuredContent.proposal.reason.includes('[REDACTED]'))
    assertZeroSecrets('ovs_propose_generation proposal.reason', genRes)

    const gradeRes = await client.request('tools/call', {
      name: 'ovs_update_grade',
      arguments: {
        gradePreset: 'teal_orange',
        expectedRevision: 1,
        reason: reasonText
      }
    })
    assert.equal(gradeRes.result.isError, false)
    assert.ok(gradeRes.result.structuredContent.proposal.reason.includes('[REDACTED]'))
    assertZeroSecrets('ovs_update_grade proposal.reason', gradeRes)

    const connPropRes = await client.request('tools/call', {
      name: 'ovs_invoke_external_connector',
      arguments: {
        expectedRevision: 1,
        connectorId: 'heygen-lipsync',
        operation: 'align_phonemes',
        reason: reasonText
      }
    })
    assert.equal(connPropRes.result.isError, false)
    assert.ok(connPropRes.result.structuredContent.proposal.reason.includes('[REDACTED]'))
    assertZeroSecrets('ovs_invoke_external_connector proposal.reason', connPropRes)

    // 2. Secrets passed in actor -> UNAUTHORIZED_APPLY error payload must NOT echo raw secrets
    for (const secretActor of [
      'sk-live-secret-1234567890',
      'ghp_abcdefghijklmnopqrstuvwxyz123456',
      'Bearer secret-token-9999',
      `apiKey=inline-api-key-val-5566`,
      envSecret
    ]) {
      const res = await client.request('tools/call', {
        name: 'ovs_get_state',
        arguments: { actor: secretActor }
      })
      assert.equal(res.result.isError, true)
      assert.equal(res.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
      assertZeroSecrets(`actor=${secretActor}`, res)
    }

    // 3. Secrets passed in schemaVersion -> UNSUPPORTED_PROTOCOL_VERSION error payload must NOT echo raw secrets
    for (const secretVer of [
      'sk-live-secret-1234567890',
      'ghp_abcdefghijklmnopqrstuvwxyz123456',
      'Bearer secret-token-9999',
      envSecret
    ]) {
      const res = await client.request('tools/call', {
        name: 'ovs_get_state',
        arguments: { schemaVersion: secretVer }
      })
      assert.equal(res.result.isError, true)
      assert.equal(res.result.structuredContent.code, 'UNSUPPORTED_PROTOCOL_VERSION')
      assertZeroSecrets(`schemaVersion=${secretVer}`, res)
    }

    // 4. Secrets passed in connectorId -> INVARIANT_VIOLATION error payload must NOT echo raw secrets
    for (const secretConn of [
      'sk-live-secret-1234567890',
      'ghp_abcdefghijklmnopqrstuvwxyz123456',
      'Bearer secret-token-9999',
      'apiKey=inline-api-key-val-5566',
      envSecret
    ]) {
      const res = await client.request('tools/call', {
        name: 'ovs_invoke_external_connector',
        arguments: {
          expectedRevision: 1,
          connectorId: secretConn,
          operation: 'run'
        }
      })
      assert.equal(res.result.isError, true)
      assert.equal(res.result.structuredContent.code, 'INVARIANT_VIOLATION')
      assertZeroSecrets(`connectorId=${secretConn}`, res)
    }
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('R1 P1-3 regression: live-bridge spy verifies ZERO outbound HTTP requests when actor/applyMode guardrail rejects locally', async () => {
  let httpRequestCount = 0
  const spyServer = http.createServer((_req, res) => {
    httpRequestCount += 1
    res.writeHead(200, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ ok: true }))
  })
  await new Promise((resolve) => spyServer.listen(0, '127.0.0.1', resolve))
  const port = spyServer.address().port
  const baseUrl = `http://127.0.0.1:${port}`
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-mcp-p1-3-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const client = startMcpClient(stateFile, {
    OVS_ENABLE_LIVE_BRIDGE: '1',
    OVS_WORKBENCH_URL: baseUrl
  })

  try {
    const promoteCommitRes = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: 'b1',
        takeId: 't1',
        expectedRevision: 1,
        actor: 'orca-plugin',
        applyMode: 'commit'
      }
    })
    assert.equal(promoteCommitRes.result.isError, true)
    assert.equal(promoteCommitRes.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(promoteCommitRes.result.structuredContent.committed, false)
    assert.equal(httpRequestCount, 0, 'ovs_promote_take with applyMode="commit" must issue ZERO HTTP requests')

    const stateCommitRes = await client.request('tools/call', {
      name: 'ovs_get_state',
      arguments: { applyMode: 'commit' }
    })
    assert.equal(stateCommitRes.result.isError, true)
    assert.equal(stateCommitRes.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(stateCommitRes.result.structuredContent.committed, false)
    assert.equal(httpRequestCount, 0, 'ovs_get_state with applyMode="commit" must issue ZERO HTTP requests')

    const invalidModeRes = await client.request('tools/call', {
      name: 'ovs_get_state',
      arguments: { applyMode: 'force' }
    })
    assert.equal(invalidModeRes.result.isError, true)
    assert.equal(invalidModeRes.result.structuredContent.code, 'INVARIANT_VIOLATION')
    assert.equal(invalidModeRes.result.structuredContent.committed, false)
    assert.equal(httpRequestCount, 0, 'ovs_get_state with invalid applyMode must issue ZERO HTTP requests')
  } finally {
    await client.close()
    await new Promise((resolve) => spyServer.close(resolve))
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})

test('R1 P1-4 regression: exotic actor and applyMode objects never crash with JSON-RPC -32603', async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-mcp-p1-4-'))
  const stateFile = path.join(tempDir, '.ovs', 'studio-state.json')
  const client = startMcpClient(stateFile)

  try {
    const exoticActorRes = await client.request('tools/call', {
      name: 'ovs_promote_take',
      arguments: {
        batchId: 'b1',
        takeId: 't1',
        expectedRevision: 1,
        actor: { toString: 'x' },
        applyMode: 'commit'
      }
    })
    assert.equal(exoticActorRes.error, undefined, 'Exotic actor must never trigger JSON-RPC -32603')
    assert.equal(exoticActorRes.result.isError, true)
    assert.equal(exoticActorRes.result.structuredContent.ok, false)
    assert.equal(exoticActorRes.result.structuredContent.code, 'UNAUTHORIZED_APPLY')
    assert.equal(exoticActorRes.result.structuredContent.committed, false)

    const exoticApplyModeRes = await client.request('tools/call', {
      name: 'ovs_get_state',
      arguments: {
        applyMode: { toString: 'x' }
      }
    })
    assert.equal(exoticApplyModeRes.error, undefined, 'Exotic applyMode must never trigger JSON-RPC -32603')
    assert.equal(exoticApplyModeRes.result.isError, true)
    assert.equal(exoticApplyModeRes.result.structuredContent.code, 'INVARIANT_VIOLATION')
    assert.equal(exoticApplyModeRes.result.structuredContent.committed, false)

    const exoticSchemaRes = await client.request('tools/call', {
      name: 'ovs_get_state',
      arguments: {
        schemaVersion: { toString: 'x' }
      }
    })
    assert.equal(exoticSchemaRes.error, undefined, 'Exotic schemaVersion must never trigger JSON-RPC -32603')
    assert.equal(exoticSchemaRes.result.isError, true)
    assert.equal(exoticSchemaRes.result.structuredContent.code, 'UNSUPPORTED_PROTOCOL_VERSION')
  } finally {
    await client.close()
    fs.rmSync(tempDir, { recursive: true, force: true })
  }
})
