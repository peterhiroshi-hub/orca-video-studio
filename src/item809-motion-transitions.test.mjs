// Leader Item #809 Phase A (AC-6 & Plugin AC-7) automated TDD test suite:
// 1. `ovs_list_transitions` discovery (14 curated MIT gl-transitions + 8 Anime.js v4 templates + AE/Lottie guards)
// 2. `ovs_apply_transition` happy paths (all 14 presets, in/out, clear mode) + strict validation + 423 TRACK_LOCKED + 409 REVISION_CONFLICT + UNAUTHORIZED_APPLY
// 3. `ovs_apply_motion_graphic` happy paths (all 8 Anime.js v4 templates, $0.00 local cost routing) + zero arbitrary JS/HTML + 423 TRACK_LOCKED + 409 REVISION_CONFLICT
// 4. `ovs_apply_ae_template` happy paths (Bodymovin Lottie JSON, valid .lottie ZIP, sandboxed templatePath) + zip-slip (../, \, /abs, symlink), zip-bomb (>100:1 / oversized), external URL guard + 423 TRACK_LOCKED + 409 REVISION_CONFLICT
// 5. Full offline vendor compliance (< 512 KiB every file, exact SHA-256 vs provenance.json @ 6ab74572, 0 .d.ts, 0 node:*, 0 eval/new Function, 0 https://, 0 gsap/remotion/frei0r)

import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import zlib from 'node:zlib'
import {
  CLIP_TRANSITION_PRESET_IDS,
  COMMERCIAL_MOTION_TEMPLATE_IDS
} from './motion-transitions-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(REPO_ROOT, 'src', 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const EXPECTED_CORE_SHA = '6ab745725c22bd2b112c0a763a18570152c29560'
const MAX_CHUNK_BYTES = 512 * 1024 // 524,288 bytes

async function waitForCondition(
  predicate,
  { timeoutMs = 4000, intervalMs = 10, description = 'condition' } = {}
) {
  const deadline = Date.now() + timeoutMs
  while (true) {
    const val = predicate()
    if (val) return val
    if (Date.now() >= deadline) {
      throw new assert.AssertionError({
        message: `Timed out after ${timeoutMs}ms waiting for ${description}`
      })
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs))
  }
}

function createStdioMcpClient(envOverrides = {}) {
  const child = spawn(process.execPath, [SERVER_PATH], {
    env: {
      ...process.env,
      OVS_ENABLE_LIVE_BRIDGE: '0',
      ...envOverrides
    },
    stdio: ['pipe', 'pipe', 'pipe']
  })

  let buffer = ''
  let nextId = 1
  const responses = new Map()
  let stderrText = ''

  child.stdout.setEncoding('utf8')
  child.stdout.on('data', (chunk) => {
    buffer += chunk
    let idx
    while ((idx = buffer.indexOf('\n')) !== -1) {
      const line = buffer.slice(0, idx).trim()
      buffer = buffer.slice(idx + 1)
      if (!line) continue
      const msg = JSON.parse(line)
      if (msg && msg.id !== undefined) {
        responses.set(msg.id, msg)
      }
    }
  })

  child.stderr.setEncoding('utf8')
  child.stderr.on('data', (chunk) => {
    stderrText += chunk
  })

  async function request(method, params) {
    const id = nextId
    nextId += 1
    child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
    const msg = await waitForCondition(() => responses.get(id), {
      description: `JSON-RPC response id=${id} (${method})`
    })
    responses.delete(id)
    return msg
  }

  async function callTool(name, args = {}) {
    const res = await request('tools/call', { name, arguments: args })
    assert.equal(res.error, undefined, `Unexpected JSON-RPC error for ${name}: ${JSON.stringify(res.error)}`)
    return res.result
  }

  async function close() {
    child.stdin.end()
    await waitForCondition(() => child.exitCode !== null || child.signalCode !== null, {
      description: 'MCP server process exit'
    })
  }

  return { request, callTool, close, getStderr: () => stderrText }
}

// Deterministic CRC-32 + minimal ZIP builder for testing valid & adversarial `.lottie` archives
const CRC_TABLE = (() => {
  const tbl = new Uint32Array(256)
  for (let i = 0; i < 256; i += 1) {
    let c = i
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    tbl[i] = c >>> 0
  }
  return tbl
})()

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  }
  return (c ^ 0xffffffff) >>> 0
}

function buildTestZip(entries) {
  const localParts = []
  const cdParts = []
  let offset = 0

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8')
    const rawData = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, 'utf8')
    const method = entry.deflate ? 8 : 0
    const compData = entry.deflate ? zlib.deflateRawSync(rawData) : rawData
    const crc = crc32(rawData)
    const declaredUncompressed = entry.overrideUncompressedSize ?? rawData.length
    const externalAttr = entry.externalAttr ?? 0
    const versionMadeBy = entry.versionMadeBy ?? (3 << 8) | 20

    const lfh = Buffer.alloc(30)
    lfh.writeUInt32LE(0x04034b50, 0)
    lfh.writeUInt16LE(20, 4)
    lfh.writeUInt16LE(0, 6)
    lfh.writeUInt16LE(method, 8)
    lfh.writeUInt16LE(0, 10)
    lfh.writeUInt16LE(0, 12)
    lfh.writeUInt32LE(crc, 14)
    lfh.writeUInt32LE(compData.length, 18)
    lfh.writeUInt32LE(declaredUncompressed, 22)
    lfh.writeUInt16LE(nameBuf.length, 26)
    lfh.writeUInt16LE(0, 28)

    localParts.push(lfh, nameBuf, compData)

    const cdh = Buffer.alloc(46)
    cdh.writeUInt32LE(0x02014b50, 0)
    cdh.writeUInt16LE(versionMadeBy, 4)
    cdh.writeUInt16LE(20, 6)
    cdh.writeUInt16LE(0, 8)
    cdh.writeUInt16LE(method, 10)
    cdh.writeUInt16LE(0, 12)
    cdh.writeUInt16LE(0, 14)
    cdh.writeUInt32LE(crc, 16)
    cdh.writeUInt32LE(compData.length, 20)
    cdh.writeUInt32LE(declaredUncompressed, 24)
    cdh.writeUInt16LE(nameBuf.length, 28)
    cdh.writeUInt16LE(0, 30)
    cdh.writeUInt16LE(0, 32)
    cdh.writeUInt16LE(0, 34)
    cdh.writeUInt16LE(0, 36)
    cdh.writeUInt32LE(externalAttr, 38)
    cdh.writeUInt32LE(offset, 42)

    cdParts.push(cdh, nameBuf)
    offset += lfh.length + nameBuf.length + compData.length
  }

  const cdBuf = Buffer.concat(cdParts)
  const eocd = Buffer.alloc(22)
  eocd.writeUInt32LE(0x06054b50, 0)
  eocd.writeUInt16LE(0, 4)
  eocd.writeUInt16LE(0, 6)
  eocd.writeUInt16LE(entries.length, 8)
  eocd.writeUInt16LE(entries.length, 10)
  eocd.writeUInt32LE(cdBuf.length, 12)
  eocd.writeUInt32LE(offset, 16)
  eocd.writeUInt16LE(0, 20)

  return Buffer.concat([...localParts, cdBuf, eocd])
}

function makeSampleLottieJson(overrides = {}) {
  return {
    v: '5.12.2',
    nm: 'Orca Hero Lower Third',
    fr: 24,
    ip: 0,
    op: 72,
    w: 1920,
    h: 1080,
    assets: [],
    layers: [
      {
        ty: 4,
        nm: 'AccentBar',
        ip: 0,
        op: 72,
        ks: { o: { a: 0, k: 100 }, p: { a: 0, k: [960, 540, 0] } },
        shapes: []
      }
    ],
    ...overrides
  }
}

test('Item #809 AC-6: ovs_list_transitions & ovs_apply_transition (all 14 MIT presets, clear mode, bounds, 423 TRACK_LOCKED & 409 REVISION_CONFLICT)', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-item809-tr-'))
  const stateFile = path.join(tmpDir, 'studio-state.json')
  const client = createStdioMcpClient({ OVS_STATE_FILE: stateFile })

  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'item809-test', version: '1.0.0' }
    })

    // 1. Discovery: 14 curated MIT transitions + 8 Anime.js v4 templates + AE/Lottie guards
    const listRes = await client.callTool('ovs_list_transitions', { actor: 'orca-plugin' })
    assert.equal(listRes.isError, false)
    const listPayload = listRes.structuredContent
    assert.equal(listPayload.ok, true)
    assert.equal(listPayload.transitionCount, 14)
    assert.deepEqual(
      listPayload.transitions.map((t) => t.presetId),
      [...CLIP_TRANSITION_PRESET_IDS]
    )
    for (const entry of listPayload.transitions) {
      assert.equal(entry.license, 'MIT')
      assert.ok(typeof entry.ffmpegXfadeName === 'string' && entry.ffmpegXfadeName.length > 0)
    }
    assert.equal(listPayload.motionTemplateCount, 8)
    assert.deepEqual(
      listPayload.motionGraphicTemplates.map((t) => t.id),
      [...COMMERCIAL_MOTION_TEMPLATE_IDS]
    )
    for (const tpl of listPayload.motionGraphicTemplates) {
      assert.equal(tpl.engine, 'animejs-v4')
      assert.equal(tpl.license, 'MIT')
      assert.equal(tpl.estimatedCostUsd, 0)
      assert.equal(tpl.localOnly, true)
    }

    // Read state to obtain live revision & clipId
    const stateRes = await client.callTool('ovs_get_state', {})
    const state = stateRes.structuredContent
    const v1Clip = state.tracks.find((t) => t.trackId === 'V1').clips[0]
    assert.ok(v1Clip, 'Expected V1 clip in default state')

    // 2. Apply EVERY SINGLE ONE of the 14 curated MIT presets cleanly
    for (let i = 0; i < CLIP_TRANSITION_PRESET_IDS.length; i += 1) {
      const presetId = CLIP_TRANSITION_PRESET_IDS[i]
      const edge = i % 2 === 0 ? 'in' : 'out'
      const res = await client.callTool('ovs_apply_transition', {
        clipId: v1Clip.clipId,
        edge,
        presetId,
        durationSec: 0.6,
        easing: 'easeInOut',
        expectedRevision: state.revision,
        actor: 'orca-plugin',
        applyMode: 'propose_only',
        botId: 'visual-grade-bot'
      })
      assert.equal(res.isError, false, `Expected preset ${presetId} to succeed`)
      const body = res.structuredContent
      assert.equal(body.ok, true)
      assert.equal(body.committed, false)
      assert.equal(body.applyMode, 'propose_only')
      assert.equal(body.license, 'MIT')
      assert.equal(body.transition.presetId, presetId)
      assert.equal(body.transition.durationSec, 0.6)
      assert.equal(body.costRouting.estimatedCostUsd, 0)
      if (edge === 'in') {
        assert.equal(body.simulatedClip.transitionIn.presetId, presetId)
      } else {
        assert.equal(body.simulatedClip.transitionOut.presetId, presetId)
      }
    }

    // 3. Clear mode removes transition cleanly
    const clearRes = await client.callTool('ovs_apply_transition', {
      clipId: v1Clip.clipId,
      edge: 'out',
      clear: true,
      expectedRevision: state.revision,
      actor: 'orca-plugin',
      applyMode: 'propose_only'
    })
    assert.equal(clearRes.isError, false)
    assert.equal(clearRes.structuredContent.operation, 'clear_transition')
    assert.equal(clearRes.structuredContent.transition, null)
    assert.equal(clearRes.structuredContent.simulatedClip.transitionOut, undefined)

    // 4. Reject unknown preset (e.g. frei0r / unsupported), invalid duration, extra keys, direct commit
    const badPreset = await client.callTool('ovs_apply_transition', {
      clipId: v1Clip.clipId,
      edge: 'in',
      presetId: 'frei0r_wipe',
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(badPreset.isError, true)
    assert.equal(badPreset.structuredContent.code, 'INVALID_TRANSITION_PRESET')

    const badDur = await client.callTool('ovs_apply_transition', {
      clipId: v1Clip.clipId,
      edge: 'in',
      presetId: 'crosszoom',
      durationSec: 25, // exceeds v1Clip.durationSec (4s)
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(badDur.isError, true)
    assert.equal(badDur.structuredContent.code, 'INVALID_TRANSITION_DURATION')

    const extraKey = await client.callTool('ovs_apply_transition', {
      clipId: v1Clip.clipId,
      edge: 'in',
      presetId: 'fade',
      expectedRevision: state.revision,
      actor: 'orca-plugin',
      evilScript: 'alert(1)'
    })
    assert.equal(extraKey.isError, true)
    assert.equal(extraKey.structuredContent.code, 'INVALID_SCHEMA')

    const directCommit = await client.callTool('ovs_apply_transition', {
      clipId: v1Clip.clipId,
      edge: 'in',
      presetId: 'fade',
      expectedRevision: state.revision,
      actor: 'orca-plugin',
      applyMode: 'commit'
    })
    assert.equal(directCommit.isError, true)
    assert.equal(directCommit.structuredContent.code, 'UNAUTHORIZED_APPLY')

    // 5. 409 REVISION_CONFLICT on stale expectedRevision
    const staleRev = await client.callTool('ovs_apply_transition', {
      clipId: v1Clip.clipId,
      edge: 'in',
      presetId: 'wipeleft',
      expectedRevision: state.revision + 99,
      actor: 'orca-plugin'
    })
    assert.equal(staleRev.isError, true)
    assert.equal(staleRev.structuredContent.statusCode, 409)
    assert.equal(staleRev.structuredContent.code, 'REVISION_CONFLICT')

    // 6. 423 TRACK_LOCKED when target clip's track is locked by another actor
    const diskState = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    const v1Track = diskState.tracks.find((t) => t.trackId === 'V1')
    v1Track.locked = true
    v1Track.lockedBy = 'director-bot'
    fs.writeFileSync(stateFile, JSON.stringify(diskState, null, 2), 'utf8')

    const lockedRes = await client.callTool('ovs_apply_transition', {
      clipId: v1Clip.clipId,
      edge: 'in',
      presetId: 'crosszoom',
      expectedRevision: diskState.revision,
      actor: 'orca-plugin',
      botId: 'visual-grade-bot'
    })
    assert.equal(lockedRes.isError, true)
    assert.equal(lockedRes.structuredContent.statusCode, 423)
    assert.equal(lockedRes.structuredContent.code, 'TRACK_LOCKED')
    assert.equal(lockedRes.structuredContent.trackId, 'V1')
    assert.equal(lockedRes.structuredContent.lockedBy, 'director-bot')
  } finally {
    await client.close()
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('Item #809 AC-6: ovs_apply_motion_graphic (all 8 Anime.js v4 templates, $0.00 routing, zero JS/HTML injection, 423 TRACK_LOCKED & 409 REVISION_CONFLICT)', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-item809-mg-'))
  const stateFile = path.join(tmpDir, 'studio-state.json')
  const client = createStdioMcpClient({ OVS_STATE_FILE: stateFile })

  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'item809-mg-test', version: '1.0.0' }
    })

    const state = (await client.callTool('ovs_get_state', {})).structuredContent
    const v1Clip = state.tracks.find((t) => t.trackId === 'V1').clips[0]

    // 1. Exercise all 8 commercial Anime.js v4 templates
    for (const templateId of COMMERCIAL_MOTION_TEMPLATE_IDS) {
      const res = await client.callTool('ovs_apply_motion_graphic', {
        clipId: v1Clip.clipId,
        templateId,
        params: {
          title: `商业标题 ${templateId}`,
          subtitle: 'ORCA VIDEO STUDIO',
          accentColor: '#38BDF8',
          kpiValue: 420,
          progress: 0.92,
          captionWords: ['本地', '零成本', '实时', '渲染']
        },
        expectedRevision: state.revision,
        actor: 'orca-plugin',
        applyMode: 'propose_only',
        botId: 'visual-grade-bot'
      })
      assert.equal(res.isError, false, `Expected template ${templateId} to succeed`)
      const body = res.structuredContent
      assert.equal(body.ok, true)
      assert.equal(body.committed, false)
      assert.equal(body.templateId, templateId)
      assert.equal(body.costRouting.chosenChannel, 'local_motion_graphic_ae')
      assert.equal(body.costRouting.engine, 'animejs-v4')
      assert.equal(body.costRouting.license, 'MIT')
      assert.equal(body.costRouting.estimatedCostUsd, 0)
      assert.equal(body.costRouting.externalAiBypassed, true)
      assert.equal(body.costRouting.alphaMode, 'straight')
      assert.equal(body.simulatedClip.metadata.commercialMotion.templateId, templateId)
      assert.equal(body.simulatedClip.metadata.commercialMotion.params.kpiValue, 420)
    }

    // 2. Reject arbitrary JS / HTML injection across declarative params
    for (const payload of [
      { title: '<script>alert(1)</script>' },
      { subtitle: 'javascript:fetch("https://evil.test")' },
      { ctaText: '<img src=x onerror=alert(1)>' },
      { badgeLabel: 'eval("process.exit(1)")' },
      { accentColor: 'red;background:url(https://evil.test)' },
      { kpiValue: -50 }
    ]) {
      const rej = await client.callTool('ovs_apply_motion_graphic', {
        clipId: v1Clip.clipId,
        templateId: 'kinetic_title',
        params: payload,
        expectedRevision: state.revision,
        actor: 'orca-plugin'
      })
      assert.equal(rej.isError, true, `Expected unsafe payload ${JSON.stringify(payload)} to fail`)
      assert.equal(rej.structuredContent.code, 'UNSAFE_MOTION_PARAM')
    }

    // 3. Reject unknown template & undeclared param key
    const badTpl = await client.callTool('ovs_apply_motion_graphic', {
      clipId: v1Clip.clipId,
      templateId: 'remotion_custom_tsx',
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(badTpl.isError, true)
    assert.equal(badTpl.structuredContent.code, 'INVALID_MOTION_TEMPLATE')

    const badParamKey = await client.callTool('ovs_apply_motion_graphic', {
      clipId: v1Clip.clipId,
      templateId: 'kpi_counter_bar',
      params: { customHtml: '<div>hi</div>' },
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(badParamKey.isError, true)
    assert.equal(badParamKey.structuredContent.code, 'INVALID_SCHEMA')

    // 4. 409 REVISION_CONFLICT
    const staleRev = await client.callTool('ovs_apply_motion_graphic', {
      clipId: v1Clip.clipId,
      templateId: 'bold_cta_endcard',
      expectedRevision: state.revision + 5,
      actor: 'orca-plugin'
    })
    assert.equal(staleRev.isError, true)
    assert.equal(staleRev.structuredContent.statusCode, 409)
    assert.equal(staleRev.structuredContent.code, 'REVISION_CONFLICT')

    // 5. 423 TRACK_LOCKED
    const diskState = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    diskState.tracks.find((t) => t.trackId === 'V1').locked = true
    fs.writeFileSync(stateFile, JSON.stringify(diskState, null, 2), 'utf8')

    const lockedRes = await client.callTool('ovs_apply_motion_graphic', {
      clipId: v1Clip.clipId,
      templateId: 'social_hook_badge',
      expectedRevision: diskState.revision,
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

test('Item #809 AC-6: ovs_apply_ae_template (Lottie JSON + valid .lottie ZIP + zip-slip/symlink/zip-bomb rejection + 423 TRACK_LOCKED & 409 REVISION_CONFLICT)', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-item809-ae-'))
  const stateFile = path.join(tmpDir, '.ovs', 'studio-state.json')
  const client = createStdioMcpClient({ OVS_STATE_FILE: stateFile })

  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'item809-ae-test', version: '1.0.0' }
    })

    const state = (await client.callTool('ovs_get_state', {})).structuredContent
    const v1Clip = state.tracks.find((t) => t.trackId === 'V1').clips[0]

    // 1. Happy path: Bodymovin Lottie JSON with textOverrides & paramOverrides
    const lottieRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      templateId: 'ae_lower_third_01',
      lottieJson: makeSampleLottieJson(),
      textOverrides: { headline: '新品发布', speaker: '产品总监' },
      paramOverrides: { speed: 1.25, loop: false, opacity: 0.95, accentColor: '#38BDF8' },
      expectedRevision: state.revision,
      actor: 'orca-plugin',
      applyMode: 'propose_only'
    })
    assert.equal(lottieRes.isError, false)
    const lottieBody = lottieRes.structuredContent
    assert.equal(lottieBody.ok, true)
    assert.equal(lottieBody.committed, false)
    assert.equal(lottieBody.format, 'lottie_json')
    assert.equal(lottieBody.templateSummary.width, 1920)
    assert.equal(lottieBody.templateSummary.durationSec, 3)
    assert.equal(lottieBody.textOverrides.headline, '新品发布')
    assert.equal(lottieBody.costRouting.estimatedCostUsd, 0)
    assert.equal(lottieBody.costRouting.alphaMode, 'straight')

    // 2. Happy path: Valid `.lottie` ZIP archive (base64)
    const validDotLottie = buildTestZip([
      {
        name: 'manifest.json',
        data: JSON.stringify({
          version: '1.0',
          activeAnimationId: 'hero',
          animations: [{ id: 'hero', speed: 1, loop: true }]
        }),
        deflate: true
      },
      {
        name: 'animations/hero.json',
        data: JSON.stringify(makeSampleLottieJson({ nm: 'DotLottie Hero' })),
        deflate: true
      }
    ])
    const zipRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      dotLottieBase64: validDotLottie.toString('base64'),
      textOverrides: { tag: '4K STRAIGHT ALPHA' },
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(zipRes.isError, false)
    assert.equal(zipRes.structuredContent.ok, true)
    assert.equal(zipRes.structuredContent.format, 'dotlottie_zip')
    assert.equal(zipRes.structuredContent.activeAnimationId, 'hero')
    assert.equal(zipRes.structuredContent.templateSummary.name, 'DotLottie Hero')

    // 3. Happy path: Sandboxed local .lottie file via templatePath
    const safeDotLottiePath = path.join(tmpDir, 'brand-pack.lottie')
    fs.writeFileSync(safeDotLottiePath, validDotLottie)
    const pathRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      templatePath: 'brand-pack.lottie',
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(pathRes.isError, false)
    assert.equal(pathRes.structuredContent.format, 'dotlottie_zip')

    // 4. Security guard: templatePath traversal outside sandbox -> 403 SANDBOX_VIOLATION
    const badPathRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      templatePath: '../../../etc/passwd',
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(badPathRes.isError, true)
    assert.equal(badPathRes.structuredContent.statusCode, 403)
    assert.equal(badPathRes.structuredContent.code, 'SANDBOX_VIOLATION')

    // 5. Security guards: Zip-Slip (`../`), Backslash (`\`), Absolute (`/etc/passwd`), Symlink (`0o120777`)
    const zipSlipCases = [
      {
        label: 'dot-dot traversal',
        zip: buildTestZip([{ name: '../evil.json', data: '{}' }])
      },
      {
        label: 'backslash traversal',
        zip: buildTestZip([{ name: 'animations\\..\\evil.json', data: '{}' }])
      },
      {
        label: 'absolute path',
        zip: buildTestZip([{ name: '/etc/passwd', data: 'root:x:0:0' }])
      },
      {
        label: 'UNIX symlink entry',
        zip: buildTestZip([
          {
            name: 'animations/link.json',
            data: '/etc/passwd',
            externalAttr: (0o120777 << 16) >>> 0,
            versionMadeBy: (3 << 8) | 20
          }
        ])
      }
    ]
    for (const c of zipSlipCases) {
      const res = await client.callTool('ovs_apply_ae_template', {
        clipId: v1Clip.clipId,
        dotLottieBase64: c.zip.toString('base64'),
        expectedRevision: state.revision,
        actor: 'orca-plugin'
      })
      assert.equal(res.isError, true, `Expected ${c.label} to be rejected`)
      assert.equal(res.structuredContent.code, 'UNSAFE_ARCHIVE_ENTRY', `Case: ${c.label}`)
    }

    // 6. Security guard: Zip-Bomb / Size-Bomb (high compression ratio > 100:1)
    const zeroPayload = Buffer.alloc(1024 * 1024, 0x41) // 1 MiB repeating 'A' -> compresses to ~1 KiB (> 500:1 ratio!)
    const zipBomb = buildTestZip([
      {
        name: 'manifest.json',
        data: JSON.stringify({ version: '1.0', animations: [{ id: 'bomb' }] }),
        deflate: true
      },
      {
        name: 'animations/bomb.json',
        data: zeroPayload,
        deflate: true
      }
    ])
    const bombRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      dotLottieBase64: zipBomb.toString('base64'),
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(bombRes.isError, true)
    assert.equal(bombRes.structuredContent.code, 'ZIP_BOMB_DETECTED')

    // 7. Security guard: External CDN URL inside Lottie JSON asset
    const externalUrlRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      lottieJson: makeSampleLottieJson({
        assets: [{ id: 'img_0', u: 'https://cdn.evil.example/assets/', p: 'logo.png' }]
      }),
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(externalUrlRes.isError, true)
    assert.equal(externalUrlRes.structuredContent.code, 'UNSAFE_LOTTIE_ASSET')

    // 8. 409 REVISION_CONFLICT
    const staleRev = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      lottieJson: makeSampleLottieJson(),
      expectedRevision: state.revision + 7,
      actor: 'orca-plugin'
    })
    assert.equal(staleRev.isError, true)
    assert.equal(staleRev.structuredContent.statusCode, 409)
    assert.equal(staleRev.structuredContent.code, 'REVISION_CONFLICT')

    // 9. 423 TRACK_LOCKED
    const diskState = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    diskState.tracks.find((t) => t.trackId === 'V1').locked = true
    fs.writeFileSync(stateFile, JSON.stringify(diskState, null, 2), 'utf8')

    const lockedRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      lottieJson: makeSampleLottieJson(),
      expectedRevision: diskState.revision,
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

test('Item #809 AC-7: Full offline vendor compliance (< 512 KiB every file, exact SHA-256 parity @ 6ab74572, 0 .d.ts, 0 node:*, 0 eval/new Function, 0 https://, 0 gsap/remotion/frei0r)', () => {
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
  assert.deepEqual(actualFiles, expectedFiles, 'Every file in src/editor/vendor/ must be recorded in provenance.json')

  for (const name of actualFiles) {
    assert.equal(name.endsWith('.d.ts'), false, `Forbidden .d.ts file in src/editor/vendor/: ${name}`)
  }

  for (const entry of prov.files) {
    const abs = path.join(VENDOR_DIR, entry.file)
    const buf = fs.readFileSync(abs)
    const text = buf.toString('utf8')

    assert.equal(buf.byteLength, entry.bytes, `Byte size mismatch for ${entry.file}`)
    assert.ok(
      buf.byteLength < MAX_CHUNK_BYTES,
      `${entry.file} (${buf.byteLength} B) MUST be strictly < 512 KiB (${MAX_CHUNK_BYTES} B)`
    )
    const digest = crypto.createHash('sha256').update(buf).digest('hex')
    assert.equal(digest, entry.sha256, `SHA-256 mismatch for ${entry.file}`)

    assert.doesNotMatch(text, /\bfrom\s*["']node:|import\s*\(\s*["']node:|require\s*\(\s*["']node:/, `node:* import in ${entry.file}`)
    assert.doesNotMatch(text, /\beval\s*\(|\bnew\s+Function\s*\(/, `eval()/new Function() in ${entry.file}`)
    assert.doesNotMatch(text, /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b/, `runtime network API in ${entry.file}`)
    assert.doesNotMatch(text, /https?:\/\/(?!127\.0\.0\.1|localhost)/i, `external URL in ${entry.file}`)
    assert.doesNotMatch(text, /\borca\s*\./, `direct orca.* global in ${entry.file}`)
    assert.doesNotMatch(text, /\b(gsap|remotion|frei0r)\b/i, `forbidden license package token in ${entry.file}`)
  }

  // Also verify pure browser-safe motion-transitions-core.mjs has zero node:* imports
  const coreSrc = fs.readFileSync(path.join(REPO_ROOT, 'src', 'motion-transitions-core.mjs'), 'utf8')
  assert.doesNotMatch(coreSrc, /\bfrom\s*["']node:|import\s*\(\s*["']node:|require\s*\(\s*["']node:/)
  assert.doesNotMatch(coreSrc, /\beval\s*\(|\bnew\s+Function\s*\(/)
})
