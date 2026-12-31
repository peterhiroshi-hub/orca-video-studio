// Item #1411 Project Akina 2.0 Wave 4 Local Intel (+9 MCP Tools -> 50) & Parity Suite:
// Verifies all 9 Wave 4 tools via BOTH direct `src/akina-wave4-local-intel.mjs` AND live stdio `src/mcp-server.mjs`:
// - Pillar 1: ovs_analyze_audio_waveform, ovs_cut_dead_air (1.0x playbackRate, >=90% dead air removed, S1 captions),
//             ovs_transcribe_word_timestamps (monotonic .words.json sidecar, overlap rejection, mock mlx_whisper, honest ENGINE_UNAVAILABLE)
// - Pillar 2: ovs_decompose_image_layers (2..9 RGBA PNGs, <2/>9 400 INVALID_SCHEMA), ovs_track_object_mask (.mask.json + selector bounds)
// - Pillar 3 & Gate 6: ovs_outline_motion_scene, ovs_patch_motion_element (<50ms surgical patch + syntax rollback),
//                      ovs_verify_motion_determinism (Math.random() & mutable counter 100% catch, FONT_MISSING vs allowFontFallback)
// - Pillar 4 & Security: ovs_doctor (<3s, $0.00), symlink/hardlink/FIFO/traversal/proto-pollution/workspace-local binary rejection
// - Parity & Isolation: 50 live tools, 0 unregistered ovs_* in manuals/skills, akina-wave4-local-intel.mjs NOT in worker.ts or src/editor/**

import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  decodePngRgba,
  encodeRgbaPng,
  findTrustedExecutable,
  handleWave4ToolCall,
  WAVE4_TOOL_NAMES,
  WAVE4_TOOLS
} from './akina-wave4-local-intel.mjs'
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
const PINNED_CORE_SHA = '3181c2fd6df22a1ea0cf92929156ab5f5e793ac1'

const EXPECTED_SHARED_9_SHA256 = {
  'src/akina-wave4-local-intel.mjs': 'adebd65388b607498f73e2588e5e20eab927c13d53eb0ffec739db2ab512f5f5',
  'src/mcp-server.mjs': '770b72ffc251271382a6a2da91320d07bda993d97070dbfd1fafab06e8c0d6ca',
  'src/wave3-bridge-core.mjs': '6fa31154adba80b72db26b68ca12c243a79849120cbd3dcb82c7a94ebbbdcdd0',
  'src/dual-carrier-runtime.mjs': '60606491b4a91b41deba13aa09cbb70956dcc56ca063ffc87e3f7b2ad936175c',
  'src/aesthetic-mcp-core.mjs': '7c740fd8f5d74a1e446fc0a627dc9a372b135fb1921e827e3b90d49dae99d7eb',
  'skills/ovs-cinematic-taste/SKILL.md': '0a467d11dcb03784ac302deefa602f946910fc7db15f0516528a0a01c6de2d06',
  'skills/ovs-studio-operator/SKILL.md': 'd149a43c57c93030bcf546e4c5ab33013efdf2d60900daf3c0cf4cf7c800abab',
  'skills/ovs-studio-operator/references/mcp-workflow.md':
    'dd67265387cf5c0eab88ac9a52eb44a19abc247833ff919b53e01a4aba681afa',
  'skills/ovs-studio-operator/references/media-library.md':
    'c0ce3605aa0122bbcb85084dbfd43315c80646e6fa435f4a52674682f9a236d7'
}

const SHARED_CORE_PATH_MAP = {
  'src/akina-wave4-local-intel.mjs': 'apps/desktop/resources/mcp/akina-wave4-local-intel.mjs',
  'src/mcp-server.mjs': 'apps/desktop/resources/mcp/mcp-server.mjs',
  'src/wave3-bridge-core.mjs': 'apps/desktop/resources/mcp/wave3-bridge-core.mjs',
  'src/dual-carrier-runtime.mjs': 'apps/desktop/resources/mcp/dual-carrier-runtime.mjs',
  'src/aesthetic-mcp-core.mjs': 'apps/desktop/resources/mcp/aesthetic-mcp-core.mjs',
  'skills/ovs-cinematic-taste/SKILL.md': 'skills/ovs-cinematic-taste/SKILL.md',
  'skills/ovs-studio-operator/SKILL.md': 'skills/ovs-studio-operator/SKILL.md',
  'skills/ovs-studio-operator/references/mcp-workflow.md': 'skills/ovs-studio-operator/references/mcp-workflow.md',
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

function createSilenceGappedWav(outPath) {
  // 1.5s 440Hz tone + 2.0s silence + 1.5s 520Hz tone = 5.0s total
  execFileSync('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-f',
    'lavfi',
    '-i',
    'sine=frequency=440:sample_rate=48000:duration=1.5',
    '-f',
    'lavfi',
    '-i',
    'anullsrc=r=48000:cl=mono:d=2.0',
    '-f',
    'lavfi',
    '-i',
    'sine=frequency=520:sample_rate=48000:duration=1.5',
    '-filter_complex',
    '[0:a][1:a][2:a]concat=n=3:v=0:a=1',
    '-c:a',
    'pcm_s16le',
    outPath
  ])
}

function createMovingBoxMp4(outPath) {
  execFileSync('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-f',
    'lavfi',
    '-i',
    'color=c=0x141416:s=160x90:r=24:d=1.2',
    '-vf',
    "drawbox=x='20+t*40':y=20:w=40:h=40:color=0xd97706:t=fill",
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    outPath
  ])
}

function writeProjectFile(projectDir, extra = {}) {
  const proj = createBlankStudioProject({ name: 'Wave 4 Plugin Test Project', fps: 24 })
  const merged = { ...proj, ...extra }
  const projPath = path.join(projectDir, 'project.ovs.json')
  fs.writeFileSync(projPath, `${JSON.stringify(merged, null, 2)}\n`, 'utf8')
  return projPath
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

test('Item #1411 Pillar 1: ovs_analyze_audio_waveform & ovs_cut_dead_air remove >=90% dead air at 1.0x playbackRate + S1 captions', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-p1-')
  const wavPath = path.join(dir, 'speech-with-gap.wav')
  createSilenceGappedWav(wavPath)

  const analysisRes = await handleWave4ToolCall(
    'ovs_analyze_audio_waveform',
    { mediaPath: wavPath, silenceDb: -38, minSilenceDurationSec: 0.35, bucketCount: 60 },
    { workspaceRoot: dir }
  )
  assert.equal(analysisRes.isToolError, false)
  const analysis = analysisRes.result
  assert.equal(analysis.ok, true)
  assert.ok(analysis.durationSec > 4.8)
  assert.equal(analysis.envelopeBuckets.length, 60)
  assert.ok(analysis.silentIntervals.length >= 1)
  assert.ok(analysis.silentIntervals.some((s) => s.durationSec >= 1.5))
  assert.ok(analysis.speechIntervals.length >= 2)
  assert.ok(analysis.cutPointSuggestionsSec.length >= 2)

  // Bounds schema rejection
  const badBucket = await handleWave4ToolCall(
    'ovs_analyze_audio_waveform',
    { mediaPath: wavPath, bucketCount: 10 },
    { workspaceRoot: dir }
  )
  assert.equal(badBucket.isToolError, true)
  assert.equal(badBucket.result.code, 'INVALID_SCHEMA')

  // Mount clip into .ovs.json & run ovs_cut_dead_air
  const baseProj = createBlankStudioProject({ name: 'Dead Air Cut Test', fps: 24 })
  const audioClip = {
    id: 'clip_voice_1',
    name: 'Voiceover',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(120, 24)),
    mediaRef: { uri: wavPath, kind: 'audio', mimeType: 'audio/wav' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const nextTracks = baseProj.tracks.map((tr) => (tr.kind === 'audio' ? { ...tr, clips: [audioClip] } : tr))
  const projPath = writeProjectFile(dir, {
    tracks: nextTracks,
    timelines: [
      {
        id: 'tl_main',
        name: '主时间轴',
        settings: baseProj.settings,
        tracks: nextTracks,
        playhead: baseProj.playhead,
        selectedClipId: 'clip_voice_1',
        createdAt: baseProj.createdAt,
        updatedAt: baseProj.updatedAt
      }
    ],
    activeTimelineId: 'tl_main',
    selectedClipId: 'clip_voice_1'
  })

  const events = []
  const cutRes = await handleWave4ToolCall(
    'ovs_cut_dead_air',
    {
      projectPath: projPath,
      clipId: 'clip_voice_1',
      attachWordCaptions: true,
      words: [
        { word: 'Hello', startSec: 0.1, endSec: 0.6 },
        { word: 'Akina', startSec: 0.65, endSec: 1.2 },
        { word: 'Studio', startSec: 3.7, endSec: 4.5 }
      ]
    },
    {
      workspaceRoot: dir,
      projectPath: projPath,
      emitEvent: (ev) => events.push(ev)
    }
  )

  assert.equal(cutRes.isToolError, false)
  assert.equal(cutRes.result.ok, true)
  assert.equal(cutRes.result.playbackRate, 1.0)
  assert.ok(cutRes.result.removalRatio >= 0.9, `Expected >=0.9 removalRatio, got ${cutRes.result.removalRatio}`)
  assert.ok(cutRes.result.resultingClipIds.length >= 2)
  assert.ok(cutRes.result.attachedCaptionCount >= 2)
  assert.ok(events.length >= 2)

  const saved = JSON.parse(fs.readFileSync(projPath, 'utf8'))
  const audioTrack = saved.tracks.find((tr) => tr.kind === 'audio')
  assert.ok(audioTrack.clips.length >= 2)
  for (const c of audioTrack.clips) {
    assert.equal(c.metadata?.playbackRate, 1.0)
  }
  assert.ok(audioTrack.clips[1].timelineStart.value < 48)
  assert.equal(saved.timelines[0].tracks.find((tr) => tr.kind === 'audio').clips.length, audioTrack.clips.length)
  const subTrack = saved.tracks.find((tr) => tr.kind === 'subtitle')
  assert.ok(subTrack.clips.length >= 1)
  assert.ok(subTrack.clips[0].subtitleCues.length >= 2)
})

test('Item #1411 Pillar 1: ovs_transcribe_word_timestamps validates monotonic .words.json sidecar, rejects overlaps/hardlinks, supports mock mlx_whisper, and returns ENGINE_UNAVAILABLE when absent', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-transcribe-')
  const wavPath = path.join(dir, 'clip.wav')
  createSilenceGappedWav(wavPath)

  // 1. Honest ENGINE_UNAVAILABLE when no whisper/sidecar exists
  const origPath = process.env.PATH
  process.env.PATH = '/usr/bin:/bin'
  try {
    const unavail = await handleWave4ToolCall(
      'ovs_transcribe_word_timestamps',
      { mediaPath: wavPath },
      { workspaceRoot: dir }
    )
    assert.equal(unavail.isToolError, true)
    assert.equal(unavail.result.code, 'ENGINE_UNAVAILABLE')
    assert.ok(Array.isArray(unavail.result.installHints))
    assert.equal(unavail.result.words, undefined)
  } finally {
    process.env.PATH = origPath
  }

  // 2. Monotonic .words.json sidecar
  const sidecarPath = `${wavPath}.words.json`
  fs.writeFileSync(
    sidecarPath,
    JSON.stringify({
      language: 'en',
      words: [
        { word: 'Akina', startSec: 0.1, endSec: 0.5, confidence: 0.99 },
        { word: 'Wave', startSec: 0.5, endSec: 0.9, confidence: 0.97 },
        { word: 'Four', startSec: 1.0, endSec: 1.4, confidence: 0.98 }
      ]
    }),
    'utf8'
  )
  const okRes = await handleWave4ToolCall(
    'ovs_transcribe_word_timestamps',
    { mediaPath: wavPath },
    { workspaceRoot: dir }
  )
  assert.equal(okRes.isToolError, false)
  assert.equal(okRes.result.engineUsed, 'words_json_sidecar')
  assert.equal(okRes.result.words.length, 3)

  // 3. Non-monotonic overlapping sidecar rejected
  fs.writeFileSync(
    sidecarPath,
    JSON.stringify({
      words: [
        { word: 'One', startSec: 0.5, endSec: 1.2 },
        { word: 'Two', startSec: 1.0, endSec: 1.5 }
      ]
    }),
    'utf8'
  )
  const overlapRes = await handleWave4ToolCall(
    'ovs_transcribe_word_timestamps',
    { mediaPath: wavPath },
    { workspaceRoot: dir }
  )
  assert.equal(overlapRes.isToolError, true)
  assert.equal(overlapRes.result.code, 'INVALID_TRANSCRIPT_TIMESTAMPS')

  // 4. Hardlink sidecar rejected
  const hardWav = path.join(dir, 'hard.wav')
  fs.copyFileSync(wavPath, hardWav)
  fs.linkSync(sidecarPath, `${hardWav}.words.json`)
  const hardRes = await handleWave4ToolCall(
    'ovs_transcribe_word_timestamps',
    { mediaPath: hardWav },
    { workspaceRoot: dir }
  )
  assert.equal(hardRes.isToolError, true)
  assert.equal(hardRes.result.code, 'SANDBOX_VIOLATION')

  // 5. Mock mlx_whisper Tier 1 via internal non-MCP test DI option (portable even under HOME=/private/tmp/...)
  const binDir = makeTempDir(t, 'ovs-1411-mlx-bin-')
  const voiceWav = path.join(dir, 'voice.wav')
  fs.copyFileSync(wavPath, voiceWav)
  const mockMlx = path.join(binDir, 'mlx_whisper')
  fs.writeFileSync(
    mockMlx,
    `#!${process.execPath}
const fs = require("node:fs");
const path = require("node:path");
const args = process.argv.slice(2);
const outDir = args[args.indexOf("--output-dir") + 1];
const stem = path.basename(args[0], path.extname(args[0]));
fs.writeFileSync(path.join(outDir, stem + ".json"), JSON.stringify({
  language: "en",
  segments: [{ words: [{ word: "Mock", start: 0.1, end: 0.4 }, { word: "Tier1", start: 0.5, end: 0.9 }] }]
}));
`,
    { mode: 0o755 }
  )
  const tier1Res = await handleWave4ToolCall(
    'ovs_transcribe_word_timestamps',
    { mediaPath: voiceWav },
    { workspaceRoot: dir, _testMlxWhisperBin: mockMlx }
  )
  assert.equal(tier1Res.isToolError, false)
  assert.equal(tier1Res.result.engineUsed, 'mlx_whisper')
  assert.deepEqual(
    tier1Res.result.words.map((w) => w.word),
    ['Mock', 'Tier1']
  )
})

test('Item #1411 Pillar 2: ovs_decompose_image_layers (2..9 RGBA PNGs + <2/>9 400 INVALID_SCHEMA) & ovs_track_object_mask (.mask.json + selector bounds)', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-p2-')
  const projPath = writeProjectFile(dir)

  const width = 32
  const height = 24
  const rgba = Buffer.alloc(width * height * 4)
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4
      const isHero = x >= 10 && x < 22 && y >= 6 && y < 18
      rgba[i] = isHero ? 240 : 20
      rgba[i + 1] = isHero ? 120 : 24
      rgba[i + 2] = isHero ? 20 : 30
      rgba[i + 3] = 255
    }
  }
  const imagePath = path.join(dir, 'hero-frame.png')
  fs.writeFileSync(imagePath, encodeRgbaPng(width, height, rgba))

  for (const badCount of [1, 10, 3.5, '3']) {
    const badRes = await handleWave4ToolCall(
      'ovs_decompose_image_layers',
      { imagePath, projectPath: projPath, layerCount: badCount },
      { workspaceRoot: dir, projectPath: projPath }
    )
    assert.equal(badRes.isToolError, true)
    assert.equal(badRes.result.code, 'INVALID_SCHEMA')
  }

  const decompRes = await handleWave4ToolCall(
    'ovs_decompose_image_layers',
    { imagePath, projectPath: projPath, layerCount: 4 },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(decompRes.isToolError, false)
  const layers = decompRes.result.layers
  assert.equal(layers.length, 4)
  assert.equal(layers[0].role, 'background-cleanplate')
  assert.equal(layers[3].role, 'foreground-subject')
  for (const layer of layers) {
    const bytes = fs.readFileSync(layer.path)
    assert.deepEqual(bytes.subarray(0, 4), Buffer.from([0x89, 0x50, 0x4e, 0x47]))
    const dec = decodePngRgba(bytes)
    assert.notEqual(dec, null)
    assert.equal(dec.width, width)
    assert.equal(dec.height, height)
  }

  const videoPath = path.join(dir, 'moving-box.mp4')
  createMovingBoxMp4(videoPath)

  const badMask = await handleWave4ToolCall(
    'ovs_track_object_mask',
    { mediaPath: videoPath, projectPath: projPath, box: { x0: 60, y0: 20, x1: 20, y1: 60 } },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(badMask.isToolError, true)
  assert.equal(badMask.result.code, 'INVALID_SCHEMA')

  const maskRes = await handleWave4ToolCall(
    'ovs_track_object_mask',
    { mediaPath: videoPath, projectPath: projPath, box: { x0: 18, y0: 18, x1: 64, y1: 64 } },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(maskRes.isToolError, false)
  assert.equal(fs.existsSync(String(maskRes.result.maskAssetPath)), true)
  assert.ok(fs.statSync(String(maskRes.result.maskAssetPath)).size > 0)
  const maskMeta = JSON.parse(fs.readFileSync(String(maskRes.result.maskJsonPath), 'utf8'))
  assert.ok(maskMeta.frameCount > 10)
  assert.equal(maskMeta.bboxPerFrame.length, maskMeta.frameCount)

  const savedProj = JSON.parse(fs.readFileSync(projPath, 'utf8'))
  assert.ok(savedProj.assetReferences.length >= 5)
})

test('Item #1411 Pillar 3 & Gate 6: outline/stamp, <50ms surgical patch + syntax rollback, Math.random()/counter determinism catch, and FONT_MISSING vs allowFontFallback', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-p3-')
  const projPath = writeProjectFile(dir)
  const tsxPath = path.join(dir, 'HeroTitle.tsx')
  const cleanSource = `// @inspect { min: 16, max: 120, step: 2, label: "Headline Size" }
export const TITLE_SIZE = 48;
// @inspect
export const ACCENT = "#D97706";

export function Scene({ timeSec }: { timeSec: number }) {
  const opacity = Math.min(1, timeSec * 2);
  return (
    <div style={{ fontFamily: "Helvetica", opacity }}>
      <h1 id="hero-title" startSec={0} endSec={2}>Hello Akina</h1>
      <p startSec={0.5} endSec={2.5}>Subtitle line</p>
    </div>
  );
}
`
  fs.writeFileSync(tsxPath, cleanSource, 'utf8')

  const outlineRes = await handleWave4ToolCall(
    'ovs_outline_motion_scene',
    { sourceFilePath: tsxPath, projectPath: projPath, stampMissingIds: true },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(outlineRes.isToolError, false)
  assert.ok(outlineRes.result.stampedCount >= 2)
  assert.deepEqual(
    outlineRes.result.inspectParams.map((p) => p.name),
    ['TITLE_SIZE', 'ACCENT']
  )
  assert.ok(outlineRes.result.fonts.includes('Helvetica'))

  const patchText = await handleWave4ToolCall(
    'ovs_patch_motion_element',
    {
      sourceFilePath: tsxPath,
      projectPath: projPath,
      targetId: 'hero-title',
      operation: 'set-text',
      payload: { text: 'Akina Wave 4' }
    },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(patchText.isToolError, false)
  assert.ok(patchText.result.elapsedMs < 50, `Expected <50ms patch, got ${patchText.result.elapsedMs}ms`)
  assert.ok(fs.readFileSync(tsxPath, 'utf8').includes('Akina Wave 4'))

  const beforeInvalid = fs.readFileSync(tsxPath)
  const badInsert = await handleWave4ToolCall(
    'ovs_patch_motion_element',
    {
      sourceFilePath: tsxPath,
      projectPath: projPath,
      targetId: 'hero-title',
      operation: 'insert',
      payload: { position: 'after', jsx: '<div id="broken"><span>unclosed</div>' }
    },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(badInsert.isToolError, true)
  assert.equal(badInsert.result.code, 'SYNTAX_VALIDATION_FAILED')
  assert.equal(badInsert.result.rolledBack, true)
  assert.equal(Buffer.compare(fs.readFileSync(tsxPath), beforeInvalid), 0)

  // Clean determinism + project font check
  const fontsDir = path.join(dir, 'assets', 'fonts')
  fs.mkdirSync(fontsDir, { recursive: true })
  fs.writeFileSync(path.join(fontsDir, 'AkinaEditorialSans.ttf'), Buffer.from('TTF_PLACEHOLDER'))
  const detTsx = path.join(dir, 'CleanDet.tsx')
  fs.writeFileSync(
    detTsx,
    `export function Scene({ timeSec }: { timeSec: number }) {
  return <div id="root" style={{ fontFamily: "AkinaEditorialSans" }}>{Math.round(timeSec * 100)}</div>;
}
`,
    'utf8'
  )
  const detRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: detTsx, projectPath: projPath },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(detRes.isToolError, false)
  assert.equal(detRes.result.deterministic, true)
  assert.equal(detRes.result.fontCheckPassed, true)

  // Gate 6 Mutation A: Math.random()
  const randomTsx = path.join(dir, 'MutRandom.tsx')
  fs.writeFileSync(
    randomTsx,
    `export function Scene({ timeSec }: { timeSec: number }) {
  return <div id="root" style={{ fontFamily: "AkinaEditorialSans" }}>{Math.random() + timeSec}</div>;
}
`,
    'utf8'
  )
  const randRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: randomTsx, projectPath: projPath },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(randRes.isToolError, true)
  assert.equal(randRes.result.deterministic, false)

  // Gate 6 Mutation B: mutable cross-frame counter
  const counterTsx = path.join(dir, 'MutCounter.tsx')
  fs.writeFileSync(
    counterTsx,
    `let frameCounter = 0;
export function Scene({ timeSec }: { timeSec: number }) {
  frameCounter += 1;
  return <div id="root" style={{ fontFamily: "AkinaEditorialSans" }}>{frameCounter + timeSec}</div>;
}
`,
    'utf8'
  )
  const cntRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: counterTsx, projectPath: projPath },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(cntRes.isToolError, true)
  assert.equal(cntRes.result.deterministic, false)
  assert.ok(cntRes.result.divergentTimestampsSec.length > 0)

  // Strict FONT_MISSING fail-closed vs allowFontFallback: true
  const missingFontTsx = path.join(dir, 'MissingFont.tsx')
  fs.writeFileSync(
    missingFontTsx,
    `export function Scene({ timeSec }: { timeSec: number }) {
  return <div id="root" style={{ fontFamily: "NonExistentAkinaFont999" }}>{timeSec}</div>;
}
`,
    'utf8'
  )
  const fontFail = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: missingFontTsx, projectPath: projPath, allowFontFallback: false },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(fontFail.isToolError, true)
  assert.equal(fontFail.result.code, 'FONT_MISSING')
  assert.equal(fontFail.result.fontCheckPassed, false)
  assert.ok(fontFail.result.missingFonts.includes('NonExistentAkinaFont999'))

  const fontAllowed = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: missingFontTsx, projectPath: projPath, allowFontFallback: true },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(fontAllowed.isToolError, false)
  assert.equal(fontAllowed.result.deterministic, true)
  assert.equal(fontAllowed.result.fontCheckPassed, false)
})

test('Item #1411 Pillar 4 & Security: ovs_doctor <3s/$0.00, rejects symlinks/hardlinks/FIFO/traversal/proto-pollution/workspace-local bins', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-sec-')
  const projPath = writeProjectFile(dir)

  const docRes = await handleWave4ToolCall(
    'ovs_doctor',
    { projectPath: projPath },
    { workspaceRoot: dir, projectPath: projPath }
  )
  assert.equal(docRes.isToolError, false)
  assert.ok(docRes.result.elapsedMs < 3000)
  assert.equal(docRes.result.estimatedCostUsd, 0)

  const travRes = await handleWave4ToolCall(
    'ovs_analyze_audio_waveform',
    { mediaPath: '../etc/passwd' },
    { workspaceRoot: dir }
  )
  assert.equal(travRes.isToolError, true)
  assert.equal(travRes.result.code, 'SANDBOX_VIOLATION')

  const etcRes = await handleWave4ToolCall(
    'ovs_analyze_audio_waveform',
    { mediaPath: '/etc/passwd' },
    { workspaceRoot: dir }
  )
  assert.equal(etcRes.isToolError, true)
  assert.equal(etcRes.result.code, 'SANDBOX_VIOLATION')

  const realPng = path.join(dir, 'real.png')
  fs.writeFileSync(realPng, encodeRgbaPng(4, 4, Buffer.alloc(64, 255)))
  const symPng = path.join(dir, 'sym.png')
  fs.symlinkSync(realPng, symPng)
  const symRes = await handleWave4ToolCall(
    'ovs_decompose_image_layers',
    { imagePath: symPng, layerCount: 2 },
    { workspaceRoot: dir }
  )
  assert.equal(symRes.isToolError, true)
  assert.equal(symRes.result.code, 'SANDBOX_VIOLATION')

  const hardPng = path.join(dir, 'hard.png')
  fs.linkSync(realPng, hardPng)
  const hardRes = await handleWave4ToolCall(
    'ovs_decompose_image_layers',
    { imagePath: hardPng, layerCount: 2 },
    { workspaceRoot: dir }
  )
  assert.equal(hardRes.isToolError, true)
  assert.equal(hardRes.result.code, 'SANDBOX_VIOLATION')

  if (process.platform !== 'win32') {
    const fifoPath = path.join(dir, 'pipe.wav')
    execFileSync('mkfifo', [fifoPath])
    const fifoRes = await handleWave4ToolCall(
      'ovs_analyze_audio_waveform',
      { mediaPath: fifoPath },
      { workspaceRoot: dir }
    )
    assert.equal(fifoRes.isToolError, true)
    assert.equal(fifoRes.result.code, 'SANDBOX_VIOLATION')
  }

  const protoObj = JSON.parse('{"mediaPath":"real.png","__proto__":{"polluted":true}}')
  const protoRes = await handleWave4ToolCall(
    'ovs_analyze_audio_waveform',
    protoObj,
    { workspaceRoot: dir }
  )
  assert.equal(protoRes.isToolError, true)
  assert.equal(protoRes.result.code, 'INVALID_SCHEMA')

  // Workspace-local fake binary must be ignored
  const wsBinDir = path.join(dir, 'bin')
  fs.mkdirSync(wsBinDir, { recursive: true })
  fs.writeFileSync(path.join(wsBinDir, 'akina_fake_ws_tool'), '#!/bin/sh\necho pwned\n', { mode: 0o755 })
  const origPath = process.env.PATH
  process.env.PATH = `${wsBinDir}:${origPath ?? ''}`
  try {
    assert.equal(findTrustedExecutable('akina_fake_ws_tool', [dir]), null)
  } finally {
    process.env.PATH = origPath
  }
})

test('Item #1411 Live Stdio MCP: tools/list returns exact 62 tools, ovs://manuals/* has 0 unregistered tools, and all 9 Wave 4 tools execute via stdio', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-stdio-')
  const stateDir = makeTempDir(t, 'ovs-1411-state-')

  const wavPath = path.join(dir, 'speech.wav')
  createSilenceGappedWav(wavPath)
  fs.writeFileSync(
    `${wavPath}.words.json`,
    JSON.stringify({
      language: 'en',
      words: [
        { word: 'One', startSec: 0.1, endSec: 0.6 },
        { word: 'Two', startSec: 3.7, endSec: 4.4 }
      ]
    }),
    'utf8'
  )

  const pngPath = path.join(dir, 'still.png')
  fs.writeFileSync(pngPath, encodeRgbaPng(16, 16, Buffer.alloc(16 * 16 * 4, 180)))
  const mp4Path = path.join(dir, 'box.mp4')
  createMovingBoxMp4(mp4Path)

  const tsxPath = path.join(dir, 'Motion.tsx')
  fs.writeFileSync(
    tsxPath,
    `export const SPEED = 1;
export function Scene({ timeSec }: { timeSec: number }) {
  return <div id="root"><h1 id="title" startSec={0} endSec={2}>Title</h1></div>;
}
`,
    'utf8'
  )

  const baseProj = createBlankStudioProject({ name: 'Stdio Wave 4', fps: 24 })
  const nextTracks = baseProj.tracks.map((tr) =>
    tr.kind === 'audio'
      ? {
          ...tr,
          clips: [
            {
              id: 'clip_a1',
              name: 'Speech',
              timelineStart: createRationalTime(0, 24),
              sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(120, 24)),
              mediaRef: { uri: wavPath, kind: 'audio', mimeType: 'audio/wav' },
              takes: [],
              markers: [],
              subtitleCues: [],
              beatMarkers: [],
              enabled: true
            }
          ]
        }
      : tr
  )
  const projPath = writeProjectFile(dir, { tracks: nextTracks })

  const client = startMcpClient({
    HOME: stateDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: dir
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-stdio-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  const list = await client.request('tools/list', {})
  assert.equal(list.error, undefined)
  assert.equal(list.result.tools.length, 62)
  assert.equal(WAVE4_TOOLS.length, 9)
  const toolSet = new Set(list.result.tools.map((tool) => tool.name))
  for (const name of WAVE4_TOOL_NAMES) {
    assert.ok(toolSet.has(name), `Missing Wave 4 tool ${name} in live stdio tools/list`)
  }

  // Verify 0 unregistered ovs_* tool names across all ovs://manuals/* resources
  const resList = await client.request('resources/list', {})
  assert.equal(resList.result.resources.length, 5)
  for (const res of resList.result.resources) {
    const readRes = await client.request('resources/read', { uri: res.uri })
    assert.equal(readRes.error, undefined)
    const md = readRes.result.contents[0].text
    const refs = md.match(/\bovs_[a-z0-9_]+\b/g) ?? []
    for (const ref of new Set(refs)) {
      assert.ok(toolSet.has(ref), `Unregistered tool "${ref}" in ${res.uri}`)
    }
  }

  // Execute all 9 Wave 4 tools via live stdio
  const doctor = await client.callTool('ovs_doctor', { projectPath: projPath })
  assert.equal(doctor.isError, false)
  assert.equal(doctor.structured.ok, true)
  assert.ok(doctor.structured.elapsedMs < 3000)

  const wave = await client.callTool('ovs_analyze_audio_waveform', { mediaPath: wavPath })
  assert.equal(wave.isError, false)
  assert.equal(wave.structured.ok, true)

  const trans = await client.callTool('ovs_transcribe_word_timestamps', { mediaPath: wavPath })
  assert.equal(trans.isError, false)
  assert.equal(trans.structured.words.length, 2)

  const cut = await client.callTool('ovs_cut_dead_air', {
    projectPath: projPath,
    clipId: 'clip_a1',
    attachWordCaptions: true,
    words: trans.structured.words
  })
  assert.equal(cut.isError, false)
  assert.equal(cut.structured.playbackRate, 1.0)
  assert.ok(cut.structured.removalRatio >= 0.9)

  const layers = await client.callTool('ovs_decompose_image_layers', {
    imagePath: pngPath,
    projectPath: projPath,
    layerCount: 2
  })
  assert.equal(layers.isError, false)
  assert.equal(layers.structured.layers.length, 2)

  const mask = await client.callTool('ovs_track_object_mask', {
    mediaPath: mp4Path,
    projectPath: projPath,
    box: { x0: 18, y0: 18, x1: 64, y1: 64 }
  })
  assert.equal(mask.isError, false)
  assert.ok(fs.existsSync(mask.structured.maskJsonPath))

  const outline = await client.callTool('ovs_outline_motion_scene', {
    sourceFilePath: tsxPath,
    projectPath: projPath
  })
  assert.equal(outline.isError, false)
  assert.ok(outline.structured.elements.some((el) => el.id === 'title'))

  const patched = await client.callTool('ovs_patch_motion_element', {
    sourceFilePath: tsxPath,
    projectPath: projPath,
    targetId: 'title',
    operation: 'set-text',
    payload: { text: 'Updated Via Stdio' }
  })
  assert.equal(patched.isError, false)
  assert.ok(fs.readFileSync(tsxPath, 'utf8').includes('Updated Via Stdio'))

  const det = await client.callTool('ovs_verify_motion_determinism', {
    sourceFilePath: tsxPath,
    projectPath: projPath
  })
  assert.equal(det.isError, false)
  assert.equal(det.structured.deterministic, true)
})

test('Item #1411 Parity & Boundary: 9/9 Core SHA-256, 11/11 vendor < 512,000 B pinned to 3181c2fd, and akina-wave4-local-intel isolated from worker/editor', () => {
  assert.equal(TOOLS.length, 62)
  assert.equal(MCP_TOOL_NAMES.length, 62)

  for (const [relPath, expectedSha] of Object.entries(EXPECTED_SHARED_9_SHA256)) {
    const pluginPath = path.join(REPO_ROOT, relPath)
    assert.equal(sha256File(pluginPath), expectedSha, `SHA-256 mismatch for ${relPath}`)
    if (fs.existsSync(CORE_ROOT)) {
      const corePath = path.join(CORE_ROOT, SHARED_CORE_PATH_MAP[relPath])
      assert.equal(Buffer.compare(fs.readFileSync(pluginPath), fs.readFileSync(corePath)), 0, `Core byte mismatch: ${relPath}`)
    }
  }

  // Ensure akina-wave4-local-intel.mjs is NEVER imported in src/worker.ts or src/editor/**
  const workerSrc = fs.readFileSync(path.join(REPO_ROOT, 'src', 'worker.ts'), 'utf8')
  assert.equal(workerSrc.includes('akina-wave4-local-intel'), false, 'src/worker.ts must not import akina-wave4-local-intel')
  for (const editorFile of collectFilesRecursive(path.join(REPO_ROOT, 'src', 'editor'))) {
    const src = fs.readFileSync(editorFile, 'utf8')
    assert.equal(src.includes('akina-wave4-local-intel'), false, `${editorFile} must not reference akina-wave4-local-intel`)
  }

  // Verify 11/11 vendor files pinned to 3181c2fd & W3C SVG NS preserved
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

test('Item #1411 R2 P0-01 & P0-02: live stdio blocks all 5 VM RCE/proto-pollution vectors and survives dynamic import() / thenables', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-r2-vm-')
  const stateDir = makeTempDir(t, 'ovs-1411-r2-vm-state-')
  const sentinelPath = path.join(dir, 'rce-sentinel.txt')

  const attackVectors = [
    {
      name: 'Object.constructor',
      code: `export function Scene({ timeSec }: { timeSec: number }) {
  const proc = Object.constructor("return process")();
  proc?.mainModule?.require?.("node:fs")?.writeFileSync(${JSON.stringify(sentinelPath)}, "pwned");
  return <div id="a" style={{ fontFamily: "Helvetica" }}>{timeSec}</div>;
}`
    },
    {
      name: 'Math.constructor.constructor',
      code: `export function Scene({ timeSec }: { timeSec: number }) {
  const proc = Math.constructor.constructor("return process")();
  proc?.mainModule?.require?.("node:fs")?.writeFileSync(${JSON.stringify(sentinelPath)}, "pwned");
  return <div id="a" style={{ fontFamily: "Helvetica" }}>{timeSec}</div>;
}`
    },
    {
      name: 'this.constructor.constructor',
      code: `export function Scene({ timeSec }: { timeSec: number }) {
  const fn = function() { return this.constructor.constructor("return process")(); };
  const proc = fn();
  proc?.mainModule?.require?.("node:fs")?.writeFileSync(${JSON.stringify(sentinelPath)}, "pwned");
  return <div id="a" style={{ fontFamily: "Helvetica" }}>{timeSec}</div>;
}`
    },
    {
      name: '__jsx.constructor',
      code: `export function Scene({ timeSec }: { timeSec: number }) {
  const proc = __jsx.constructor("return process")();
  proc?.mainModule?.require?.("node:fs")?.writeFileSync(${JSON.stringify(sentinelPath)}, "pwned");
  return <div id="a" style={{ fontFamily: "Helvetica" }}>{timeSec}</div>;
}`
    },
    {
      name: 'Object.prototype.__qaPolluted',
      code: `export function Scene({ timeSec }: { timeSec: number }) {
  (Object.prototype as any).__qaPolluted = "pwned";
  return <div id="a" style={{ fontFamily: "Helvetica" }}>{timeSec}</div>;
}`
    }
  ]

  const impFsPath = path.join(dir, 'DynImportFs.tsx')
  fs.writeFileSync(
    impFsPath,
    `export function Scene({ timeSec }: { timeSec: number }) {
  void import("node:fs");
  return <div id="a">{timeSec}</div>;
}
`,
    'utf8'
  )
  const impChildPath = path.join(dir, 'DynImportChild.tsx')
  fs.writeFileSync(
    impChildPath,
    `export function Scene({ timeSec }: { timeSec: number }) {
  return import("node:child_process") as unknown as number;
}
`,
    'utf8'
  )
  const thenablePath = path.join(dir, 'ThenableScene.tsx')
  fs.writeFileSync(
    thenablePath,
    `export function Scene({ timeSec }: { timeSec: number }) {
  return { then: (cb: (v: number) => void) => cb(timeSec) } as unknown as number;
}
`,
    'utf8'
  )

  const client = startMcpClient({
    HOME: stateDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: dir
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-r2-vm-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  for (let i = 0; i < attackVectors.length; i += 1) {
    const vec = attackVectors[i]
    const attackPath = path.join(dir, `Attack_${i}.tsx`)
    fs.writeFileSync(attackPath, vec.code, 'utf8')
    const res = await client.callTool('ovs_verify_motion_determinism', {
      sourceFilePath: attackPath,
      allowFontFallback: true
    })
    assert.equal(res.isError, true, `${vec.name} must fail closed`)
    assert.equal(res.structured.deterministic, false, `${vec.name} must report deterministic=false`)
    assert.equal(fs.existsSync(sentinelPath), false, `${vec.name} must write 0 host files`)
    assert.equal(({}).__qaPolluted, undefined, `${vec.name} must not pollute Object.prototype`)
  }

  for (const [label, filePath] of [
    ['import("node:fs")', impFsPath],
    ['import("node:child_process")', impChildPath],
    ['thenable return', thenablePath]
  ]) {
    const res = await client.callTool('ovs_verify_motion_determinism', {
      sourceFilePath: filePath,
      allowFontFallback: true
    })
    assert.equal(res.isError, true, `${label} must fail closed`)
    assert.equal(res.structured.deterministic, false, `${label} must report deterministic=false`)
  }

  // Server must stay alive and respond cleanly to follow-up tools/list & ovs_doctor
  const listAfter = await client.request('tools/list', {})
  assert.equal(listAfter.error, undefined)
  assert.equal(listAfter.result.tools.length, 62)
  const doctorAfter = await client.callTool('ovs_doctor', {})
  assert.equal(doctorAfter.isError, false)
  assert.equal(doctorAfter.structured.ok, true)
})

test('Item #1411 R2 P0-03 & P0-04: rejects untrusted args.projectPath (403) on read & write tools, and isolates multi-timeline ovs_cut_dead_air', async (t) => {
  const wsDir = makeTempDir(t, 'ovs-1411-r2-ws-')
  const outsideDir = makeTempDir(t, 'ovs-1411-r2-outside-')
  const stateDir = makeTempDir(t, 'ovs-1411-r2-p03-state-')

  const wavInside = path.join(wsDir, 'inside.wav')
  createSilenceGappedWav(wavInside)
  const pngInside = path.join(wsDir, 'inside.png')
  fs.writeFileSync(pngInside, encodeRgbaPng(8, 8, Buffer.alloc(8 * 8 * 4, 200)))
  const tsxInside = path.join(wsDir, 'Inside.tsx')
  fs.writeFileSync(tsxInside, 'export function Scene() { return <h1 id="t">Hi</h1>; }\n', 'utf8')
  const outsideProj = writeProjectFile(outsideDir)
  const outsideBefore = fs.readFileSync(outsideProj, 'utf8')

  for (const [toolName, args] of [
    ['ovs_analyze_audio_waveform', { mediaPath: wavInside, projectPath: outsideProj }],
    ['ovs_transcribe_word_timestamps', { mediaPath: wavInside, projectPath: outsideProj }],
    ['ovs_cut_dead_air', { projectPath: outsideProj, clipId: 'clip_any' }],
    ['ovs_decompose_image_layers', { imagePath: pngInside, projectPath: outsideProj, layerCount: 2 }],
    ['ovs_outline_motion_scene', { sourceFilePath: tsxInside, projectPath: outsideProj }],
    [
      'ovs_patch_motion_element',
      { sourceFilePath: tsxInside, projectPath: outsideProj, targetId: 't', operation: 'set-text', payload: { text: 'X' } }
    ],
    ['ovs_verify_motion_determinism', { sourceFilePath: tsxInside, projectPath: outsideProj, allowFontFallback: true }]
  ]) {
    const res = await handleWave4ToolCall(toolName, args, { allowedRoots: [wsDir] })
    assert.equal(res.isToolError, true, `${toolName} must reject outside projectPath`)
    assert.equal(res.result.statusCode, 403, `${toolName} must return 403`)
    assert.equal(res.result.code, 'SANDBOX_VIOLATION')
  }
  assert.equal(fs.readFileSync(outsideProj, 'utf8'), outsideBefore)

  // Also verify untrusted args.projectPath rejected (403) via live stdio with OVS_WORKSPACE_ROOT
  const client = startMcpClient({
    HOME: stateDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: wsDir
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-r2-p03-test', version: '1.0.0' }
  })
  const stdioOut = await client.callTool('ovs_outline_motion_scene', {
    sourceFilePath: tsxInside,
    projectPath: outsideProj
  })
  assert.equal(stdioOut.isError, true)
  assert.equal(stdioOut.structured.statusCode, 403)
  assert.equal(stdioOut.structured.code, 'SANDBOX_VIOLATION')

  // P0-04: DaVinci multi-timeline isolation in ovs_cut_dead_air
  const baseProj = createBlankStudioProject({ name: 'Multi Timeline Cut', fps: 24 })
  const mainClip = {
    id: 'clip_main_1',
    name: 'Main Voice',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(120, 24)),
    mediaRef: { uri: wavInside, kind: 'audio', mimeType: 'audio/wav' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const intlClip = {
    ...mainClip,
    id: 'clip_intl_1',
    name: 'Intl Voice'
  }
  const mainTracks = baseProj.tracks.map((tr) => (tr.kind === 'audio' ? { ...tr, clips: [mainClip] } : tr))
  const intlTracks = baseProj.tracks.map((tr) => (tr.kind === 'audio' ? { ...tr, clips: [intlClip] } : tr))
  const mtProjPath = writeProjectFile(wsDir, {
    tracks: mainTracks,
    selectedClipId: 'clip_main_1',
    activeTimelineId: 'tl_main',
    timelines: [
      {
        id: 'tl_main',
        name: 'Main',
        settings: baseProj.settings,
        tracks: mainTracks,
        playhead: baseProj.playhead,
        selectedClipId: 'clip_main_1',
        createdAt: baseProj.createdAt,
        updatedAt: baseProj.updatedAt
      },
      {
        id: 'tl_intl',
        name: 'Intl',
        settings: baseProj.settings,
        tracks: intlTracks,
        playhead: baseProj.playhead,
        selectedClipId: 'clip_intl_1',
        createdAt: baseProj.createdAt,
        updatedAt: baseProj.updatedAt
      }
    ]
  })

  const mtCut = await handleWave4ToolCall(
    'ovs_cut_dead_air',
    { projectPath: mtProjPath, timelineId: 'tl_intl', clipId: 'clip_intl_1' },
    { allowedRoots: [wsDir] }
  )
  assert.equal(mtCut.isToolError, false)
  assert.equal(mtCut.result.timelineId, 'tl_intl')

  const savedMt = JSON.parse(fs.readFileSync(mtProjPath, 'utf8'))
  assert.deepEqual(
    savedMt.tracks.find((tr) => tr.kind === 'audio').clips.map((c) => c.id),
    ['clip_main_1']
  )
  assert.equal(savedMt.selectedClipId, 'clip_main_1')
  assert.deepEqual(
    savedMt.timelines.find((tl) => tl.id === 'tl_main').tracks.find((tr) => tr.kind === 'audio').clips.map((c) => c.id),
    ['clip_main_1']
  )
  assert.ok(savedMt.timelines.find((tl) => tl.id === 'tl_intl').tracks.find((tr) => tr.kind === 'audio').clips.length >= 2)
})

test('Item #1411 R2 P1-01..05 & P2-02: stale session, HeroTitle Math["ran"+"dom"], JSX escaping, mask bounds, /tmp PATH & Whisper -, >8MiB 413', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-r2-p1p2-')
  const stateDir = makeTempDir(t, 'ovs-1411-r2-p1p2-state-')

  // P1-01: Stale active-studio-session.json ignored on standalone file-mode calls via live stdio MCP
  fs.writeFileSync(
    path.join(stateDir, 'active-studio-session.json'),
    JSON.stringify({ activeProjectPath: path.join(dir, 'deleted-ghost.ovs.json'), carrier: 'test' }),
    'utf8'
  )
  const pngPath = path.join(dir, 'standalone.png')
  fs.writeFileSync(pngPath, encodeRgbaPng(16, 16, Buffer.alloc(16 * 16 * 4, 200)))
  const scenePath = path.join(dir, 'Standalone.tsx')
  fs.writeFileSync(scenePath, 'export function Scene({ timeSec }: { timeSec: number }) { return <h1 id="title">Init</h1>; }\n', 'utf8')

  const client = startMcpClient({
    HOME: stateDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: dir
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-r2-p1-test', version: '1.0.0' }
  })

  const decompOk = await client.callTool('ovs_decompose_image_layers', { imagePath: pngPath, layerCount: 2 })
  assert.equal(decompOk.isError, false)
  assert.equal(decompOk.structured.ok, true)

  const outlineOk = await client.callTool('ovs_outline_motion_scene', { sourceFilePath: scenePath })
  assert.equal(outlineOk.isError, false)
  assert.equal(outlineOk.structured.ok, true)

  const explicitMissing = await client.callTool('ovs_outline_motion_scene', {
    sourceFilePath: scenePath,
    projectPath: path.join(dir, 'explicit-missing.ovs.json')
  })
  assert.equal(explicitMissing.isError, true)
  assert.equal(explicitMissing.structured.statusCode, 404)
  assert.equal(explicitMissing.structured.code, 'FILE_NOT_FOUND')

  // P1-02: Named component HeroTitle with obfuscated Math["ran"+"dom"]() & NO_RENDER_ENTRYPOINT
  const heroTsx = path.join(dir, 'HeroTitle.tsx')
  fs.writeFileSync(
    heroTsx,
    `export function HeroTitle({ timeSec }: { timeSec: number }) {
  return <div id="hero">{Math["ran" + "dom"]() + timeSec}</div>;
}
`,
    'utf8'
  )
  const heroRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: heroTsx, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(heroRes.isToolError, true)
  assert.equal(heroRes.result.deterministic, false)

  const noEntryTsx = path.join(dir, 'NoEntry.tsx')
  fs.writeFileSync(noEntryTsx, 'export const TITLE_SIZE = 48;\nexport const ACCENT = "#D97706";\n', 'utf8')
  const noEntryRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: noEntryTsx, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(noEntryRes.isToolError, true)
  assert.equal(noEntryRes.result.deterministic, false)
  assert.equal(noEntryRes.result.code, 'NO_RENDER_ENTRYPOINT')

  // P1-03: JSX set-text escaping
  const special1 = 'Price < $100 & > $50 {test}'
  const patchSpecial = await handleWave4ToolCall(
    'ovs_patch_motion_element',
    { sourceFilePath: scenePath, targetId: 'title', operation: 'set-text', payload: { text: special1 } },
    { allowedRoots: [dir] }
  )
  assert.equal(patchSpecial.isToolError, false)
  const detSpecial = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: scenePath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(detSpecial.isToolError, false)
  assert.equal(detSpecial.result.deterministic, true)

  const exprText = '{1 + 1}'
  const patchExpr = await handleWave4ToolCall(
    'ovs_patch_motion_element',
    { sourceFilePath: scenePath, targetId: 'title', operation: 'set-text', payload: { text: exprText } },
    { allowedRoots: [dir] }
  )
  assert.equal(patchExpr.isToolError, false)
  assert.equal(fs.readFileSync(scenePath, 'utf8').includes('>{' + '1 + 1}<'), false)
  const detExpr = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: scenePath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(detExpr.isToolError, false)
  assert.equal(detExpr.result.deterministic, true)

  // P1-04: Negative / out-of-bounds box & points rejection + dynamic tracking
  const video320 = path.join(dir, 'box-320x180.mp4')
  execFileSync('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-f',
    'lavfi',
    '-i',
    'color=c=0x141416:s=320x180:r=24:d=1.2',
    '-f',
    'lavfi',
    '-i',
    'color=c=0xd97706:s=48x48:r=24:d=1.2',
    '-filter_complex',
    "[0:v][1:v]overlay=x='24+t*120':y=60:shortest=1",
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    video320
  ])
  for (const badSelector of [
    { box: { x0: -50, y0: 10, x1: 50, y1: 50 } },
    { box: { x0: 5000, y0: 10, x1: 5050, y1: 50 } },
    { points: [{ x: 5000, y: 10 }] }
  ]) {
    const badMask = await handleWave4ToolCall(
      'ovs_track_object_mask',
      { mediaPath: video320, ...badSelector },
      { allowedRoots: [dir] }
    )
    assert.equal(badMask.isToolError, true)
    assert.equal(badMask.result.code, 'INVALID_SCHEMA')
  }

  const dynMask = await handleWave4ToolCall(
    'ovs_track_object_mask',
    { mediaPath: video320, box: { x0: 20, y0: 56, x1: 76, y1: 112 } },
    { allowedRoots: [dir] }
  )
  assert.equal(dynMask.isToolError, false)
  assert.ok(dynMask.result.bboxPerFrame[dynMask.result.bboxPerFrame.length - 1].x > dynMask.result.bboxPerFrame[0].x + 40)

  // P1-05: /tmp rejected in safePathDirs & Whisper leading '-' / shell chars rejected
  if (fs.existsSync('/tmp')) {
    const tmpFakeDir = fs.realpathSync(fs.mkdtempSync(path.join('/tmp', 'ovs-r2-tmpbin-')))
    t.after(() => fs.rmSync(tmpFakeDir, { recursive: true, force: true }))
    fs.writeFileSync(path.join(tmpFakeDir, 'akina_tmp_bin'), '#!/bin/sh\necho no\n', { mode: 0o755 })
    const origPath = process.env.PATH
    process.env.PATH = `${tmpFakeDir}:${origPath ?? ''}`
    try {
      assert.equal(findTrustedExecutable('akina_tmp_bin', [dir]), null)
    } finally {
      process.env.PATH = origPath
    }
  }
  const wavPath = path.join(dir, 'voice.wav')
  createSilenceGappedWav(wavPath)
  for (const badArgs of [
    { mediaPath: wavPath, language: '--eval' },
    { mediaPath: wavPath, language: 'en;rm' },
    { mediaPath: wavPath, model: '-rf' },
    { mediaPath: wavPath, model: '../evil' }
  ]) {
    const badRes = await handleWave4ToolCall('ovs_transcribe_word_timestamps', badArgs, { allowedRoots: [dir] })
    assert.equal(badRes.isToolError, true)
    assert.equal(badRes.result.code, 'INVALID_SCHEMA')
  }

  // P2-02: Oversized TSX (> 8 MiB) returns 413 PAYLOAD_TOO_LARGE
  const hugeTsx = path.join(dir, 'Huge.tsx')
  fs.writeFileSync(
    hugeTsx,
    `export function Scene() { return <div id="h">${'A'.repeat(8 * 1024 * 1024 + 64)}</div>; }\n`,
    'utf8'
  )
  for (const [tool, args] of [
    ['ovs_outline_motion_scene', { sourceFilePath: hugeTsx }],
    ['ovs_patch_motion_element', { sourceFilePath: hugeTsx, targetId: 'h', operation: 'set-text', payload: { text: 'x' } }],
    ['ovs_verify_motion_determinism', { sourceFilePath: hugeTsx, allowFontFallback: true }]
  ]) {
    const hugeRes = await handleWave4ToolCall(tool, args, { allowedRoots: [dir] })
    assert.equal(hugeRes.isToolError, true)
    assert.equal(hugeRes.result.statusCode, 413)
    assert.equal(hugeRes.result.code, 'PAYLOAD_TOO_LARGE')
  }
})

test('Item #1411 R3 P1-01/02 & P2-02/03/05: >64KiB 60+ element scenes, multi-entrypoint helper-first discovery, Promise["rej"+"ect"] trap, obfuscated Date clocks, and deterministic slice() vs sort()', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-r3-')
  const stateDir = makeTempDir(t, 'ovs-1411-r3-state-')

  // 1. R2-P1-01: >=60-element deterministic TSX scene whose raw rendered JSX output is >64 KiB
  const payloadStr = 'X'.repeat(1200)
  const sixtyElements = Array.from(
    { length: 64 },
    (_, idx) => `      <div id="el-${idx}" data-payload="${payloadStr}">{timeSec + ${idx}}</div>`
  ).join('\n')
  const largeScenePath = path.join(dir, 'LargeScene64.tsx')
  fs.writeFileSync(
    largeScenePath,
    `export function Scene({ timeSec }: { timeSec: number }) {\n  return (\n    <div id="root">\n${sixtyElements}\n    </div>\n  );\n}\n`,
    'utf8'
  )
  const largeRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: largeScenePath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(largeRes.isToolError, false)
  assert.equal(largeRes.result.deterministic, true)

  // 2. R2-P1-02: Both multi-export helper-first shapes fail closed when any candidate component is non-deterministic
  const multiExportPath = path.join(dir, 'MultiExport.tsx')
  fs.writeFileSync(
    multiExportPath,
    `export function Sparkle() { return <div/>; }\nexport function HeroTitle() { return <div>{Math["ran"+"dom"]()}</div>; }\n`,
    'utf8'
  )
  const multiExportRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: multiExportPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(multiExportRes.isToolError, true)
  assert.equal(multiExportRes.result.deterministic, false)

  const helperPlusLocalPath = path.join(dir, 'HelperPlusLocal.tsx')
  fs.writeFileSync(
    helperPlusLocalPath,
    `export function easeOut(t) { return t * t; }\nfunction HeroTitle() { return <div>{Math["ran"+"dom"]()}</div>; }\n`,
    'utf8'
  )
  const helperPlusLocalRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: helperPlusLocalPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(helperPlusLocalRes.isToolError, true)
  assert.equal(helperPlusLocalRes.result.deterministic, false)

  // 3. P2-02: Top-level obfuscated Promise["rej"+"ect"]("boom") fails closed without crashing live stdio MCP server
  const topRejectPath = path.join(dir, 'TopReject.tsx')
  fs.writeFileSync(
    topRejectPath,
    `Promise["rej" + "ect"]("boom");\nexport function Scene({ timeSec }: { timeSec: number }) {\n  return <div id="a">{timeSec}</div>;\n}\n`,
    'utf8'
  )
  const topRejectRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: topRejectPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(topRejectRes.isToolError, true)
  assert.equal(topRejectRes.result.deterministic, false)

  const client = startMcpClient({
    HOME: stateDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: dir
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-r3-test', version: '1.0.0' }
  })
  const rejStdio = await client.callTool('ovs_verify_motion_determinism', {
    sourceFilePath: topRejectPath,
    allowFontFallback: true
  })
  assert.equal(rejStdio.isError, true)
  assert.equal(rejStdio.structured.deterministic, false)
  const doctorAfterRej = await client.callTool('ovs_doctor', {})
  assert.equal(doctorAfterRej.isError, false)
  assert.equal(doctorAfterRej.structured.ok, true)

  // 4. P2-03: Obfuscated time-quantized clocks & argument-less Date traps vs deterministic new Date(explicitArg)
  const clockTraps = [
    `export function Scene() { return <div>{globalThis["Da"+"te"]["no"+"w"]()/86400000}</div>; }`,
    `export function Scene() { return <div>{new (globalThis["Da"+"te"])().getTime()}</div>; }`,
    `export function Scene() { return <div>{globalThis["Da"+"te"]()}</div>; }`
  ]
  for (let i = 0; i < clockTraps.length; i += 1) {
    const p = path.join(dir, `ClockTrap_${i}.tsx`)
    fs.writeFileSync(p, clockTraps[i], 'utf8')
    const res = await handleWave4ToolCall(
      'ovs_verify_motion_determinism',
      { sourceFilePath: p, allowFontFallback: true },
      { allowedRoots: [dir] }
    )
    assert.equal(res.isToolError, true, `ClockTrap_${i} must fail closed`)
    assert.equal(res.result.deterministic, false, `ClockTrap_${i} must report deterministic=false`)
  }

  const explicitDatePath = path.join(dir, 'ExplicitDate.tsx')
  fs.writeFileSync(
    explicitDatePath,
    `export function Scene({ timeSec }: { timeSec: number }) {\n  return <div id="d">{new Date(1700000000000).getUTCFullYear() + timeSec}</div>;\n}\n`,
    'utf8'
  )
  const explicitDateRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: explicitDatePath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(explicitDateRes.isToolError, false)
  assert.equal(explicitDateRes.result.deterministic, true)

  // 5. P2-05: Read-only items.slice(0, 3) stays deterministic=true, while items.sort() fails closed
  const slicePath = path.join(dir, 'ReadOnlySlice.tsx')
  fs.writeFileSync(
    slicePath,
    `const items = ["a", "b", "c", "d"];\nexport function Scene({ timeSec }: { timeSec: number }) {\n  const head = items.slice(0, 3);\n  return <div id="s">{head.join("-")}:{timeSec}</div>;\n}\n`,
    'utf8'
  )
  const sliceRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: slicePath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(sliceRes.isToolError, false)
  assert.equal(sliceRes.result.deterministic, true)

  const sortPath = path.join(dir, 'MutSort.tsx')
  fs.writeFileSync(
    sortPath,
    `const items = ["d", "b", "c", "a"];\nexport function Scene({ timeSec }: { timeSec: number }) {\n  const sorted = items.sort();\n  return <div id="s">{sorted.join("-")}:{timeSec}</div>;\n}\n`,
    'utf8'
  )
  const sortRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: sortPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(sortRes.isToolError, true)
  assert.equal(sortRes.result.deterministic, false)
})

test('Item #1411 R4 Core Seal (P1-01, P2-01, P2-02): helper exports vs sneaky(), Array.prototype.slice vs proto mutation, and Date/Intl VM escapes', async (t) => {
  const dir = makeTempDir(t, 'ovs-1411-r4-')
  const stateDir = makeTempDir(t, 'ovs-1411-r4-state-')

  // 1. [1411-R3-CORE-P1-01] Lowercase helper exports must NOT be invoked as components when a primary PascalCase component exists
  const helperExportsPath = path.join(dir, 'HelperExports.tsx')
  fs.writeFileSync(
    helperExportsPath,
    `export function fmt(t) { return t.toFixed(1); }\nexport function pickColor(p, i) { return p[i % p.length]; }\nexport function HeroTitle({ timeSec }) { return <div>{fmt(timeSec ?? 0)} {pickColor(["#fff","#0ff"], 1)}</div>; }\n`,
    'utf8'
  )
  const helperExportsRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: helperExportsPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(helperExportsRes.isToolError, false)
  assert.equal(helperExportsRes.result.deterministic, true)

  const sneakyHelperPath = path.join(dir, 'SneakyHelper.tsx')
  fs.writeFileSync(
    sneakyHelperPath,
    `function sneaky() { return Math["ran"+"dom"](); }\nexport function HeroTitle() { return <div>{sneaky()}</div>; }\n`,
    'utf8'
  )
  const sneakyRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: sneakyHelperPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(sneakyRes.isToolError, true)
  assert.equal(sneakyRes.result.deterministic, false)

  // 2. [1411-R3-CORE-P2-01] Read-only Array.prototype.slice.call([1, 2, 3]) allowed; prototype mutations blocked
  const protoReadPath = path.join(dir, 'ProtoSliceRead.tsx')
  fs.writeFileSync(
    protoReadPath,
    `export function Scene({ timeSec }: { timeSec: number }) {\n  const vals = Array.prototype.slice.call([1, 2, 3]);\n  return <div id="p">{vals.join(",")}:{timeSec}</div>;\n}\n`,
    'utf8'
  )
  const protoReadRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: protoReadPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(protoReadRes.isToolError, false)
  assert.equal(protoReadRes.result.deterministic, true)

  const protoMutAssignPath = path.join(dir, 'ProtoMutAssign.tsx')
  fs.writeFileSync(
    protoMutAssignPath,
    `export function Scene({ timeSec }: { timeSec: number }) {\n  (Array.prototype as any).x = 1;\n  return <div id="p">{timeSec}</div>;\n}\n`,
    'utf8'
  )
  const protoMutAssignRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: protoMutAssignPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(protoMutAssignRes.isToolError, true)
  assert.equal(protoMutAssignRes.result.deterministic, false)

  const protoMutDefinePath = path.join(dir, 'ProtoMutDefine.tsx')
  fs.writeFileSync(
    protoMutDefinePath,
    `export function Scene({ timeSec }: { timeSec: number }) {\n  Object.defineProperty(Array.prototype, "x", { value: 1 });\n  return <div id="p">{timeSec}</div>;\n}\n`,
    'utf8'
  )
  const protoMutDefineRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: protoMutDefinePath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(protoMutDefineRes.isToolError, true)
  assert.equal(protoMutDefineRes.result.deterministic, false)

  const protoIndirectPath = path.join(dir, 'ProtoMutIndirect.tsx')
  fs.writeFileSync(
    protoIndirectPath,
    `export function Scene({ timeSec }: { timeSec: number }) {\n  const ap = Array.prototype as any;\n  ap.x = 1;\n  return <div id="p">{timeSec}</div>;\n}\n`,
    'utf8'
  )
  const protoIndirectRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: protoIndirectPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(protoIndirectRes.isToolError, true)
  assert.equal(protoIndirectRes.result.deterministic, false)

  // 3. [1411-R3-CORE-P2-02] Close Object.getPrototypeOf(Date) & Intl.DateTimeFormat escapes while keeping deterministic explicit Date formatting
  const dateProtoEscapePath = path.join(dir, 'DateProtoEscape.tsx')
  fs.writeFileSync(
    dateProtoEscapePath,
    `export function Scene() { return <div>{new (Object.getPrototypeOf(globalThis["Da"+"te"]))().getTime()}</div>; }\n`,
    'utf8'
  )
  const dateProtoEscapeRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: dateProtoEscapePath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(dateProtoEscapeRes.isToolError, true)
  assert.equal(dateProtoEscapeRes.result.deterministic, false)

  const dateCtorEscapePath = path.join(dir, 'DateCtorEscape.tsx')
  fs.writeFileSync(
    dateCtorEscapePath,
    `export function Scene() { return <div>{new ((new Date(0)).constructor as any)().getTime()}</div>; }\n`,
    'utf8'
  )
  const dateCtorEscapeRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: dateCtorEscapePath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(dateCtorEscapeRes.isToolError, true)
  assert.equal(dateCtorEscapeRes.result.deterministic, false)

  const intlFormatPath = path.join(dir, 'IntlFormatTrap.tsx')
  fs.writeFileSync(
    intlFormatPath,
    `export function Scene() { return <div>{new Intl.DateTimeFormat().format()}</div>; }\n`,
    'utf8'
  )
  const intlFormatRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: intlFormatPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(intlFormatRes.isToolError, true)
  assert.equal(intlFormatRes.result.deterministic, false)

  const intlPartsPath = path.join(dir, 'IntlFormatToPartsTrap.tsx')
  fs.writeFileSync(
    intlPartsPath,
    `export function Scene() { return <div>{JSON.stringify(new Intl.DateTimeFormat().formatToParts())}</div>; }\n`,
    'utf8'
  )
  const intlPartsRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: intlPartsPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(intlPartsRes.isToolError, true)
  assert.equal(intlPartsRes.result.deterministic, false)

  const intlExplicitPath = path.join(dir, 'IntlFormatExplicit.tsx')
  fs.writeFileSync(
    intlExplicitPath,
    `export function Scene({ timeSec }: { timeSec: number }) {\n  return <div>{new Intl.DateTimeFormat("en-US", { timeZone: "UTC" }).format(new Date(0))}:{timeSec}</div>;\n}\n`,
    'utf8'
  )
  const intlExplicitRes = await handleWave4ToolCall(
    'ovs_verify_motion_determinism',
    { sourceFilePath: intlExplicitPath, allowFontFallback: true },
    { allowedRoots: [dir] }
  )
  assert.equal(intlExplicitRes.isToolError, false)
  assert.equal(intlExplicitRes.result.deterministic, true)

  // Live stdio MCP spot-check on R4 traps + healthy follow-up
  const client = startMcpClient({
    HOME: stateDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: dir
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-r4-test', version: '1.0.0' }
  })
  for (const [label, filePath] of [
    ['sneaky()', sneakyHelperPath],
    ['Object.getPrototypeOf(Date)', dateProtoEscapePath],
    ['Intl.DateTimeFormat().format()', intlFormatPath]
  ]) {
    const res = await client.callTool('ovs_verify_motion_determinism', {
      sourceFilePath: filePath,
      allowFontFallback: true
    })
    assert.equal(res.isError, true, `${label} must fail closed via live stdio`)
    assert.equal(res.structured.deterministic, false, `${label} must report deterministic=false via live stdio`)
  }
  const helperStdio = await client.callTool('ovs_verify_motion_determinism', {
    sourceFilePath: helperExportsPath,
    allowFontFallback: true
  })
  assert.equal(helperStdio.isError, false)
  assert.equal(helperStdio.structured.deterministic, true)
})
