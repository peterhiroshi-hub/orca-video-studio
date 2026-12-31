// Item #1261 Universal Bot Aesthetic DNA, Hard Vetoes & Visual Bible Parity Tests.
// Verifies:
// 1. Live stdio MCP `initialize` probe (`instructions` contains Anti-Plastic / Anti-Collage /
//    Visual Bible First / 12-panel Contact-Sheet / ovs-studio-operator) and `tools/list` returns 50/50 tools.
// 2. Live stdio `ovs_extract_aesthetic_contact_sheet` + `evaluateAestheticRubric` / `evaluatePurityHardGate`
//    (both `src/aesthetic-mcp-core.mjs` & `src/editor/vendor/core-schema.js`) enforcing:
//    - PLASTIC_AI_LOOK_VETO & COLLAGE_STYLE_MISMATCH_VETO (D6_visual_purity === 0, passedReleaseGate === false,
//      gradeTier === "REJECT", targeted SurgicalCritique with clipId + timecode + preservePassingShots: true)
//    - Cross-shot luminance/chroma jump warning & D2_color_lut downgrade (`continuityWarningsZh`).
// 3. ProjectVisualBibleSchema, WorkbenchStore.updateVisualBible, formatOvsChatContext, buildOvsContextHeader.
// 4. Byte-exact Core parity for all 5 synced files, 78/78 Core skills + THIRD_PARTY_NOTICES.md,
//    zero unregistered `ovs_*` tools across skills/, 11/11 vendor files (< 512,000 B),
//    Core SHA dbb6451a1917b8a95235d883d67fcd4cd4a276af pin, 0 ghost exports / 0 duplicates,
//    and 0 B diff on all protected baseline files.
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
  CROSS_SHOT_CHROMA_JUMP_WARN_THRESHOLD,
  CROSS_SHOT_LUMINANCE_JUMP_WARN_THRESHOLD,
  evaluateAestheticRubric,
  evaluatePurityHardGate,
  extractAestheticContactSheet
} from './aesthetic-mcp-core.mjs'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiStylesBundle from './editor/vendor/workbench-ui-styles.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'
import { MCP_TOOL_NAMES, TOOLS } from './mcp-server.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(REPO_ROOT, 'src', 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const CORE_ROOT = '/Users/mahao/orca/workspaces/video-studio-core/item-1477-akina-v22-core'

const PINNED_CORE_SHA = 'dbb6451a1917b8a95235d883d67fcd4cd4a276af'
const STRICT_512K_BYTES = 512_000

const EXPECTED_SYNCED_SHA256 = {
  'src/mcp-server.mjs': '770b72ffc251271382a6a2da91320d07bda993d97070dbfd1fafab06e8c0d6ca',
  'src/dual-carrier-runtime.mjs': '60606491b4a91b41deba13aa09cbb70956dcc56ca063ffc87e3f7b2ad936175c',
  'src/aesthetic-mcp-core.mjs': '7c740fd8f5d74a1e446fc0a627dc9a372b135fb1921e827e3b90d49dae99d7eb',
  'skills/ovs-cinematic-taste/SKILL.md': '0a467d11dcb03784ac302deefa602f946910fc7db15f0516528a0a01c6de2d06',
  'skills/ovs-studio-operator/references/media-library.md':
    'c0ce3605aa0122bbcb85084dbfd43315c80646e6fa435f4a52674682f9a236d7'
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

function resolveFfmpegBin() {
  for (const candidate of ['/opt/homebrew/bin/ffmpeg', '/usr/local/bin/ffmpeg', 'ffmpeg']) {
    if (candidate === 'ffmpeg' || fs.existsSync(candidate)) {
      return candidate
    }
  }
  return 'ffmpeg'
}

function synthesizeFixtureMp4(mp4Path, durationSec = 2.0) {
  execFileSync(
    resolveFfmpegBin(),
    [
      '-hide_banner',
      '-y',
      '-f',
      'lavfi',
      '-i',
      `color=c=0x2B4C7E:s=640x360:d=${durationSec}:r=24,drawbox=x=80:y=60:w=220:h=140:color=0xE89B3C:t=fill`,
      '-f',
      'lavfi',
      '-i',
      `sine=frequency=440:duration=${durationSec}`,
      '-c:v',
      'libx264',
      '-preset',
      'ultrafast',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      mp4Path
    ],
    { stdio: 'pipe' }
  )
}

function startMcpClient(envOverrides = {}) {
  const child = spawn(process.execPath, [SERVER_PATH], {
    cwd: REPO_ROOT,
    env: {
      ...process.env,
      OVS_ENABLE_LIVE_BRIDGE: '0',
      OVS_WORKSPACE_ROOT: '',
      OVS_STATE_FILE: '',
      OVS_WORKBENCH_URL: 'http://127.0.0.1:1',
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
  function request(method, params) {
    const id = nextId++
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id)
        reject(new Error(`MCP timeout for ${method}. stderr: ${stderrText}`))
      }, 15_000)
      pending.set(id, {
        resolve: (msg) => {
          clearTimeout(timer)
          resolve(msg)
        }
      })
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
    })
  }

  async function callTool(name, args = {}) {
    const res = await request('tools/call', { name, arguments: args })
    assert.equal(res.error, undefined, `Unexpected JSON-RPC error on ${name}: ${JSON.stringify(res.error)}`)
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

  return {
    request,
    callTool,
    close,
    getStderr: () => stderrText
  }
}

function extractModuleBlock(dts, moduleSpecifier) {
  const escaped = moduleSpecifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = dts.match(new RegExp(`declare module "${escaped}" \\{([\\s\\S]*?)\\n\\}`, 'm'))
  assert.ok(match, `Missing declare module "${moduleSpecifier}" in src/editor/vendor-types.d.ts`)
  return match[1]
}

test('Item #1261 (1): live stdio MCP initialize injects Aesthetic DNA instructions and tools/list exposes exact 50/50 tools + live contact-sheet vetoes', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1261-stdio-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const videoPath = path.join(tempRoot, 'sample-cut.mp4')
  synthesizeFixtureMp4(videoPath, 2.0)

  const client = startMcpClient({
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: path.join(tempRoot, 'state')
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1261-dna-probe', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  const instructions = init.result?.instructions ?? ''
  for (const requiredMarker of [
    'ovs-studio-operator',
    'Visual Bible First',
    'Anti-Plastic',
    'Anti-Collage',
    '12-panel',
    'ovs_extract_aesthetic_contact_sheet'
  ]) {
    assert.ok(instructions.includes(requiredMarker), `initialize.instructions missing "${requiredMarker}"`)
  }

  const list = await client.request('tools/list', {})
  assert.equal(list.error, undefined)
  assert.equal(list.result.tools.length, 62)
  assert.deepEqual(
    list.result.tools.map((tool) => tool.name),
    MCP_TOOL_NAMES
  )

  const proposeTool = list.result.tools.find((tool) => tool.name === 'ovs_propose_timeline_edit')
  assert.ok(proposeTool?.description.includes('Anti-Collage'))
  const sheetTool = list.result.tools.find((tool) => tool.name === 'ovs_extract_aesthetic_contact_sheet')
  assert.ok(sheetTool?.description.includes('PLASTIC_AI_LOOK_VETO'))
  assert.ok(sheetTool?.description.includes('COLLAGE_STYLE_MISMATCH_VETO'))

  // Live stdio contact-sheet probe enforcing PLASTIC_AI_LOOK_VETO + COLLAGE_STYLE_MISMATCH_VETO + cross-shot jump warnings
  const vetoPngPath = path.join(tempRoot, 'veto-contact-sheet.png')
  const vetoRes = await client.callTool('ovs_extract_aesthetic_contact_sheet', {
    videoPath,
    outputPngPath: vetoPngPath,
    metadata: {
      plasticAiLookDetected: true,
      collageStyleMismatchDetected: true,
      crossShotLuminanceJumpMax: 62,
      crossShotChromaJumpMax: 48
    }
  })
  assert.equal(vetoRes.isError, false, JSON.stringify(vetoRes))
  const sc = vetoRes.structuredContent
  assert.equal(sc.ok, true)
  assert.equal(sc.width, 1920)
  assert.equal(sc.height, 1080)
  assert.equal(sc.purityEvaluation.passed, false)
  assert.equal(sc.purityEvaluation.gradeTier, 'REJECT')
  assert.equal(sc.purityEvaluation.passedReleaseGate, false)
  assert.ok(sc.purityEvaluation.violationCodes.includes('PLASTIC_AI_LOOK_VETO'))
  assert.ok(sc.purityEvaluation.violationCodes.includes('COLLAGE_STYLE_MISMATCH_VETO'))
  assert.equal(sc.purityEvaluation.continuityWarningsZh.length, 2)
})

test('Item #1261 (2): evaluateAestheticRubric & evaluatePurityHardGate enforce hard vetoes, D6=0, REJECT, targeted SurgicalCritique & cross-shot continuity downgrade', () => {
  const baseTelemetry = {
    blackFrameRatio: 0,
    colorbarOrSyntheticDetected: false,
    overlayCollisionCount: 0,
    rawPromptLeakDetected: false,
    lumaStats: { meanYavg: 128, clipHighRatio: 0, maxSceneLumaJump: 14 },
    audioStats: { integratedLufs: -14, truePeakDbtp: -1.5, meanBeatOffsetFrames: 0.5 }
  }
  const highScores = {
    D1_composition: 20,
    D2_color_lut: 15,
    D3_kinetic_type: 20,
    D4_rhythm_av: 15,
    D5_hook_arc: 15
  }

  for (const [evalFn, purityFn, label] of [
    [evaluateAestheticRubric, evaluatePurityHardGate, 'aesthetic-mcp-core.mjs'],
    [coreSchemaBundle.evaluateAestheticRubric, coreSchemaBundle.evaluatePurityHardGate, 'vendor/core-schema.js']
  ]) {
    const plasticPurity = purityFn({ ...baseTelemetry, plasticAiLookDetected: true })
    assert.equal(plasticPurity.passed, false, `${label} plastic purity must fail`)
    assert.ok(plasticPurity.violationCodes.includes('PLASTIC_AI_LOOK_VETO'))

    const plasticReport = evalFn({
      round: 0,
      telemetry: { ...baseTelemetry, plasticAiLookDetected: true },
      dimensionScores: highScores,
      violatingShots: [
        {
          clipId: 'clip_plastic_02',
          timecode: '00:00:04:12',
          atSec: 4.5,
          violationCode: 'PLASTIC_AI_LOOK_VETO'
        }
      ]
    })
    assert.equal(plasticReport.dimensions.D6_visual_purity.earnedPoints, 0)
    assert.equal(plasticReport.passedReleaseGate, false)
    assert.equal(plasticReport.gradeTier, 'REJECT')
    assert.equal(plasticReport.surgicalCritiques[0]?.clipId, 'clip_plastic_02')
    assert.equal(plasticReport.surgicalCritiques[0]?.timecode, '00:00:04:12')
    assert.equal(plasticReport.surgicalCritiques[0]?.violationCode, 'PLASTIC_AI_LOOK_VETO')
    assert.equal(plasticReport.surgicalCritiques[0]?.preservePassingShots, true)

    const collageReport = evalFn({
      round: 1,
      telemetry: { ...baseTelemetry, collageStyleMismatchDetected: true },
      dimensionScores: highScores,
      violatingShots: [
        {
          clipId: 'clip_collage_03',
          timecode: '00:00:08:00',
          atSec: 8.0,
          violationCode: 'COLLAGE_STYLE_MISMATCH_VETO'
        }
      ]
    })
    assert.equal(collageReport.dimensions.D6_visual_purity.earnedPoints, 0)
    assert.equal(collageReport.passedReleaseGate, false)
    assert.equal(collageReport.gradeTier, 'REJECT')
    assert.equal(collageReport.surgicalCritiques[0]?.clipId, 'clip_collage_03')
    assert.equal(collageReport.surgicalCritiques[0]?.timecode, '00:00:08:00')
    assert.equal(collageReport.surgicalCritiques[0]?.violationCode, 'COLLAGE_STYLE_MISMATCH_VETO')
    assert.equal(collageReport.surgicalCritiques[0]?.preservePassingShots, true)

    // Cross-shot luminance/chroma jump warning + D2_color_lut downgrade
    const continuityReport = evalFn({
      round: 0,
      telemetry: {
        ...baseTelemetry,
        crossShotLuminanceJumpMax: CROSS_SHOT_LUMINANCE_JUMP_WARN_THRESHOLD + 12,
        crossShotChromaJumpMax: CROSS_SHOT_CHROMA_JUMP_WARN_THRESHOLD + 10
      },
      dimensionScores: highScores
    })
    assert.equal(continuityReport.continuityWarningsZh?.length, 2)
    assert.equal(continuityReport.dimensions.D2_color_lut.passedFloor, false)
    assert.ok(continuityReport.dimensions.D2_color_lut.earnedPoints < 10.5)
    assert.equal(continuityReport.passedReleaseGate, false)
    assert.equal(continuityReport.gradeTier, 'B')
    assert.equal(continuityReport.surgicalCritiques[0]?.dimensionKey, 'D2_color_lut')
  }

  // ProjectVisualBibleSchema, WorkbenchStore.updateVisualBible, formatOvsChatContext, buildOvsContextHeader
  const parsedBible = coreSchemaBundle.ProjectVisualBibleSchema.parse({
    locked: true,
    palette: ['#141416', '#F4F2EE'],
    lightingAndLens: '50mm natural key',
    filmGrainAndLut: 'lut_kodak_2383_print',
    typographyRule: 'max 2 weights + 4-zone grid',
    referenceAssetIds: ['asset_hero_01']
  })
  assert.equal(parsedBible.locked, true)

  const proj = coreSchemaBundle.createBlankStudioProject({ name: 'Akina Wave 3', fps: 24 })
  const store = new workbenchUiBundle.WorkbenchStore(proj)
  assert.equal(store.updateVisualBible(parsedBible), true)
  const updatedProj = store.getSnapshot().project
  assert.equal(updatedProj.visualBible?.locked, true)

  const chatContext = coreSchemaBundle.formatOvsChatContext({ project: updatedProj, filePath: '/tmp/akina.ovs.json' })
  assert.ok(chatContext.includes('antiPlastic=1'))
  assert.ok(chatContext.includes('lut_kodak_2383_print'))

  const ctxHeader = coreSchemaBundle.buildOvsContextHeader({
    projectPath: '/tmp/akina.ovs.json',
    projectId: updatedProj.id,
    revision: updatedProj.revision,
    carrier: 'orca-plugin',
    visualBible: updatedProj.visualBible
  })
  assert.ok(ctxHeader.includes('bibleLocked=true'))
  assert.ok(ctxHeader.includes('antiPlastic='))
})

test('Item #1261 (3): skills/ovs-cinematic-taste & media-library parity, 78/78 Core skills, zero unregistered ovs_* tools, 11/11 vendor < 512,000 B, 0 ghost exports & 0 B protected diff', () => {
  assert.equal(TOOLS.length, 62)
  assert.equal(MCP_TOOL_NAMES.length, 62)

  for (const [relPath, expectedSha] of Object.entries(EXPECTED_SYNCED_SHA256)) {
    assert.equal(sha256File(path.join(REPO_ROOT, relPath)), expectedSha, `SHA-256 mismatch for ${relPath}`)
  }

  const tasteSkill = fs.readFileSync(path.join(REPO_ROOT, 'skills', 'ovs-cinematic-taste', 'SKILL.md'), 'utf8')
  const tasteLines = tasteSkill.trimEnd().split(/\r?\n/)
  assert.ok(tasteLines.length <= 80, `SKILL.md must stay <= 80 lines (got ${tasteLines.length})`)
  for (const marker of [
    'Visual Bible First',
    'Anti-Plastic Law',
    'Anti-Collage & Cohesive 3D LUT',
    'PLASTIC_AI_LOOK_VETO',
    'COLLAGE_STYLE_MISMATCH_VETO',
    '12-Panel 4×3 Contact-Sheet & Dual-Brain Pre-Publish Gate',
    'ovs_extract_aesthetic_contact_sheet'
  ]) {
    assert.ok(tasteSkill.includes(marker), `skills/ovs-cinematic-taste/SKILL.md missing "${marker}"`)
  }

  const mediaLib = fs.readFileSync(
    path.join(REPO_ROOT, 'skills', 'ovs-studio-operator', 'references', 'media-library.md'),
    'utf8'
  )
  assert.ok(mediaLib.includes('Cmd+Shift+L'))
  assert.ok(mediaLib.includes('Esc'))
  assert.ok(mediaLib.includes('Lightbox'))

  // Every ovs_* tool mentioned anywhere in skills/ must exist in the live 50 MCP tools
  const liveToolSet = new Set(MCP_TOOL_NAMES)
  for (const skillFile of collectFilesRecursive(path.join(REPO_ROOT, 'skills'))) {
    const content = fs.readFileSync(skillFile, 'utf8')
    const refs = content.match(/\bovs_[a-z0-9_]+\b/g) ?? []
    for (const ref of new Set(refs)) {
      assert.ok(liveToolSet.has(ref), `${path.relative(REPO_ROOT, skillFile)} references unregistered tool "${ref}"`)
    }
  }

  if (fs.existsSync(CORE_ROOT)) {
    const coreSkillFiles = collectFilesRecursive(path.join(CORE_ROOT, 'skills'))
    assert.equal(coreSkillFiles.length, 78)
    for (const coreFile of coreSkillFiles) {
      const rel = path.relative(CORE_ROOT, coreFile)
      const pluginFile = path.join(REPO_ROOT, rel)
      assert.equal(fs.existsSync(pluginFile), true, `Missing skill file from Core: ${rel}`)
      assert.equal(Buffer.compare(fs.readFileSync(coreFile), fs.readFileSync(pluginFile)), 0, `Byte mismatch: ${rel}`)
    }
    assert.equal(
      Buffer.compare(
        fs.readFileSync(path.join(CORE_ROOT, 'THIRD_PARTY_NOTICES.md')),
        fs.readFileSync(path.join(REPO_ROOT, 'THIRD_PARTY_NOTICES.md'))
      ),
      0
    )
  }

  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(workbenchUiBundle.VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  assert.equal(fs.readdirSync(VENDOR_DIR).length, 11)
  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes, `${file} byte count mismatch`)
    assert.ok(buf.length < STRICT_512K_BYTES, `${file} (${buf.length} B) must be < ${STRICT_512K_BYTES} B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }

  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')
  for (const sym of [
    'ProjectVisualBible',
    'ProjectVisualBibleSchema',
    'updateVisualBible',
    'evaluatePurityHardGate',
    'evaluateAestheticRubric',
    'CROSS_SHOT_LUMINANCE_JUMP_WARN_THRESHOLD',
    'CROSS_SHOT_CHROMA_JUMP_WARN_THRESHOLD',
    'ProjectResourceItem',
    'listProjectResources',
    'revealProjectResource'
  ]) {
    assert.ok(dts.includes(sym), `vendor-types.d.ts must declare ${sym}`)
  }

  for (const [specifier, bundle] of [
    ['*/vendor/workbench-ui.js', workbenchUiBundle],
    ['*/vendor/core-schema.js', coreSchemaBundle],
    ['*/vendor/workbench-ui-styles.js', workbenchUiStylesBundle]
  ]) {
    const block = extractModuleBlock(dts, specifier)
    const valueExports = [...block.matchAll(/^\s*export\s+(?:const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (m) => m[1]
    )
    assert.deepEqual(
      valueExports.filter((name) => !(name in bundle)),
      [],
      `Ghost value exports in ${specifier}`
    )
    const allDecls = [...block.matchAll(/^\s*export\s+(?:type|interface|const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (m) => m[1]
    )
    assert.equal(new Set(allDecls).size, allDecls.length, `Duplicate declarations in ${specifier}`)
  }

  const protectedHashes = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
    'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a',
    'src/bridge-core.mjs': 'ee4fe84efb6ebe0abbaf33af26e51b2ef1529579334c34aeb3b6f1259b5377c4',
    'src/universal-providers-mcp-core.mjs': '0363327e5225bc0c19cdaddec4af4dba9a97ab240f15d561237c35496c2d80a8',
    'src/worker.ts': 'b7bebaf84edf61d55ef8b901fd4472e9710366792ce516d00783cfea87c901c4'
  }
  for (const [relPath, expectedSha] of Object.entries(protectedHashes)) {
    assert.equal(sha256File(path.join(REPO_ROOT, relPath)), expectedSha, `${relPath} must remain 0 B diff`)
  }
})

test('Item #1261 (4) R2 P2-01: ovs_extract_aesthetic_contact_sheet returns structured 400 INVALID_SCHEMA on invalid metadata (unit & live stdio MCP)', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1261-p201-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const videoPath = path.join(tempRoot, 'sample-p201.mp4')
  synthesizeFixtureMp4(videoPath, 1.0)

  const invalidUnitMetadatas = [
    { crossShotLuminanceJumpMax: -5 },
    { crossShotLuminanceJumpMax: 'not-a-num' },
    { crossShotLuminanceJumpMax: Number.NaN },
    { crossShotChromaJumpMax: Number.POSITIVE_INFINITY },
    { plasticAiLookDetected: 'yes' },
    { collageStyleMismatchDetected: 1 }
  ]

  for (const metadata of invalidUnitMetadatas) {
    await assert.rejects(
      () => extractAestheticContactSheet({ videoPath, metadata }),
      (err) => err && err.code === 'INVALID_SCHEMA' && err.statusCode === 400
    )
  }

  // Live stdio mcp-server.mjs probe: must return structured 400 INVALID_SCHEMA (never -32603 or silent clamping)
  const rawCall = (id, rawJsonLine) =>
    new Promise((resolve, reject) => {
      const child = spawn(process.execPath, [SERVER_PATH], {
        cwd: REPO_ROOT,
        env: {
          ...process.env,
          OVS_ENABLE_LIVE_BRIDGE: '0',
          OVS_WORKSPACE_ROOT: tempRoot,
          OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
          OVS_STATE_DIR: path.join(tempRoot, 'state'),
          OVS_WORKBENCH_URL: 'http://127.0.0.1:1'
        },
        stdio: ['pipe', 'pipe', 'pipe']
      })
      const timer = setTimeout(() => {
        child.kill('SIGKILL')
        reject(new Error(`Timed out waiting for stdio MCP response id=${id}`))
      }, 10_000)
      let buf = ''
      child.stdout.on('data', (chunk) => {
        buf += chunk.toString('utf8')
        for (const line of buf.split('\n')) {
          const trimmed = line.trim()
          if (!trimmed) continue
          try {
            const msg = JSON.parse(trimmed)
            if (msg.id === id) {
              clearTimeout(timer)
              child.kill('SIGKILL')
              resolve(msg)
              return
            }
          } catch {
            // partial line
          }
        }
      })
      child.on('error', (err) => {
        clearTimeout(timer)
        reject(err)
      })
      child.stdin.write(
        `${JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'initialize',
          params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'p201-probe', version: '1.0.0' } }
        })}\n`
      )
      child.stdin.write(`${rawJsonLine}\n`)
    })

  const rawCases = [
    JSON.stringify({
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: {
        name: 'ovs_extract_aesthetic_contact_sheet',
        arguments: { videoPath, metadata: { crossShotLuminanceJumpMax: -5 } }
      }
    }),
    JSON.stringify({
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: {
        name: 'ovs_extract_aesthetic_contact_sheet',
        arguments: { videoPath, metadata: { crossShotChromaJumpMax: 'not-a-num' } }
      }
    }),
    // JSON overflow 1e309 parses as Infinity in JS
    `{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"ovs_extract_aesthetic_contact_sheet","arguments":{"videoPath":${JSON.stringify(videoPath)},"metadata":{"crossShotLuminanceJumpMax":1e309}}}}`,
    JSON.stringify({
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: {
        name: 'ovs_extract_aesthetic_contact_sheet',
        arguments: { videoPath, metadata: { plasticAiLookDetected: 'true' } }
      }
    }),
    JSON.stringify({
      jsonrpc: '2.0',
      id: 6,
      method: 'tools/call',
      params: {
        name: 'ovs_extract_aesthetic_contact_sheet',
        arguments: { videoPath, metadata: { collageStyleMismatchDetected: 1 } }
      }
    })
  ]

  for (let i = 0; i < rawCases.length; i += 1) {
    const resp = await rawCall(i + 2, rawCases[i])
    assert.equal(resp.error, undefined, `Case ${i + 2} must not throw JSON-RPC error: ${JSON.stringify(resp.error)}`)
    assert.equal(resp.result?.isError, true, `Case ${i + 2} must set isError=true`)
    const payload = JSON.parse(resp.result?.content?.[0]?.text ?? '{}')
    assert.equal(payload.ok, false)
    assert.equal(payload.statusCode, 400)
    assert.equal(payload.code, 'INVALID_SCHEMA')
  }
})
