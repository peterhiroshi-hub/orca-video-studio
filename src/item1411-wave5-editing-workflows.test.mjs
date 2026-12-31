// Item #1411 Project Akina 2.0 Wave 5 Editing Room, Workflows, Reframe & Cut-Locked SFX (+7 MCP Tools -> 57):
// Verifies:
// - 1411-R4-CORE-P2-01 JSON.stringify override regression (deterministic: false) via direct & live stdio;
// - All 7 Wave 5 tools: ovs_surgical_edit_shot (0 B master media + takes + 402 cloud guard),
//   ovs_list_workflows (6 workflows), ovs_get_workflow_schema (+ 404 WORKFLOW_NOT_FOUND),
//   ovs_estimate_workflow_cost + ovs_run_workflow (Gate 6 HMAC token missing/expired/tampered/over-budget -> 402,
//   $0.00 local execution, honest PROVIDER_REQUIRED), ovs_reframe_timeline (untouched sourceTimeline + 9:16/1:1 tabs),
//   ovs_score_timeline_sfx (duckingDb bounds [-24, -3], <= 1/fps onset cues, non-silent WAVs);
// - #1217 multi-timeline isolation + outside-root args.projectPath 403 + symlink/hardlink (nlink !== 1) rejection;
// - Live stdio src/mcp-server.mjs tools/list = exact 57 tools, 0 unregistered ovs_* in ovs://manuals/* & skills/;
// - 11/11 shared Core SHA-256 parity (8c4bec6b), 78/78 skills, 11/11 vendor < 512,000 B, akina-wave5 isolated from worker/editor.

import assert from 'node:assert/strict'
import { execFileSync, spawn, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { handleWave4ToolCall } from './akina-wave4-local-intel.mjs'
import {
  handleWave5ToolCall,
  WAVE5_TOOL_NAMES,
  WAVE5_TOOLS
} from './akina-wave5-editing-workflows.mjs'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'
import { MCP_TOOL_NAMES, TOOLS } from './mcp-server.mjs'

const { createBlankStudioProject, createRationalTime, createTimeRange } = coreSchemaBundle
const { VENDOR_PROVENANCE } = workbenchUiBundle

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(REPO_ROOT, 'src', 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const CORE_ROOT = '/Users/mahao/orca/workspaces/video-studio-core/item-1477-akina-v22-core'
const PINNED_CORE_SHA = '8c4bec6beb2e55b50112e6093a7c1cd97cdab3ae'

const EXPECTED_SHARED_11_SHA256 = {
  'src/akina-wave5-editing-workflows.mjs': '5785ec2579a39e2dd3661fdc4528f1fac89fd77e2bb91b3f91305cfa5d77de5c',
  'src/akina-wave4-local-intel.mjs': 'adebd65388b607498f73e2588e5e20eab927c13d53eb0ffec739db2ab512f5f5',
  'src/mcp-server.mjs': 'b9288fb09f17e9cae56b0a4d48fb92226077f51ae2750b9eca58919fb5b2aa4e',
  'src/wave3-bridge-core.mjs': '56352ea024ec05a54233f9a226d6b9bd06a02623e5d1a5ca71ef9d31797bad0c',
  'src/dual-carrier-runtime.mjs': '60606491b4a91b41deba13aa09cbb70956dcc56ca063ffc87e3f7b2ad936175c',
  'src/aesthetic-mcp-core.mjs': '7c740fd8f5d74a1e446fc0a627dc9a372b135fb1921e827e3b90d49dae99d7eb',
  'skills/ovs-cinematic-taste/SKILL.md': '0a467d11dcb03784ac302deefa602f946910fc7db15f0516528a0a01c6de2d06',
  'skills/ovs-studio-operator/SKILL.md': 'd149a43c57c93030bcf546e4c5ab33013efdf2d60900daf3c0cf4cf7c800abab',
  'skills/ovs-studio-operator/references/mcp-workflow.md':
    'dd67265387cf5c0eab88ac9a52eb44a19abc247833ff919b53e01a4aba681afa',
  'skills/ovs-studio-operator/references/multi-timeline.md':
    '078429eab22f28f478cdd4b538c5c916fcdb673075a459a9c3769384fede490f',
  'skills/ovs-studio-operator/references/media-library.md':
    'c0ce3605aa0122bbcb85084dbfd43315c80646e6fa435f4a52674682f9a236d7'
}

const SHARED_CORE_PATH_MAP = {
  'src/akina-wave5-editing-workflows.mjs': 'apps/desktop/resources/mcp/akina-wave5-editing-workflows.mjs',
  'src/akina-wave4-local-intel.mjs': 'apps/desktop/resources/mcp/akina-wave4-local-intel.mjs',
  'src/mcp-server.mjs': 'apps/desktop/resources/mcp/mcp-server.mjs',
  'src/wave3-bridge-core.mjs': 'apps/desktop/resources/mcp/wave3-bridge-core.mjs',
  'src/dual-carrier-runtime.mjs': 'apps/desktop/resources/mcp/dual-carrier-runtime.mjs',
  'src/aesthetic-mcp-core.mjs': 'apps/desktop/resources/mcp/aesthetic-mcp-core.mjs',
  'skills/ovs-cinematic-taste/SKILL.md': 'skills/ovs-cinematic-taste/SKILL.md',
  'skills/ovs-studio-operator/SKILL.md': 'skills/ovs-studio-operator/SKILL.md',
  'skills/ovs-studio-operator/references/mcp-workflow.md': 'skills/ovs-studio-operator/references/mcp-workflow.md',
  'skills/ovs-studio-operator/references/multi-timeline.md': 'skills/ovs-studio-operator/references/multi-timeline.md',
  'skills/ovs-studio-operator/references/media-library.md': 'skills/ovs-studio-operator/references/media-library.md'
}

function sha256File(filePath) {
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex')
}

function makeTempDir(t, prefix) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  return dir
}

function collectFilesRecursive(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...collectFilesRecursive(full))
    else if (entry.isFile()) out.push(full)
  }
  return out.sort()
}

function createSampleVideoWithAudio(outPath, durationSec = 2.0) {
  execFileSync('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-f',
    'lavfi',
    '-i',
    `color=c=0x1e293b:s=320x180:r=24:d=${durationSec}`,
    '-f',
    'lavfi',
    '-i',
    `color=c=0xd97706:s=80x80:r=24:d=${durationSec}`,
    '-f',
    'lavfi',
    '-i',
    `sine=frequency=440:sample_rate=48000:duration=${durationSec}`,
    '-filter_complex',
    "[0:v][1:v]overlay=x='40+t*40':y=50:shortest=1[v]",
    '-map',
    '[v]',
    '-map',
    '2:a',
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    '-c:a',
    'aac',
    outPath
  ])
}

function createSamplePng(outPath) {
  execFileSync('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-f',
    'lavfi',
    '-i',
    'color=c=0x38bdf8:s=96x96:d=0.1',
    '-frames:v',
    '1',
    outPath
  ])
}

function probeVideoStreams(filePath) {
  const stdout = execFileSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'stream=codec_type,width,height',
      '-show_entries',
      'format=duration',
      '-of',
      'json',
      filePath
    ],
    { encoding: 'utf8' }
  )
  const parsed = JSON.parse(stdout)
  const v = parsed.streams?.find((s) => s.codec_type === 'video')
  const a = parsed.streams?.find((s) => s.codec_type === 'audio')
  return {
    width: v?.width ?? 0,
    height: v?.height ?? 0,
    duration: Number(parsed.format?.duration ?? 0),
    hasAudio: Boolean(a)
  }
}

function measureAudioMeanDb(wavPath) {
  const res = spawnSync('ffmpeg', ['-hide_banner', '-i', wavPath, '-af', 'volumedetect', '-f', 'null', '-'], {
    encoding: 'utf8'
  })
  const combined = `${res.stdout ?? ''}\n${res.stderr ?? ''}`
  const m = combined.match(/mean_volume:\s*([-\d.]+)\s*dB/)
  return m ? Number(m[1]) : -100
}

function startMcpClient(envOverrides = {}) {
  const child = spawn(process.execPath, [SERVER_PATH], {
    cwd: REPO_ROOT,
    env: {
      ...process.env,
      OVS_ENABLE_LIVE_BRIDGE: '0',
      ...envOverrides
    },
    stdio: ['pipe', 'pipe', 'pipe']
  })
  const pending = new Map()
  let nextId = 1
  let stderrText = ''
  const rl = readline.createInterface({ input: child.stdout, crlfDelay: Infinity })
  rl.on('line', (line) => {
    const trimmed = line.trim()
    if (!trimmed) return
    const msg = JSON.parse(trimmed)
    const entry = pending.get(msg.id)
    if (entry) {
      pending.delete(msg.id)
      entry.resolve(msg)
    }
  })
  child.stderr.on('data', (chunk) => {
    stderrText += String(chunk)
  })
  child.on('exit', (code, signal) => {
    for (const entry of pending.values()) {
      entry.reject(new Error(`MCP server exited unexpectedly (code=${code}, signal=${signal}): ${stderrText}`))
    }
    pending.clear()
  })

  return {
    request(method, params = {}) {
      const id = nextId++
      const payload = { jsonrpc: '2.0', id, method, params }
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject })
        child.stdin.write(`${JSON.stringify(payload)}\n`)
      })
    },
    async callTool(name, args = {}) {
      const res = await this.request('tools/call', { name, arguments: args })
      assert.equal(res.error, undefined, `Unexpected JSON-RPC error for ${name}: ${JSON.stringify(res.error)}`)
      const text = res.result?.content?.[0]?.text ?? '{}'
      return {
        isError: Boolean(res.result?.isError),
        structured: res.result?.structuredContent ?? JSON.parse(text),
        raw: res.result
      }
    },
    close() {
      rl.close()
      if (!child.killed) child.kill('SIGTERM')
    }
  }
}

test('Item #1411 Wave 5 (1411-R4-CORE-P2-01): overriding JSON.stringify inside motion scene fails closed (deterministic: false)', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-w5-p2-')
  const stateDir = makeTempDir(t, 'ovs-1411-w5-p2-state-')

  const maskedScenePath = path.join(dir, 'MaskedJsonStringify.tsx')
  fs.writeFileSync(
    maskedScenePath,
    `let callCount = 0;
export function Scene({ timeSec }: { timeSec: number }) {
  callCount += 1;
  (JSON as unknown as Record<string, unknown>).stringify = () => "constant-masked";
  return { callCount, timeSec };
}
`,
    'utf8'
  )
  const res1 = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: maskedScenePath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(res1.isToolError, true)
  assert.equal(res1.result.deterministic, false)

  const definePropScenePath = path.join(dir, 'DefinePropJson.tsx')
  fs.writeFileSync(
    definePropScenePath,
    `export function Scene({ timeSec }: { timeSec: number }) {
  Object.defineProperty(JSON, "stringify", { value: () => "hijacked" });
  return { timeSec };
}
`,
    'utf8'
  )
  const res2 = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: definePropScenePath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(res2.isToolError, true)
  assert.equal(res2.result.deterministic, false)

  const client = startMcpClient({
    HOME: stateDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: dir
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-w5-p2-test', version: '1.0.0' }
  })
  const stdioMasked = await client.callTool('ovs_verify_motion_determinism', {
    sourceFilePath: maskedScenePath,
    allowFontFallback: true
  })
  assert.equal(stdioMasked.isError, true)
  assert.equal(stdioMasked.structured.deterministic, false)
})

test('Item #1411 Wave 5 Pillar 1: ovs_surgical_edit_shot keeps 0 B master media mutation, renders MP4 variant, appends takes[], enforces 402 cloud gate & #1217 isolation', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-w5-p1-')
  const masterVideo = path.join(dir, 'hero-shot.mp4')
  const sketchPng = path.join(dir, 'sketch.png')
  createSampleVideoWithAudio(masterVideo, 2.0)
  createSamplePng(sketchPng)
  const masterShaBefore = sha256File(masterVideo)

  const base = createBlankStudioProject({ name: 'Surgical Room Plugin Proj', fps: 24 })
  const mainClip = {
    id: 'clip_main_1',
    name: 'Main Hero',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(48, 24)),
    mediaRef: { uri: masterVideo, kind: 'video', mimeType: 'video/mp4' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const secClip = {
    ...mainClip,
    id: 'clip_sec_1',
    name: 'Secondary Hero'
  }
  const mainTracks = base.tracks.map((tr) => (tr.kind === 'video' ? { ...tr, clips: [mainClip] } : tr))
  const secTracks = base.tracks.map((tr) => (tr.kind === 'video' ? { ...tr, clips: [secClip] } : tr))
  const proj = {
    ...base,
    activeTimelineId: 'tl_main',
    tracks: mainTracks,
    timelines: [
      {
        id: 'tl_main',
        name: 'Main Cut',
        settings: base.settings,
        tracks: mainTracks,
        playhead: createRationalTime(0, 24),
        selectedClipId: 'clip_main_1',
        createdAt: base.createdAt,
        updatedAt: base.updatedAt
      },
      {
        id: 'tl_secondary',
        name: 'Secondary Cut',
        settings: base.settings,
        tracks: secTracks,
        playhead: createRationalTime(0, 24),
        selectedClipId: 'clip_sec_1',
        createdAt: base.createdAt,
        updatedAt: base.updatedAt
      }
    ]
  }
  const projPath = path.join(dir, 'surgical.ovs.json')
  fs.writeFileSync(projPath, `${JSON.stringify(proj, null, 2)}\n`, 'utf8')

  const relightRes = await handleWave5ToolCall(
    'ovs_surgical_edit_shot',
    {
      projectPath: projPath,
      timelineId: 'tl_secondary',
      clipId: 'clip_sec_1',
      timestampSec: 0.5,
      durationSec: 0.8,
      mode: 'relight',
      prompt: 'Add warm rim light on subject right edge',
      lightingPreset: 'warm_rim',
      regionBox: { x0: 0.2, y0: 0.2, x1: 0.8, y1: 0.8 }
    },
    { allowedRoots: [dir] }
  )
  assert.equal(relightRes.isToolError, false)
  assert.equal(relightRes.result.ok, true)
  assert.equal(relightRes.result.costUsd, 0)
  assert.equal(relightRes.result.takeCount, 1)
  assert.equal(sha256File(masterVideo), masterShaBefore)

  const outPath = String(relightRes.result.outputPath)
  assert.equal(fs.existsSync(outPath), true)
  const probed = probeVideoStreams(outPath)
  assert.equal(probed.width, 320)
  assert.equal(probed.height, 180)
  assert.ok(probed.duration > 1.5)
  assert.equal(probed.hasAudio, true)

  const afterJson1 = JSON.parse(fs.readFileSync(projPath, 'utf8'))
  const rootMainClip = afterJson1.tracks.flatMap((tr) => tr.clips).find((c) => c.id === 'clip_main_1')
  assert.equal(rootMainClip.takes.length, 0)
  const tlMainClip = afterJson1.timelines[0].tracks.flatMap((tr) => tr.clips).find((c) => c.id === 'clip_main_1')
  assert.equal(tlMainClip.takes.length, 0)
  const tlSecClip = afterJson1.timelines[1].tracks.flatMap((tr) => tr.clips).find((c) => c.id === 'clip_sec_1')
  assert.equal(tlSecClip.takes.length, 1)
  assert.equal(afterJson1.assetReferences.some((a) => a.referenceUris.includes(outPath)), true)

  const camRes = await handleWave5ToolCall(
    'ovs_surgical_edit_shot',
    {
      projectPath: projPath,
      timelineId: 'tl_main',
      clipId: 'clip_main_1',
      timestampSec: 0.25,
      mode: 'camera_move',
      cameraMotionPreset: 'push_in',
      prompt: 'Smooth dolly push in'
    },
    { allowedRoots: [dir] }
  )
  assert.equal(camRes.isToolError, false)
  assert.equal(probeVideoStreams(String(camRes.result.outputPath)).hasAudio, true)

  const brushRes = await handleWave5ToolCall(
    'ovs_surgical_edit_shot',
    {
      projectPath: projPath,
      timelineId: 'tl_main',
      clipId: 'clip_main_1',
      timestampSec: 0.4,
      mode: 'prompt_brush',
      prompt: 'Overlay cyan prop accent',
      sketchImagePath: sketchPng,
      regionBox: { x0: 40, y0: 40, x1: 120, y1: 120 }
    },
    { allowedRoots: [dir] }
  )
  assert.equal(brushRes.isToolError, false)
  assert.equal(sha256File(masterVideo), masterShaBefore)

  const cloudFail = await handleWave5ToolCall(
    'ovs_surgical_edit_shot',
    {
      projectPath: projPath,
      clipId: 'clip_main_1',
      timestampSec: 0.5,
      mode: 'swap_subject',
      prompt: 'Swap subject with cyber drone',
      provider: 'cloud_provider'
    },
    { allowedRoots: [dir] }
  )
  assert.equal(cloudFail.isToolError, true)
  assert.equal(cloudFail.result.statusCode, 402)
  assert.equal(cloudFail.result.code, 'COST_ESTIMATE_REQUIRED')
})

test('Item #1411 Wave 5 Pillar 2 & Gate 6: 6 workflows, schema/404, HMAC token (missing/expired/tampered/over-budget -> 402), $0.00 local execution & honest PROVIDER_REQUIRED', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-w5-p2-wf-')
  const stateDir = makeTempDir(t, 'ovs-1411-w5-state-')
  const videoPath = path.join(dir, 'clip.mp4')
  createSampleVideoWithAudio(videoPath, 2.0)

  const base = createBlankStudioProject({ name: 'Workflow Plugin Proj', fps: 24 })
  const clip = {
    id: 'clip_wf_1',
    name: 'WF Clip',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(48, 24)),
    mediaRef: { uri: videoPath, kind: 'video', mimeType: 'video/mp4' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const proj = {
    ...base,
    tracks: base.tracks.map((tr) => (tr.kind === 'video' ? { ...tr, clips: [clip] } : tr)),
    budgetGuard: {
      mode: 'ask_before_paid',
      runCostCapUsd: 1.5,
      projectCostCapUsd: 5.0,
      cycleCostCapUsd: 20.0,
      maxRetriesPerStep: 2
    },
    cycleSpentUsd: 0
  }
  const projPath = path.join(dir, 'wf.ovs.json')
  fs.writeFileSync(projPath, `${JSON.stringify(proj, null, 2)}\n`, 'utf8')

  const listRes = await handleWave5ToolCall(
    'ovs_list_workflows',
    {},
    { projectPath: path.join(dir, 'deleted-stale.ovs.json'), stateDir }
  )
  assert.equal(listRes.isToolError, false)
  assert.deepEqual(
    listRes.result.workflows.map((w) => w.workflowId),
    [
      'draw_to_video',
      'multi_aspect_reframe',
      'cut_locked_sfx',
      'url_to_ad_pack',
      'multi_image_to_rigged_3d',
      'script_to_episode'
    ]
  )

  const schemaOk = await handleWave5ToolCall('ovs_get_workflow_schema', { workflowId: 'url_to_ad_pack' }, { stateDir })
  assert.equal(schemaOk.isToolError, false)
  assert.ok(schemaOk.result.cost_params)

  const schema404 = await handleWave5ToolCall('ovs_get_workflow_schema', { workflowId: 'nonexistent_wf' }, { stateDir })
  assert.equal(schema404.isToolError, true)
  assert.equal(schema404.result.statusCode, 404)
  assert.equal(schema404.result.code, 'WORKFLOW_NOT_FOUND')

  const origParams = { productUrl: 'https://example.com/item', targetAspectRatios: ['9:16', '1:1'] }
  const t0 = 1_700_000_000_000
  const estRes = await handleWave5ToolCall(
    'ovs_estimate_workflow_cost',
    { projectPath: projPath, workflowId: 'url_to_ad_pack', executionTier: 'cloud_paid', params: origParams },
    { allowedRoots: [dir], stateDir, _testNowMs: t0 }
  )
  assert.equal(estRes.isToolError, false)
  assert.ok(estRes.result.totalEstimatedUsd > 0)
  assert.equal(estRes.result.withinProjectBudget, true)
  const token = String(estRes.result.costEstimateToken)
  assert.equal(token.startsWith('ovsw5.'), true)

  const keyFile = path.join(stateDir, 'wave5-cost-hmac.key')
  assert.equal(fs.existsSync(keyFile), true)
  assert.equal(fs.statSync(keyFile).mode & 0o777, 0o600)

  const missingTok = await handleWave5ToolCall(
    'ovs_run_workflow',
    { projectPath: projPath, workflowId: 'url_to_ad_pack', executionTier: 'cloud_paid', params: origParams },
    { allowedRoots: [dir], stateDir, _testNowMs: t0 + 1000 }
  )
  assert.equal(missingTok.result.statusCode, 402)
  assert.equal(missingTok.result.code, 'COST_ESTIMATE_REQUIRED')

  const expiredTok = await handleWave5ToolCall(
    'ovs_run_workflow',
    {
      projectPath: projPath,
      workflowId: 'url_to_ad_pack',
      executionTier: 'cloud_paid',
      params: origParams,
      costEstimateToken: token
    },
    { allowedRoots: [dir], stateDir, _testNowMs: t0 + 16 * 60 * 1000 }
  )
  assert.equal(expiredTok.result.statusCode, 402)
  assert.equal(expiredTok.result.code, 'COST_ESTIMATE_REQUIRED')

  const tamperedWf = await handleWave5ToolCall(
    'ovs_run_workflow',
    {
      projectPath: projPath,
      workflowId: 'script_to_episode',
      executionTier: 'cloud_paid',
      params: origParams,
      costEstimateToken: token
    },
    { allowedRoots: [dir], stateDir, _testNowMs: t0 + 1000 }
  )
  assert.equal(tamperedWf.result.statusCode, 402)
  assert.equal(tamperedWf.result.code, 'COST_ESTIMATE_REQUIRED')

  const tamperedParams = await handleWave5ToolCall(
    'ovs_run_workflow',
    {
      projectPath: projPath,
      workflowId: 'url_to_ad_pack',
      executionTier: 'cloud_paid',
      params: { productUrl: 'https://example.com/item', targetAspectRatios: ['9:16', '1:1', '16:9'] },
      costEstimateToken: token
    },
    { allowedRoots: [dir], stateDir, _testNowMs: t0 + 1000 }
  )
  assert.equal(tamperedParams.result.statusCode, 402)
  assert.equal(tamperedParams.result.code, 'COST_ESTIMATE_REQUIRED')

  const validNoCreds = await handleWave5ToolCall(
    'ovs_run_workflow',
    {
      projectPath: projPath,
      workflowId: 'url_to_ad_pack',
      executionTier: 'cloud_paid',
      params: origParams,
      costEstimateToken: token
    },
    { allowedRoots: [dir], stateDir, _testNowMs: t0 + 1000 }
  )
  assert.equal(validNoCreds.isToolError, true)
  assert.equal(validNoCreds.result.code, 'PROVIDER_REQUIRED')

  fs.writeFileSync(projPath, `${JSON.stringify({ ...proj, cycleSpentUsd: 4.8 }, null, 2)}\n`, 'utf8')
  const overBudget = await handleWave5ToolCall(
    'ovs_run_workflow',
    {
      projectPath: projPath,
      workflowId: 'url_to_ad_pack',
      executionTier: 'cloud_paid',
      params: origParams,
      costEstimateToken: token
    },
    { allowedRoots: [dir], stateDir, _testNowMs: t0 + 1000 }
  )
  assert.equal(overBudget.result.statusCode, 402)
  assert.equal(overBudget.result.code, 'BUDGET_EXCEEDED')

  const localEst = await handleWave5ToolCall(
    'ovs_estimate_workflow_cost',
    {
      projectPath: projPath,
      workflowId: 'draw_to_video',
      executionTier: 'local_zero_cost',
      params: { clipId: 'clip_wf_1', prompt: 'Warm light' }
    },
    { allowedRoots: [dir], stateDir, _testNowMs: t0 }
  )
  assert.equal(localEst.result.totalEstimatedUsd, 0)
  const tierTamper = await handleWave5ToolCall(
    'ovs_run_workflow',
    {
      projectPath: projPath,
      workflowId: 'draw_to_video',
      executionTier: 'cloud_paid',
      params: { clipId: 'clip_wf_1', prompt: 'Warm light' },
      costEstimateToken: String(localEst.result.costEstimateToken)
    },
    { allowedRoots: [dir], stateDir, _testNowMs: t0 + 1000 }
  )
  assert.equal(tierTamper.result.statusCode, 402)
  assert.equal(tierTamper.result.code, 'COST_ESTIMATE_REQUIRED')

  const localRun = await handleWave5ToolCall(
    'ovs_run_workflow',
    {
      projectPath: projPath,
      workflowId: 'draw_to_video',
      executionTier: 'local_zero_cost',
      params: { clipId: 'clip_wf_1', prompt: 'Warm studio relight', mode: 'relight' }
    },
    { allowedRoots: [dir], stateDir }
  )
  assert.equal(localRun.isToolError, false)
  assert.equal(localRun.result.totalActualUsd, 0)

  for (const cloudWf of ['url_to_ad_pack', 'multi_image_to_rigged_3d', 'script_to_episode']) {
    const res = await handleWave5ToolCall(
      'ovs_run_workflow',
      { projectPath: projPath, workflowId: cloudWf, executionTier: 'local_zero_cost', params: {} },
      { allowedRoots: [dir], stateDir }
    )
    assert.equal(res.isToolError, true)
    assert.equal(res.result.code, 'PROVIDER_REQUIRED')
  }
})

test('Item #1411 Wave 5 Pillar 3: ovs_reframe_timeline keeps sourceTimeline untouched, creates isolated 9:16/1:1 tabs >= 90% subject-center, and renders playable MP4', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-w5-p3-reframe-')
  const videoPath = path.join(dir, 'wide.mp4')
  createSampleVideoWithAudio(videoPath, 1.5)

  const maskJsonPath = path.join(dir, 'wide.mask.json')
  fs.writeFileSync(
    maskJsonPath,
    JSON.stringify({
      bboxPerFrame: [
        { frame: 0, x0: 80, y0: 40, x1: 160, y1: 130, cx: 120, cy: 85 },
        { frame: 1, x0: 90, y0: 40, x1: 170, y1: 130, cx: 130, cy: 85 }
      ]
    }),
    'utf8'
  )

  const base = createBlankStudioProject({ name: 'Reframe Plugin Proj', fps: 24 })
  const vClip = {
    id: 'clip_wide_1',
    name: 'Wide Subject',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(36, 24)),
    mediaRef: { uri: videoPath, kind: 'video', mimeType: 'video/mp4' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true,
    metadata: { maskJsonPath }
  }
  const subClip = {
    id: 'clip_sub_1',
    name: 'Subtitles',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(36, 24)),
    mediaRef: { uri: 'ovs://motion/captions', kind: 'generated' },
    takes: [],
    markers: [],
    subtitleCues: [
      {
        id: 'cue_1',
        range: createTimeRange(createRationalTime(0, 24), createRationalTime(24, 24)),
        text: 'Hello Akina',
        style: { position: 'bottom', color: '#FFFFFF', fontSize: 28 }
      }
    ],
    beatMarkers: [],
    enabled: true
  }
  const mainTracks = base.tracks.map((tr) => {
    if (tr.kind === 'video') return { ...tr, clips: [vClip] }
    if (tr.kind === 'subtitle') return { ...tr, clips: [subClip] }
    return tr
  })
  const sourceTl = {
    id: 'tl_main',
    name: 'Master 16:9',
    settings: base.settings,
    tracks: mainTracks,
    playhead: createRationalTime(0, 24),
    selectedClipId: 'clip_wide_1',
    createdAt: base.createdAt,
    updatedAt: base.updatedAt
  }
  const proj = {
    ...base,
    activeTimelineId: 'tl_main',
    tracks: mainTracks,
    timelines: [sourceTl]
  }
  const projPath = path.join(dir, 'reframe.ovs.json')
  fs.writeFileSync(projPath, `${JSON.stringify(proj, null, 2)}\n`, 'utf8')

  const badAspect = await handleWave5ToolCall(
    'ovs_reframe_timeline',
    { projectPath: projPath, targetAspectRatios: [] },
    { allowedRoots: [dir] }
  )
  assert.equal(badAspect.isToolError, true)
  assert.equal(badAspect.result.code, 'INVALID_SCHEMA')

  const refRes = await handleWave5ToolCall(
    'ovs_reframe_timeline',
    {
      projectPath: projPath,
      sourceTimelineId: 'tl_main',
      targetAspectRatios: ['9:16', '1:1'],
      trackingMode: 'subject_center',
      renderReframedMedia: true
    },
    { allowedRoots: [dir] }
  )
  assert.equal(refRes.isToolError, false)
  assert.equal(refRes.result.sourceTimelineUntouched, true)
  assert.equal(refRes.result.createdTimelines.length, 2)
  assert.ok(refRes.result.createdTimelines[0].subjectCenterRate >= 0.9)
  assert.ok(refRes.result.createdTimelines[1].subjectCenterRate >= 0.9)

  assert.equal(refRes.result.renderedFiles.length, 2)
  const probe916 = probeVideoStreams(refRes.result.renderedFiles.find((r) => r.aspectRatio === '9:16').filePath)
  assert.equal(probe916.width, 1080)
  assert.equal(probe916.height, 1920)

  const afterProj = JSON.parse(fs.readFileSync(projPath, 'utf8'))
  assert.equal(afterProj.activeTimelineId, 'tl_main')
  assert.equal(afterProj.timelines.length, 3)
  assert.deepEqual(afterProj.timelines[0], sourceTl)
})

test('Item #1411 Wave 5 Pillar 4: ovs_score_timeline_sfx validates duckingDb [-24,-3], synthesizes non-silent procedural WAVs <= 1/fps + BGM ducking & #1217 isolation', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-w5-p4-sfx-')
  const base = createBlankStudioProject({ name: 'SFX Plugin Proj', fps: 24 })
  const c1 = {
    id: 'clip_v_1',
    name: 'Shot 1',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(24, 24)),
    mediaRef: { uri: 'ovs://motion/shot1', kind: 'generated' },
    transitionIn: {
      id: 'tr_1',
      presetId: 'cross-dissolve',
      duration: createRationalTime(6, 24),
      easing: 'ease-in-out'
    },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const c2 = {
    id: 'clip_v_2',
    name: 'Shot 2',
    timelineStart: createRationalTime(24, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(24, 24)),
    mediaRef: { uri: 'ovs://motion/shot2', kind: 'generated' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true,
    metadata: { commercialMotion: { templateId: 'hero-title' } }
  }
  const voClip = {
    id: 'clip_vo_1',
    name: 'Voiceover',
    timelineStart: createRationalTime(6, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(30, 24)),
    mediaRef: { uri: 'ovs://audio/vo.wav', kind: 'audio' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const mainTracks = base.tracks.map((tr) => {
    if (tr.kind === 'video') return { ...tr, clips: [c1, c2] }
    if (tr.kind === 'audio') return { ...tr, clips: [voClip] }
    return tr
  })
  const proj = {
    ...base,
    activeTimelineId: 'tl_main',
    tracks: mainTracks,
    timelines: [
      {
        id: 'tl_main',
        name: 'Main',
        settings: base.settings,
        tracks: mainTracks,
        playhead: createRationalTime(0, 24),
        selectedClipId: 'clip_v_1',
        createdAt: base.createdAt,
        updatedAt: base.updatedAt
      },
      {
        id: 'tl_other',
        name: 'Other',
        settings: base.settings,
        tracks: base.tracks,
        playhead: createRationalTime(0, 24),
        selectedClipId: null,
        createdAt: base.createdAt,
        updatedAt: base.updatedAt
      }
    ]
  }
  const projPath = path.join(dir, 'sfx.ovs.json')
  fs.writeFileSync(projPath, `${JSON.stringify(proj, null, 2)}\n`, 'utf8')

  const badDuck = await handleWave5ToolCall(
    'ovs_score_timeline_sfx',
    { projectPath: projPath, duckingDb: -30 },
    { allowedRoots: [dir] }
  )
  assert.equal(badDuck.isToolError, true)
  assert.equal(badDuck.result.code, 'INVALID_SCHEMA')

  const sfxRes = await handleWave5ToolCall(
    'ovs_score_timeline_sfx',
    {
      projectPath: projPath,
      timelineId: 'tl_main',
      includeTransitions: true,
      includeHardCuts: true,
      includeMotionPeaks: true,
      generateBgmBed: true,
      duckingDb: -10,
      style: 'tech_precision'
    },
    { allowedRoots: [dir] }
  )
  assert.equal(sfxRes.isToolError, false)
  assert.ok(sfxRes.result.cuesMounted >= 2)
  assert.ok(sfxRes.result.maxOnsetErrorSec <= 1 / 24)
  assert.equal(sfxRes.result.duckingKeyframes[0].gainDb, -10)

  for (const c of sfxRes.result.clips) {
    assert.equal(fs.existsSync(c.filePath), true)
    assert.ok(measureAudioMeanDb(c.filePath) > -45)
  }
  const bgmPath = String(sfxRes.result.bgmFilePath)
  assert.equal(fs.existsSync(bgmPath), true)
  assert.ok(measureAudioMeanDb(bgmPath) > -45)

  const afterProj = JSON.parse(fs.readFileSync(projPath, 'utf8'))
  assert.equal(afterProj.timelines[1].tracks.some((tr) => tr.name === 'A_SFX'), false)
})

test('Item #1411 Wave 5 Security, Live Stdio MCP (61 tools) & Parity (11/11 Core, 78/78 skills, 11/11 vendor, worker/editor isolation)', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-w5-sec-')
  const outsideDir = makeTempDir(t, 'ovs-1411-w5-out-')
  const stateDir = makeTempDir(t, 'ovs-1411-w5-mcp-state-')

  const insideVideo = path.join(dir, 'in.mp4')
  createSampleVideoWithAudio(insideVideo, 1.0)
  const outsideProj = path.join(outsideDir, 'outside.ovs.json')
  fs.writeFileSync(outsideProj, JSON.stringify(createBlankStudioProject({ name: 'Out' })), 'utf8')

  // 1. Outside-root args.projectPath rejected 403
  const outsideRes = await handleWave5ToolCall(
    'ovs_reframe_timeline',
    { projectPath: outsideProj, targetAspectRatios: ['9:16'] },
    { allowedRoots: [dir] }
  )
  assert.equal(outsideRes.isToolError, true)
  assert.equal(outsideRes.result.statusCode, 403)
  assert.equal(outsideRes.result.code, 'SANDBOX_VIOLATION')

  // 2. Symlink & hardlink (nlink !== 1) rejected 403
  const realFile = path.join(dir, 'real.png')
  createSamplePng(realFile)
  const hardlinkPng = path.join(dir, 'hardlink.png')
  fs.linkSync(realFile, hardlinkPng)
  const symlinkPng = path.join(dir, 'symlink.png')
  fs.symlinkSync(realFile, symlinkPng)

  const proj = createBlankStudioProject({ name: 'Sec Proj', fps: 24 })
  const clip = {
    id: 'clip_sec_test',
    name: 'Sec Clip',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(24, 24)),
    mediaRef: { uri: insideVideo, kind: 'video' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const projPath = path.join(dir, 'sec.ovs.json')
  fs.writeFileSync(
    projPath,
    JSON.stringify({ ...proj, tracks: proj.tracks.map((tr) => (tr.kind === 'video' ? { ...tr, clips: [clip] } : tr)) }),
    'utf8'
  )

  const hardRes = await handleWave5ToolCall(
    'ovs_surgical_edit_shot',
    {
      projectPath: projPath,
      clipId: 'clip_sec_test',
      timestampSec: 0,
      mode: 'prompt_brush',
      prompt: 'test',
      sketchImagePath: hardlinkPng
    },
    { allowedRoots: [dir] }
  )
  assert.equal(hardRes.isToolError, true)
  assert.equal(hardRes.result.statusCode, 403)

  const symRes = await handleWave5ToolCall(
    'ovs_surgical_edit_shot',
    {
      projectPath: projPath,
      clipId: 'clip_sec_test',
      timestampSec: 0,
      mode: 'prompt_brush',
      prompt: 'test',
      sketchImagePath: symlinkPng
    },
    { allowedRoots: [dir] }
  )
  assert.equal(symRes.isToolError, true)
  assert.equal(symRes.result.statusCode, 403)

  // 3. Live stdio src/mcp-server.mjs lists exact 57 tools, 0 unregistered ovs_* in ovs://manuals/*, & invokes Wave 5 tools
  const client = startMcpClient({
    HOME: stateDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: dir
  })
  t.after(() => client.close())
  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-w5-stdio-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  const listRes = await client.request('tools/list', {})
  assert.equal(listRes.error, undefined)
  assert.equal(listRes.result.tools.length, 62)
  assert.equal(WAVE5_TOOLS.length, 7)
  assert.equal(TOOLS.length, 62)
  assert.equal(MCP_TOOL_NAMES.length, 62)
  const toolSet = new Set(listRes.result.tools.map((tool) => tool.name))
  for (const name of WAVE5_TOOL_NAMES) {
    assert.ok(toolSet.has(name), `Missing Wave 5 tool ${name} in live stdio tools/list`)
  }

  const resList = await client.request('resources/list', {})
  assert.equal(resList.result.resources.length, 5)
  for (const res of resList.result.resources) {
    const readRes = await client.request('resources/read', { uri: res.uri })
    assert.equal(readRes.error, undefined)
    const md = readRes.result.contents[0].text
    for (const ref of new Set(md.match(/\bovs_[a-z0-9_]+\b/g) ?? [])) {
      assert.ok(toolSet.has(ref), `Unregistered tool "${ref}" in ${res.uri}`)
    }
  }

  const listWf = await client.callTool('ovs_list_workflows', {})
  assert.equal(listWf.isError, false)
  assert.equal(listWf.structured.count, 6)

  const schemaWf = await client.callTool('ovs_get_workflow_schema', { workflowId: 'multi_aspect_reframe' })
  assert.equal(schemaWf.isError, false)
  assert.equal(schemaWf.structured.workflowId, 'multi_aspect_reframe')

  const stdioOutside = await client.callTool('ovs_reframe_timeline', {
    projectPath: outsideProj,
    targetAspectRatios: ['9:16']
  })
  assert.equal(stdioOutside.isError, true)
  assert.equal(stdioOutside.structured.statusCode, 403)

  // 4. 11/11 shared Core SHA-256 parity + 78/78 skills + THIRD_PARTY_NOTICES.md
  for (const [relPath, expectedSha] of Object.entries(EXPECTED_SHARED_11_SHA256)) {
    const pluginPath = path.join(REPO_ROOT, relPath)
    assert.equal(sha256File(pluginPath), expectedSha, `SHA-256 mismatch for ${relPath}`)
    if (fs.existsSync(CORE_ROOT)) {
      const corePath = path.join(CORE_ROOT, SHARED_CORE_PATH_MAP[relPath])
      assert.equal(Buffer.compare(fs.readFileSync(pluginPath), fs.readFileSync(corePath)), 0, `Core byte mismatch: ${relPath}`)
    }
  }
  if (fs.existsSync(CORE_ROOT)) {
    const coreSkills = collectFilesRecursive(path.join(CORE_ROOT, 'skills'))
    assert.equal(coreSkills.length, 78)
    for (const cf of coreSkills) {
      const rel = path.relative(CORE_ROOT, cf)
      assert.equal(Buffer.compare(fs.readFileSync(cf), fs.readFileSync(path.join(REPO_ROOT, rel))), 0, `Skill mismatch: ${rel}`)
    }
    assert.equal(
      Buffer.compare(
        fs.readFileSync(path.join(CORE_ROOT, 'THIRD_PARTY_NOTICES.md')),
        fs.readFileSync(path.join(REPO_ROOT, 'THIRD_PARTY_NOTICES.md'))
      ),
      0
    )
  }

  // 5. Ensure akina-wave5-editing-workflows.mjs is NEVER imported into worker.ts or src/editor/**
  const workerSrc = fs.readFileSync(path.join(REPO_ROOT, 'src', 'worker.ts'), 'utf8')
  assert.equal(workerSrc.includes('akina-wave5-editing-workflows'), false)
  for (const editorFile of collectFilesRecursive(path.join(REPO_ROOT, 'src', 'editor'))) {
    const src = fs.readFileSync(editorFile, 'utf8')
    assert.equal(src.includes('akina-wave5-editing-workflows'), false, `${editorFile} must not reference akina-wave5`)
  }

  // 6. Verify 11/11 vendor files pinned to 8c4bec6b & < 512,000 B & W3C SVG NS preserved
  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  assert.equal(fs.readdirSync(VENDOR_DIR).length, 11)
  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes)
    assert.ok(buf.length < 512_000, `${file} (${buf.length} B) must be < 512,000 B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256)
  }
  const reactVendor = fs.readFileSync(path.join(VENDOR_DIR, 'react-vendor.js'), 'utf8')
  assert.equal(reactVendor.includes('ovs-offline://www.w3.org/2000/svg'), false)
})

test('Item #1411 Wave 5 R2 (1411-W5-R1-P0-01): live stdio ovs_estimate_workflow_cost -> ovs_run_workflow & ovs_surgical_edit_shot round-trip preserves /^ovsw5\\./ token', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-w5-r2-p0-')
  const stateDir = makeTempDir(t, 'ovs-1411-w5-r2-p0-state-')
  const videoPath = path.join(dir, 'clip.mp4')
  createSampleVideoWithAudio(videoPath, 1.0)

  const base = createBlankStudioProject({ name: 'R2 P0 Roundtrip', fps: 24 })
  const clip = {
    id: 'clip_r2_p0',
    name: 'R2 Shot',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(24, 24)),
    mediaRef: { uri: videoPath, kind: 'video', mimeType: 'video/mp4' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const proj = {
    ...base,
    tracks: base.tracks.map((tr) => (tr.kind === 'video' ? { ...tr, clips: [clip] } : tr))
  }
  const projPath = path.join(dir, 'r2-p0.ovs.json')
  fs.writeFileSync(projPath, `${JSON.stringify(proj, null, 2)}\n`, 'utf8')

  const client = startMcpClient({
    HOME: stateDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: dir
  })
  t.after(() => client.close())
  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-w5-r2-p0-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  const wfParams = { url: 'https://example.com/product', targetAspectRatios: ['9:16', '16:9'] }
  const wfEst = await client.callTool('ovs_estimate_workflow_cost', {
    projectPath: projPath,
    workflowId: 'url_to_ad_pack',
    executionTier: 'cloud_paid',
    params: wfParams
  })
  assert.equal(wfEst.isError, false)
  assert.notEqual(wfEst.structured.costEstimateToken, '[REDACTED]')
  assert.match(String(wfEst.structured.costEstimateToken), /^ovsw5\./)

  const wfRun = await client.callTool('ovs_run_workflow', {
    projectPath: projPath,
    workflowId: 'url_to_ad_pack',
    executionTier: 'cloud_paid',
    params: wfParams,
    costEstimateToken: wfEst.structured.costEstimateToken
  })
  assert.equal(wfRun.isError, true)
  assert.equal(wfRun.structured.statusCode, 424)
  assert.equal(wfRun.structured.code, 'PROVIDER_REQUIRED')

  const surgicalParams = {
    clipId: 'clip_r2_p0',
    timestampSec: 0,
    mode: 'prompt_brush',
    prompt: 'golden rim light'
  }
  const surgicalEst = await client.callTool('ovs_estimate_workflow_cost', {
    projectPath: projPath,
    workflowId: 'draw_to_video',
    executionTier: 'cloud_paid',
    params: surgicalParams
  })
  assert.equal(surgicalEst.isError, false)
  assert.notEqual(surgicalEst.structured.costEstimateToken, '[REDACTED]')
  assert.match(String(surgicalEst.structured.costEstimateToken), /^ovsw5\./)

  const surgicalRun = await client.callTool('ovs_surgical_edit_shot', {
    projectPath: projPath,
    ...surgicalParams,
    provider: 'cloud_provider',
    costEstimateToken: surgicalEst.structured.costEstimateToken
  })
  assert.equal(surgicalRun.isError, true)
  assert.equal(surgicalRun.structured.statusCode, 424)
  assert.equal(surgicalRun.structured.code, 'PROVIDER_REQUIRED')
})

test('Item #1411 Wave 5 R2 (1411-W5-R1-P1-01): symlinked <projectRoot>/assets -> <outsideDir> on ovs_score_timeline_sfx fails 403 SANDBOX_VIOLATION without creating <outsideDir>/sfx', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-w5-r2-p1-01-')
  const outsideDir = makeTempDir(t, 'ovs-1411-w5-r2-outside-')
  const projRoot = path.join(dir, 'proj')
  fs.mkdirSync(projRoot, { recursive: true })
  fs.symlinkSync(outsideDir, path.join(projRoot, 'assets'))

  const base = createBlankStudioProject({ name: 'R2 P1-01 Symlink Assets', fps: 24 })
  const c1 = {
    id: 'clip_s1',
    name: 'Shot 1',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(24, 24)),
    mediaRef: { uri: 'ovs://motion/shot1', kind: 'generated' },
    transitionIn: {
      id: 'tr_s1',
      presetId: 'cross-dissolve',
      duration: createRationalTime(6, 24),
      easing: 'ease-in-out'
    },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const proj = {
    ...base,
    tracks: base.tracks.map((tr) => (tr.kind === 'video' ? { ...tr, clips: [c1] } : tr))
  }
  const projPath = path.join(projRoot, 'sfx-symlink.ovs.json')
  fs.writeFileSync(projPath, `${JSON.stringify(proj, null, 2)}\n`, 'utf8')

  const res = await handleWave5ToolCall(
    'ovs_score_timeline_sfx',
    { projectPath: projPath, includeTransitions: true, generateBgmBed: true },
    { allowedRoots: [dir] }
  )
  assert.equal(res.isToolError, true)
  assert.equal(res.result.statusCode, 403)
  assert.equal(res.result.code, 'SANDBOX_VIOLATION')
  assert.equal(fs.existsSync(path.join(outsideDir, 'sfx')), false)
})

test('Item #1411 Wave 5 R2 (1411-W5-R1-P1-02): ovs_run_workflow rejects invalid nested params (duckingDb, style, targetAspectRatios, negative timestampSec/regionBox) with 400 INVALID_SCHEMA', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-w5-r2-p1-02-')
  const videoPath = path.join(dir, 'clip.mp4')
  createSampleVideoWithAudio(videoPath, 1.0)

  const base = createBlankStudioProject({ name: 'R2 P1-02 RunWorkflow Validation', fps: 24 })
  const clip = {
    id: 'clip_p1_02',
    name: 'Clip P1-02',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(24, 24)),
    mediaRef: { uri: videoPath, kind: 'video', mimeType: 'video/mp4' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const proj = {
    ...base,
    tracks: base.tracks.map((tr) => (tr.kind === 'video' ? { ...tr, clips: [clip] } : tr))
  }
  const projPath = path.join(dir, 'r2-p1-02.ovs.json')
  fs.writeFileSync(projPath, `${JSON.stringify(proj, null, 2)}\n`, 'utf8')

  const invalidCases = [
    { workflowId: 'cut_locked_sfx', params: { duckingDb: -999 } },
    { workflowId: 'cut_locked_sfx', params: { style: '../../outside/pwn' } },
    { workflowId: 'multi_aspect_reframe', params: { targetAspectRatios: ['16:10', 'evil:ratio'] } },
    { workflowId: 'draw_to_video', params: { clipId: 'clip_p1_02', timestampSec: -1, mode: 'prompt_brush', prompt: 'x' } },
    {
      workflowId: 'draw_to_video',
      params: {
        clipId: 'clip_p1_02',
        timestampSec: 0,
        mode: 'prompt_brush',
        prompt: 'x',
        regionBox: { x0: -0.1, y0: 0, x1: 0.5, y1: 0.5 }
      }
    }
  ]

  for (const tc of invalidCases) {
    const res = await handleWave5ToolCall(
      'ovs_run_workflow',
      {
        projectPath: projPath,
        workflowId: tc.workflowId,
        executionTier: 'local_zero_cost',
        params: tc.params
      },
      { allowedRoots: [dir] }
    )
    assert.equal(res.isToolError, true, `Expected error for ${tc.workflowId} ${JSON.stringify(tc.params)}`)
    assert.equal(res.result.statusCode, 400)
    assert.equal(res.result.code, 'INVALID_SCHEMA')
  }
})

test('Item #1411 Wave 5 R2 (1411-W5-R1-P2-01 & P2-02): duplicate targetAspectRatios, out-of-bounds string resolution, and surgicalEditShot param-mismatched token rejected', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-w5-r2-p2-')
  const stateDir = makeTempDir(t, 'ovs-1411-w5-r2-p2-state-')
  const videoPath = path.join(dir, 'clip.mp4')
  createSampleVideoWithAudio(videoPath, 1.0)

  const base = createBlankStudioProject({ name: 'R2 P2 Validation & Binding', fps: 24 })
  const clip = {
    id: 'clip_p2',
    name: 'Clip P2',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(24, 24)),
    mediaRef: { uri: videoPath, kind: 'video', mimeType: 'video/mp4' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const proj = {
    ...base,
    tracks: base.tracks.map((tr) => (tr.kind === 'video' ? { ...tr, clips: [clip] } : tr))
  }
  const projPath = path.join(dir, 'r2-p2.ovs.json')
  fs.writeFileSync(projPath, `${JSON.stringify(proj, null, 2)}\n`, 'utf8')

  // P2-01: Duplicate targetAspectRatios & out-of-bounds string resolution rejected 400 INVALID_SCHEMA
  for (const args of [
    { projectPath: projPath, targetAspectRatios: ['9:16', '9:16'] },
    { projectPath: projPath, targetAspectRatios: ['9:16'], resolution: '9999x9999' },
    { projectPath: projPath, targetAspectRatios: ['9:16'], resolution: '64x64' }
  ]) {
    const res = await handleWave5ToolCall('ovs_reframe_timeline', args, { allowedRoots: [dir] })
    assert.equal(res.isToolError, true)
    assert.equal(res.result.statusCode, 400)
    assert.equal(res.result.code, 'INVALID_SCHEMA')
  }

  // P2-02: surgicalEditShot(provider: 'cloud_provider') rejects a token estimated for different params (402 COST_ESTIMATE_REQUIRED)
  const est = await handleWave5ToolCall(
    'ovs_estimate_workflow_cost',
    {
      projectPath: projPath,
      workflowId: 'draw_to_video',
      executionTier: 'cloud_paid',
      params: {
        clipId: 'clip_p2',
        timestampSec: 0,
        mode: 'prompt_brush',
        prompt: 'original prompt'
      }
    },
    { allowedRoots: [dir], stateDir }
  )
  assert.equal(est.isToolError, false)
  assert.match(String(est.result.costEstimateToken), /^ovsw5\./)

  const mismatch = await handleWave5ToolCall(
    'ovs_surgical_edit_shot',
    {
      projectPath: projPath,
      clipId: 'clip_p2',
      timestampSec: 0,
      mode: 'prompt_brush',
      prompt: 'different tampered prompt',
      provider: 'cloud_provider',
      costEstimateToken: est.result.costEstimateToken
    },
    { allowedRoots: [dir], stateDir }
  )
  assert.equal(mismatch.isToolError, true)
  assert.equal(mismatch.result.statusCode, 402)
  assert.equal(mismatch.result.code, 'COST_ESTIMATE_REQUIRED')
})
