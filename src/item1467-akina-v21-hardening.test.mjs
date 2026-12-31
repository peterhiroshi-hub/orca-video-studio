// Item #1467 Akina 2.1 Micro-Detail Hardening Regression Suite:
// - Live Stdio MCP exposes exact 62/62 tools with `interactionAudit` schema on
//   `ovs_manage_aesthetic_sim` and `ovs_evaluate_virality_and_attention`;
// - Pillar 2 (`UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE` hard veto):
//   * `misalignedClicks: 1`, `acausalTransitions: 1`, `sliderDriftPx: 8` -> hard veto
//     in `ovs_manage_aesthetic_sim` (`score < 75`, `REJECT`) & `ovs_evaluate_virality_and_attention`
//     (`BLOCKED_DUAL_BRAIN_GATE`, `passed: false`, fix referencing `getBoundingClientRect() + elementFromPoint()` & `360×360`);
//   * `sliderDriftPx: 4` & `{ misalignedClicks: 0, acausalTransitions: 0, sliderDriftPx: 0 }` -> clean pass;
//   * Invalid negative / `NaN` / non-integer / array `interactionAudit` -> `400 INVALID_SCHEMA` / `-32602`;
// - Pillar 3 (`TMPDIR` Self-Healing):
//   * With broken transient `TMPDIR=/private/tmp/oacp-501/a511ef6b/run-geX21e-deleted`:
//     `ovs_generate_cover_variants` (`drawtextTmpDir`) & `ovs_extract_aesthetic_contact_sheet` pass cleanly without `ENOENT`;
//   * Valid custom `TMPDIR` (e.g. `/tmp` and temp test dir) is preserved unchanged;
// - Pillar 1 UI clean-canvas auto-fade CSS/component markers & Stage 2 parity (`13/13` shared files,
//   `78/78` Core skills, `THIRD_PARTY_NOTICES.md`, `11/11` vendor files `< 512,000 B`, Core SHA `dbb6451a`, `0 B` protected diff).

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
  evaluateAestheticRubric,
  extractAestheticContactSheet,
  manageAestheticSim,
  redactSecretsLinear
} from './aesthetic-mcp-core.mjs'
import { isTransientOrcaTmpDir, resolveHealthyTmpDir } from './akina-wave4-local-intel.mjs'
import { handleWave6ToolCall } from './akina-wave6-creative-memory-brandkit.mjs'
import { handleWave7ToolCall } from './akina-wave7-virality-attention.mjs'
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
const PINNED_CORE_SHA = 'dbb6451a1917b8a95235d883d67fcd4cd4a276af'
const TRANSIENT_DELETED_TMPDIR = '/private/tmp/oacp-501/a511ef6b/run-geX21e-deleted'

const EXPECTED_SHARED_13_SHA256 = {
  'src/mcp-server.mjs': '770b72ffc251271382a6a2da91320d07bda993d97070dbfd1fafab06e8c0d6ca',
  'src/aesthetic-mcp-core.mjs': '7c740fd8f5d74a1e446fc0a627dc9a372b135fb1921e827e3b90d49dae99d7eb',
  'src/wave3-bridge-core.mjs': '6fa31154adba80b72db26b68ca12c243a79849120cbd3dcb82c7a94ebbbdcdd0',
  'src/dual-carrier-runtime.mjs': '60606491b4a91b41deba13aa09cbb70956dcc56ca063ffc87e3f7b2ad936175c',
  'src/akina-wave4-local-intel.mjs': 'adebd65388b607498f73e2588e5e20eab927c13d53eb0ffec739db2ab512f5f5',
  'src/akina-wave5-editing-workflows.mjs': '5785ec2579a39e2dd3661fdc4528f1fac89fd77e2bb91b3f91305cfa5d77de5c',
  'src/akina-wave6-creative-memory-brandkit.mjs': 'ebeca1dbe82eed0691292e59aa006b98c1001929cef025b62b6f0eb51adee0da',
  'src/akina-wave7-virality-attention.mjs': 'cbb4f53d835b48910eb3721c5996c710a41f63ab438af0562baf46f8d65444b6',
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
  'src/mcp-server.mjs': 'apps/desktop/resources/mcp/mcp-server.mjs',
  'src/aesthetic-mcp-core.mjs': 'apps/desktop/resources/mcp/aesthetic-mcp-core.mjs',
  'src/wave3-bridge-core.mjs': 'apps/desktop/resources/mcp/wave3-bridge-core.mjs',
  'src/dual-carrier-runtime.mjs': 'apps/desktop/resources/mcp/dual-carrier-runtime.mjs',
  'src/akina-wave4-local-intel.mjs': 'apps/desktop/resources/mcp/akina-wave4-local-intel.mjs',
  'src/akina-wave5-editing-workflows.mjs': 'apps/desktop/resources/mcp/akina-wave5-editing-workflows.mjs',
  'src/akina-wave6-creative-memory-brandkit.mjs': 'apps/desktop/resources/mcp/akina-wave6-creative-memory-brandkit.mjs',
  'src/akina-wave7-virality-attention.mjs': 'apps/desktop/resources/mcp/akina-wave7-virality-attention.mjs',
  'skills/ovs-cinematic-taste/SKILL.md': 'skills/ovs-cinematic-taste/SKILL.md',
  'skills/ovs-studio-operator/SKILL.md': 'skills/ovs-studio-operator/SKILL.md',
  'skills/ovs-studio-operator/references/mcp-workflow.md': 'skills/ovs-studio-operator/references/mcp-workflow.md',
  'skills/ovs-studio-operator/references/multi-timeline.md': 'skills/ovs-studio-operator/references/multi-timeline.md',
  'skills/ovs-studio-operator/references/media-library.md': 'skills/ovs-studio-operator/references/media-library.md'
}

function sha256File(filePath) {
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex')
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

function restoreEnvVar(name, prev) {
  if (prev === undefined) delete process.env[name]
  else process.env[name] = prev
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

function buildPolishedProject(projDir) {
  const heroMp4 = path.join(projDir, 'hero-dynamic.mp4')
  createDynamicHeroMp4WithAudio(heroMp4)
  const baseProj = createBlankStudioProject({ name: 'Akina 2.1 Cursor Audit', fps: 24 })
  const doc = {
    ...baseProj,
    visualBible: {
      locked: true,
      palette: ['#38BDF8', '#F59E0B', '#0F172A'],
      filmGrainAndLut: 'lut_kodak_2383_print',
      lightingAndLens: '35mm studio rim light',
      typographyRule: 'Swiss 4-zone safe grid'
    },
    tracks: baseProj.tracks.map((trk) => {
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
              mediaRef: { uri: 'ovs://subtitle/s1', kind: 'subtitle', mimeType: 'text/plain' },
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
  }
  const projPath = path.join(projDir, 'akina-21-cursor-audit.ovs.json')
  fs.writeFileSync(projPath, `${JSON.stringify(doc, null, 2)}\n`, 'utf8')
  return { projPath, heroMp4 }
}

async function runStdioMcpRequests(requests, envOverrides = {}) {
  return await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [SERVER_PATH], {
      cwd: REPO_ROOT,
      env: { ...process.env, ...envOverrides },
      stdio: ['pipe', 'pipe', 'pipe']
    })
    const responses = []
    let stderr = ''
    const rl = readline.createInterface({ input: child.stdout })
    rl.on('line', (line) => {
      const trimmed = line.trim()
      if (!trimmed) return
      try {
        responses.push(JSON.parse(trimmed))
        if (responses.length >= requests.length) {
          child.kill('SIGTERM')
        }
      } catch {
        // Ignore non-JSON lines
      }
    })
    child.stderr.on('data', (chunk) => {
      stderr += String(chunk)
    })
    const timer = setTimeout(() => {
      child.kill('SIGKILL')
      reject(new Error(`Stdio MCP timed out. stderr=${stderr}`))
    }, 25_000)
    child.on('exit', () => {
      clearTimeout(timer)
      rl.close()
      resolve(responses)
    })
    for (const req of requests) {
      child.stdin.write(`${JSON.stringify(req)}\n`)
    }
    child.stdin.end()
  })
}

function assertPngFile(filePath) {
  assert.equal(fs.existsSync(filePath), true, `Expected PNG to exist: ${filePath}`)
  const buf = fs.readFileSync(filePath)
  assert.ok(buf.length > 64, `Expected non-empty PNG: ${filePath}`)
  assert.deepEqual(buf.subarray(0, 8), Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
}

test('Item #1467 Pillar 2: UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE hard veto & clean pass + 62/62 live Stdio MCP + invalid schema rejection', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-1467-p2-home-')
  const stateDir = makeTempDir(t, 'ovs-1467-p2-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-1467-p2-proj-')
  const { projPath } = buildPolishedProject(projDir)
  const ctx = { projectPath: projPath, allowedRoots: [projDir] }

  assert.equal(TOOLS.length, 62)
  assert.equal(MCP_TOOL_NAMES.length, 62)

  // Clean passes: { misalignedClicks: 0, acausalTransitions: 0, sliderDriftPx: 0 } and boundary sliderDriftPx: 4
  for (const cleanAudit of [
    { misalignedClicks: 0, acausalTransitions: 0, sliderDriftPx: 0, clickCropChecksVerified: true },
    { misalignedClicks: 0, acausalTransitions: 0, sliderDriftPx: 4, clickCropChecksVerified: true }
  ]) {
    const simClean = manageAestheticSim(
      { action: 'query', scopeTag: 'global', interactionAudit: cleanAudit },
      { stateDir }
    )
    assert.equal(simClean.ok, true)
    assert.equal(simClean.passed, true)
    assert.equal(simClean.verdict, 'PASS')
    assert.deepEqual(simClean.hardVetoes, [])
    assert.deepEqual(simClean.violationCodes, [])
    assert.ok(simClean.aestheticScore >= 85)

    const w7Clean = await handleWave7ToolCall(
      'ovs_evaluate_virality_and_attention',
      {
        projectPath: projPath,
        targetPlatforms: ['tiktok', 'instagram_reels', 'youtube_shorts', 'youtube_16_9'],
        hookFloor: 85,
        aestheticFloor: 90,
        interactionAudit: cleanAudit
      },
      ctx
    )
    assert.equal(w7Clean.isToolError, false)
    assert.equal(w7Clean.result.dualBrainGate.passed, true)
    assert.equal(w7Clean.result.dualBrainGate.releaseVerdict, 'READY_TO_PUBLISH')
    assert.equal(w7Clean.result.dualBrainGate.brainA_cinematicAesthetic.hardVetoes, 0)
    assert.deepEqual(w7Clean.result.dualBrainGate.brainA_cinematicAesthetic.violationCodes, [])
  }

  // Hard vetoes: misalignedClicks: 1, acausalTransitions: 1, sliderDriftPx: 8
  for (const badAudit of [
    {
      misalignedClicks: 1,
      clickCropChecksVerified: true,
      evidenceFindings: ['Click missed button hitbox by 14px']
    },
    {
      acausalTransitions: 1,
      evidenceFindings: ['Panel opened 180ms prior to cursor contact']
    },
    {
      sliderDriftPx: 8,
      evidenceFindings: ['Slider drifted 8px past handle']
    }
  ]) {
    const simVeto = manageAestheticSim(
      { action: 'query', scopeTag: 'global', interactionAudit: badAudit },
      { stateDir }
    )
    assert.equal(simVeto.ok, true)
    assert.equal(simVeto.passed, false)
    assert.equal(simVeto.verdict, 'REJECT')
    assert.equal(simVeto.gradeTier, 'REJECT')
    assert.ok(simVeto.aestheticScore < 75)
    assert.ok(simVeto.hardVetoes.includes('UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE'))
    assert.ok(simVeto.violationCodes.includes('UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE'))

    const rubricVeto = evaluateAestheticRubric({
      round: 0,
      interactionAudit: badAudit,
      dimensionScores: {
        D1_composition: 20,
        D2_color_lut: 15,
        D3_kinetic_type: 20,
        D4_rhythm_av: 15,
        D5_hook_arc: 15
      },
      telemetry: {
        blackFrameRatio: 0,
        colorbarOrSyntheticDetected: false,
        overlayCollisionCount: 0,
        rawPromptLeakDetected: false,
        lumaStats: { meanYavg: 120, clipHighRatio: 0, maxSceneLumaJump: 8 },
        audioStats: { integratedLufs: -14, truePeakDbtp: -1.5, meanBeatOffsetFrames: 0.4 }
      }
    })
    assert.ok(rubricVeto.totalScore < 75)
    assert.equal(rubricVeto.gradeTier, 'REJECT')
    assert.equal(rubricVeto.passedReleaseGate, false)
    assert.ok(rubricVeto.violationCodes.includes('UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE'))

    const w7Veto = await handleWave7ToolCall(
      'ovs_evaluate_virality_and_attention',
      {
        projectPath: projPath,
        targetPlatforms: ['tiktok', 'instagram_reels'],
        hookFloor: 85,
        aestheticFloor: 90,
        interactionAudit: badAudit
      },
      ctx
    )
    assert.equal(w7Veto.isToolError, false)
    const gate = w7Veto.result.dualBrainGate
    assert.equal(gate.passed, false)
    assert.equal(gate.releaseVerdict, 'BLOCKED_DUAL_BRAIN_GATE')
    assert.equal(gate.brainA_cinematicAesthetic.passed, false)
    assert.ok(gate.brainA_cinematicAesthetic.score < 75)
    assert.ok(gate.brainA_cinematicAesthetic.violationCodes.includes('UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE'))
    assert.ok(gate.blockers.includes('UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE'))
    const fixes = gate.actionableFixes.join('\n')
    assert.ok(fixes.includes('getBoundingClientRect() + elementFromPoint()'))
    assert.ok(fixes.includes('360×360'))
  }

  // Invalid negative / NaN / non-integer / array interactionAudit -> 400 INVALID_SCHEMA
  const invalidAudits = [
    [],
    null,
    { misalignedClicks: -1 },
    { misalignedClicks: 1.5 },
    { misalignedClicks: Number.NaN },
    { acausalTransitions: -1 },
    { acausalTransitions: 0.5 },
    { sliderDriftPx: -1 },
    { sliderDriftPx: Number.NaN }
  ]
  for (const bad of invalidAudits) {
    assert.throws(
      () => manageAestheticSim({ action: 'query', scopeTag: 'global', interactionAudit: bad }, { stateDir }),
      (err) => err?.statusCode === 400 && err?.code === 'INVALID_SCHEMA'
    )
    const w7Err = await handleWave7ToolCall(
      'ovs_evaluate_virality_and_attention',
      { projectPath: projPath, interactionAudit: bad },
      ctx
    )
    assert.equal(w7Err.isToolError, true)
    assert.equal(w7Err.result.statusCode, 400)
    assert.equal(w7Err.result.code, 'INVALID_SCHEMA')
  }

  // Live Stdio MCP: exact 62/62 tools, veto on misalignedClicks/acausalTransitions/sliderDriftPx,
  // clean pass on 0/0/0, and 400 INVALID_SCHEMA / -32602 on negative/non-integer/array interactionAudit
  const responses = await runStdioMcpRequests(
    [
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'akina-21-test', version: '1.0' } }
      },
      { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} },
      {
        jsonrpc: '2.0',
        id: 3,
        method: 'tools/call',
        params: {
          name: 'ovs_manage_aesthetic_sim',
          arguments: { action: 'query', scopeTag: 'global', interactionAudit: { misalignedClicks: 1 } }
        }
      },
      {
        jsonrpc: '2.0',
        id: 4,
        method: 'tools/call',
        params: {
          name: 'ovs_evaluate_virality_and_attention',
          arguments: {
            projectPath: projPath,
            targetPlatforms: ['tiktok', 'instagram_reels'],
            interactionAudit: { acausalTransitions: 1 }
          }
        }
      },
      {
        jsonrpc: '2.0',
        id: 5,
        method: 'tools/call',
        params: {
          name: 'ovs_evaluate_virality_and_attention',
          arguments: {
            projectPath: projPath,
            targetPlatforms: ['tiktok'],
            interactionAudit: { sliderDriftPx: 8 }
          }
        }
      },
      {
        jsonrpc: '2.0',
        id: 6,
        method: 'tools/call',
        params: {
          name: 'ovs_evaluate_virality_and_attention',
          arguments: {
            projectPath: projPath,
            targetPlatforms: ['tiktok', 'instagram_reels'],
            interactionAudit: { misalignedClicks: 0, acausalTransitions: 0, sliderDriftPx: 0 }
          }
        }
      },
      {
        jsonrpc: '2.0',
        id: 7,
        method: 'tools/call',
        params: {
          name: 'ovs_manage_aesthetic_sim',
          arguments: { action: 'query', scopeTag: 'global', interactionAudit: { misalignedClicks: -1 } }
        }
      },
      {
        jsonrpc: '2.0',
        id: 8,
        method: 'tools/call',
        params: {
          name: 'ovs_evaluate_virality_and_attention',
          arguments: { projectPath: projPath, interactionAudit: { misalignedClicks: 1.5 } }
        }
      },
      {
        jsonrpc: '2.0',
        id: 9,
        method: 'tools/call',
        params: {
          name: 'ovs_evaluate_virality_and_attention',
          arguments: { projectPath: projPath, interactionAudit: [] }
        }
      }
    ],
    { HOME: homeDir, OVS_STATE_DIR: stateDir, OVS_WORKSPACE_ROOT: projDir }
  )

  const listTools = responses[1]?.result?.tools ?? []
  assert.equal(listTools.length, 62)
  const simTool = listTools.find((tool) => tool.name === 'ovs_manage_aesthetic_sim')
  const w7Tool = listTools.find((tool) => tool.name === 'ovs_evaluate_virality_and_attention')
  assert.ok(simTool?.inputSchema?.properties?.interactionAudit)
  assert.ok(w7Tool?.inputSchema?.properties?.interactionAudit)

  const simVetoParsed = JSON.parse(responses[2].result.content[0].text)
  assert.equal(simVetoParsed.ok, true)
  assert.equal(simVetoParsed.passed, false)
  assert.ok(simVetoParsed.aestheticScore < 75)
  assert.ok(simVetoParsed.hardVetoes.includes('UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE'))

  for (const idx of [3, 4]) {
    const parsed = JSON.parse(responses[idx].result.content[0].text)
    assert.equal(parsed.ok, true)
    assert.equal(parsed.dualBrainGate.releaseVerdict, 'BLOCKED_DUAL_BRAIN_GATE')
    assert.equal(parsed.dualBrainGate.passed, false)
    assert.ok(parsed.dualBrainGate.blockers.includes('UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE'))
    const fixes = parsed.dualBrainGate.actionableFixes.join('\n')
    assert.ok(fixes.includes('getBoundingClientRect() + elementFromPoint()'))
    assert.ok(fixes.includes('360×360'))
  }

  const cleanStdio = JSON.parse(responses[5].result.content[0].text)
  assert.equal(cleanStdio.ok, true)
  assert.equal(cleanStdio.dualBrainGate.passed, true)
  assert.equal(cleanStdio.dualBrainGate.releaseVerdict, 'READY_TO_PUBLISH')

  for (const errIdx of [6, 7, 8]) {
    const resp = responses[errIdx]
    if (resp.error) {
      assert.equal(resp.error.code, -32602)
    } else {
      assert.equal(resp.result?.isError, true)
      const parsedErr = JSON.parse(resp.result?.content?.[0]?.text ?? '{}')
      assert.equal(parsedErr.statusCode, 400)
      assert.equal(parsedErr.code, 'INVALID_SCHEMA')
    }
  }
})

test('Item #1467 Pillar 3: TMPDIR self-healing recovers from broken /oacp-* TMPDIR while preserving valid custom TMPDIR', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-1467-p3-home-')
  const stateDir = makeTempDir(t, 'ovs-1467-p3-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-1467-p3-proj-')
  const customValidTmp = makeTempDir(t, 'ovs-1467-p3-valid-tmp-')
  const { projPath, heroMp4 } = buildPolishedProject(projDir)

  const prevTmpdir = process.env.TMPDIR
  const prevTmp = process.env.TMP
  const prevTemp = process.env.TEMP

  try {
    process.env.TMPDIR = TRANSIENT_DELETED_TMPDIR
    delete process.env.TMP
    delete process.env.TEMP

    assert.equal(isTransientOrcaTmpDir(TRANSIENT_DELETED_TMPDIR), true)
    const healed = resolveHealthyTmpDir()
    assert.equal(isTransientOrcaTmpDir(healed), false)
    assert.equal(fs.existsSync(healed), true)

    // Direct calls under broken TMPDIR
    const coverRes = await handleWave6ToolCall(
      'ovs_generate_cover_variants',
      {
        projectPath: projPath,
        titleText: 'Akina 2.1 Self Heal',
        subtitleText: 'TMPDIR Recovery',
        aspectRatios: ['16:9'],
        resolution: '1080p'
      },
      { projectPath: projPath, allowedRoots: [projDir] }
    )
    assert.equal(coverRes.isToolError, false)
    assert.equal(coverRes.result.ok, true)
    assert.ok(Array.isArray(coverRes.result.variants) && coverRes.result.variants.length >= 1)
    assertPngFile(coverRes.result.variants[0].filePath)

    const sheetRes = await extractAestheticContactSheet({ videoPath: heroMp4 })
    assert.equal(sheetRes.ok, true)
    assertPngFile(sheetRes.contactSheetPngPath)
    fs.rmSync(path.dirname(sheetRes.contactSheetPngPath), { recursive: true, force: true })

    // Live Stdio MCP spawned directly with broken /oacp-* TMPDIR
    const stdioRes = await runStdioMcpRequests(
      [
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'initialize',
          params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'tmp-heal', version: '1.0' } }
        },
        {
          jsonrpc: '2.0',
          id: 2,
          method: 'tools/call',
          params: {
            name: 'ovs_generate_cover_variants',
            arguments: {
              projectPath: projPath,
              titleText: 'Stdio TMPDIR Heal',
              subtitleText: 'Zero ENOENT',
              aspectRatios: ['16:9'],
              resolution: '1080p'
            }
          }
        },
        {
          jsonrpc: '2.0',
          id: 3,
          method: 'tools/call',
          params: {
            name: 'ovs_extract_aesthetic_contact_sheet',
            arguments: { videoPath: heroMp4 }
          }
        }
      ],
      {
        HOME: homeDir,
        OVS_STATE_DIR: stateDir,
        OVS_WORKSPACE_ROOT: projDir,
        TMPDIR: TRANSIENT_DELETED_TMPDIR,
        TMP: TRANSIENT_DELETED_TMPDIR,
        TEMP: TRANSIENT_DELETED_TMPDIR
      }
    )

    assert.equal(stdioRes[1]?.result?.isError ?? false, false)
    const stdioCover = JSON.parse(stdioRes[1].result.content[0].text)
    assert.equal(stdioCover.ok, true)
    assertPngFile(stdioCover.variants[0].filePath)

    assert.equal(stdioRes[2]?.result?.isError ?? false, false)
    const stdioSheet = JSON.parse(stdioRes[2].result.content[0].text)
    assert.equal(stdioSheet.ok, true)
    assertPngFile(stdioSheet.contactSheetPngPath)
    fs.rmSync(path.dirname(stdioSheet.contactSheetPngPath), { recursive: true, force: true })

    // Valid custom TMPDIRs (/tmp & custom writable directory) are preserved unchanged
    for (const validTmp of ['/tmp', customValidTmp]) {
      process.env.TMPDIR = validTmp
      process.env.TMP = validTmp
      process.env.TEMP = validTmp
      assert.equal(resolveHealthyTmpDir(), validTmp)
    }
  } finally {
    restoreEnvVar('TMPDIR', prevTmpdir)
    restoreEnvVar('TMP', prevTmp)
    restoreEnvVar('TEMP', prevTemp)
  }
})

test('Item #1467 R2 (1467-R1-P1-01): redacts all 4 secret classes in evidenceFindings across Live Stdio MCP & on-disk report + 120KB < 50ms', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-1467-r2-p101-home-')
  const stateDir = makeTempDir(t, 'ovs-1467-r2-p101-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-1467-r2-p101-proj-')
  const { projPath } = buildPolishedProject(projDir)

  // Dynamically assemble all 4 synthetic secret classes (zero verbatim secret literals)
  const skProjSecret = ['sk', 'proj', 'R2RedactionTest9988'].join('-')
  const ghpSecret = ['ghp', 'R2Token1234567890'].join('_')
  const bearerToken = ['Bearer', ghpSecret].join(' ')
  const basicUser = 'user'
  const basicPass = ['pass', '999'].join('')
  const basicAuthUrl = ['http', '://', basicUser, ':', basicPass, '@', 'proxy.local:8080/x'].join('')
  const skAntSecret = ['sk', 'ant', 'NestedSecret7766'].join('-')

  const syntheticFindings = [
    `Click audit leaked ${skProjSecret} at t=0.5s`,
    `Header ${bearerToken} failed validation`,
    `Proxy target ${basicAuthUrl} drifted 8px`,
    JSON.stringify({ apiKey: skAntSecret })
  ]
  const forbiddenSecrets = [
    skProjSecret,
    ghpSecret,
    basicPass,
    `${basicUser}:${basicPass}`,
    skAntSecret
  ]

  // 120 KB linear-time redaction < 50 ms
  const adversarial120Kb = [
    `${['http', '://'].join('')}${'a:'.repeat(30_000)}`,
    `${JSON.stringify({ apiKey: 'x'.repeat(45_000) }).slice(0, -2)}`,
    `${['Bearer', ' '].join('')}${'B'.repeat(25_000)}`,
    ` ${skProjSecret} ${basicAuthUrl}`
  ].join(' ')
  assert.ok(Buffer.byteLength(adversarial120Kb, 'utf8') > 122_880)
  const t0 = performance.now()
  const redacted120Kb = redactSecretsLinear(adversarial120Kb)
  const elapsedMs = performance.now() - t0
  assert.ok(elapsedMs < 50, `Expected 120KB redaction < 50ms, got ${elapsedMs.toFixed(2)}ms`)
  assert.equal(redacted120Kb.includes(skProjSecret), false)
  assert.equal(redacted120Kb.includes(basicPass), false)

  const auditPayload = {
    misalignedClicks: 1,
    sliderDriftPx: 8,
    clickCropChecksVerified: true,
    evidenceFindings: syntheticFindings
  }

  const responses = await runStdioMcpRequests(
    [
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'akina-21-r2', version: '1.0' } }
      },
      {
        jsonrpc: '2.0',
        id: 2,
        method: 'tools/call',
        params: {
          name: 'ovs_evaluate_virality_and_attention',
          arguments: {
            projectPath: projPath,
            targetPlatforms: ['tiktok', 'instagram_reels'],
            exportHeatmapArtifact: true,
            interactionAudit: auditPayload
          }
        }
      },
      {
        jsonrpc: '2.0',
        id: 3,
        method: 'tools/call',
        params: {
          name: 'ovs_manage_aesthetic_sim',
          arguments: {
            action: 'query',
            scopeTag: 'global',
            interactionAudit: auditPayload
          }
        }
      },
      {
        jsonrpc: '2.0',
        id: 4,
        method: 'tools/call',
        params: {
          name: 'ovs_manage_aesthetic_sim',
          arguments: {
            action: 'query',
            scopeTag: 'global',
            interactionAudit: {
              misalignedClicks: 0,
              acausalTransitions: 0,
              sliderDriftPx: 0,
              evidenceFindings: syntheticFindings
            }
          }
        }
      }
    ],
    { HOME: homeDir, OVS_STATE_DIR: stateDir, OVS_WORKSPACE_ROOT: projDir }
  )

  const w7Text = responses[1]?.result?.content?.[0]?.text ?? '{}'
  const simVetoText = responses[2]?.result?.content?.[0]?.text ?? '{}'
  const simCleanText = responses[3]?.result?.content?.[0]?.text ?? '{}'
  const reportPath = path.join(projDir, 'assets', 'virality', 'attention-report-tl_main.json')
  assert.equal(fs.existsSync(reportPath), true, `Expected ${reportPath} to exist`)
  const reportDiskText = fs.readFileSync(reportPath, 'utf8')

  for (const secret of forbiddenSecrets) {
    assert.equal(w7Text.includes(secret), false, 'Secret leaked in virality Live Stdio MCP response')
    assert.equal(simVetoText.includes(secret), false, 'Secret leaked in aesthetic_sim veto Live Stdio MCP response')
    assert.equal(simCleanText.includes(secret), false, 'Secret leaked in aesthetic_sim clean Live Stdio MCP response')
    assert.equal(reportDiskText.includes(secret), false, 'Secret leaked in on-disk attention-report-tl_main.json')
  }
  assert.ok(w7Text.includes('[REDACTED]'))
  assert.ok(simVetoText.includes('[REDACTED]'))
  assert.ok(simCleanText.includes('[REDACTED]'))
  assert.ok(reportDiskText.includes('[REDACTED]'))
})

test('Item #1467 R2 (1467-R1-P1-02): resolveHealthyTmpDir heals nested /oacp-*/sub, symlinks to /oacp-*/sub, and relative TMPDIR', (t) => {
  const prevTmpdir = process.env.TMPDIR
  const prevTmp = process.env.TMP
  const prevTemp = process.env.TEMP

  try {
    const baseTmp = makeTempDir(t, 'ovs-1467-r2-p102-')
    const nestedOacpSub = path.join(baseTmp, 'oacp-501', 'a511ef6b', 'run-geX21e', 'sub')
    fs.mkdirSync(nestedOacpSub, { recursive: true })

    // 1. Existing nested /oacp-501/a511ef6b/run-geX21e/sub (and canonical literal pattern)
    const canonicalNestedPattern = '/tmp/oacp-501/a511ef6b/run-geX21e/sub'
    assert.equal(isTransientOrcaTmpDir(canonicalNestedPattern), true)
    assert.equal(isTransientOrcaTmpDir(nestedOacpSub), true)

    for (const candidate of [canonicalNestedPattern, nestedOacpSub]) {
      process.env.TMPDIR = candidate
      process.env.TMP = candidate
      process.env.TEMP = candidate
      const healed = resolveHealthyTmpDir()
      assert.equal(isTransientOrcaTmpDir(healed), false)
      assert.equal(path.isAbsolute(healed), true)
      assert.equal(fs.existsSync(healed), true)
      assert.notEqual(healed, candidate)
    }

    // 2. Symlink pointing to nested /oacp-501/a511ef6b/run-geX21e/sub
    const symlinkToNested = path.join(baseTmp, 'link-to-nested-oacp')
    fs.symlinkSync(nestedOacpSub, symlinkToNested, 'dir')
    process.env.TMPDIR = symlinkToNested
    process.env.TMP = symlinkToNested
    process.env.TEMP = symlinkToNested
    const healedFromSymlink = resolveHealthyTmpDir()
    assert.equal(isTransientOrcaTmpDir(healedFromSymlink), false)
    assert.equal(path.isAbsolute(healedFromSymlink), true)
    assert.equal(fs.existsSync(healedFromSymlink), true)
    assert.notEqual(healedFromSymlink, symlinkToNested)

    // 3. Relative TMPDIR=TMP=TEMP='.' and 'tmp' -> healed to absolute system temp dir
    for (const relTmp of ['.', 'tmp']) {
      process.env.TMPDIR = relTmp
      process.env.TMP = relTmp
      process.env.TEMP = relTmp
      const healedFromRel = resolveHealthyTmpDir()
      assert.equal(path.isAbsolute(healedFromRel), true)
      assert.equal(isTransientOrcaTmpDir(healedFromRel), false)
      assert.equal(fs.existsSync(healedFromRel), true)
      assert.notEqual(healedFromRel, relTmp)
    }
  } finally {
    restoreEnvVar('TMPDIR', prevTmpdir)
    restoreEnvVar('TMP', prevTmp)
    restoreEnvVar('TEMP', prevTemp)
  }
})

test('Item #1467 Pillar 1 & Stage 2 Parity: clean-canvas CSS/component markers, 13/13 shared SHA-256, 78/78 skills, 11/11 vendor < 512,000 B (dbb6451a), 0 B protected diff', () => {
  // 1. Pillar 1 vendored UI clean-canvas auto-fade markers
  const css = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui.css'), 'utf8')
  const stylesJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui-styles.js'), 'utf8')
  const componentsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')

  for (const snippet of [
    'aio-viewport-stage-playing-clean',
    'aio-preview-top-left-pills',
    'aio-virality-pill'
  ]) {
    assert.ok(css.includes(snippet), `workbench-ui.css missing ${snippet}`)
    assert.ok(stylesJs.includes(snippet), `workbench-ui-styles.js missing ${snippet}`)
    assert.ok(componentsJs.includes(snippet), `workbench-components.js missing ${snippet}`)
  }
  assert.match(css, /\.aio-viewport-stage-playing-clean[^}]*opacity:\s*0;\s*pointer-events:\s*none/)
  assert.match(css, /\.aio-viewport-stage-playing-clean:hover\s+\.aio-preview-top-left-pills/)
  assert.match(css, /\.aio-viewport-stage-playing-clean:focus-within\s+\.aio-virality-pill/)
  assert.doesNotMatch(css, /aio-viewport-stage-playing-clean[^}]*display:\s*none/)

  // 2. 13/13 shared Core SHA-256 parity + 78/78 Core skills + THIRD_PARTY_NOTICES.md
  for (const [relPath, expectedSha] of Object.entries(EXPECTED_SHARED_13_SHA256)) {
    const pluginPath = path.join(REPO_ROOT, relPath)
    assert.equal(sha256File(pluginPath), expectedSha, `SHA-256 mismatch for ${relPath}`)
    if (fs.existsSync(CORE_ROOT)) {
      const corePath = path.join(CORE_ROOT, SHARED_CORE_PATH_MAP[relPath])
      assert.equal(
        Buffer.compare(fs.readFileSync(pluginPath), fs.readFileSync(corePath)),
        0,
        `Core byte mismatch for ${relPath}`
      )
    }
  }
  if (fs.existsSync(CORE_ROOT)) {
    const coreSkills = collectFilesRecursive(path.join(CORE_ROOT, 'skills'))
    assert.equal(coreSkills.length, 78)
    for (const cf of coreSkills) {
      const rel = path.relative(CORE_ROOT, cf)
      assert.equal(Buffer.compare(fs.readFileSync(cf), fs.readFileSync(path.join(REPO_ROOT, rel))), 0, rel)
    }
    assert.equal(
      Buffer.compare(
        fs.readFileSync(path.join(CORE_ROOT, 'THIRD_PARTY_NOTICES.md')),
        fs.readFileSync(path.join(REPO_ROOT, 'THIRD_PARTY_NOTICES.md'))
      ),
      0
    )
  }

  // 3. 11/11 vendor files pinned to dbb6451a1917b8a95235d883d67fcd4cd4a276af, 10/10 < 512,000 B, W3C SVG NS intact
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

  // 4. Protected files 0 B diff vs origin/main (when git history is present)
  if (fs.existsSync(path.join(REPO_ROOT, '.git'))) {
    const protectedFiles = [
      'orca-plugin.json',
      'package.json',
      'package-lock.json',
      'README.md',
      'src/bridge-core.mjs',
      'src/universal-providers-mcp-core.mjs',
      'src/worker.ts'
    ]
    const diffOut = execFileSync('git', ['diff', 'origin/main', '--', ...protectedFiles], {
      cwd: REPO_ROOT,
      encoding: 'utf8'
    })
    assert.equal(diffOut, '', 'Protected files must have 0 B diff vs origin/main')
  }
})
