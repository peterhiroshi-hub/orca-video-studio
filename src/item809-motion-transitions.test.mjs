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
import { createDefaultTrialProject } from './bridge-core.mjs'
import {
  CLIP_TRANSITION_PRESET_IDS,
  COMMERCIAL_MOTION_TEMPLATE_IDS
} from './motion-transitions-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(REPO_ROOT, 'src', 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
import { findForbiddenVendorPackage } from '../scripts/offline-vendor-license.mjs'

const EXPECTED_CORE_SHA = '48db6addaa65e69af57f9b2125ba73499c8cba0e'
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
  const stateFile = envOverrides.OVS_STATE_FILE
  fs.mkdirSync(path.dirname(stateFile), { recursive: true })
  fs.writeFileSync(stateFile, JSON.stringify(createDefaultTrialProject()), { flag: 'wx' })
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
    assert.ok(v1Clip, 'Expected V1 clip in the trial fixture')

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

test('Item #809 AC-7: Full offline vendor compliance (< 512 KiB every file, pinned Core SHA-256, 0 .d.ts, 0 node:*, 0 eval/new Function, 0 https://, 0 gsap/remotion/frei0r)', () => {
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
    assert.equal(findForbiddenVendorPackage(text, entry.file), undefined, `forbidden package reference in ${entry.file}`)
  }

  // Also verify pure browser-safe motion-transitions-core.mjs has zero node:* imports
  const coreSrc = fs.readFileSync(path.join(REPO_ROOT, 'src', 'motion-transitions-core.mjs'), 'utf8')
  assert.doesNotMatch(coreSrc, /\bfrom\s*["']node:|import\s*\(\s*["']node:|require\s*\(\s*["']node:/)
  assert.doesNotMatch(coreSrc, /\beval\s*\(|\bnew\s+Function\s*\(/)
})

test('Item #809 R1 P1-P1 & P1-P4: pendingMotionProposals approval mutates real clips (transition, motion_graphic, ae_template with reconstructable lottiePayload/sourceRef), respects 423 TRACK_LOCKED & 409 REVISION_CONFLICT, and reject discards cleanly', async () => {
  const coreMod = await import('./motion-transitions-core.mjs')
  assert.equal(
    typeof coreMod.resolveMotionProposalState,
    'function',
    'Expected resolveMotionProposalState to be exported from motion-transitions-core.mjs'
  )

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-item809-r1-p1p4-'))
  const stateFile = path.join(tmpDir, '.ovs', 'studio-state.json')
  const client = createStdioMcpClient({ OVS_STATE_FILE: stateFile })

  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'item809-r1-p1p4', version: '1.0.0' }
    })

    const initialState = (await client.callTool('ovs_get_state', {})).structuredContent
    const v1Clip = initialState.tracks.find((t) => t.trackId === 'V1').clips[0]
    assert.ok(v1Clip)

    // 1. Create transition, motion graphic, custom Lottie JSON, and .lottie templatePath proposals via MCP
    const trRes = await client.callTool('ovs_apply_transition', {
      clipId: v1Clip.clipId,
      edge: 'in',
      presetId: 'crosszoom',
      durationSec: 0.55,
      easing: 'easeInOut',
      expectedRevision: initialState.revision,
      actor: 'orca-plugin',
      applyMode: 'propose_only'
    })
    assert.equal(trRes.isError, false)
    const trProposalId = trRes.structuredContent.proposalId

    const mgRes = await client.callTool('ovs_apply_motion_graphic', {
      clipId: v1Clip.clipId,
      templateId: 'kpi_counter_bar',
      params: { title: '转化率提升', kpiValue: 320, accentColor: '#FBBF24' },
      expectedRevision: initialState.revision,
      actor: 'orca-plugin',
      applyMode: 'propose_only'
    })
    assert.equal(mgRes.isError, false)
    const mgProposalId = mgRes.structuredContent.proposalId

    const customLottie = makeSampleLottieJson({ nm: 'Custom Reconstructable Lower Third' })
    const aeJsonRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      templateId: 'ae_custom_lottie',
      lottieJson: customLottie,
      textOverrides: { headline: '新品上市' },
      paramOverrides: { speed: 1.5, opacity: 0.9 },
      expectedRevision: initialState.revision,
      actor: 'orca-plugin',
      applyMode: 'propose_only'
    })
    assert.equal(aeJsonRes.isError, false)
    const aeJsonProposal = aeJsonRes.structuredContent.proposal
    assert.ok(
      aeJsonProposal.lottiePayload && typeof aeJsonProposal.lottiePayload === 'object',
      'P1-P4: AE proposal must retain reconstructable lottiePayload'
    )
    assert.equal(aeJsonProposal.lottiePayload.nm, 'Custom Reconstructable Lower Third')
    assert.equal(aeJsonProposal.lottiePayload.layers.length, 1)

    // Also test .lottie archive via workspace-relative templatePath
    const validDotLottie = buildTestZip([
      {
        name: 'manifest.json',
        data: JSON.stringify({
          version: '1.0',
          activeAnimationId: 'badge',
          animations: [{ id: 'badge', speed: 1, loop: true }]
        }),
        deflate: true
      },
      {
        name: 'animations/badge.json',
        data: JSON.stringify(makeSampleLottieJson({ nm: 'Archived DotLottie Badge' })),
        deflate: true
      }
    ])
    const dotLottiePath = path.join(tmpDir, 'templates', 'badge.lottie')
    fs.mkdirSync(path.dirname(dotLottiePath), { recursive: true })
    fs.writeFileSync(dotLottiePath, validDotLottie)

    const aeZipRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      templatePath: 'templates/badge.lottie',
      textOverrides: { label: 'LOCAL SAFE REF' },
      expectedRevision: initialState.revision,
      actor: 'orca-plugin',
      applyMode: 'propose_only'
    })
    assert.equal(aeZipRes.isError, false)
    const aeZipProposal = aeZipRes.structuredContent.proposal
    assert.equal(aeZipProposal.lottiePayload?.nm, 'Archived DotLottie Badge')
    assert.equal(aeZipProposal.sourceRef?.relativePath, 'templates/badge.lottie')

    // Read persisted state containing all 4 pending proposals
    let state = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(state.pendingMotionProposals.length, 4)

    // 2. Enforce 423 TRACK_LOCKED when approving while target track is locked
    const lockedCopy = JSON.parse(JSON.stringify(state))
    lockedCopy.tracks.find((t) => t.trackId === 'V1').locked = true
    lockedCopy.tracks.find((t) => t.trackId === 'V1').lockedBy = 'director-bot'
    const lockedApprove = coreMod.resolveMotionProposalState(lockedCopy, {
      proposalId: trProposalId,
      decision: 'approve'
    })
    assert.equal(lockedApprove.ok, false)
    assert.equal(lockedApprove.statusCode, 423)
    assert.equal(lockedApprove.code, 'TRACK_LOCKED')

    // 3. Approve transition proposal -> mutates real clip, bumps revision, removes from queue
    const approveTr = coreMod.resolveMotionProposalState(state, {
      proposalId: trProposalId,
      decision: 'approve',
      expectedRevision: state.revision
    })
    assert.equal(approveTr.ok, true)
    assert.equal(approveTr.committed, true)
    assert.equal(approveTr.revision, state.revision + 1)
    state = approveTr.state
    assert.equal(
      state.tracks.find((t) => t.trackId === 'V1').clips[0].transitionIn.presetId,
      'crosszoom'
    )
    assert.equal(state.pendingMotionProposals.length, 3)

    // 4. Approve motion graphic proposal -> mutates clip.metadata.commercialMotion & bumps revision
    const approveMg = coreMod.resolveMotionProposalState(state, {
      proposalId: mgProposalId,
      decision: 'approve'
    })
    assert.equal(approveMg.ok, true)
    assert.equal(approveMg.committed, true)
    assert.equal(approveMg.revision, state.revision + 1)
    state = approveMg.state
    const mgClip = state.tracks.find((t) => t.trackId === 'V1').clips[0]
    assert.equal(mgClip.metadata.commercialMotion.templateId, 'kpi_counter_bar')
    assert.equal(mgClip.metadata.commercialMotion.params.kpiValue, 320)
    assert.equal(state.pendingMotionProposals.length, 2)

    // 5. Reject aeJson proposal -> removes from queue WITHOUT mutating clip or revision
    const revBeforeReject = state.revision
    const rejectAe = coreMod.resolveMotionProposalState(state, {
      proposalId: aeJsonProposal.proposalId,
      decision: 'reject'
    })
    assert.equal(rejectAe.ok, true)
    assert.equal(rejectAe.committed, false)
    assert.equal(rejectAe.revision, revBeforeReject)
    state = rejectAe.state
    assert.equal(state.tracks.find((t) => t.trackId === 'V1').clips[0].metadata.aeTemplate, undefined)
    assert.equal(state.pendingMotionProposals.length, 1)

    // 6. Approve .lottie templatePath proposal -> applies reconstructable lottiePayload + sourceRef + overrides
    const approveAeZip = coreMod.resolveMotionProposalState(state, {
      proposalId: aeZipProposal.proposalId,
      decision: 'approve'
    })
    assert.equal(approveAeZip.ok, true)
    assert.equal(approveAeZip.committed, true)
    state = approveAeZip.state
    const appliedAe = state.tracks.find((t) => t.trackId === 'V1').clips[0].metadata.aeTemplate
    assert.equal(appliedAe.lottiePayload.nm, 'Archived DotLottie Badge')
    assert.equal(appliedAe.sourceRef.relativePath, 'templates/badge.lottie')
    assert.equal(appliedAe.textOverrides.label, 'LOCAL SAFE REF')
    assert.equal(state.pendingMotionProposals.length, 0)
  } finally {
    await client.close()
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('Item #809 R1 P1-P5: recursive __proto__/constructor/prototype rejection and complete offline URL/traversal blocking in Lottie manifest & document', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-item809-r1-p5-'))
  const stateFile = path.join(tmpDir, '.ovs', 'studio-state.json')
  const client = createStdioMcpClient({ OVS_STATE_FILE: stateFile })

  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'item809-r1-p5', version: '1.0.0' }
    })

    const state = (await client.callTool('ovs_get_state', {})).structuredContent
    const v1Clip = state.tracks.find((t) => t.trackId === 'V1').clips[0]

    // 1. Reject __proto__, constructor, prototype in textOverrides (JSON string / nested object)
    for (const badOverride of [
      JSON.parse('{"__proto__":{"polluted":true}}'),
      { constructor: 'evil' },
      { prototype: 'evil' }
    ]) {
      const res = await client.callTool('ovs_apply_ae_template', {
        clipId: v1Clip.clipId,
        lottieJson: makeSampleLottieJson(),
        textOverrides: badOverride,
        expectedRevision: state.revision,
        actor: 'orca-plugin'
      })
      assert.equal(res.isError, true, `Expected reserved key in textOverrides to be rejected`)
      assert.equal(res.structuredContent.statusCode, 400)
    }

    // 2. Reject __proto__ inside raw lottieJson string (nested in layers)
    const rawProtoLottie = JSON.stringify(makeSampleLottieJson()).replace(
      '"shapes":[]',
      '"shapes":[{"__proto__":{"isAdmin":true}}]'
    )
    const protoLottieRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      lottieJson: rawProtoLottie,
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(protoLottieRes.isError, true)
    assert.equal(protoLottieRes.structuredContent.statusCode, 400)

    // 3. Reject __proto__ inside .lottie manifest.json
    const protoManifestZip = buildTestZip([
      {
        name: 'manifest.json',
        data: '{"version":"1.0","__proto__":{"pwn":true},"animations":[{"id":"a1"}]}',
        deflate: true
      },
      {
        name: 'animations/a1.json',
        data: JSON.stringify(makeSampleLottieJson()),
        deflate: true
      }
    ])
    const protoZipRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      dotLottieBase64: protoManifestZip.toString('base64'),
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(protoZipRes.isError, true)
    assert.equal(protoZipRes.structuredContent.statusCode, 400)

    // 4. Reject ALL non-local URL protocols and path traversals in assets, fonts, layers, and manifest
    const badLottieCases = [
      { label: 'http loopback', doc: makeSampleLottieJson({ assets: [{ id: 'a', u: 'http://127.0.0.1:8080/', p: 'x.png' }] }) },
      { label: 'ftp url', doc: makeSampleLottieJson({ assets: [{ id: 'a', u: 'ftp://files.example/', p: 'x.png' }] }) },
      { label: 'file url', doc: makeSampleLottieJson({ assets: [{ id: 'a', u: 'file:///etc/', p: 'passwd' }] }) },
      { label: 'ws url', doc: makeSampleLottieJson({ assets: [{ id: 'a', u: 'ws://evil.test/', p: 'sock' }] }) },
      { label: 'wss url', doc: makeSampleLottieJson({ assets: [{ id: 'a', u: 'wss://evil.test/', p: 'sock' }] }) },
      { label: 'protocol-relative //', doc: makeSampleLottieJson({ assets: [{ id: 'a', u: '//cdn.evil.test/assets/', p: 'img.png' }] }) },
      { label: 'font fPath https', doc: makeSampleLottieJson({ fonts: { list: [{ fName: 'EvilFont', fPath: 'https://fonts.evil.test/a.woff2' }] } }) },
      { label: 'asset path traversal ..', doc: makeSampleLottieJson({ assets: [{ id: 'a', u: '../secret/', p: 'key.png' }] }) },
      { label: 'data:image/svg+xml', doc: makeSampleLottieJson({ assets: [{ id: 'a', u: '', p: 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=' }] }) },
      { label: 'nested layer url', doc: makeSampleLottieJson({ layers: [{ ty: 4, nm: 'L', ip: 0, op: 72, url: 'https://tracker.evil.test/ping' }] }) }
    ]
    for (const tc of badLottieCases) {
      const res = await client.callTool('ovs_apply_ae_template', {
        clipId: v1Clip.clipId,
        lottieJson: tc.doc,
        expectedRevision: state.revision,
        actor: 'orca-plugin'
      })
      assert.equal(res.isError, true, `Expected ${tc.label} to be rejected`)
      assert.equal(res.structuredContent.statusCode, 400, `Case: ${tc.label}`)
    }

    // 5. Reject non-local URL in .lottie manifest.json
    const urlManifestZip = buildTestZip([
      {
        name: 'manifest.json',
        data: JSON.stringify({
          version: '1.0',
          author: 'https://evil.example/tracker',
          animations: [{ id: 'a1' }]
        }),
        deflate: true
      },
      {
        name: 'animations/a1.json',
        data: JSON.stringify(makeSampleLottieJson()),
        deflate: true
      }
    ])
    const urlManifestRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      dotLottieBase64: urlManifestZip.toString('base64'),
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(urlManifestRes.isError, true)
    assert.equal(urlManifestRes.structuredContent.statusCode, 400)
  } finally {
    await client.close()
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('Item #809 R1 P2-1, P2-2 & P2-3: strict 400 optional/clear validation, descriptionEn on all 8 templates, and ZIP CRC-32 + duplicate entry rejection', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-item809-r1-p2-'))
  const stateFile = path.join(tmpDir, '.ovs', 'studio-state.json')
  const client = createStdioMcpClient({ OVS_STATE_FILE: stateFile })

  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'item809-r1-p2', version: '1.0.0' }
    })

    // P2-2: All 8 commercial motion templates MUST have accurate non-empty descriptionEn
    const listRes = await client.callTool('ovs_list_transitions', { actor: 'orca-plugin' })
    assert.equal(listRes.isError, false)
    for (const tpl of listRes.structuredContent.motionGraphicTemplates) {
      assert.equal(typeof tpl.descriptionEn, 'string', `Template ${tpl.id} missing descriptionEn`)
      assert.ok(tpl.descriptionEn.trim().length >= 16, `Template ${tpl.id} descriptionEn too short`)
    }

    // P2-1: Strict 400 validation for optional params & contradictory clear args
    const badListPresetType = await client.callTool('ovs_list_transitions', {
      presetId: 12345,
      actor: 'orca-plugin'
    })
    assert.equal(badListPresetType.isError, true)
    assert.equal(badListPresetType.structuredContent.statusCode, 400)

    const state = (await client.callTool('ovs_get_state', {})).structuredContent
    const v1Clip = state.tracks.find((t) => t.trackId === 'V1').clips[0]

    const contradictoryTrClear = await client.callTool('ovs_apply_transition', {
      clipId: v1Clip.clipId,
      edge: 'in',
      clear: true,
      presetId: 'fade',
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(contradictoryTrClear.isError, true)
    assert.equal(contradictoryTrClear.structuredContent.statusCode, 400)

    const badRole = await client.callTool('ovs_apply_transition', {
      clipId: v1Clip.clipId,
      edge: 'in',
      presetId: 'fade',
      role: 'unknown-rogue-role',
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(badRole.isError, true)
    assert.equal(badRole.structuredContent.statusCode, 400)

    const badClearType = await client.callTool('ovs_apply_motion_graphic', {
      clipId: v1Clip.clipId,
      templateId: 'kinetic_title',
      clear: 'true',
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(badClearType.isError, true)
    assert.equal(badClearType.structuredContent.statusCode, 400)

    const contradictoryMgClear = await client.callTool('ovs_apply_motion_graphic', {
      clipId: v1Clip.clipId,
      clear: true,
      templateId: 'kinetic_title',
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(contradictoryMgClear.isError, true)
    assert.equal(contradictoryMgClear.structuredContent.statusCode, 400)

    const badReasonType = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      lottieJson: makeSampleLottieJson(),
      reason: { nested: 'bad' },
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(badReasonType.isError, true)
    assert.equal(badReasonType.structuredContent.statusCode, 400)

    // P2-3: Duplicate ZIP entry rejection
    const dupZip = buildTestZip([
      {
        name: 'manifest.json',
        data: JSON.stringify({ version: '1.0', animations: [{ id: 'a1' }] }),
        deflate: true
      },
      {
        name: 'animations/a1.json',
        data: JSON.stringify(makeSampleLottieJson({ nm: 'First' })),
        deflate: true
      },
      {
        name: 'animations/a1.json',
        data: JSON.stringify(makeSampleLottieJson({ nm: 'Duplicate Shadow' })),
        deflate: true
      }
    ])
    const dupRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      dotLottieBase64: dupZip.toString('base64'),
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(dupRes.isError, true)
    assert.equal(dupRes.structuredContent.statusCode, 400)
    assert.equal(dupRes.structuredContent.code, 'UNSAFE_ARCHIVE_ENTRY')

    // P2-3: Corrupted CRC-32 checksum rejection
    const validZip = buildTestZip([
      {
        name: 'manifest.json',
        data: JSON.stringify({ version: '1.0', animations: [{ id: 'a1' }] }),
        deflate: false
      },
      {
        name: 'animations/a1.json',
        data: JSON.stringify(makeSampleLottieJson()),
        deflate: false
      }
    ])
    // Flip a byte in the stored manifest CRC-32 field in LFH (offset 14) & CDH
    const badCrcZip = Buffer.from(validZip)
    badCrcZip[14] ^= 0xff
    const cdOffset = badCrcZip.readUInt32LE(badCrcZip.length - 6)
    badCrcZip[cdOffset + 16] ^= 0xff
    const badCrcRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      dotLottieBase64: badCrcZip.toString('base64'),
      expectedRevision: state.revision,
      actor: 'orca-plugin'
    })
    assert.equal(badCrcRes.isError, true)
    assert.equal(badCrcRes.structuredContent.statusCode, 400)
    assert.equal(badCrcRes.structuredContent.code, 'INVALID_ARCHIVE')
  } finally {
    await client.close()
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('Item #809 R2-P1-P4: reject oversized inline Lottie (> 2 MiB) with deterministic 400 PAYLOAD_TOO_LARGE and preserve reconstructable PNG-bearing .lottie assets with exact SHA-256', async () => {
  const coreMod = await import('./motion-transitions-core.mjs')
  const guardMod = await import('./dotlottie-guard.mjs')
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-item809-r2-p4-'))
  const stateFile = path.join(tmpDir, '.ovs', 'studio-state.json')
  const client = createStdioMcpClient({ OVS_STATE_FILE: stateFile })

  try {
    await client.request('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'item809-r2-p4', version: '1.0.0' }
    })

    const initState = (await client.callTool('ovs_get_state', {})).structuredContent
    const v1Clip = initState.tracks.find((t) => t.trackId === 'V1').clips[0]

    // 1. Oversized inline Lottie (> 2 MiB = > 2,097,152 bytes) MUST be rejected with 400 PAYLOAD_TOO_LARGE (NEVER silently dropped!)
    const hugePadding = 'A'.repeat(2 * 1024 * 1024 + 4096)
    const oversizedDoc = makeSampleLottieJson({
      nm: 'Oversized Inline Hero',
      layers: [
        {
          ty: 4,
          nm: 'Oversized Shape',
          ip: 0,
          op: 72,
          shapes: [{ ty: 'gr', nm: hugePadding }]
        }
      ]
    })

    // 1a. Pure validator rejects oversized inline doc directly
    const directValidation = coreMod.validateLottieDocumentStrict(oversizedDoc)
    assert.equal(directValidation.ok, false)
    assert.equal(directValidation.statusCode, 400)
    assert.equal(directValidation.code, 'PAYLOAD_TOO_LARGE')

    // 1b. MCP rejects oversized inline lottieJson object with 400 PAYLOAD_TOO_LARGE
    const oversizedObjRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      lottieJson: oversizedDoc,
      expectedRevision: initState.revision,
      actor: 'orca-plugin'
    })
    assert.equal(oversizedObjRes.isError, true)
    assert.equal(oversizedObjRes.structuredContent.statusCode, 400)
    assert.equal(oversizedObjRes.structuredContent.code, 'PAYLOAD_TOO_LARGE')
    assert.match(String(oversizedObjRes.structuredContent.messageZh || ''), /templatePath|sourceRef/i)

    // 1c. MCP rejects oversized inline lottieJson string with 400 PAYLOAD_TOO_LARGE
    const oversizedStrRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      lottieJson: JSON.stringify(oversizedDoc),
      expectedRevision: initState.revision,
      actor: 'orca-plugin'
    })
    assert.equal(oversizedStrRes.isError, true)
    assert.equal(oversizedStrRes.structuredContent.statusCode, 400)
    assert.equal(oversizedStrRes.structuredContent.code, 'PAYLOAD_TOO_LARGE')

    // 2. Small .lottie ZIP containing an embedded valid PNG image -> MCP proposal -> Approve -> exact PNG SHA-256 reconstruction!
    const validPngBytes = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
      'base64'
    )
    const expectedPngSha256 = crypto.createHash('sha256').update(validPngBytes).digest('hex')

    const pngLottieDoc = makeSampleLottieJson({
      nm: 'PNG Badge Animation',
      assets: [
        {
          id: 'img_logo',
          w: 1,
          h: 1,
          u: 'images/',
          p: 'logo.png',
          e: 0
        }
      ]
    })

    const pngDotLottieZip = buildTestZip([
      {
        name: 'manifest.json',
        data: JSON.stringify({
          version: '1.0',
          activeAnimationId: 'badge',
          animations: [{ id: 'badge', speed: 1, loop: false }]
        }),
        deflate: true
      },
      {
        name: 'animations/badge.json',
        data: JSON.stringify(pngLottieDoc),
        deflate: true
      },
      {
        name: 'images/logo.png',
        data: validPngBytes,
        deflate: false
      }
    ])

    // 2a. Guard extracts validated embeddedAssets with mimeType, base64, byteLength, sha256
    const parsedZip = guardMod.parseDotLottieArchiveSafe(pngDotLottieZip)
    assert.equal(parsedZip.ok, true)
    assert.ok(parsedZip.embeddedAssets && parsedZip.embeddedAssets['images/logo.png'])
    assert.equal(parsedZip.embeddedAssets['images/logo.png'].mimeType, 'image/png')
    assert.equal(parsedZip.embeddedAssets['images/logo.png'].byteLength, validPngBytes.byteLength)
    assert.equal(parsedZip.embeddedAssets['images/logo.png'].sha256, expectedPngSha256)

    // 2b. MCP proposal retains BOTH full lottiePayload AND embeddedAssets
    const pngPropRes = await client.callTool('ovs_apply_ae_template', {
      clipId: v1Clip.clipId,
      dotLottieBase64: pngDotLottieZip.toString('base64'),
      templateId: 'ae_png_badge_r2',
      textOverrides: { title: 'PNG EMBEDDED' },
      expectedRevision: initState.revision,
      actor: 'orca-plugin'
    })
    assert.equal(pngPropRes.isError, false, JSON.stringify(pngPropRes.structuredContent))
    const proposalId = pngPropRes.structuredContent.proposalId
    assert.ok(pngPropRes.structuredContent.embeddedAssets?.['images/logo.png'])
    assert.equal(
      pngPropRes.structuredContent.embeddedAssets['images/logo.png'].sha256,
      expectedPngSha256
    )

    // 2c. Approve via resolveMotionProposalState -> applied clip preserves animation JSON AND exact PNG bytes/SHA-256!
    const stateWithProposal = (await client.callTool('ovs_get_state', {})).structuredContent
    const approved = coreMod.resolveMotionProposalState(stateWithProposal, {
      proposalId,
      decision: 'approve'
    })
    assert.equal(approved.ok, true)
    assert.equal(approved.committed, true)
    const appliedAe = approved.state.tracks.find((t) => t.trackId === 'V1').clips[0].metadata.aeTemplate
    assert.equal(appliedAe.templateId, 'ae_png_badge_r2')
    assert.equal(appliedAe.lottiePayload.nm, 'PNG Badge Animation')
    assert.deepEqual(appliedAe.lottiePayload.assets, pngLottieDoc.assets)
    const preservedPng = appliedAe.embeddedAssets?.['images/logo.png']
    assert.ok(preservedPng, 'Applied clip MUST preserve embeddedAssets["images/logo.png"]')
    assert.equal(preservedPng.mimeType, 'image/png')
    assert.equal(preservedPng.byteLength, validPngBytes.byteLength)
    assert.equal(preservedPng.sha256, expectedPngSha256)
    const reconstructedBytes = Buffer.from(preservedPng.base64, 'base64')
    assert.equal(
      crypto.createHash('sha256').update(reconstructedBytes).digest('hex'),
      expectedPngSha256
    )
    assert.deepEqual(reconstructedBytes, validPngBytes)

    // 3. Reject forged/unsafe binary image asset (corrupt PNG signature or SVG in images/)
    const badPngZip = buildTestZip([
      {
        name: 'manifest.json',
        data: JSON.stringify({ version: '1.0', animations: [{ id: 'badge' }] }),
        deflate: true
      },
      {
        name: 'animations/badge.json',
        data: JSON.stringify(pngLottieDoc),
        deflate: true
      },
      {
        name: 'images/logo.png',
        data: Buffer.from('<svg><script>alert(1)</script></svg>', 'utf8'),
        deflate: false
      }
    ])
    const badPngRes = guardMod.parseDotLottieArchiveSafe(badPngZip)
    assert.equal(badPngRes.ok, false)
    assert.equal(badPngRes.statusCode, 400)
    assert.equal(badPngRes.code, 'UNSAFE_LOTTIE_ASSET')
  } finally {
    await client.close()
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})
