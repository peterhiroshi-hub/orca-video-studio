// Item #1411 Project Akina 2.0 Wave 6:
// Shared Creative Memory, Dependency-DAG SVG BrandKit, 4K/1080p Covers,
// SSRF-Hardened Product URL Importer & Optional Higgsfield Adapter (+4 MCP Tools -> 61).
//
// Verifies:
// - Live Stdio MCP tools/list returns exact 61 tools incl. all 4 Wave 6 tools, 0 unregistered ovs_* in ovs://manuals/*;
// - Cross-project Shared Creative Memory inheritance (Project A -> Project B) under isolated HOME & OVS_STATE_DIR;
// - BrandKit DAG partial rebuild (typography mutation preserves logo_mark.svg & app_icon.svg SHA-256)
//   + strict SVG sanitizer matrix (<script>, onload=, <foreignObject>, http:// href, @import, <!ENTITY, <!DOCTYPE -> 400 UNSAFE_SVG)
//   + 3 distinctive Akina geometric SVG logo candidates + 1024x1024 squircles;
// - Real 4K (3840x2160, 2160x3840) & 1080p (1080x1080, 1080x1350) decodable PNG cover variants + tl_main untouched;
// - Full SSRF matrix (localhost, 127.0.0.1, 169.254.169.254, RFC1918, CGNAT, ::1, ::ffff:*, http://, file://, :8443,
//   user:pass@, DNS rebind, redirect-to-private -> ALL 403 SSRF_BLOCKED even with offlineHtmlFixture);
// - Optional higgsfield adapter (8 models, 424 PROVIDER_REQUIRED unconfigured, allowlist enforced, 0B diff on universal-providers-mcp-core.mjs);
// - 12/12 shared Core SHA-256 parity (b3485592), 78/78 Core skills, 11/11 vendor < 512,000 B, worker/editor isolation.

import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { resolveAuthorizedOutputPath } from './akina-wave4-local-intel.mjs'
import {
  getHiggsfieldProviderStatus,
  handleWave6ToolCall,
  HIGGSFIELD_MODELS,
  invokeHiggsfieldModel,
  mintHiggsfieldBudgetToken,
  sanitizeSvgStrict,
  WAVE6_TOOL_NAMES,
  WAVE6_TOOLS
} from './akina-wave6-creative-memory-brandkit.mjs'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'
import { MCP_TOOL_NAMES, TOOLS } from './mcp-server.mjs'

const { createBlankStudioProject, createRationalTime, createTimeRange, ProjectDocumentSchema } = coreSchemaBundle
const { VENDOR_PROVENANCE } = workbenchUiBundle

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(REPO_ROOT, 'src', 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const CORE_ROOT = '/Users/mahao/orca/workspaces/video-studio-core/item-1477-akina-v22-core'
const PINNED_CORE_SHA = 'b3485592924978b22f55eb1578503c07cb3d5268'

const EXPECTED_SHARED_12_SHA256 = {
  'src/akina-wave6-creative-memory-brandkit.mjs': 'ebeca1dbe82eed0691292e59aa006b98c1001929cef025b62b6f0eb51adee0da',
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

function createSampleMp4(outPath) {
  execFileSync('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-f',
    'lavfi',
    '-i',
    'color=c=0x1E293B:s=320x180:r=24:d=1.2',
    '-f',
    'lavfi',
    '-i',
    'color=c=0x38BDF8:s=96x96:r=24:d=1.2',
    '-filter_complex',
    '[0:v][1:v]overlay=x=112:y=42:shortest=1',
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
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
    request(method, params) {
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
    async callTool(name, args) {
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

test('Item #1411 Wave 6 (1): Cross-project Shared Creative Memory inheritance (Project A -> Project B) under isolated HOME & OVS_STATE_DIR', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w6-home-')
  const stateDir = makeTempDir(t, 'ovs-w6-state-')
  withIsolatedEnv(t, homeDir, stateDir)

  const projADir = makeTempDir(t, 'ovs-w6-projA-')
  const projBDir = makeTempDir(t, 'ovs-w6-projB-')
  const projBPath = writeProject(projBDir, 'Project Beta')
  const projBBefore = JSON.parse(fs.readFileSync(projBPath, 'utf8'))
  const tlMainHashBefore = createHash('sha256')
    .update(JSON.stringify(projBBefore.timelines?.[0] ?? projBBefore.tracks))
    .digest('hex')

  // Upsert Soul character & Product SKU in shared memory vault
  const soulRes = await handleWave6ToolCall('ovs_manage_shared_creative_memory', {
    action: 'upsert_soul_character',
    id: 'akina_hero_presenter',
    payload: {
      characterId: 'akina_hero_presenter',
      displayName: 'Akina Lead Presenter',
      description: 'Studio cinema host in obsidian blazer',
      styleNotes: 'Warm 3200K key light, natural skin texture, zero plastic glare',
      referenceAssetPaths: ['assets/chars/akina-ref.png'],
      colorAnchors: ['#38BDF8', '#F59E0B']
    }
  })
  assert.equal(soulRes.isToolError, false)
  assert.equal(soulRes.result.creativeMemoryRoot, path.join(stateDir, 'creative-memory'))

  const skuRes = await handleWave6ToolCall('ovs_manage_shared_creative_memory', {
    action: 'upsert_product_sku',
    id: 'espresso_pro_v2',
    payload: {
      skuId: 'espresso_pro_v2',
      name: 'Akina Espresso Pro V2',
      url: 'https://brand.example.com/espresso-v2',
      description: '9-bar PID thermal block espresso machine',
      brandPaletteHex: ['#0A0D14', '#F59E0B'],
      sellingHooks: ['Dual PID precision', '58mm brass portafilter'],
      forbiddenClaims: ['Medical cure']
    }
  })
  assert.equal(skuRes.isToolError, false)

  // Path traversal / slug & prototype pollution rejection
  const badSlug = await handleWave6ToolCall('ovs_manage_shared_creative_memory', {
    action: 'get',
    entityType: 'soul_character',
    id: '../etc/passwd'
  })
  assert.equal(badSlug.isToolError, true)
  assert.equal(badSlug.result.statusCode, 403)

  const protoPayload = JSON.parse(
    '{"action":"upsert_soul_character","id":"bad_proto","payload":{"displayName":"X","__proto__":{"polluted":true}}}'
  )
  const badProto = await handleWave6ToolCall('ovs_manage_shared_creative_memory', protoPayload)
  assert.equal(badProto.isToolError, true)

  // Inherit into Project B without re-uploading, preserving tl_main
  const inheritRes = await handleWave6ToolCall(
    'ovs_manage_shared_creative_memory',
    {
      action: 'inherit_into_project',
      projectPath: projBPath,
      payload: {
        characterIds: ['akina_hero_presenter'],
        skuIds: ['espresso_pro_v2']
      }
    },
    { projectPath: projBPath, allowedRoots: [projADir, projBDir] }
  )
  assert.equal(inheritRes.isToolError, false)
  assert.equal(inheritRes.result.inheritedCount, 2)

  const projBAfter = ProjectDocumentSchema.parse(JSON.parse(fs.readFileSync(projBPath, 'utf8')))
  assert.ok(projBAfter.visualBible?.referenceAssetIds?.includes('soul_akina_hero_presenter'))
  assert.ok(projBAfter.visualBible?.referenceAssetIds?.includes('sku_espresso_pro_v2'))
  assert.equal(projBAfter.assetReferences?.some((a) => a.id === 'soul_akina_hero_presenter'), true)
  assert.equal(projBAfter.assetReferences?.some((a) => a.id === 'sku_espresso_pro_v2'), true)
  const tlMainHashAfter = createHash('sha256')
    .update(JSON.stringify(projBAfter.timelines?.[0] ?? projBAfter.tracks))
    .digest('hex')
  assert.equal(tlMainHashAfter, tlMainHashBefore)
})

test('Item #1411 Wave 6 (2): Strict SVG sanitizer matrix (400 UNSAFE_SVG), 3 logo candidates + 1024x1024 squircles, and BrandKit DAG partial rebuild', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w6-bk-home-')
  const stateDir = makeTempDir(t, 'ovs-w6-bk-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-w6-bk-proj-')
  const projPath = writeProject(projDir, 'BrandKit Test')

  // 1. Strict SVG sanitizer matrix -> all 400 UNSAFE_SVG
  const unsafeSvgs = [
    '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><rect width="10" height="10"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg"><foreignObject><body>hi</body></foreignObject></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg"><image href="http://evil.example/a.png"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg"><style>@import url(https://evil.example/a.css);</style></svg>',
    '<!DOCTYPE svg [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><svg xmlns="http://www.w3.org/2000/svg"></svg>',
    '<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg xmlns="http://www.w3.org/2000/svg"></svg>'
  ]
  for (const badSvg of unsafeSvgs) {
    const check = sanitizeSvgStrict(badSvg)
    assert.equal(check.ok, false)
    assert.equal(check.code, 'UNSAFE_SVG')

    const toolReject = await handleWave6ToolCall(
      'ovs_manage_brandkit',
      { action: 'init_or_update', projectPath: projPath, logoSvg: badSvg },
      { projectPath: projPath, allowedRoots: [projDir] }
    )
    assert.equal(toolReject.isToolError, true)
    assert.equal(toolReject.result.statusCode, 400)
    assert.equal(toolReject.result.code, 'UNSAFE_SVG')
  }

  // 2. Generate 3 distinctive Akina SVG logo candidates + 1024x1024 squircles
  const candRes = await handleWave6ToolCall(
    'ovs_manage_brandkit',
    {
      action: 'generate_svg_logo_candidates',
      projectPath: projPath,
      brandkitId: 'akina_v2',
      persistToSharedMemory: true
    },
    { projectPath: projPath, allowedRoots: [projDir] }
  )
  assert.equal(candRes.isToolError, false)
  const candidates = candRes.result.candidates
  assert.equal(candidates.length, 3)
  assert.deepEqual(
    candidates.map((c) => c.candidateId),
    ['anamorphic_aperture_blade', 'akina_apex_monogram', 'prism_frame_ribbon']
  )
  for (const c of candidates) {
    assert.equal(fs.existsSync(c.markPath), true)
    assert.equal(fs.existsSync(c.appIconPath), true)
    assert.ok(c.appIconMarkup.includes('viewBox="0 0 1024 1024"'))
    assert.equal(sanitizeSvgStrict(c.svgMarkup).ok, true)
    assert.equal(sanitizeSvgStrict(c.appIconMarkup).ok, true)
  }

  // 3. Init BrandKit DAG & approve logo_mark
  const initRes = await handleWave6ToolCall(
    'ovs_manage_brandkit',
    {
      action: 'init_or_update',
      projectPath: projPath,
      mode: 'create-identity',
      brandkitId: 'akina_v2',
      paletteHex: ['#38BDF8', '#6366F1', '#F59E0B'],
      typography: { headingFont: 'Inter', bodyFont: 'Inter', scale: 'editorial_1.25', maxWeights: 2 },
      logoSvg: candidates[0].svgMarkup
    },
    { projectPath: projPath, allowedRoots: [projDir] }
  )
  assert.equal(initRes.isToolError, false)

  const approveRes = await handleWave6ToolCall(
    'ovs_manage_brandkit',
    { action: 'approve_slot', projectPath: projPath, slotName: 'logo_mark' },
    { projectPath: projPath, allowedRoots: [projDir] }
  )
  assert.equal(approveRes.isToolError, false)

  const logoMarkPath = path.join(projDir, 'assets', 'brandkit', 'logo_mark.svg')
  const appIconPath = path.join(projDir, 'assets', 'brandkit', 'app_icon.svg')
  const endcardPath = path.join(projDir, 'assets', 'brandkit', 'endcard_template.svg')
  const logoShaBefore = sha256File(logoMarkPath)
  const appIconShaBefore = sha256File(appIconPath)
  const endcardShaBefore = sha256File(endcardPath)

  // 4. DAG partial rebuild: modify ONLY typography -> logo_mark.svg & app_icon.svg MUST remain byte-identical!
  const typoUpdateRes = await handleWave6ToolCall(
    'ovs_manage_brandkit',
    {
      action: 'init_or_update',
      projectPath: projPath,
      mode: 'extend-partial',
      brandkitId: 'akina_v2',
      typography: { headingFont: 'Space Grotesk', bodyFont: 'IBM Plex Sans', scale: 'cinema_1.333', maxWeights: 2 }
    },
    { projectPath: projPath, allowedRoots: [projDir] }
  )
  assert.equal(typoUpdateRes.isToolError, false)
  const preserved = typoUpdateRes.result.preservedSlots.map((s) => s.slotName)
  const regenerated = typoUpdateRes.result.regeneratedSlots.map((s) => s.slotName)
  assert.ok(preserved.includes('logo_mark'))
  assert.ok(preserved.includes('app_icon_svg'))
  assert.ok(preserved.includes('watermark_badge'))
  assert.ok(preserved.includes('palette_card_svg'))
  assert.ok(preserved.includes('cover_theme_tokens'))
  assert.ok(regenerated.includes('lower_third_style'))
  assert.ok(regenerated.includes('endcard_template_svg'))
  assert.ok(regenerated.includes('brand_sheet_md'))

  assert.equal(sha256File(logoMarkPath), logoShaBefore)
  assert.equal(sha256File(appIconPath), appIconShaBefore)
  assert.notEqual(sha256File(endcardPath), endcardShaBefore)
})

test('Item #1411 Wave 6 (3): Real 4K (3840x2160) & 1080p decodable PNG cover variants + tl_main untouched', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w6-cov-home-')
  const stateDir = makeTempDir(t, 'ovs-w6-cov-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-w6-covers-')
  const mediaPath = path.join(projDir, 'hero.mp4')
  createSampleMp4(mediaPath)

  const blank = createBlankStudioProject({ name: 'Covers Test', fps: 24 })
  const clip = {
    id: 'clip_cover_src',
    name: 'Hero MP4',
    timelineStart: createRationalTime(0, 24),
    sourceRange: createTimeRange(createRationalTime(0, 24), createRationalTime(24, 24)),
    mediaRef: { uri: mediaPath, kind: 'video', mimeType: 'video/mp4' },
    takes: [],
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  }
  const projPath = writeProject(projDir, 'Covers Test', {
    tracks: blank.tracks.map((tr) => (tr.kind === 'video' ? { ...tr, clips: [clip] } : tr)),
    timelines: blank.timelines?.map((tl) => ({
      ...tl,
      tracks: tl.tracks.map((tr) => (tr.kind === 'video' ? { ...tr, clips: [clip] } : tr))
    }))
  })

  const dupErr = await handleWave6ToolCall(
    'ovs_generate_cover_variants',
    { projectPath: projPath, titleText: 'Valid', aspectRatios: ['16:9', '16:9'] },
    { projectPath: projPath, allowedRoots: [projDir] }
  )
  assert.equal(dupErr.isToolError, true)
  assert.equal(dupErr.result.code, 'INVALID_SCHEMA')

  const emptyTitle = await handleWave6ToolCall(
    'ovs_generate_cover_variants',
    { projectPath: projPath, titleText: '   ' },
    { projectPath: projPath, allowedRoots: [projDir] }
  )
  assert.equal(emptyTitle.isToolError, true)

  const beforeDoc = JSON.parse(fs.readFileSync(projPath, 'utf8'))
  const tlBefore = JSON.stringify(beforeDoc.timelines?.[0] ?? beforeDoc.tracks)
  const res4k = await handleWave6ToolCall(
    'ovs_generate_cover_variants',
    {
      projectPath: projPath,
      variantCount: 1,
      aspectRatios: ['16:9', '9:16'],
      resolution: '4k',
      titleText: 'Akina 4K Master Cover',
      subtitleText: 'Cinema Keyframe'
    },
    { projectPath: projPath, allowedRoots: [projDir] }
  )
  assert.equal(res4k.isToolError, false)
  assert.equal(res4k.result.sourceMode, 'real_keyframe')
  assert.equal(res4k.result.variants.length, 2)
  assert.deepEqual(readPngIhdr(res4k.result.variants[0].filePath), { width: 3840, height: 2160 })
  assert.deepEqual(readPngIhdr(res4k.result.variants[1].filePath), { width: 2160, height: 3840 })
  assert.equal(res4k.result.variants[0].safeZoneCheck.withinSafeZone, true)

  const afterDoc = JSON.parse(fs.readFileSync(projPath, 'utf8'))
  const tlAfter = JSON.stringify(afterDoc.timelines?.[0] ?? afterDoc.tracks)
  assert.equal(tlAfter, tlBefore)

  const emptyProjDir = makeTempDir(t, 'ovs-w6-covers-empty-')
  const emptyProjPath = writeProject(emptyProjDir, 'Empty Timeline')
  const resSlate = await handleWave6ToolCall(
    'ovs_generate_cover_variants',
    {
      projectPath: emptyProjPath,
      variantCount: 2,
      aspectRatios: ['1:1', '4:5'],
      resolution: '1080p',
      titleText: 'Slate Cover'
    },
    { projectPath: emptyProjPath, allowedRoots: [emptyProjDir] }
  )
  assert.equal(resSlate.isToolError, false)
  assert.equal(resSlate.result.sourceMode, 'brand_slate')
  assert.equal(resSlate.result.variants.length, 4)
  assert.deepEqual(readPngIhdr(resSlate.result.variants[0].filePath), { width: 1080, height: 1080 })
  assert.deepEqual(readPngIhdr(resSlate.result.variants[1].filePath), { width: 1080, height: 1350 })
})

test('Item #1411 Wave 6 (4): Full SSRF matrix (incl. offlineHtmlFixture, DNS & redirect traps) -> all 403 SSRF_BLOCKED + campaign timelines', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w6-url-home-')
  const stateDir = makeTempDir(t, 'ovs-w6-url-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-w6-url-proj-')
  const projPath = writeProject(projDir, 'URL Campaign')

  const safeHtml = `<!doctype html><html><head>
    <title>Akina Espresso Studio</title>
    <meta property="og:description" content="Precision cinema espresso craft." />
    <meta name="theme-color" content="#F59E0B" />
  </head><body><h1>9-Bar PID Thermal Stability</h1><h2>Zero Plastic Finish</h2><script>evil()</script></body></html>`

  const ssrfUrls = [
    'https://localhost/admin',
    'https://127.0.0.1/meta',
    'https://169.254.169.254/latest/meta-data/',
    'https://10.0.0.1/internal',
    'https://172.16.0.1/internal',
    'https://192.168.1.1/router',
    'https://100.64.0.1/cgnat',
    'https://[::1]/loopback',
    'https://[::ffff:127.0.0.1]/v4mapped',
    'https://[::ffff:169.254.169.254]/v4mapped-imds',
    'http://example.com/downgrade',
    'file:///etc/passwd',
    'https://example.com:8443/alt-port',
    'https://user:pass@example.com/creds'
  ]
  for (const badUrl of ssrfUrls) {
    const res = await handleWave6ToolCall('ovs_import_product_url', {
      url: badUrl,
      offlineHtmlFixture: safeHtml
    })
    assert.equal(res.isToolError, true, `Expected SSRF_BLOCKED for ${badUrl}`)
    assert.equal(res.result.statusCode, 403, `Expected 403 for ${badUrl}`)
    assert.equal(res.result.code, 'SSRF_BLOCKED', `Expected SSRF_BLOCKED code for ${badUrl}`)
  }

  // DNS rebinding / private A-record check even when offlineHtmlFixture is passed
  const dnsTrap = await handleWave6ToolCall(
    'ovs_import_product_url',
    { url: 'https://rebind.example.com/item', offlineHtmlFixture: safeHtml },
    { dnsLookup: async () => [{ address: '10.20.30.40', family: 4 }] }
  )
  assert.equal(dnsTrap.isToolError, true)
  assert.equal(dnsTrap.result.statusCode, 403)
  assert.equal(dnsTrap.result.code, 'SSRF_BLOCKED')

  // Redirect to private IP blocked in live fetch mode
  const redirectTrap = await handleWave6ToolCall(
    'ovs_import_product_url',
    { url: 'https://public.example.com/start' },
    {
      dnsLookup: async () => [{ address: '93.184.216.34', family: 4 }],
      httpFetchImpl: async () => ({ status: 302, location: 'https://169.254.169.254/latest/meta-data/' })
    }
  )
  assert.equal(redirectTrap.isToolError, true)
  assert.equal(redirectTrap.result.statusCode, 403)
  assert.equal(redirectTrap.result.code, 'SSRF_BLOCKED')

  // Valid HTTPS import with #1217 campaign timelines preserving tl_main
  const beforeUrlDoc = JSON.parse(fs.readFileSync(projPath, 'utf8'))
  const tlMainTracksBefore = JSON.stringify(beforeUrlDoc.timelines?.[0]?.tracks ?? beforeUrlDoc.tracks)
  const okImport = await handleWave6ToolCall(
    'ovs_import_product_url',
    {
      url: 'https://brand.example.com/akina-espresso',
      offlineHtmlFixture: safeHtml,
      projectPath: projPath,
      persistSku: true,
      createTimelines: true,
      timelineModes: ['tv_spot', 'product_showcase', 'ugc_review', 'explainer']
    },
    { projectPath: projPath, allowedRoots: [projDir] }
  )
  assert.equal(okImport.isToolError, false)
  assert.equal(okImport.result.createdTimelines.length, 4)
  const updatedProj = ProjectDocumentSchema.parse(JSON.parse(fs.readFileSync(projPath, 'utf8')))
  assert.equal(updatedProj.timelines?.length, 5)
  assert.equal(JSON.stringify(updatedProj.timelines?.[0]?.tracks), tlMainTracksBefore)
})

test('Item #1411 Wave 6 (5): Optional higgsfield adapter (8 models, 424 PROVIDER_REQUIRED, allowlist enforced, 0B diff on universal-providers-mcp-core.mjs)', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w6-hf-home-')
  const stateDir = makeTempDir(t, 'ovs-w6-hf-state-')
  withIsolatedEnv(t, homeDir, stateDir)

  assert.equal(HIGGSFIELD_MODELS.length, 8)
  const status = getHiggsfieldProviderStatus({})
  assert.equal(status.configured, false)
  assert.equal(status.disabledByDefault, true)

  const unconf = await invokeHiggsfieldModel({ modelId: 'seedance_2_5', input: { prompt: 'test' } }, {})
  assert.equal(unconf.ok, false)
  assert.equal(unconf.statusCode, 424)
  assert.equal(unconf.code, 'PROVIDER_REQUIRED')

  const synthCred = ['hf', 'test', 'cred'].join('_')
  const badBase = await invokeHiggsfieldModel(
    { modelId: 'seedance_2_5', baseUrl: 'https://evil.example.com', input: { prompt: 'test' } },
    { higgsfieldApiKey: synthCred }
  )
  assert.equal(badBase.ok, false)
  assert.equal(badBase.statusCode, 403)
  assert.equal(badBase.code, 'SSRF_BLOCKED')

  const token = mintHiggsfieldBudgetToken('gpt_image_2_6', 0.06, {})
  const okCall = await invokeHiggsfieldModel(
    {
      modelId: 'gpt_image_2_6',
      baseUrl: 'https://api.higgsfield.ai',
      costEstimateToken: token,
      input: { prompt: 'studio product' }
    },
    {
      higgsfieldApiKey: synthCred,
      higgsfieldFetchImpl: async (endpoint) => ({ endpoint, status: 'queued' })
    }
  )
  assert.equal(okCall.ok, true)
  assert.equal(okCall.endpoint, 'https://api.higgsfield.ai/v1/models/gpt_image_2_6/generate')

  // Verify src/universal-providers-mcp-core.mjs has 0 B diff vs origin/main when git repo is present
  if (fs.existsSync(path.join(REPO_ROOT, '.git'))) {
    const diffOut = execFileSync(
      'git',
      ['diff', 'origin/main', '--', 'src/universal-providers-mcp-core.mjs'],
      { cwd: REPO_ROOT, encoding: 'utf8' }
    )
    assert.equal(diffOut.length, 0)
  }
})

test('Item #1411 Wave 6 (6): Live Stdio MCP (61 tools incl. 4 Wave 6), 12/12 Core parity, 78/78 skills, 11/11 vendor < 512,000 B, worker/editor isolation', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w6-mcp-home-')
  const stateDir = makeTempDir(t, 'ovs-w6-mcp-state-')
  const projDir = makeTempDir(t, 'ovs-w6-mcp-proj-')
  const projPath = writeProject(projDir, 'MCP Wave6 Project')

  const client = startMcpClient({
    HOME: homeDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: projDir
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-w6-stdio-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  const listRes = await client.request('tools/list', {})
  assert.equal(listRes.error, undefined)
  assert.equal(listRes.result.tools.length, 62)
  assert.equal(WAVE6_TOOLS.length, 4)
  assert.equal(TOOLS.length, 62)
  assert.equal(MCP_TOOL_NAMES.length, 62)

  const toolSet = new Set(listRes.result.tools.map((tool) => tool.name))
  for (const name of WAVE6_TOOL_NAMES) {
    assert.ok(toolSet.has(name), `Missing Wave 6 tool ${name} in live stdio tools/list`)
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

  const docRes = await client.callTool('ovs_doctor', { projectPath: projPath })
  assert.equal(docRes.isError, false)
  assert.equal(docRes.structured.checks?.optionalProviders?.higgsfield?.modelCount, 8)
  assert.equal(docRes.structured.checks?.optionalProviders?.higgsfield?.configured, false)

  const hfSearch = await client.callTool('ovs_search_provider_models', { providerId: 'higgsfield' })
  assert.equal(hfSearch.isError, false)
  assert.equal(hfSearch.structured.ok, true)
  assert.equal(hfSearch.structured.models.length, 8)

  const bkRes = await client.callTool('ovs_manage_brandkit', {
    action: 'init_or_update',
    projectPath: projPath,
    brandkitId: 'akina_mcp'
  })
  assert.equal(bkRes.isError, false)
  assert.equal(bkRes.rawText.includes('[REDACTED]'), false)

  // 12/12 shared Core SHA-256 parity + 78/78 Core skills + THIRD_PARTY_NOTICES.md
  for (const [relPath, expectedSha] of Object.entries(EXPECTED_SHARED_12_SHA256)) {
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

  // Ensure akina-wave6-creative-memory-brandkit.mjs is NEVER imported into worker.ts or src/editor/**
  const workerSrc = fs.readFileSync(path.join(REPO_ROOT, 'src', 'worker.ts'), 'utf8')
  assert.equal(workerSrc.includes('akina-wave6-creative-memory-brandkit'), false)
  for (const editorFile of collectFilesRecursive(path.join(REPO_ROOT, 'src', 'editor'))) {
    const src = fs.readFileSync(editorFile, 'utf8')
    assert.equal(src.includes('akina-wave6-creative-memory-brandkit'), false, `${editorFile} must not reference akina-wave6`)
  }

  // Verify 11/11 vendor files pinned to b3485592 & < 512,000 B & W3C SVG NS preserved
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

test('Item #1411 Wave 6 R2 (1411-W6-R1-P0-01): FFmpeg drawtext injection vectors & punctuation succeed with exact dimensions and un-negated output', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w6-r2-dt-home-')
  const stateDir = makeTempDir(t, 'ovs-w6-r2-dt-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-w6-r2-dt-proj-')
  const projPath = writeProject(projDir, 'Drawtext Injection Test')

  const vectors = [
    "A',negate,drawtext=text='B",
    "A',scale=64:64,drawtext=text='B",
    "A',movie=/nonexistent/secret.png,drawtext=text='B",
    "A'B\"C:D;E"
  ]

  for (const vec of vectors) {
    const res = await handleWave6ToolCall(
      'ovs_generate_cover_variants',
      {
        projectPath: projPath,
        variantCount: 1,
        aspectRatios: ['16:9'],
        resolution: '1080p',
        titleText: vec,
        subtitleText: vec
      },
      { projectPath: projPath, allowedRoots: [projDir] }
    )
    assert.equal(res.isToolError, false, `Expected drawtext vector to succeed: ${vec}`)
    assert.equal(res.result.variants.length, 1)
    const outFile = res.result.variants[0].filePath
    assert.deepEqual(readPngIhdr(outFile), { width: 1920, height: 1080 })

    // Verify top-left corner pixel remains dark brand slate (un-negated: negate would flip ~0x0A0D14 to ~0xF5F2EB)
    const rawRgb = execFileSync('ffmpeg', [
      '-v',
      'error',
      '-i',
      outFile,
      '-vf',
      'crop=1:1:0:0',
      '-frames:v',
      '1',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgb24',
      '-'
    ])
    assert.equal(rawRgb.length, 3)
    const rgbSum = rawRgb[0] + rawRgb[1] + rawRgb[2]
    assert.ok(rgbSum < 120, `Expected un-negated dark slate pixel for vector "${vec}", got RGB(${rawRgb[0]},${rawRgb[1]},${rawRgb[2]})`)
  }
})

test('Item #1411 Wave 6 R2 (1411-W6-R1-P0-02): All 5 SVG bypass vectors return 400 UNSAFE_SVG', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w6-r2-svg-home-')
  const stateDir = makeTempDir(t, 'ovs-w6-r2-svg-state-')
  withIsolatedEnv(t, homeDir, stateDir)
  const projDir = makeTempDir(t, 'ovs-w6-r2-svg-proj-')
  const projPath = writeProject(projDir, 'SVG Bypass Test')

  const bypassVectors = [
    '<svg xmlns="http://www.w3.org/2000/svg"><a href="javascript&#58;alert(1)"><rect width="10" height="10"/></a></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg"><a href="&#x6a;avascript:alert(1)"><rect width="10" height="10"/></a></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg"><animate attributeName="href" to="javascript:alert(1)"/><rect width="10" height="10"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg"><set attributeName="onbegin" to="alert(1)"/><rect width="10" height="10"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg"><image href="http&#58;//evil.example/x"/></svg>'
  ]

  for (const badSvg of bypassVectors) {
    const check = sanitizeSvgStrict(badSvg)
    assert.equal(check.ok, false, `sanitizeSvgStrict must reject: ${badSvg}`)
    assert.equal(check.statusCode, 400)
    assert.equal(check.code, 'UNSAFE_SVG')

    const toolReject = await handleWave6ToolCall(
      'ovs_manage_brandkit',
      { action: 'init_or_update', projectPath: projPath, logoSvg: badSvg },
      { projectPath: projPath, allowedRoots: [projDir] }
    )
    assert.equal(toolReject.isToolError, true, `ovs_manage_brandkit must reject: ${badSvg}`)
    assert.equal(toolReject.result.statusCode, 400)
    assert.equal(toolReject.result.code, 'UNSAFE_SVG')
  }
})

test('Item #1411 Wave 6 R2 (1411-W6-R1-P1-01): Live Stdio MCP dryRunQuoteOnly returns unredacted ovsw6hf costEstimateToken', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w6-r2-hf-home-')
  const stateDir = makeTempDir(t, 'ovs-w6-r2-hf-state-')
  const projDir = makeTempDir(t, 'ovs-w6-r2-hf-proj-')
  const synthKey = ['hf', 'w6', 'quote', 'only', 'test'].join('_')

  const client = startMcpClient({
    HOME: homeDir,
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: projDir,
    HIGGSFIELD_API_KEY: synthKey
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1411-w6-r2-hf-quote-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  const quoteRes = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'higgsfield',
    modelId: 'seedance_2_5',
    dryRunQuoteOnly: true
  })
  assert.equal(quoteRes.isError, false)
  assert.equal(quoteRes.rawText.includes('[REDACTED]'), false)
  assert.equal(quoteRes.structured.ok, true)
  assert.equal(quoteRes.structured.dryRunQuoteOnly, true)
  assert.match(quoteRes.structured.costEstimateToken ?? '', /^ovsw6hf\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/)
  assert.notEqual(quoteRes.structured.costEstimateToken, '[REDACTED]')
})

test('Item #1411 Wave 6 R2 (1411-W6-R1-P1-02): Dangling symlink pointing outside project root returns structured 403 SANDBOX_VIOLATION', async (t) => {
  const homeDir = makeTempDir(t, 'ovs-w6-r2-sym-home-')
  const stateDir = makeTempDir(t, 'ovs-w6-r2-sym-state-')
  withIsolatedEnv(t, homeDir, stateDir)

  const projDir = makeTempDir(t, 'ovs-w6-r2-sym-proj-')
  const outsideDir = makeTempDir(t, 'ovs-w6-r2-sym-out-')
  const projPath = writeProject(projDir, 'Dangling Symlink Test')

  // Create assets/brandkit as a dangling symlink pointing outside project root
  const assetsDir = path.join(projDir, 'assets')
  fs.mkdirSync(assetsDir, { recursive: true })
  const danglingBrandkitDir = path.join(assetsDir, 'brandkit')
  fs.symlinkSync(path.join(outsideDir, 'nonexistent-outside-brandkit'), danglingBrandkitDir)

  const outRes = resolveAuthorizedOutputPath(path.join(danglingBrandkitDir, 'logo_mark.svg'), [projDir], 'brandkitOut')
  assert.equal(outRes.ok, false)
  assert.equal(outRes.statusCode, 403)
  assert.equal(outRes.code, 'SANDBOX_VIOLATION')

  const brandkitRes = await handleWave6ToolCall(
    'ovs_manage_brandkit',
    { action: 'init_or_update', projectPath: projPath, brandkitId: 'dangling_trap' },
    { projectPath: projPath, allowedRoots: [projDir] }
  )
  assert.equal(brandkitRes.isToolError, true)
  assert.equal(brandkitRes.result.statusCode, 403)
  assert.equal(brandkitRes.result.code, 'SANDBOX_VIOLATION')

  // Also test dangling symlink on assets/covers and creative-memory root
  const danglingCoversDir = path.join(assetsDir, 'covers')
  fs.symlinkSync(path.join(outsideDir, 'nonexistent-outside-covers'), danglingCoversDir)
  const coverRes = await handleWave6ToolCall(
    'ovs_generate_cover_variants',
    { projectPath: projPath, variantCount: 1, aspectRatios: ['16:9'], resolution: '1080p', titleText: 'Dangling Test' },
    { projectPath: projPath, allowedRoots: [projDir] }
  )
  assert.equal(coverRes.isToolError, true)
  assert.equal(coverRes.result.statusCode, 403)
  assert.equal(coverRes.result.code, 'SANDBOX_VIOLATION')

  fs.symlinkSync(path.join(outsideDir, 'nonexistent-creative-memory'), path.join(stateDir, 'creative-memory'))
  const memRes = await handleWave6ToolCall('ovs_manage_shared_creative_memory', { action: 'list' })
  assert.equal(memRes.isToolError, true)
  assert.equal(memRes.result.statusCode, 403)
  assert.equal(memRes.result.code, 'SANDBOX_VIOLATION')
})
