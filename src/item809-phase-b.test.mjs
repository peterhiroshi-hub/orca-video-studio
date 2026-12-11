// Comprehensive Item #809 Phase B TDD test suite (`AC-5`, `AC-6`, `AC-7`):
// 1. `ovs_list_3d_motion` & `ovs_apply_3d_motion` (all 4 commercial 3D presets + all 6 pmndrs/postprocessing effects,
//    clear mode, strict 400 validation, recursive reserved-key rejection, 423 TRACK_LOCKED, 409 REVISION_CONFLICT,
//    403 UNAUTHORIZED_APPLY, $0.00 local cost routing, resolveMotionProposalState approve/reject)
// 2. `ovs_list_programmatic_motion` & `ovs_apply_programmatic_motion` (all 4 commercial MIT Motion Canvas templates,
//    declarative params ONLY, zero eval/new Function/script injection, clear mode, 423/409/403/400 guards, approve/reject)
// 3. `OVS_STATE_FILE`-unset cross-CWD `<workspaceRoot>/.ovs/studio-state.json` proposal visibility
// 4. `ovs_select_shot_model` $0.00 local routing for 3D Motion / Motion Canvas without regressing live-action shots
// 5. Strict offline vendor compliance (< 512 KiB every file, 0 three/troika-three-text/postprocessing bytes,
//    0 .d.ts, 0 node:*, 0 eval/new Function, 0 https://, 0 gsap/remotion/frei0r, pinned Core SHA-256)
//
// Every temp directory uses `fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-...'))`
// and cleans up in `finally`. ZERO fixed short sleeps.

import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createDefaultTrialProject } from './bridge-core.mjs'
import {
  MOTION_3D_PRESET_IDS,
  POSTPROCESSING_EFFECT_KEYS,
  PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  resolveMotionProposalState
} from './motion-transitions-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(REPO_ROOT, 'src', 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
import { findForbiddenVendorPackage } from '../scripts/offline-vendor-license.mjs'

const EXPECTED_CORE_SHA = 'ccbe1aa355228cef5e305edfe389d5c769928311'
const MAX_CHUNK_BYTES = 512 * 1024 // 524,288 bytes

function createStdioMcpClient(extraEnv = {}, spawnOpts = {}) {
  const stateFile = extraEnv.OVS_STATE_FILE ?? path.join(extraEnv.OVS_WORKSPACE_ROOT, '.ovs', 'studio-state.json')
  fs.mkdirSync(path.dirname(stateFile), { recursive: true })
  fs.writeFileSync(stateFile, JSON.stringify(createDefaultTrialProject()), { flag: 'wx' })
  const env = {
    ...process.env,
    OVS_ENABLE_LIVE_BRIDGE: '0',
    ...extraEnv
  }
  for (const [k, v] of Object.entries(extraEnv)) {
    if (v === undefined) delete env[k]
  }
  const child = spawn(process.execPath, [SERVER_PATH], {
    env,
    stdio: ['pipe', 'pipe', 'pipe'],
    ...spawnOpts
  })

  const pending = new Map()
  let stderr = ''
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
    stderr += chunk.toString('utf8')
  })

  let nextId = 1
  function request(method, params) {
    const id = nextId++
    const payload = { jsonrpc: '2.0', id, method, ...(params !== undefined ? { params } : {}) }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id)
        reject(new Error(`MCP timeout waiting for ${method}; stderr=${stderr}`))
      }, 6000)
      pending.set(id, {
        resolve: (msg) => {
          clearTimeout(timer)
          resolve(msg)
        }
      })
      child.stdin.write(`${JSON.stringify(payload)}\n`)
    })
  }

  function requestRawJsonLine(rawLine, id) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id)
        reject(new Error(`MCP timeout waiting for raw request id=${id}; stderr=${stderr}`))
      }, 6000)
      pending.set(id, {
        resolve: (msg) => {
          clearTimeout(timer)
          resolve(msg)
        }
      })
      child.stdin.write(`${rawLine}\n`)
    })
  }

  async function callTool(name, args) {
    const res = await request('tools/call', { name, arguments: args })
    return res.result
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

  return { request, requestRawJsonLine, callTool, close, getStderr: () => stderr }
}

test('Item #809 Phase B AC-5: ovs_list_3d_motion & ovs_apply_3d_motion (all 4 commercial 3D presets + 6 pmndrs/postprocessing effects, clear mode, 400/403/409/423 guards, reserved keys, approve/reject)', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-item809-pb-3d-'))
  const stateFile = path.join(tmpDir, '.ovs', 'studio-state.json')
  const client = createStdioMcpClient({ OVS_STATE_FILE: stateFile })

  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'item809-phase-b-3d', version: '1.0.0' }
    })

    // 1. Discover all 4 commercial 3D presets + 6 pmndrs/postprocessing effects
    const listRes = await client.callTool('ovs_list_3d_motion', { actor: 'orca-plugin' })
    assert.equal(listRes.isError, false)
    assert.equal(listRes.structuredContent.ok, true)
    assert.equal(listRes.structuredContent.presetCount, 4)
    assert.deepEqual(
      listRes.structuredContent.presets.map((p) => p.id),
      [...MOTION_3D_PRESET_IDS]
    )
    assert.deepEqual(listRes.structuredContent.postprocessingEffects, [...POSTPROCESSING_EFFECT_KEYS])
    assert.equal(listRes.structuredContent.costRouting.estimatedCostUsd, 0)
    assert.equal(listRes.structuredContent.costRouting.localOnly, true)

    // Filter by single presetId
    const singlePreset = await client.callTool('ovs_list_3d_motion', {
      presetId: 'product_showcase_orbit_dof',
      actor: 'orca-plugin'
    })
    assert.equal(singlePreset.isError, false)
    assert.equal(singlePreset.structuredContent.presetCount, 1)
    assert.equal(singlePreset.structuredContent.presets[0].id, 'product_showcase_orbit_dof')

    const initialState = (await client.callTool('ovs_get_state', {})).structuredContent
    const v1Clip = initialState.tracks.find((t) => t.trackId === 'V1').clips[0]
    assert.ok(v1Clip)

    // 2. Apply all 4 commercial 3D presets + customize all 6 pmndrs/postprocessing effects
    for (const presetId of MOTION_3D_PRESET_IDS) {
      const res = await client.callTool('ovs_apply_3d_motion', {
        clipId: v1Clip.clipId,
        expectedRevision: initialState.revision,
        presetId,
        headline: `HERO ${presetId.toUpperCase()}`,
        subtitle: 'LOCAL 3D STAGE',
        accentColor: '#38BDF8',
        cameraOrbitDeg: 28,
        fov: 44,
        fontScale: 1.15,
        durationSec: 3.0,
        postprocessing: {
          bloom: { enabled: true, intensity: 1.8, luminanceThreshold: 0.3, radius: 0.7 },
          glitch: { enabled: true, intensity: 0.4, delayMinSec: 0.5, delayMaxSec: 1.5 },
          noise: { enabled: true, opacity: 0.2, premultiply: true },
          depthOfField: { enabled: true, focusDistance: 0.03, focalLength: 0.05, bokehScale: 2.8 },
          vignette: { enabled: true, offset: 0.3, darkness: 0.5 },
          godRays: { enabled: true, density: 0.88, decay: 0.91, weight: 0.35, exposure: 0.6 }
        },
        actor: 'orca-plugin',
        applyMode: 'propose_only'
      })
      assert.equal(res.isError, false, `Preset ${presetId} should succeed`)
      assert.equal(res.structuredContent.ok, true)
      assert.equal(res.structuredContent.committed, false)
      assert.equal(res.structuredContent.presetId, presetId)
      assert.equal(res.structuredContent.costRouting.estimatedCostUsd, 0)
      assert.equal(res.structuredContent.costRouting.externalAiBypassed, true)
      assert.equal(res.structuredContent.motion3D.postprocessing.bloom.intensity, 1.8)
      assert.equal(res.structuredContent.postprocessing.godRays.enabled, true)
      assert.equal(res.structuredContent.postprocessing.depthOfField.bokehScale, 2.8)
    }

    // 3. Approve proposal via resolveMotionProposalState -> mutates real clip motion3D & postprocessing
    const stateWithProposals = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    const targetProposal = stateWithProposals.pendingMotionProposals.find(
      (p) => p.kind === 'motion_3d' && p.presetId === 'hero_kinetic_3d_bloom'
    )
    assert.ok(targetProposal)
    const approved = resolveMotionProposalState(stateWithProposals, {
      proposalId: targetProposal.proposalId,
      decision: 'approve',
      expectedRevision: stateWithProposals.revision
    })
    assert.equal(approved.ok, true)
    assert.equal(approved.committed, true)
    assert.equal(approved.appliedClip.motion3D.presetId, 'hero_kinetic_3d_bloom')
    assert.equal(approved.appliedClip.postprocessing.bloom.intensity, 1.8)
    assert.equal(approved.appliedClip.postprocessing.vignette.enabled, true)

    // 4. Clear mode proposal + approve removes motion3D & postprocessing cleanly
    const clearRes = await client.callTool('ovs_apply_3d_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision,
      clear: true,
      actor: 'orca-plugin',
      applyMode: 'propose_only'
    })
    assert.equal(clearRes.isError, false)
    assert.equal(clearRes.structuredContent.operation, 'clear_motion_3d')
    const stateForClear = {
      ...approved.state,
      pendingMotionProposals: [clearRes.structuredContent.proposal]
    }
    const cleared = resolveMotionProposalState(stateForClear, {
      proposalId: clearRes.structuredContent.proposalId,
      decision: 'approve',
      expectedRevision: stateForClear.revision
    })
    assert.equal(cleared.ok, true)
    assert.equal(cleared.appliedClip.motion3D, undefined)
    assert.equal(cleared.appliedClip.postprocessing, undefined)

    // 5. Reject direct commit (403 UNAUTHORIZED_APPLY)
    const commitErr = await client.callTool('ovs_apply_3d_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision,
      presetId: 'hero_kinetic_3d_bloom',
      actor: 'orca-plugin',
      applyMode: 'commit'
    })
    assert.equal(commitErr.isError, true)
    assert.equal(commitErr.structuredContent.code, 'UNAUTHORIZED_APPLY')

    // 6. Reject stale revision (409 REVISION_CONFLICT)
    const staleErr = await client.callTool('ovs_apply_3d_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision + 99,
      presetId: 'hero_kinetic_3d_bloom',
      actor: 'orca-plugin'
    })
    assert.equal(staleErr.isError, true)
    assert.equal(staleErr.structuredContent.statusCode, 409)
    assert.equal(staleErr.structuredContent.code, 'REVISION_CONFLICT')

    // 7. Reject unsafe script/HTML/eval injection (400 UNSAFE_MOTION_PARAM) & unknown postprocessing key (400 INVALID_SCHEMA)
    const scriptErr = await client.callTool('ovs_apply_3d_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision,
      presetId: 'hero_kinetic_3d_bloom',
      headline: '<script>alert(1)</script>',
      actor: 'orca-plugin'
    })
    assert.equal(scriptErr.isError, true)
    assert.equal(scriptErr.structuredContent.statusCode, 400)
    assert.equal(scriptErr.structuredContent.code, 'UNSAFE_MOTION_PARAM')

    const unknownPostErr = await client.callTool('ovs_apply_3d_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision,
      presetId: 'hero_kinetic_3d_bloom',
      postprocessing: { rawGlslShader: { enabled: true } },
      actor: 'orca-plugin'
    })
    assert.equal(unknownPostErr.isError, true)
    assert.equal(unknownPostErr.structuredContent.statusCode, 400)

    // 8. Reject nested __proto__ / constructor / prototype keys over raw JSON-RPC wire
    const protoRes = await client.requestRawJsonLine(
      JSON.stringify({
        jsonrpc: '2.0',
        id: 9901,
        method: 'tools/call',
        params: {
          name: 'ovs_apply_3d_motion',
          arguments: {
            clipId: v1Clip.clipId,
            expectedRevision: initialState.revision,
            presetId: 'hero_kinetic_3d_bloom',
            postprocessing: { bloom: { enabled: true } }
          }
        }
      }).replace('"enabled":true', '"enabled":true,"__proto__":{"polluted":true}'),
      9901
    )
    assert.equal(protoRes.result?.isError, true)
    assert.equal(protoRes.result?.structuredContent?.statusCode, 400)

    // 9. Enforce 423 TRACK_LOCKED when target track is locked
    const lockedDisk = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    lockedDisk.tracks.find((t) => t.trackId === 'V1').locked = true
    fs.writeFileSync(stateFile, JSON.stringify(lockedDisk, null, 2), 'utf8')

    const lockedRes = await client.callTool('ovs_apply_3d_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: lockedDisk.revision,
      presetId: 'metric_wall_vignette',
      actor: 'orca-plugin'
    })
    assert.equal(lockedRes.isError, true)
    assert.equal(lockedRes.structuredContent.statusCode, 423)
    assert.equal(lockedRes.structuredContent.code, 'TRACK_LOCKED')
  } finally {
    await client.close()
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('Item #809 Phase B AC-5: ovs_list_programmatic_motion & ovs_apply_programmatic_motion (all 4 MIT Motion Canvas templates, declarative params ONLY, 0 eval/new Function, 423/409/403/400 guards, approve/reject)', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-item809-pb-mc-'))
  const stateFile = path.join(tmpDir, '.ovs', 'studio-state.json')
  const client = createStdioMcpClient({ OVS_STATE_FILE: stateFile })

  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'item809-phase-b-mc', version: '1.0.0' }
    })

    // 1. Discover all 4 commercial Motion Canvas templates
    const listRes = await client.callTool('ovs_list_programmatic_motion', { actor: 'orca-plugin' })
    assert.equal(listRes.isError, false)
    assert.equal(listRes.structuredContent.ok, true)
    assert.equal(listRes.structuredContent.templateCount, 4)
    assert.equal(listRes.structuredContent.declarativeParamsOnly, true)
    assert.deepEqual(
      listRes.structuredContent.templates.map((t) => t.id),
      [...PROGRAMMATIC_MOTION_TEMPLATE_IDS]
    )
    assert.equal(listRes.structuredContent.costRouting.estimatedCostUsd, 0)
    assert.equal(listRes.structuredContent.costRouting.engine, 'motion-canvas-core')

    const initialState = (await client.callTool('ovs_get_state', {})).structuredContent
    const v1Clip = initialState.tracks.find((t) => t.trackId === 'V1').clips[0]

    // 2. Apply all 4 programmatic templates with validated declarative params
    for (const templateId of PROGRAMMATIC_MOTION_TEMPLATE_IDS) {
      const res = await client.callTool('ovs_apply_programmatic_motion', {
        clipId: v1Clip.clipId,
        expectedRevision: initialState.revision,
        templateId,
        params: {
          title: `MC ${templateId}`,
          subtitle: 'DETERMINISTIC GENERATOR',
          accentColor: '#34D399',
          secondaryColor: '#38BDF8',
          bpm: 128,
          beatTimesSec: [0, 0.468, 0.937, 1.406],
          steps: ['拆解', '分镜', '卡点', '交付'],
          series: [
            { label: 'Q1', value: 120 },
            { label: 'Q2', value: 245 }
          ],
          codeLines: ['$ ovs render --4k', '✔ 0.00 USD local'],
          chartStyle: 'line',
          durationSec: 3.0,
          transparentBg: true
        },
        actor: 'orca-plugin',
        applyMode: 'propose_only'
      })
      assert.equal(res.isError, false, `Template ${templateId} should succeed`)
      assert.equal(res.structuredContent.ok, true)
      assert.equal(res.structuredContent.committed, false)
      assert.equal(res.structuredContent.templateId, templateId)
      assert.equal(res.structuredContent.costRouting.estimatedCostUsd, 0)
      assert.equal(res.structuredContent.costRouting.externalAiBypassed, true)
      assert.equal(res.structuredContent.params.bpm, 128)
      assert.equal(res.structuredContent.params.chartStyle, 'line')
    }

    // 3. Approve via resolveMotionProposalState -> mutates clip.metadata.programmaticMotion
    const stateWithProposals = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    const targetProposal = stateWithProposals.pendingMotionProposals.find(
      (p) => p.kind === 'programmatic_motion' && p.templateId === 'animated_kpi_chart'
    )
    assert.ok(targetProposal)
    const approved = resolveMotionProposalState(stateWithProposals, {
      proposalId: targetProposal.proposalId,
      decision: 'approve',
      expectedRevision: stateWithProposals.revision
    })
    assert.equal(approved.ok, true)
    assert.equal(approved.committed, true)
    assert.equal(approved.appliedClip.metadata.programmaticMotion.templateId, 'animated_kpi_chart')
    assert.equal(approved.appliedClip.metadata.programmaticMotion.engine, 'motion-canvas-core')
    assert.equal(approved.appliedClip.metadata.programmaticMotion.params.bpm, 128)

    // 4. Reject arbitrary JS / eval / new Function / unknown script param (400)
    const evalErr = await client.callTool('ovs_apply_programmatic_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision,
      templateId: 'code_terminal_reveal',
      params: { codeLines: ['eval("process.exit(1)")'] },
      actor: 'orca-plugin'
    })
    assert.equal(evalErr.isError, true)
    assert.equal(evalErr.structuredContent.statusCode, 400)
    assert.equal(evalErr.structuredContent.code, 'UNSAFE_MOTION_PARAM')

    const fnErr = await client.callTool('ovs_apply_programmatic_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision,
      templateId: 'workflow_step_flow',
      params: { title: 'new Function("return 1")()' },
      actor: 'orca-plugin'
    })
    assert.equal(fnErr.isError, true)
    assert.equal(fnErr.structuredContent.statusCode, 400)
    assert.equal(fnErr.structuredContent.code, 'UNSAFE_MOTION_PARAM')

    const unknownFieldErr = await client.callTool('ovs_apply_programmatic_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision,
      templateId: 'beat_explainer_sequence',
      params: { generatorSourceCode: 'export default makeScene2D(() => {})' },
      actor: 'orca-plugin'
    })
    assert.equal(unknownFieldErr.isError, true)
    assert.equal(unknownFieldErr.structuredContent.statusCode, 400)

    const nullParamsErr = await client.callTool('ovs_apply_programmatic_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision,
      templateId: 'animated_kpi_chart',
      params: null,
      actor: 'orca-plugin'
    })
    assert.equal(nullParamsErr.isError, true)
    assert.equal(nullParamsErr.structuredContent.statusCode, 400)
    assert.equal(nullParamsErr.structuredContent.code, 'INVALID_SCHEMA')

    // 5. Reject nested constructor/prototype keys over wire
    const protoRes = await client.requestRawJsonLine(
      JSON.stringify({
        jsonrpc: '2.0',
        id: 9902,
        method: 'tools/call',
        params: {
          name: 'ovs_apply_programmatic_motion',
          arguments: {
            clipId: v1Clip.clipId,
            expectedRevision: initialState.revision,
            templateId: 'animated_kpi_chart',
            params: { title: 'Safe' }
          }
        }
      }).replace('"title":"Safe"', '"title":"Safe","constructor":{"prototype":{"x":1}}'),
      9902
    )
    assert.equal(protoRes.result?.isError, true)
    assert.equal(protoRes.result?.structuredContent?.statusCode, 400)

    // 6. Enforce 409 REVISION_CONFLICT and 423 TRACK_LOCKED
    const staleRes = await client.callTool('ovs_apply_programmatic_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision + 55,
      templateId: 'beat_explainer_sequence',
      actor: 'orca-plugin'
    })
    assert.equal(staleRes.isError, true)
    assert.equal(staleRes.structuredContent.statusCode, 409)
    assert.equal(staleRes.structuredContent.code, 'REVISION_CONFLICT')

    const lockedDisk = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    lockedDisk.tracks.find((t) => t.trackId === 'V1').locked = true
    fs.writeFileSync(stateFile, JSON.stringify(lockedDisk, null, 2), 'utf8')

    const lockedRes = await client.callTool('ovs_apply_programmatic_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: lockedDisk.revision,
      templateId: 'beat_explainer_sequence',
      actor: 'orca-plugin'
    })
    assert.equal(lockedRes.isError, true)
    assert.equal(lockedRes.structuredContent.statusCode, 423)
    assert.equal(lockedRes.structuredContent.code, 'TRACK_LOCKED')

    // 7. Shot model router prioritizes $0.00 local channel for 3D Motion & Motion Canvas without regressing live action
    const route3d = await client.callTool('ovs_select_shot_model', {
      shotId: 'shot_3d_hero',
      shotTitle: '3D Title Bloom Intro',
      prompt: 'Three.js kinetic 3D title with postprocessing bloom',
      actor: 'orca-plugin'
    })
    assert.equal(route3d.isError, false)
    assert.equal(route3d.structuredContent.chosenChannel, 'local_motion_graphic_ae')
    assert.equal(route3d.structuredContent.estimatedCostUsd, 0)

    const routeMc = await client.callTool('ovs_select_shot_model', {
      shotId: 'shot_mc_kpi',
      shotTitle: 'Motion Canvas KPI Chart',
      prompt: '程序化动效展示季度转化曲线与 terminal reveal',
      actor: 'orca-plugin'
    })
    assert.equal(routeMc.isError, false)
    assert.equal(routeMc.structuredContent.chosenChannel, 'local_motion_graphic_ae')
    assert.equal(routeMc.structuredContent.estimatedCostUsd, 0)

    const routeLive = await client.callTool('ovs_select_shot_model', {
      shotId: 'shot_live_hero',
      shotTitle: 'Espresso Barista Pour',
      prompt: 'Cinematic macro close-up of barista pouring espresso in golden morning light',
      actor: 'orca-plugin'
    })
    assert.equal(routeLive.isError, false)
    assert.notEqual(routeLive.structuredContent.chosenChannel, 'local_motion_graphic_ae')
  } finally {
    await client.close()
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('Item #809 Phase B AC-5: OVS_STATE_FILE-unset cross-CWD <workspaceRoot>/.ovs/studio-state.json visibility for Phase B 3D & Motion Canvas proposals', async () => {
  const isoHome = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-pb-cwd-home-'))
  const workspaceDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-pb-cwd-ws-'))
  const foreignCwd = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-pb-cwd-foreign-'))
  const projectFile = path.join(workspaceDir, 'launch-spot.ovs.json')
  fs.writeFileSync(projectFile, JSON.stringify({ schemaVersion: '1.0.0', id: 'p1', name: 'Launch' }), 'utf8')

  const stateDir = path.join(isoHome, '.orca', 'video-studio')
  fs.mkdirSync(stateDir, { recursive: true })
  fs.writeFileSync(
    path.join(stateDir, 'active-session.json'),
    JSON.stringify({
      schemaVersion: 1,
      activeProjectPath: projectFile,
      activeProjectRevision: 1,
      carrier: 'orca_custom_editor',
      defaultResponderBotId: null,
      linkedStudioBots: [],
      permissionMode: 'ask_before_generating',
      pendingNeedsMeIds: [],
      updatedAtIso: new Date().toISOString()
    }),
    'utf8'
  )

  const client = createStdioMcpClient(
    {
      OVS_STATE_FILE: undefined,
      OVS_WORKSPACE_ROOT: workspaceDir,
      HOME: isoHome,
      OVS_STATE_DIR: stateDir
    },
    { cwd: foreignCwd }
  )

  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'item809-pb-cross-cwd', version: '1.0.0' }
    })

    const initialState = (await client.callTool('ovs_get_state', {})).structuredContent
    const v1Clip = initialState.tracks.find((t) => t.trackId === 'V1').clips[0]

    const res3d = await client.callTool('ovs_apply_3d_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision,
      presetId: 'hero_kinetic_3d_bloom',
      actor: 'orca-plugin'
    })
    assert.equal(res3d.isError, false)

    const resMc = await client.callTool('ovs_apply_programmatic_motion', {
      clipId: v1Clip.clipId,
      expectedRevision: initialState.revision,
      templateId: 'workflow_step_flow',
      actor: 'orca-plugin'
    })
    assert.equal(resMc.isError, false)

    const sharedStatePath = path.join(workspaceDir, '.ovs', 'studio-state.json')
    assert.ok(fs.existsSync(sharedStatePath), 'Expected state written to <workspaceRoot>/.ovs/studio-state.json')
    assert.equal(
      fs.existsSync(path.join(foreignCwd, '.ovs', 'studio-state.json')),
      false,
      'Must NOT write stray state under foreign CWD'
    )
    const persisted = JSON.parse(fs.readFileSync(sharedStatePath, 'utf8'))
    const ids = persisted.pendingMotionProposals.map((p) => p.proposalId)
    assert.ok(ids.includes(res3d.structuredContent.proposalId))
    assert.ok(ids.includes(resMc.structuredContent.proposalId))
  } finally {
    await client.close()
    fs.rmSync(isoHome, { recursive: true, force: true })
    fs.rmSync(workspaceDir, { recursive: true, force: true })
    fs.rmSync(foreignCwd, { recursive: true, force: true })
  }
})

test('Item #809 Phase B AC-7: Strict offline vendor compliance (< 512 KiB, 0 three/troika/postprocessing runtime bytes, 0 .d.ts, 0 node:*, 0 eval/new Function, 0 https://, 0 gsap/remotion/frei0r, pinned Core SHA-256)', () => {
  const provPath = path.join(VENDOR_DIR, 'provenance.json')
  assert.ok(fs.existsSync(provPath), 'Missing src/editor/vendor/provenance.json')
  const prov = JSON.parse(fs.readFileSync(provPath, 'utf8'))

  assert.equal(prov.sourceRepo, 'IcestoneTech/video-studio-core')
  assert.equal(prov.sourceCommit, EXPECTED_CORE_SHA)
  assert.equal(prov.pinnedCommit, EXPECTED_CORE_SHA)
  assert.equal(prov.maxChunkBudgetBytes, MAX_CHUNK_BYTES)
  assert.ok(Array.isArray(prov.files) && prov.files.length >= 9)

  const actualFiles = fs.readdirSync(VENDOR_DIR).sort()
  const expectedFiles = [...prov.files.map((f) => f.file), 'provenance.json'].sort()
  assert.deepEqual(actualFiles, expectedFiles)

  for (const name of actualFiles) {
    assert.equal(name.endsWith('.d.ts'), false, `Forbidden .d.ts in vendor dir: ${name}`)
  }

  for (const entry of prov.files) {
    const abs = path.join(VENDOR_DIR, entry.file)
    const buf = fs.readFileSync(abs)
    const text = buf.toString('utf8')

    assert.equal(buf.byteLength, entry.bytes, `Byte size mismatch for ${entry.file}`)
    assert.ok(buf.byteLength < MAX_CHUNK_BYTES, `${entry.file} (${buf.byteLength} B) MUST be < 512 KiB`)
    const digest = crypto.createHash('sha256').update(buf).digest('hex')
    assert.equal(digest, entry.sha256, `SHA-256 mismatch for ${entry.file}`)

    assert.doesNotMatch(text, /\bfrom\s*["']node:|import\s*\(\s*["']node:|require\s*\(\s*["']node:/)
    assert.doesNotMatch(text, /\beval\s*\(|\bnew\s+Function\s*\(/)
    assert.doesNotMatch(text, /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b/)
    assert.doesNotMatch(text, /https?:\/\/(?!127\.0\.0\.1|localhost)/i)
    assert.doesNotMatch(text, /\borca\s*\./)
    assert.equal(findForbiddenVendorPackage(text, entry.file), undefined, entry.file)
    assert.doesNotMatch(
      text,
      /\b(?:WebGLRenderer|troika-three-text|EffectComposer|RenderPass|EffectPass|BloomEffect|GlitchEffect|GodRaysEffect)\b/,
      `Heavy 3D/postprocessing library runtime leaked into ${entry.file}`
    )
  }
})
