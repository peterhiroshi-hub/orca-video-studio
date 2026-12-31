// Item #1411 Project Akina 2.0 Wave 7 Finale:
// Dual-Brain Pre-Publish Virality & Attention Gate (+1 MCP Tool -> 62):
// - Live Stdio MCP tools/list returns exact 62 tools incl. ovs_evaluate_virality_and_attention, 0 unregistered ovs_* in ovs://manuals/*;
// - Static black silent 0-3s opening -> hookScore < 55 & BLOCKED_DUAL_BRAIN_GATE + TikTok/Reels bottom-right CTA collision
//   pinpoints exact clipId, startSec/endSec, overlapRatio > 0, severity: "blocking";
// - High-contrast dynamic opening + early audio/hook + safe-zone reflow + Visual Bible -> READY_TO_PUBLISH
//   (passed: true, hookScore >= 85, aestheticScore >= 90, 0 hard vetoes, 0 blocking collisions)
//   + real decodable heatmap PNG & JSON artifact under authorized project root with #1217 tl_main isolation;
// - Dangling symlink pointing outside project root -> structured 403 SANDBOX_VIOLATION BEFORE mkdirSync (zero outside dir created);
// - cloud_brain_activity without valid costEstimateToken -> 402 COST_ESTIMATE_REQUIRED;
//   with valid token & unconfigured credentials -> 424 PROVIDER_REQUIRED;
// - Invalid/duplicate targetPlatforms & out-of-range hookFloor/aestheticFloor -> 400 INVALID_SCHEMA (live stdio -32602/toolError);
// - 13/13 shared Core SHA-256 parity (07f5080f), 78/78 Core skills, 11/11 vendor < 512,000 B (workbench-modals.js < 470,000 B),
//   worker/editor isolation, and 0 B protected file diff.

import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { decodePngRgba } from './akina-wave4-local-intel.mjs'
import { handleWave5ToolCall } from './akina-wave5-editing-workflows.mjs'
import { invokeHiggsfieldModel, mintHiggsfieldBudgetToken } from './akina-wave6-creative-memory-brandkit.mjs'
import {
  handleWave7ToolCall,
  WAVE7_TOOL_NAMES,
  WAVE7_TOOLS
} from './akina-wave7-virality-attention.mjs'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'
import { MCP_TOOL_NAMES, TOOLS } from './mcp-server.mjs'

const { createBlankStudioProject, createRationalTime, createTimeRange, createTimelineInProject } = coreSchemaBundle
const { VENDOR_PROVENANCE } = workbenchUiBundle

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(REPO_ROOT, 'src', 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const CORE_ROOT = '/Users/mahao/orca/workspaces/video-studio-core/item-1477-akina-v22-core'
const PINNED_CORE_SHA = '07f5080f38efa0cab70fb66f95d59f1a5133fc11'

const EXPECTED_SHARED_13_SHA256 = {
  'src/akina-wave7-virality-attention.mjs': 'cbb4f53d835b48910eb3721c5996c710a41f63ab438af0562baf46f8d65444b6',
  'src/akina-wave6-creative-memory-brandkit.mjs': 'ebeca1dbe82eed0691292e59aa006b98c1001929cef025b62b6f0eb51adee0da',
  'src/akina-wave5-editing-workflows.mjs': '5785ec2579a39e2dd3661fdc4528f1fac89fd77e2bb91b3f91305cfa5d77de5c',
  'src/akina-wave4-local-intel.mjs': 'adebd65388b607498f73e2588e5e20eab927c13d53eb0ffec739db2ab512f5f5',
  'src/mcp-server.mjs': '770b72ffc251271382a6a2da91320d07bda993d97070dbfd1fafab06e8c0d6ca',
  'src/wave3-bridge-core.mjs': '6fa31154adba80b72db26b68ca12c243a79849120cbd3dcb82c7a94ebbbdcdd0',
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
  'src/akina-wave7-virality-attention.mjs': 'apps/desktop/resources/mcp/akina-wave7-virality-attention.mjs',
  'src/akina-wave6-creative-memory-brandkit.mjs': 'apps/desktop/resources/mcp/akina-wave6-creative-memory-brandkit.mjs',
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

function withIsolatedEnv(t, homeDir, stateDir) {
  const prevHome = process.env.HOME
  const prevState = process.env.OVS_STATE_DIR
  process.env.HOME = homeDir
  process.env.OVS_STATE_DIR = stateDir
  t.after(() => {
    if (prevHome === undefined) delete process.env.HOME
    else process.env.HOME = prevHome
    if (prevState === undefined) delete process.env.OVS_STATE_DIR
    else process.env.OVS_STATE_DIR = prevState
  })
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

function readPngIhdr(filePath) {
  const buf = fs.readFileSync(filePath)
  assert.deepEqual(buf.subarray(0, 8), Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  assert.equal(buf.subarray(12, 16).toString('ascii'), 'IHDR')
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20)
  }
}

function createBlackSilentMp4(outPath, durationSec = 4.0) {
  execFileSync('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-f',
    'lavfi',
    '-i',
    `color=c=0x000000:s=320x180:r=24:d=${durationSec}`,
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    outPath
  ])
}

function createDynamicHeroMp4WithAudio(outPath, durationSec = 4.0) {
  const seg0Dur = Number(Math.min(1.4, durationSec * 0.45).toFixed(3))
  const seg1Dur = Number(Math.max(0.2, durationSec - seg0Dur).toFixed(3))
  execFileSync('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-f',
    'lavfi',
    '-i',
    `color=c=0x0F172A:s=320x180:r=24:d=${seg0Dur}`,
    '-f',
    'lavfi',
    '-i',
    `color=c=0x38BDF8:s=140x90:r=24:d=${seg0Dur}`,
    '-f',
    'lavfi',
    '-i',
    `color=c=0x1E293B:s=320x180:r=24:d=${seg1Dur}`,
    '-f',
    'lavfi',
    '-i',
    `color=c=0xF59E0B:s=160x100:r=24:d=${seg1Dur}`,
    '-f',
    'lavfi',
    '-i',
    `sine=frequency=520:sample_rate=48000:duration=${durationSec}`,
    '-filter_complex',
    '[0:v][1:v]overlay=x=24:y=32:shortest=1[seg0];[2:v][3:v]overlay=x=120:y=44:shortest=1[seg1];[seg0][seg1]concat=n=2:v=1:a=0[vout]',
    '-map',
    '[vout]',
    '-map',
    '4:a:0',
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    '-c:a',
    'aac',
    '-b:a',
    '128k',
    outPath
  ])
}

function createDynamicSilentMp4(outPath, durationSec = 3.0) {
  execFileSync('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-f',
    'lavfi',
    '-i',
    `color=c=0x1E293B:s=320x180:r=24:d=${durationSec}`,
    '-f',
    'lavfi',
    '-i',
    `color=c=0xF59E0B:s=160x100:r=24:d=${durationSec}`,
    '-filter_complex',
    '[0:v][1:v]overlay=x=80:y=40:shortest=1[vout]',
    '-map',
    '[vout]',
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    outPath
  ])
}

function createAudibleWav(outPath, durationSec = 1.5) {
  execFileSync('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-f',
    'lavfi',
    '-i',
    `sine=frequency=660:sample_rate=48000:duration=${durationSec}`,
    '-c:a',
    'pcm_s16le',
    outPath
  ])
}

function writeProject(dir, name, extra = {}) {
  const proj = createBlankStudioProject({ name, fps: 24 })
  const merged = { ...proj, ...extra }
  const p = path.join(dir, `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ovs.json`)
  fs.writeFileSync(p, `${JSON.stringify(merged, null, 2)}\n`, 'utf8')
  return p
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
  let stderrText = ''
  const rl = readline.createInterface({ input: child.stdout, crlfDelay: Infinity })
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
  return {
    request(method, params = {}) {
      const id = nextId++
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          pending.delete(id)
          reject(new Error(`MCP timeout for ${method}: stderr=${stderrText}`))
        }, 25_000)
        pending.set(id, {
          resolve: (msg) => {
            clearTimeout(timer)
            resolve(msg)
          }
        })
        child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
      })
    },
    async callTool(name, args = {}) {
      const res = await this.request('tools/call', { name, arguments: args })
      assert.equal(res.error, undefined, `RPC error for ${name}: ${JSON.stringify(res.error)}`)
      const text = res.result?.content?.[0]?.text ?? '{}'
      return {
        isError: Boolean(res.result?.isError),
        rawText: text,
        structured: JSON.parse(text)
      }
    },
    close() {
      rl.close()
      child.kill('SIGTERM')
    }
  }
}

test('Item #1411 Wave 7 (1): Static black silent 0-3s opening -> hookScore < 55 & BLOCKED_DUAL_BRAIN_GATE + TikTok/Reels CTA collision', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w7-blk-home-')
  const stateDir = makeTempDir(t, 'ovs-w7-blk-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-w7-blk-proj-')

  const blackMp4 = path.join(projDir, 'black-silent.mp4')
  createBlackSilentMp4(blackMp4, 4.0)

  const draftProj = createBlankStudioProject({ name: 'Draft Blocked Cut', fps: 24 })
  const blockedDoc = {
    ...draftProj,
    tracks: draftProj.tracks.map((trk) => {
      if (trk.kind === 'video') {
        return {
          ...trk,
          clips: [
            {
              id: 'clip_black_open',
              name: 'Black Silent Intro',
              timelineStart: createRationalTime(0, 24),
              sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(96, 24)),
              mediaRef: { uri: blackMp4, kind: 'video', mimeType: 'video/mp4' },
              takes: [],
              markers: [],
              subtitleCues: [],
              beatMarkers: [],
              enabled: true
            },
            {
              id: 'clip_cta_bad',
              name: 'TikTok Rail CTA',
              timelineStart: createRationalTime(48, 24),
              sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(48, 24)),
              mediaRef: { uri: 'ovs://motion/cta', kind: 'generated', mimeType: 'application/json' },
              takes: [],
              markers: [],
              subtitleCues: [],
              beatMarkers: [],
              enabled: true,
              metadata: {
                transparentAlpha: true,
                ctaBox: { x0: 0.84, y0: 0.58, x1: 0.98, y1: 0.78 }
              }
            }
          ]
        }
      }
      return trk
    })
  }
  const blockedPath = writeProject(projDir, 'Draft Blocked', blockedDoc)
  const res = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    {
      projectPath: blockedPath,
      targetPlatforms: ['tiktok', 'instagram_reels'],
      hookFloor: 85,
      aestheticFloor: 90
    },
    { projectPath: blockedPath, allowedRoots: [projDir] }
  )

  assert.equal(res.isToolError, false)
  assert.ok(res.result.hookScore < 55, `Expected hookScore < 55, got ${res.result.hookScore}`)
  assert.equal(res.result.dualBrainGate.passed, false)
  assert.equal(res.result.dualBrainGate.releaseVerdict, 'BLOCKED_DUAL_BRAIN_GATE')
  assert.equal(res.result.dualBrainGate.brainB_viralityAndAttention.hookPassed, false)
  assert.ok(res.result.dualBrainGate.brainB_viralityAndAttention.blockingSafeZoneCollisions > 0)

  for (const platform of ['tiktok', 'instagram_reels']) {
    const hit = res.result.safeZoneCollisions.find(
      (c) => c.platform === platform && c.clipId === 'clip_cta_bad'
    )
    assert.ok(hit, `Expected safe-zone collision for ${platform} on clip_cta_bad`)
    assert.equal(hit.startSec, 2)
    assert.equal(hit.endSec, 4)
    assert.ok(hit.overlapRatio > 0)
    assert.equal(hit.severity, 'blocking')
  }
})

test('Item #1411 Wave 7 (2): Dynamic opening + early audio/hook + safe-zone reflow -> READY_TO_PUBLISH + decodable heatmap PNG/JSON + #1217 tl_main isolation', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w7-ready-home-')
  const stateDir = makeTempDir(t, 'ovs-w7-ready-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-w7-ready-proj-')

  const heroMp4 = path.join(projDir, 'hero-dynamic.mp4')
  createDynamicHeroMp4WithAudio(heroMp4)

  const baseProj = createBlankStudioProject({ name: 'Polished Multi-Timeline', fps: 24 })
  const polishedTracks = baseProj.tracks.map((trk) => {
    if (trk.kind === 'video') {
      return {
        ...trk,
        clips: [
          {
            id: 'clip_hero_open',
            name: 'Hero Product Dynamic Open',
            timelineStart: createRationalTime(0, 24),
            sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(96, 24)),
            mediaRef: { uri: heroMp4, kind: 'video', mimeType: 'video/mp4' },
            takes: [],
            markers: [
              {
                id: 'mk_hook_1',
                name: 'Hook Beat',
                kind: 'chapter',
                time: createRationalTime(6, 24),
                color: '#38BDF8'
              }
            ],
            subtitleCues: [],
            beatMarkers: [],
            enabled: true
          },
          {
            id: 'clip_cta_safe',
            name: 'Safe-Zone Reflowed CTA',
            timelineStart: createRationalTime(48, 24),
            sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(48, 24)),
            mediaRef: { uri: 'ovs://motion/cta_safe', kind: 'generated', mimeType: 'application/json' },
            takes: [],
            markers: [],
            subtitleCues: [],
            beatMarkers: [],
            enabled: true,
            metadata: {
              transparentAlpha: true,
              safeZoneReflowed: true,
              ctaBox: { x0: 0.12, y0: 0.24, x1: 0.72, y1: 0.38 }
            }
          }
        ]
      }
    }
    if (trk.kind === 'subtitle') {
      return {
        ...trk,
        clips: [
          {
            id: 'sub_clip_1',
            name: 'Hook Subtitles',
            timelineStart: createRationalTime(0, 24),
            sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(96, 24)),
            mediaRef: { uri: 'ovs://subtitle/s1', kind: 'generated', mimeType: 'text/plain' },
            takes: [],
            markers: [],
            beatMarkers: [],
            enabled: true,
            metadata: {
              safeZoneReflowed: true,
              hudSafeZones: { platformSafeProfile: 'tiktok_reels_9_16' }
            },
            subtitleCues: [
              {
                id: 'cue_hook_01',
                range: createTimeRange(createRationalTime(4, 24), createRationalTime(48, 24)),
                text: '9-Bar Espresso Precision',
                style: { position: 'bottom', color: '#F4F2EE', fontSize: 24 }
              }
            ]
          }
        ]
      }
    }
    return trk
  })

  const withMain = {
    ...baseProj,
    visualBible: {
      locked: true,
      palette: ['#38BDF8', '#F59E0B', '#0F172A'],
      filmGrainAndLut: 'lut_kodak_2383_print',
      lightingAndLens: '35mm studio rim light',
      typographyRule: 'Swiss 4-zone safe grid'
    }
  }
  const withVertical = createTimelineInProject(withMain, {
    id: 'tl_vertical_9_16',
    name: 'Vertical 9:16 Cut',
    settings: { width: 1080, height: 1920, fps: 24 },
    tracks: polishedTracks,
    switchTo: false
  })
  const projPath = writeProject(projDir, 'Polished Ready', withVertical)

  const tlMainBefore = JSON.parse(fs.readFileSync(projPath, 'utf8')).timelines.find((tl) => tl.id === 'tl_main')
  const tlMainTracksHashBefore = createHash('sha256').update(JSON.stringify(tlMainBefore.tracks)).digest('hex')

  const res = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    {
      projectPath: projPath,
      timelineId: 'tl_vertical_9_16',
      targetPlatforms: ['tiktok', 'instagram_reels', 'youtube_shorts', 'youtube_16_9'],
      hookFloor: 85,
      aestheticFloor: 90
    },
    { projectPath: projPath, allowedRoots: [projDir] }
  )

  assert.equal(res.isToolError, false)
  assert.equal(res.result.timelineId, 'tl_vertical_9_16')
  assert.equal(res.result.dualBrainGate.passed, true)
  assert.equal(res.result.dualBrainGate.releaseVerdict, 'READY_TO_PUBLISH')
  assert.ok(res.result.hookScore >= 85, `Expected hookScore >= 85, got ${res.result.hookScore}`)
  assert.ok(
    res.result.dualBrainGate.brainA_cinematicAesthetic.score >= 90,
    `Expected aestheticScore >= 90, got ${res.result.dualBrainGate.brainA_cinematicAesthetic.score}`
  )
  assert.equal(res.result.dualBrainGate.brainA_cinematicAesthetic.hardVetoes, 0)
  assert.equal(res.result.dualBrainGate.brainB_viralityAndAttention.blockingSafeZoneCollisions, 0)

  const { heatmapPngPath, reportJsonPath } = res.result.artifacts
  assert.ok(heatmapPngPath.startsWith(projDir))
  assert.ok(reportJsonPath.startsWith(projDir))
  assert.equal(fs.existsSync(heatmapPngPath), true)
  assert.equal(fs.existsSync(reportJsonPath), true)
  const ihdr = readPngIhdr(heatmapPngPath)
  assert.equal(ihdr.width, 324)
  assert.equal(ihdr.height, 576)
  const decodedPng = decodePngRgba(fs.readFileSync(heatmapPngPath))
  assert.notEqual(decodedPng, null)
  assert.equal(decodedPng.width, 324)
  assert.equal(decodedPng.height, 576)

  const reportJson = JSON.parse(fs.readFileSync(reportJsonPath, 'utf8'))
  assert.equal(reportJson.timelineId, 'tl_vertical_9_16')
  assert.equal(reportJson.dualBrainGate.releaseVerdict, 'READY_TO_PUBLISH')

  // #1217 tl_main isolation: tl_main tracks must remain byte-for-byte untouched
  const tlMainAfter = JSON.parse(fs.readFileSync(projPath, 'utf8')).timelines.find((tl) => tl.id === 'tl_main')
  const tlMainTracksHashAfter = createHash('sha256').update(JSON.stringify(tlMainAfter.tracks)).digest('hex')
  assert.equal(tlMainTracksHashAfter, tlMainTracksHashBefore)
})

test('Item #1411 Wave 7 (3): Dangling symlink, cloud_brain_activity 402/424, and strict schema validation', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w7-sec-home-')
  const stateDir = makeTempDir(t, 'ovs-w7-sec-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-w7-sec-proj-')
  const outsideDir = makeTempDir(t, 'ovs-w7-sec-out-')
  const projPath = writeProject(projDir, 'Wave7 Security')
  const ctx = { projectPath: projPath, allowedRoots: [projDir] }

  // 1. Dangling symlink pointing outside project root -> 403 SANDBOX_VIOLATION BEFORE mkdirSync
  const outsideTarget = path.join(outsideDir, 'nonexistent-virality-out')
  fs.mkdirSync(path.join(projDir, 'assets'), { recursive: true })
  const viralityLink = path.join(projDir, 'assets', 'virality')
  fs.symlinkSync(outsideTarget, viralityLink)
  const symRes = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    { projectPath: projPath },
    ctx
  )
  assert.equal(symRes.isToolError, true)
  assert.equal(symRes.result.statusCode, 403)
  assert.equal(symRes.result.code, 'SANDBOX_VIOLATION')
  assert.equal(fs.existsSync(outsideTarget), false)
  fs.unlinkSync(viralityLink)

  // 2. cloud_brain_activity without valid costEstimateToken -> 402 COST_ESTIMATE_REQUIRED
  const noTokRes = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    { projectPath: projPath, analysisMode: 'cloud_brain_activity' },
    ctx
  )
  assert.equal(noTokRes.isToolError, true)
  assert.equal(noTokRes.result.statusCode, 402)
  assert.equal(noTokRes.result.code, 'COST_ESTIMATE_REQUIRED')

  // Tampered params vs quote -> 402 COST_ESTIMATE_REQUIRED
  const quoteRes = await handleWave5ToolCall(
    'ovs_estimate_workflow_cost',
    {
      workflowId: 'multi_aspect_reframe',
      executionTier: 'cloud_paid',
      projectPath: projPath,
      params: { targetPlatforms: ['tiktok'], hookFloor: 85 }
    },
    ctx
  )
  assert.equal(quoteRes.isToolError, false)
  const validW5Token = quoteRes.result.costEstimateToken

  const tamperedRes = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    {
      projectPath: projPath,
      analysisMode: 'cloud_brain_activity',
      targetPlatforms: ['youtube_16_9'],
      hookFloor: 85,
      costEstimateToken: validW5Token
    },
    ctx
  )
  assert.equal(tamperedRes.isToolError, true)
  assert.equal(tamperedRes.result.statusCode, 402)
  assert.equal(tamperedRes.result.code, 'COST_ESTIMATE_REQUIRED')

  // Valid ovsw5 token & unconfigured credentials -> 424 PROVIDER_REQUIRED
  const w5ValidRes = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    {
      projectPath: projPath,
      analysisMode: 'cloud_brain_activity',
      targetPlatforms: ['tiktok'],
      hookFloor: 85,
      costEstimateToken: validW5Token
    },
    ctx
  )
  assert.equal(w5ValidRes.isToolError, true)
  assert.equal(w5ValidRes.result.statusCode, 424)
  assert.equal(w5ValidRes.result.code, 'PROVIDER_REQUIRED')

  // Valid higgsfield brain_activity token & unconfigured credentials -> 424 PROVIDER_REQUIRED
  const hfToken = mintHiggsfieldBudgetToken('brain_activity', 0.15, ctx)
  const hfValidRes = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    {
      projectPath: projPath,
      analysisMode: 'cloud_brain_activity',
      costEstimateToken: hfToken
    },
    ctx
  )
  assert.equal(hfValidRes.isToolError, true)
  assert.equal(hfValidRes.result.statusCode, 424)
  assert.equal(hfValidRes.result.code, 'PROVIDER_REQUIRED')

  // 3. Invalid/duplicate targetPlatforms & out-of-range hookFloor/aestheticFloor -> 400 INVALID_SCHEMA
  for (const badArgs of [
    { projectPath: projPath, targetPlatforms: [] },
    { projectPath: projPath, targetPlatforms: ['tiktok', 'tiktok'] },
    { projectPath: projPath, targetPlatforms: ['invalid_platform'] },
    { projectPath: projPath, hookFloor: -1 },
    { projectPath: projPath, hookFloor: 101 },
    { projectPath: projPath, aestheticFloor: -5 },
    { projectPath: projPath, aestheticFloor: 120 }
  ]) {
    const errRes = await handleWave7ToolCall('ovs_evaluate_virality_and_attention', badArgs, ctx)
    assert.equal(errRes.isToolError, true, `Expected INVALID_SCHEMA for ${JSON.stringify(badArgs)}`)
    assert.equal(errRes.result.statusCode, 400)
    assert.equal(errRes.result.code, 'INVALID_SCHEMA')
  }
})

test('Item #1411 Wave 7 (4): Live Stdio MCP (62 tools, -32602/INVALID_SCHEMA, 0 unregistered ovs_*), 13/13 SHA-256 parity, 78/78 skills, 11/11 vendor < 512,000 B & isolation', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w7-mcp-home-')
  const stateDir = makeTempDir(t, 'ovs-w7-mcp-state-')
  const projDir = makeTempDir(t, 'ovs-w7-mcp-proj-')
  const projPath = writeProject(projDir, 'MCP Wave7 Project')

  const client = startMcpClient({
    HOME: homeDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: projDir
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-w7-stdio-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  const listRes = await client.request('tools/list', {})
  assert.equal(listRes.error, undefined)
  assert.equal(listRes.result.tools.length, 62)
  assert.equal(WAVE7_TOOLS.length, 1)
  assert.equal(WAVE7_TOOL_NAMES.length, 1)
  assert.equal(TOOLS.length, 62)
  assert.equal(MCP_TOOL_NAMES.length, 62)

  const toolSet = new Set(listRes.result.tools.map((tool) => tool.name))
  for (const name of WAVE7_TOOL_NAMES) {
    assert.ok(toolSet.has(name), `Missing Wave 7 tool ${name} in live stdio tools/list`)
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

  // Live stdio schema rejection (-32602 or 400 INVALID_SCHEMA)
  const badStdioRes = await client.request('tools/call', {
    name: 'ovs_evaluate_virality_and_attention',
    arguments: { projectPath: projPath, targetPlatforms: ['tiktok', 'tiktok'], hookFloor: 150 }
  })
  if (badStdioRes.error) {
    assert.equal(badStdioRes.error.code, -32602)
  } else {
    assert.equal(badStdioRes.result?.isError, true)
    const parsedErr = JSON.parse(badStdioRes.result?.content?.[0]?.text ?? '{}')
    assert.equal(parsedErr.code, 'INVALID_SCHEMA')
  }

  // Live stdio invocation
  const okStdio = await client.callTool('ovs_evaluate_virality_and_attention', {
    projectPath: projPath,
    targetPlatforms: ['tiktok']
  })
  assert.equal(okStdio.isError, false)
  assert.equal(okStdio.rawText.includes('[REDACTED]'), false)
  assert.equal(okStdio.structured.ok, true)
  assert.equal(okStdio.structured.dualBrainGate.releaseVerdict, 'BLOCKED_DUAL_BRAIN_GATE')

  // 13/13 shared Core SHA-256 parity + 78/78 Core skills + THIRD_PARTY_NOTICES.md
  for (const [relPath, expectedSha] of Object.entries(EXPECTED_SHARED_13_SHA256)) {
    const pluginPath = path.join(REPO_ROOT, relPath)
    assert.equal(sha256File(pluginPath), expectedSha, `SHA-256 mismatch for ${relPath}`)
    if (fs.existsSync(CORE_ROOT)) {
      const corePath = path.join(CORE_ROOT, SHARED_CORE_PATH_MAP[relPath])
      assert.equal(
        Buffer.compare(fs.readFileSync(pluginPath), fs.readFileSync(corePath)),
        0,
        `Core byte mismatch: ${relPath}`
      )
    }
  }
  if (fs.existsSync(CORE_ROOT)) {
    const coreSkills = collectFilesRecursive(path.join(CORE_ROOT, 'skills'))
    assert.equal(coreSkills.length, 78)
    for (const cf of coreSkills) {
      const rel = path.relative(CORE_ROOT, cf)
      assert.equal(
        Buffer.compare(fs.readFileSync(cf), fs.readFileSync(path.join(REPO_ROOT, rel))),
        0,
        `Skill mismatch: ${rel}`
      )
    }
    assert.equal(
      Buffer.compare(
        fs.readFileSync(path.join(CORE_ROOT, 'THIRD_PARTY_NOTICES.md')),
        fs.readFileSync(path.join(REPO_ROOT, 'THIRD_PARTY_NOTICES.md'))
      ),
      0
    )
  }

  // Ensure akina-wave7-virality-attention.mjs is NEVER imported into worker.ts or src/editor/**
  const workerSrc = fs.readFileSync(path.join(REPO_ROOT, 'src', 'worker.ts'), 'utf8')
  assert.equal(workerSrc.includes('akina-wave7-virality-attention'), false)
  for (const editorFile of collectFilesRecursive(path.join(REPO_ROOT, 'src', 'editor'))) {
    const src = fs.readFileSync(editorFile, 'utf8')
    assert.equal(
      src.includes('akina-wave7-virality-attention'),
      false,
      `${editorFile} must not reference akina-wave7`
    )
  }

  // Verify 11/11 vendor files pinned to 07f5080f & < 512,000 B (workbench-modals.js < 470,000 B) & W3C SVG NS preserved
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
    if (file === 'workbench-modals.js') {
      assert.ok(buf.length < 470_000, `workbench-modals.js (${buf.length} B) must be < 470,000 B`)
    }
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256)
  }
  const reactVendor = fs.readFileSync(path.join(VENDOR_DIR, 'react-vendor.js'), 'utf8')
  assert.equal(reactVendor.includes('ovs-offline://www.w3.org/2000/svg'), false)
})

test('Item #1411 Wave 7 R2 (1411-W7-R1-P1-01): Probes embedded video audio across full timeline (>=3.0s & after intro SFX) while still flagging silent >=3.0s clips', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w7-r2-p1-home-')
  const stateDir = makeTempDir(t, 'ovs-w7-r2-p1-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-w7-r2-p1-proj-')

  const clip3sAudioA = path.join(projDir, 'clip-3s-a.mp4')
  const clip3sAudioB = path.join(projDir, 'clip-3s-b.mp4')
  const clip45sAudio = path.join(projDir, 'clip-45s.mp4')
  const clip3sSilent = path.join(projDir, 'clip-3s-silent.mp4')
  const introSfxWav = path.join(projDir, 'intro-sfx.wav')
  createDynamicHeroMp4WithAudio(clip3sAudioA, 3.0)
  createDynamicHeroMp4WithAudio(clip3sAudioB, 3.0)
  createDynamicHeroMp4WithAudio(clip45sAudio, 4.5)
  createDynamicSilentMp4(clip3sSilent, 3.0)
  createAudibleWav(introSfxWav, 1.5)

  const buildProject = (name, videoClipsInput, audioClipsInput) => {
    const base = createBlankStudioProject({ name, fps: 24 })
    return {
      ...base,
      visualBible: {
        locked: true,
        palette: ['#38BDF8', '#F59E0B', '#0F172A'],
        filmGrainAndLut: 'lut_kodak_2383_print',
        lightingAndLens: '35mm studio rim light',
        typographyRule: 'Swiss 4-zone safe grid'
      },
      nodeGraphs: [
        {
          id: 'ng_lut_main',
          name: 'Main LUT',
          nodes: [{ id: 'n_lut', kind: 'lut_3d', enabled: true, params: { lutId: 'lut_kodak_2383_print' } }],
          edges: []
        }
      ],
      tracks: base.tracks.map((trk) => {
        if (trk.kind === 'video') {
          return {
            ...trk,
            clips: videoClipsInput.map((c, idx) => ({
              id: c.id,
              name: `Shot ${idx + 1}`,
              timelineStart: createRationalTime(c.startFrames, 24),
              sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(c.durFrames, 24)),
              mediaRef: { uri: c.uri, kind: 'video', mimeType: 'video/mp4' },
              takes: [],
              markers:
                idx === 0
                  ? [{ id: 'mk_open', name: 'Hook', kind: 'chapter', time: createRationalTime(4, 24), color: '#38BDF8' }]
                  : [],
              subtitleCues: [],
              beatMarkers: [],
              enabled: true
            }))
          }
        }
        if (trk.kind === 'audio') {
          return {
            ...trk,
            clips: audioClipsInput.map((a) => ({
              id: a.id,
              name: 'Intro SFX',
              timelineStart: createRationalTime(a.startFrames, 24),
              sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(a.durFrames, 24)),
              mediaRef: { uri: a.uri, kind: 'audio', mimeType: 'audio/wav' },
              takes: [],
              markers: [],
              subtitleCues: [],
              beatMarkers: [],
              enabled: true
            }))
          }
        }
        if (trk.kind === 'subtitle') {
          return {
            ...trk,
            clips: [
              {
                id: 'sub_hook_r2',
                name: 'Hook & CTA Subtitles',
                timelineStart: createRationalTime(0, 24),
                sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(144, 24)),
                mediaRef: { uri: 'ovs://subtitle/r2', kind: 'subtitle', mimeType: 'text/plain' },
                takes: [],
                markers: [],
                beatMarkers: [],
                enabled: true,
                metadata: { safeZoneReflowed: true, hudSafeZones: { platformSafeProfile: 'tiktok_reels_9_16' } },
                subtitleCues: [
                  {
                    id: 'cue_hook_r2',
                    range: createTimeRange(createRationalTime(4, 24), createRationalTime(48, 24)),
                    text: '9-Bar Espresso Precision',
                    style: { position: 'bottom', color: '#F4F2EE', fontSize: 24 }
                  },
                  {
                    id: 'cue_cta_r2',
                    range: createTimeRange(createRationalTime(108, 24), createRationalTime(36, 24)),
                    text: 'Order Akina Pro Today',
                    style: { position: 'bottom', color: '#F4F2EE', fontSize: 24 }
                  }
                ]
              }
            ]
          }
        }
        return trk
      })
    }
  }

  // Case 1: Two consecutive 3s embedded-audio H.264+AAC video clips (0-3s, 3-6s), no standalone audio track
  const twoShotPath = writeProject(
    projDir,
    'Two Shot Embedded Audio',
    buildProject(
      'Two Shot Embedded Audio',
      [
        { id: 'v_0_3', startFrames: 0, durFrames: 72, uri: clip3sAudioA },
        { id: 'v_3_6', startFrames: 72, durFrames: 72, uri: clip3sAudioB }
      ],
      []
    )
  )
  const res1 = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    { projectPath: twoShotPath, targetPlatforms: ['tiktok'], hookFloor: 85, aestheticFloor: 90 },
    { projectPath: twoShotPath, allowedRoots: [projDir] }
  )
  assert.equal(res1.isToolError, false)
  const deadAirSeconds1 = res1.result.retentionCurve
    .filter((p) => p.reasonCode === 'DEAD_AIR_GAP')
    .map((p) => p.second)
  assert.deepEqual(deadAirSeconds1, [])
  assert.equal(res1.result.dualBrainGate.brainA_cinematicAesthetic.hardVetoes, 0)
  assert.ok(
    res1.result.dualBrainGate.brainA_cinematicAesthetic.score >= 90,
    `Expected brainA >= 90, got ${res1.result.dualBrainGate.brainA_cinematicAesthetic.score}`
  )
  assert.equal(res1.result.dualBrainGate.brainB_viralityAndAttention.blockingSafeZoneCollisions, 0)
  assert.equal(res1.result.dualBrainGate.releaseVerdict, 'READY_TO_PUBLISH')

  // Case 2: Intro standalone SFX (0-1.5s) + embedded-audio video clip (1.5-6s)
  const introSfxPath = writeProject(
    projDir,
    'Intro SFX Plus Embedded Video',
    buildProject(
      'Intro SFX Plus Embedded Video',
      [
        { id: 'v_0_15_silent', startFrames: 0, durFrames: 36, uri: clip3sSilent },
        { id: 'v_15_6', startFrames: 36, durFrames: 108, uri: clip45sAudio }
      ],
      [{ id: 'a_intro_sfx', startFrames: 0, durFrames: 36, uri: introSfxWav }]
    )
  )
  const res2 = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    { projectPath: introSfxPath, targetPlatforms: ['tiktok'], hookFloor: 85, aestheticFloor: 90 },
    { projectPath: introSfxPath, allowedRoots: [projDir] }
  )
  assert.equal(res2.isToolError, false)
  const deadAirSeconds2 = res2.result.retentionCurve
    .filter((p) => p.reasonCode === 'DEAD_AIR_GAP')
    .map((p) => p.second)
  assert.deepEqual(deadAirSeconds2, [])
  assert.equal(res2.result.dualBrainGate.brainA_cinematicAesthetic.hardVetoes, 0)
  assert.equal(res2.result.dualBrainGate.releaseVerdict, 'READY_TO_PUBLISH')

  // Case 3: Negative control — silent video clip at 3-6s (no audio stream)
  const silentSecondPath = writeProject(
    projDir,
    'Silent Second Clip',
    buildProject(
      'Silent Second Clip',
      [
        { id: 'v_0_3_ok', startFrames: 0, durFrames: 72, uri: clip3sAudioA },
        { id: 'v_3_6_silent', startFrames: 72, durFrames: 72, uri: clip3sSilent }
      ],
      []
    )
  )
  const res3 = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    { projectPath: silentSecondPath, targetPlatforms: ['tiktok'], hookFloor: 85, aestheticFloor: 90 },
    { projectPath: silentSecondPath, allowedRoots: [projDir] }
  )
  assert.equal(res3.isToolError, false)
  const deadAirSeconds3 = res3.result.retentionCurve
    .filter((p) => p.reasonCode === 'DEAD_AIR_GAP')
    .map((p) => p.second)
  assert.deepEqual(deadAirSeconds3, [3, 4, 5])
  assert.ok(res3.result.dualBrainGate.brainA_cinematicAesthetic.violationCodes.includes('AUDIO_MIDFILM_SILENCE_GAP'))
  assert.equal(res3.result.dualBrainGate.releaseVerdict, 'BLOCKED_DUAL_BRAIN_GATE')
})

test('Item #1411 Wave 7 R2 (1411-W7-R1-P2-01 & 1411-W7-R1-P2-02): Binds canonicalProjectRoot on ovsw6hf tokens and rejects NUL/control chars in timelineId', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w7-r2-p2-home-')
  const stateDir = makeTempDir(t, 'ovs-w7-r2-p2-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDirA = makeTempDir(t, 'ovs-w7-r2-proj-a-')
  const projDirB = makeTempDir(t, 'ovs-w7-r2-proj-b-')
  const projPathA = writeProject(projDirA, 'Project A')
  const projPathB = writeProject(projDirB, 'Project B')

  // 1411-W7-R1-P2-01: dryRunQuoteOnly quote minted for Project A works on Project A (424 PROVIDER_REQUIRED)
  // and is rejected with 402 COST_ESTIMATE_REQUIRED when replayed against Project B
  const synthCred = ['hf', 'r2', 'quote'].join('_')
  const quoteA = await invokeHiggsfieldModel(
    {
      providerId: 'higgsfield',
      modelId: 'brain_activity',
      dryRunQuoteOnly: true,
      projectPath: projPathA
    },
    { higgsfieldApiKey: synthCred, projectPath: projPathA, allowedRoots: [projDirA] }
  )
  assert.equal(quoteA.ok, true)
  const tokenA = quoteA.costEstimateToken
  assert.match(tokenA, /^ovsw6hf\./)

  const callOnA = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    {
      projectPath: projPathA,
      analysisMode: 'cloud_brain_activity',
      costEstimateToken: tokenA
    },
    { projectPath: projPathA, allowedRoots: [projDirA] }
  )
  assert.equal(callOnA.isToolError, true)
  assert.equal(callOnA.result.statusCode, 424)
  assert.equal(callOnA.result.code, 'PROVIDER_REQUIRED')

  const replayOnB = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    {
      projectPath: projPathB,
      analysisMode: 'cloud_brain_activity',
      costEstimateToken: tokenA
    },
    { projectPath: projPathB, allowedRoots: [projDirB] }
  )
  assert.equal(replayOnB.isToolError, true)
  assert.equal(replayOnB.result.statusCode, 402)
  assert.equal(replayOnB.result.code, 'COST_ESTIMATE_REQUIRED')

  const unscopedToken = mintHiggsfieldBudgetToken('brain_activity', 0.15, {})
  const unscopedOnA = await handleWave7ToolCall(
    'ovs_evaluate_virality_and_attention',
    {
      projectPath: projPathA,
      analysisMode: 'cloud_brain_activity',
      costEstimateToken: unscopedToken
    },
    { projectPath: projPathA, allowedRoots: [projDirA] }
  )
  assert.equal(unscopedOnA.isToolError, true)
  assert.equal(unscopedOnA.result.statusCode, 402)
  assert.equal(unscopedOnA.result.code, 'COST_ESTIMATE_REQUIRED')

  // 1411-W7-R1-P2-02: timelineId containing NUL/control characters -> 400 INVALID_SCHEMA
  for (const badTimelineId of ['tl\0evil', 'tl\nbad']) {
    const badTlRes = await handleWave7ToolCall(
      'ovs_evaluate_virality_and_attention',
      { projectPath: projPathA, timelineId: badTimelineId },
      { projectPath: projPathA, allowedRoots: [projDirA] }
    )
    assert.equal(badTlRes.isToolError, true)
    assert.equal(badTlRes.result.statusCode, 400)
    assert.equal(badTlRes.result.code, 'INVALID_SCHEMA')
  }
})
