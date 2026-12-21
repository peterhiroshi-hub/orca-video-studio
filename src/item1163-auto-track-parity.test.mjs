// Item #1163 P0 Plugin Delivery Tests (RED -> GREEN):
// 1. Pillar 4 Parity: ovs_invoke_provider_model optional direct `placeOnTrack`
//    (MCP schema preserving strictly 39 tools, strict validation, desktopBridgeUrl forwarding,
//    standalone/headless atomic project.ovs.json write, auto-creating missing tracks,
//    default track mapping, replaceTrack & startSec, placedClipId/placedTrackId response,
//    and strictly 0 timeline writes on plan_only, dryRunQuoteOnly, 402, NEEDS_APPROVAL, $0 local-only, or symlink/hardlink).
// 2. Pillar 6 & Core Sync: verbatim `skills/ovs-cinematic-taste/SKILL.md` (72 lines <= 80),
//    `core-schema.js` vendor bundle (`parseOvsActionsFromReply` ```json/```jsonc with 0 warnings on ordinary JSON,
//    `extractFallbackLocalMediaActionsFromReply`, `PlaceOnTrackInputSchema`, `UniversalProviderInvokeResponseSchema`),
//    Core SHA `7cd0ca76a766ca00620e43d3e755e8b4564d388c` provenance, 10/10 chunks < 500 KiB, and 0 B protected diff.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  PlaceOnTrackInputSchema,
  UniversalProviderInvokeResponseSchema,
  createBlankStudioProject,
  extractFallbackLocalMediaActionsFromReply,
  formatOvsChatContext,
  parseOvsActionsFromReply
} from './editor/vendor/core-schema.js'
import { VENDOR_PROVENANCE } from './editor/vendor/workbench-ui.js'
import {
  acquireProjectFileLock,
  createUniversalProviderRuntime,
  placeMediaOnOvsJsonFile,
  readAuthorizedLocalFileBytes,
  resolveProjectAssetLocalFiles,
  tryReclaimStaleLockFile
} from './universal-providers-mcp-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(REPO_ROOT, 'src', 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '7cd0ca76a766ca00620e43d3e755e8b4564d388c'
const STRICT_500_KIB = 500 * 1024 // 512,000 B

const PNG_BYTES = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3, 4])
const MP4_BYTES = new Uint8Array([0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d, 0x00, 0x00, 0x02, 0x00])
const WAV_BYTES = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x41, 0x56, 0x45])

function makeSyntheticFalKey() {
  return ['fal', 'synth', '1163', 'deadbeef'].join('_')
}

function makeTempDir(prefix) {
  return fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)))
}

function startMcpClient(envOverrides = {}, cwd = REPO_ROOT) {
  const cleanEnv = { ...process.env }
  delete cleanEnv.FAL_KEY
  delete cleanEnv.FAL_API_KEY
  delete cleanEnv.OVS_FAL_KEY
  delete cleanEnv.OVS_WORKSPACE_ROOT
  for (const [k, v] of Object.entries(envOverrides)) {
    if (v === undefined) delete cleanEnv[k]
    else cleanEnv[k] = v
  }
  const proc = spawn(process.execPath, [SERVER_PATH], {
    cwd,
    env: { ...cleanEnv, OVS_ENABLE_LIVE_BRIDGE: '0' },
    stdio: ['pipe', 'pipe', 'pipe']
  })
  let buf = ''
  let nextId = 1
  const pending = new Map()

  proc.stdout.on('data', (chunk) => {
    buf += chunk.toString('utf8')
    let nl
    while ((nl = buf.indexOf('\n')) !== -1) {
      const line = buf.slice(0, nl).trim()
      buf = buf.slice(nl + 1)
      if (!line) continue
      try {
        const msg = JSON.parse(line)
        if (msg.id !== undefined && pending.has(msg.id)) {
          const { resolve } = pending.get(msg.id)
          pending.delete(msg.id)
          resolve(msg)
        }
      } catch {
        // ignore non-JSON
      }
    }
  })

  function request(method, params) {
    const id = nextId++
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (pending.has(id)) {
          pending.delete(id)
          reject(new Error(`MCP timeout waiting for ${method}`))
        }
      }, 15_000)
      pending.set(id, {
        resolve: (msg) => {
          clearTimeout(timer)
          resolve(msg)
        },
        reject: (err) => {
          clearTimeout(timer)
          reject(err)
        }
      })
      proc.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
    })
  }

  return {
    request,
    async callTool(name, args = {}) {
      const res = await request('tools/call', { name, arguments: args })
      if (res.error) throw new Error(`JSON-RPC error: ${JSON.stringify(res.error)}`)
      const structuredContent =
        res.result?.structuredContent ??
        (res.result?.content?.[0]?.text ? JSON.parse(res.result.content[0].text) : undefined)
      return {
        isError: Boolean(res.result?.isError),
        structuredContent
      }
    },
    close() {
      try {
        proc.stdin.end()
        proc.kill()
      } catch {
        // ignore
      }
    }
  }
}

function makeMockFalTransport({ unitPriceUsd = 0.05, pricingUnknown = false, mediaKind = 'image', failStatus } = {}) {
  let providerCalls = 0
  const transport = async (req) => {
    if (req.url.includes('expand=openapi-3.0')) {
      const unknownModel = req.url.includes('unknown-price')
      return {
        status: 200,
        ok: true,
        headers: { 'content-type': 'application/json' },
        bodyText: JSON.stringify({
          models: [
            {
              endpoint_id: unknownModel ? 'fal-ai/unknown-price/v1' : 'fal-ai/flux/schnell',
              metadata: { display_name: unknownModel ? 'Unknown Price' : 'Flux Schnell', category: 'text-to-image' },
              openapi: {
                type: 'object',
                required: ['prompt'],
                properties: {
                  prompt: { type: 'string' },
                  duration: { type: 'number' }
                }
              }
            }
          ]
        })
      }
    }
    if (req.url.includes('api.fal.ai/v1/models/pricing')) {
      return {
        status: 200,
        ok: true,
        headers: { 'content-type': 'application/json' },
        bodyText: JSON.stringify({
          prices: pricingUnknown
            ? []
            : [{ endpoint_id: 'fal-ai/flux/schnell', unit_price: unitPriceUsd, unit: 'generation', currency: 'USD' }]
        })
      }
    }
    if (req.url.includes('api.fal.ai/v1/models')) {
      return {
        status: 200,
        ok: true,
        headers: { 'content-type': 'application/json' },
        bodyText: JSON.stringify({
          models: [
            { endpoint_id: 'fal-ai/flux/schnell', metadata: { display_name: 'Flux Schnell', category: 'text-to-image' } }
          ],
          has_more: false
        })
      }
    }
    if (req.url === 'https://queue.fal.run/fal-ai/flux/schnell' && req.method === 'POST') {
      providerCalls += 1
      if (failStatus) {
        return { status: failStatus, ok: false, headers: { 'content-type': 'application/json' }, bodyText: '{"error":"boom"}' }
      }
      return {
        status: 200,
        ok: true,
        headers: { 'content-type': 'application/json' },
        bodyText: JSON.stringify({
          request_id: `req_1163_${providerCalls}`,
          status_url: `https://queue.fal.run/fal-ai/flux/schnell/requests/req_1163_${providerCalls}/status`,
          response_url: `https://queue.fal.run/fal-ai/flux/schnell/requests/req_1163_${providerCalls}`
        })
      }
    }
    if (req.url.endsWith('/status')) {
      return { status: 200, ok: true, headers: { 'content-type': 'application/json' }, bodyText: '{"status":"COMPLETED"}' }
    }
    if (req.url.includes('/requests/req_1163_')) {
      if (mediaKind === 'video') {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'application/json' },
          bodyText: JSON.stringify({ video: { url: 'https://fal.media/files/hero.mp4', content_type: 'video/mp4' } })
        }
      }
      if (mediaKind === 'audio') {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'application/json' },
          bodyText: JSON.stringify({ audio: { url: 'https://fal.media/files/whoosh_sfx.wav', content_type: 'audio/wav' } })
        }
      }
      return {
        status: 200,
        ok: true,
        headers: { 'content-type': 'application/json' },
        bodyText: JSON.stringify({ images: [{ url: 'https://fal.media/files/hud.png', content_type: 'image/png' }] })
      }
    }
    if (req.url === 'https://fal.media/files/hero.mp4') {
      return { status: 200, ok: true, headers: { 'content-type': 'video/mp4' }, bodyBytes: MP4_BYTES }
    }
    if (req.url === 'https://fal.media/files/whoosh_sfx.wav') {
      return { status: 200, ok: true, headers: { 'content-type': 'audio/wav' }, bodyBytes: WAV_BYTES }
    }
    if (req.url === 'https://fal.media/files/hud.png') {
      return { status: 200, ok: true, headers: { 'content-type': 'image/png' }, bodyBytes: PNG_BYTES }
    }
    return { status: 404, ok: false, headers: {}, bodyText: '{}' }
  }
  return { transport, getProviderCalls: () => providerCalls }
}

test('Item #1163 (1): MCP tools/list stays strictly at 39 tools, exposes placeOnTrack schema, validates strictly, and forwards desktopBridgeUrl', async (t) => {
  const tempRoot = makeTempDir('ovs-1163-mcp-')
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const forwardedBodies = []
  const server = http.createServer((req, res) => {
    let body = ''
    req.on('data', (c) => {
      body += c.toString('utf8')
    })
    req.on('end', () => {
      if (req.url === '/api/bridge/v1/universal-providers/schema') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            providerId: 'fal',
            modelId: 'fal-ai/flux/schnell',
            inputJsonSchema: { type: 'object', required: ['prompt'], properties: { prompt: { type: 'string' } } },
            requiredFields: ['prompt'],
            localFileFields: [],
            unitPriceUsd: 0.05,
            pricingUnit: 'generation',
            pricingUnknown: false
          })
        )
        return
      }
      if (req.url === '/api/bridge/v1/universal-providers/invoke') {
        const parsed = JSON.parse(body || '{}')
        forwardedBodies.push(parsed)
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            ok: true,
            statusCode: 200,
            providerId: 'fal',
            modelId: 'fal-ai/flux/schnell',
            cacheHit: false,
            assets: [{ kind: 'image', localPath: '/tmp/out.png', mimeType: 'image/png', sizeBytes: 12, sha256: 'a'.repeat(64) }],
            primaryAsset: { kind: 'image', localPath: '/tmp/out.png', mimeType: 'image/png', sizeBytes: 12, sha256: 'a'.repeat(64) },
            estimatedCostUsd: 0.05,
            actualCostUsd: 0.05,
            placedClipId: 'clip_univ_bridge1',
            placedTrackId: parsed.placeOnTrack?.targetTrack ?? 'trk_v2'
          })
        )
        return
      }
      res.writeHead(404)
      res.end()
    })
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => server.close(resolve)))
  const bridgeUrl = `http://127.0.0.1:${server.address().port}`

  const client = startMcpClient({
    OVS_STATE_FILE: path.join(tempRoot, 'studio-state.json'),
    OVS_STATE_DIR: path.join(tempRoot, 'state'),
    OVS_WORKSPACE_ROOT: tempRoot
  })
  t.after(() => client.close())

  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1163-mcp-test', version: '1.0.0' }
  })
  const listRes = await client.request('tools/list', {})
  const tools = listRes.result?.tools || []
  assert.equal(new Set(tools.map((x) => x.name)).size, 39)
  assert.equal(tools.length, 39)

  const invokeTool = tools.find((x) => x.name === 'ovs_invoke_provider_model')
  assert.ok(invokeTool, 'Missing ovs_invoke_provider_model')
  assert.match(invokeTool.description, /placeOnTrack/)
  const potProps = invokeTool.inputSchema?.properties?.placeOnTrack
  assert.equal(potProps?.type, 'object')
  assert.equal(potProps?.additionalProperties, false)
  assert.deepEqual(
    Object.keys(potProps?.properties || {}).sort(),
    ['enabled', 'replaceTrack', 'startSec', 'targetTrack', 'title']
  )

  // Validation rejects negative startSec and prototype pollution targetTrack
  const negRes = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'hud' },
    placeOnTrack: { startSec: -0.5 }
  })
  assert.equal(negRes.isError, true)
  assert.equal(negRes.structuredContent.statusCode, 400)
  assert.equal(negRes.structuredContent.code, 'INVALID_PLACE_ON_TRACK')

  for (const badKey of ['__proto__', 'constructor', 'prototype']) {
    const protoTarget = await client.callTool('ovs_invoke_provider_model', {
      providerId: 'fal',
      modelId: 'fal-ai/flux/schnell',
      input: { prompt: 'hud' },
      placeOnTrack: { targetTrack: badKey }
    })
    assert.equal(protoTarget.isError, true)
    assert.equal(protoTarget.structuredContent.statusCode, 400)
    assert.equal(protoTarget.structuredContent.code, 'INVALID_PLACE_ON_TRACK')
  }

  // desktopBridgeUrl forwarding (including placeOnTrack)
  const fwdRes = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'hud' },
    projectId: 'proj_bridge_1163',
    permissionMode: 'generate_without_asking',
    placeOnTrack: { enabled: true, targetTrack: 'trk_v2', startSec: 1.25, title: 'HUD Card', replaceTrack: false },
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(fwdRes.isError, false)
  assert.equal(forwardedBodies.length, 1)
  assert.deepEqual(forwardedBodies[0].placeOnTrack, {
    enabled: true,
    targetTrack: 'trk_v2',
    startSec: 1.25,
    title: 'HUD Card',
    replaceTrack: false
  })
  assert.equal(forwardedBodies[0].permissionMode, 'generate_without_asking')
  assert.equal(fwdRes.structuredContent.placedClipId, 'clip_univ_bridge1')
  assert.equal(fwdRes.structuredContent.placedTrackId, 'trk_v2')
})

test('Item #1163 (2): standalone placeOnTrack writes clips atomically to project.ovs.json, auto-creates tracks, supports replaceTrack/startSec, and blocks plan_only/402/dryRun/NEEDS_APPROVAL', async (t) => {
  const tempRoot = makeTempDir('ovs-1163-standalone-')
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const projDir = path.join(tempRoot, 'demo-project')
  fs.mkdirSync(projDir, { recursive: true })
  const projPath = path.join(projDir, 'project.ovs.json')
  const baseProj = {
    ...createBlankStudioProject({ name: 'Item1163 Standalone', fps: 30, permissionMode: 'generate_without_asking' }),
    budgetGuard: {
      runCostCapUsd: 0.5,
      projectCostCapUsd: 2.0,
      cycleCostCapUsd: 10.0,
      cyclePeriod: 'monthly',
      maxRetriesPerStep: 1,
      autoFallbackToAskOnCap: true
    },
    customAddonField: 'preserve-me-1163'
  }
  fs.writeFileSync(projPath, `${JSON.stringify(baseProj, null, 2)}\n`, 'utf8')

  let currentBudgetGuard = baseProj.budgetGuard
  let activeMediaKind = 'image'
  let activePricingUnknown = false
  let activeFailStatus

  const mockTransport = makeMockFalTransport({ unitPriceUsd: 0.05 })
  const runtime = createUniversalProviderRuntime({
    getApiKey: async () => makeSyntheticFalKey(),
    authorizedProjectRoots: [tempRoot],
    resolveDefaultOutputRoot: () => tempRoot,
    getProjectFilePath: () => projPath,
    getProjectDir: () => projDir,
    getBudgetGuard: () => currentBudgetGuard,
    sleep: async () => {},
    transport: async (req) => {
      if (req.url.includes('api.fal.ai/v1/models/pricing')) {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'application/json' },
          bodyText: JSON.stringify({
            prices: activePricingUnknown
              ? []
              : [{ endpoint_id: 'fal-ai/flux/schnell', unit_price: 0.05, unit: 'generation', currency: 'USD' }]
          })
        }
      }
      if (req.url === 'https://queue.fal.run/fal-ai/flux/schnell' && req.method === 'POST' && activeFailStatus) {
        return { status: activeFailStatus, ok: false, headers: { 'content-type': 'application/json' }, bodyText: '{"error":"upstream-fail"}' }
      }
      if (req.url.includes('/requests/req_1163_') && !req.url.endsWith('/status')) {
        if (activeMediaKind === 'video') {
          return {
            status: 200,
            ok: true,
            headers: { 'content-type': 'application/json' },
            bodyText: JSON.stringify({ video: { url: 'https://fal.media/files/hero.mp4', content_type: 'video/mp4' } })
          }
        }
        if (activeMediaKind === 'audio') {
          return {
            status: 200,
            ok: true,
            headers: { 'content-type': 'application/json' },
            bodyText: JSON.stringify({ audio: { url: 'https://fal.media/files/whoosh_sfx.wav', content_type: 'audio/wav' } })
          }
        }
      }
      return mockTransport.transport(req)
    }
  })

  const readDiskProj = () => JSON.parse(fs.readFileSync(projPath, 'utf8'))

  // A. dryRunQuoteOnly -> 0 timeline writes
  const quoteRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'quote check' },
    projectDir: projDir,
    dryRunQuoteOnly: true,
    placeOnTrack: { targetTrack: 'trk_v2', title: 'Quote Only' }
  })
  assert.equal(quoteRes.ok, true)
  assert.equal(quoteRes.dryRunQuoteOnly, true)
  assert.equal(quoteRes.placedClipId, undefined)
  assert.equal(readDiskProj().revision, 1)
  assert.equal(readDiskProj().tracks.find((x) => x.id === 'trk_v2'), undefined)

  // B. plan_only mode -> 0 timeline writes
  const planRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'plan only prompt' },
    projectDir: projDir,
    permissionMode: 'plan_only',
    placeOnTrack: { targetTrack: 'trk_v2', title: 'Plan Only' }
  })
  assert.equal(planRes.ok, true)
  assert.equal(planRes.placedClipId, undefined)
  assert.equal(readDiskProj().tracks.find((x) => x.id === 'trk_v2'), undefined)

  // C. 402 BUDGET_CAP_EXCEEDED -> 0 timeline writes
  const overCapRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'over cap' },
    projectDir: projDir,
    maxBudgetCeilingUsd: 9.99,
    placeOnTrack: { targetTrack: 'trk_v2', title: 'Over Cap' }
  })
  assert.equal(overCapRes.ok, false)
  assert.equal(overCapRes.statusCode, 402)
  assert.equal(overCapRes.placedClipId, undefined)
  assert.equal(readDiskProj().tracks.find((x) => x.id === 'trk_v2'), undefined)

  // D. 402 NEEDS_APPROVAL (pricingUnknown) -> 0 timeline writes
  activePricingUnknown = true
  const needsApprovalRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/unknown-price/v1',
    input: { prompt: 'unknown price' },
    projectDir: projDir,
    placeOnTrack: { targetTrack: 'trk_v2', title: 'Needs Approval' }
  })
  assert.equal(needsApprovalRes.ok, false)
  assert.equal(needsApprovalRes.statusCode, 402)
  assert.equal(needsApprovalRes.code, 'NEEDS_APPROVAL')
  assert.equal(needsApprovalRes.placedClipId, undefined)
  assert.equal(readDiskProj().tracks.find((x) => x.id === 'trk_v2'), undefined)
  activePricingUnknown = false

  // E. $0 local-only block -> 0 timeline writes
  const prevGuard = currentBudgetGuard
  currentBudgetGuard = { ...prevGuard, runCostCapUsd: 0, projectCostCapUsd: 0, cycleCostCapUsd: 0 }
  const localOnlyRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'local only block' },
    projectDir: projDir,
    placeOnTrack: { targetTrack: 'trk_v2', title: 'Local Only Block' }
  })
  assert.equal(localOnlyRes.ok, false)
  assert.equal(localOnlyRes.statusCode, 402)
  assert.equal(localOnlyRes.placedClipId, undefined)
  assert.equal(readDiskProj().tracks.find((x) => x.id === 'trk_v2'), undefined)
  currentBudgetGuard = prevGuard

  // F. Provider failure (HTTP 500) -> 0 timeline writes
  activeFailStatus = 500
  const failRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'provider fail' },
    projectDir: projDir,
    placeOnTrack: { targetTrack: 'trk_v2', title: 'Provider Fail' }
  })
  assert.equal(failRes.ok, false)
  assert.equal(failRes.placedClipId, undefined)
  assert.equal(readDiskProj().tracks.find((x) => x.id === 'trk_v2'), undefined)
  activeFailStatus = undefined

  // G. Success image + registerAsAsset + placeOnTrack (omitted targetTrack -> defaults to trk_v2, auto-created)
  const imgPlaceRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'swiss hud overlay' },
    projectDir: projDir,
    registerAsAsset: { kind: 'scene', name: 'Swiss HUD' },
    placeOnTrack: { startSec: 1.5, title: 'Swiss HUD Overlay' }
  })
  assert.equal(imgPlaceRes.ok, true)
  assert.equal(imgPlaceRes.placedTrackId, 'trk_v2')
  assert.match(imgPlaceRes.placedClipId, /^clip_univ_/)
  assert.ok(imgPlaceRes.registeredAsset?.referenceUris?.[0])

  const docAfterImg = readDiskProj()
  assert.equal(docAfterImg.customAddonField, 'preserve-me-1163')
  const v2 = docAfterImg.tracks.find((x) => x.id === 'trk_v2')
  assert.equal(v2?.kind, 'video')
  assert.equal(v2?.clips?.length, 1)
  assert.equal(v2?.clips?.[0]?.id, imgPlaceRes.placedClipId)
  assert.equal(v2?.clips?.[0]?.name, 'Swiss HUD Overlay')
  assert.deepEqual(v2?.clips?.[0]?.timelineStart, { value: 45, rate: 30 })
  assert.equal(v2?.clips?.[0]?.mediaRef?.uri, imgPlaceRes.registeredAsset.referenceUris[0])

  // H. Audio SFX default -> auto-creates trk_a2, video default -> trk_v1, replaceTrack replaces cleanly
  activeMediaKind = 'audio'
  const sfxRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'whoosh sfx', duration: 2 },
    projectDir: projDir,
    placeOnTrack: { title: 'Whoosh SFX' }
  })
  assert.equal(sfxRes.ok, true)
  assert.equal(sfxRes.placedTrackId, 'trk_a2')
  assert.equal(readDiskProj().tracks.find((x) => x.id === 'trk_a2')?.kind, 'audio')

  // Non-SFX/VO audio defaults to trk_a1
  const bgmRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'cinematic bgm', duration: 6 },
    projectDir: projDir,
    placeOnTrack: { title: 'Main BGM' }
  })
  assert.equal(bgmRes.ok, true)
  assert.equal(bgmRes.placedTrackId, 'trk_a1')
  assert.equal(readDiskProj().tracks.find((x) => x.id === 'trk_a1')?.clips?.length, 1)

  activeMediaKind = 'video'
  const vid1 = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'hero shot 1', duration: 4 },
    projectDir: projDir,
    placeOnTrack: { title: 'Hero 1' }
  })
  assert.equal(vid1.ok, true)
  assert.equal(vid1.placedTrackId, 'trk_v1')

  const vid2 = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'hero shot 2', duration: 3 },
    projectDir: projDir,
    placeOnTrack: { title: 'Hero 2' }
  })
  assert.equal(vid2.ok, true)
  const v1ClipsBeforeReplace = readDiskProj().tracks.find((x) => x.id === 'trk_v1').clips
  assert.equal(v1ClipsBeforeReplace.length, 2)
  assert.equal(v1ClipsBeforeReplace[1].timelineStart.value, 120) // appended after 4s * 30fps

  const vidReplace = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'hero shot replaced', duration: 2.5 },
    projectDir: projDir,
    placeOnTrack: { targetTrack: 'trk_v1', replaceTrack: true, title: 'Hero Replaced' }
  })
  assert.equal(vidReplace.ok, true)
  const v1ClipsAfterReplace = readDiskProj().tracks.find((x) => x.id === 'trk_v1').clips
  assert.equal(v1ClipsAfterReplace.length, 1)
  assert.equal(v1ClipsAfterReplace[0].name, 'Hero Replaced')
  assert.equal(v1ClipsAfterReplace[0].timelineStart.value, 0)
})

test('Item #1163 (3): placeMediaOnOvsJsonFile rejects symlinks, hardlinks, track-kind mismatch, and plan_only', () => {
  const tempRoot = makeTempDir('ovs-1163-sec-')
  const projPath = path.join(tempRoot, 'project.ovs.json')
  const baseProj = createBlankStudioProject({ name: 'Sec Test', fps: 30 })
  fs.writeFileSync(projPath, `${JSON.stringify(baseProj, null, 2)}\n`, 'utf8')

  const videoFile = path.join(tempRoot, 'clip.mp4')
  fs.writeFileSync(videoFile, MP4_BYTES)

  // plan_only skips without mutating
  const planRes = placeMediaOnOvsJsonFile({
    projectFilePath: projPath,
    media: { localPath: videoFile, kind: 'video', mimeType: 'video/mp4' },
    placeOnTrack: { enabled: true },
    permissionMode: 'plan_only',
    authorizedProjectRoots: [tempRoot]
  })
  assert.deepEqual(planRes, { skipped: true, reason: 'plan_only' })
  assert.equal(JSON.parse(fs.readFileSync(projPath, 'utf8')).revision, baseProj.revision)

  // Track-kind mismatch rejected cleanly
  assert.throws(
    () =>
      placeMediaOnOvsJsonFile({
        projectFilePath: projPath,
        media: { localPath: videoFile, kind: 'video', mimeType: 'video/mp4' },
        placeOnTrack: { targetTrack: 'trk_a1' },
        authorizedProjectRoots: [tempRoot]
      }),
    /kind/i
  )

  // Hardlinked media rejected (nlink > 1)
  const hardMedia = path.join(tempRoot, 'hard.mp4')
  fs.linkSync(videoFile, hardMedia)
  assert.throws(() =>
    placeMediaOnOvsJsonFile({
      projectFilePath: projPath,
      media: { localPath: hardMedia, kind: 'video', mimeType: 'video/mp4' },
      placeOnTrack: {},
      authorizedProjectRoots: [tempRoot]
    })
  )

  // Symlink project.ovs.json rejected
  const symProj = path.join(tempRoot, 'sym.ovs.json')
  fs.symlinkSync(projPath, symProj)
  assert.throws(() =>
    placeMediaOnOvsJsonFile({
      projectFilePath: symProj,
      media: { localPath: videoFile, kind: 'video', mimeType: 'video/mp4' },
      placeOnTrack: {},
      authorizedProjectRoots: [tempRoot]
    })
  )

  // Hardlinked project.ovs.json rejected (nlink > 1)
  const hardProj = path.join(tempRoot, 'hard.ovs.json')
  fs.linkSync(projPath, hardProj)
  const cleanVideo = path.join(tempRoot, 'clean.mp4')
  fs.writeFileSync(cleanVideo, MP4_BYTES)
  assert.throws(() =>
    placeMediaOnOvsJsonFile({
      projectFilePath: hardProj,
      media: { localPath: cleanVideo, kind: 'video', mimeType: 'video/mp4' },
      placeOnTrack: {},
      authorizedProjectRoots: [tempRoot]
    })
  )

  fs.rmSync(tempRoot, { recursive: true, force: true })
})

test('Item #1163 (4): synced core-schema.js supports json/jsonc OVS action blocks (0 warnings on ordinary JSON) and extractFallbackLocalMediaActionsFromReply', () => {
  const reply = [
    'Metadata example:',
    '```json',
    JSON.stringify({ model: 'fal-ai/flux/schnell', note: 'ordinary json' }),
    '```',
    '```jsonc',
    '{',
    '  // comment must not break ordinary jsonc',
    '  "url": "https://cdn.example.com/ref.mp4"',
    '}',
    '```',
    '```jsonc',
    '[',
    '  // Place hero shot',
    '  { "type": "add_shot_clip", "trackId": "trk_v1", "title": "JSONC Hero", "pos": 0, "dur": 4 }',
    ']',
    '```',
    '```json',
    JSON.stringify({ actions: [{ type: 'upsert_subtitle', text: 'JSON Subtitle', startSec: 0, endSec: 2 }] }),
    '```'
  ].join('\n')

  const parsed = parseOvsActionsFromReply(reply)
  assert.deepEqual(parsed.warnings, [])
  assert.equal(parsed.actions.length, 2)
  assert.equal(parsed.actions[0].type, 'add_shot_clip')
  assert.equal(parsed.actions[1].type, 'upsert_subtitle')
  assert.ok(parsed.displayText.includes('ordinary json'))
  assert.ok(!parsed.displayText.includes('JSONC Hero'))

  const prose = [
    'Generated outputs:',
    '`/tmp/demo/hero.mp4`',
    '`/tmp/demo/hud.png`',
    '`/tmp/demo/sfx_whoosh.wav`',
    '`/tmp/demo/already.mp4`',
    '`/tmp/demo/contact-sheet-r1.png`',
    '`/tmp/demo/fullres_inspect_01.png`',
    '`/tmp/demo/gui-preview.png`',
    '`/tmp/demo/screenshot-1.png`',
    '`/tmp/demo/thumb_01.jpg`',
    '`/tmp/demo/draft.tmp.mp4`'
  ].join('\n')
  const existingUris = ['/tmp/demo/already.mp4']

  assert.deepEqual(
    extractFallbackLocalMediaActionsFromReply(prose, { permissionMode: 'ask_before_generating', existingUris }),
    []
  )
  assert.deepEqual(
    extractFallbackLocalMediaActionsFromReply(prose, { permissionMode: 'plan_only', existingUris }),
    []
  )
  const autoActions = extractFallbackLocalMediaActionsFromReply(prose, {
    permissionMode: 'generate_without_asking',
    existingUris
  })
  assert.deepEqual(autoActions, [
    { type: 'import_local_media', filePath: '/tmp/demo/hero.mp4', targetTrack: 'trk_v1' },
    { type: 'import_local_media', filePath: '/tmp/demo/hud.png', targetTrack: 'trk_v2' },
    { type: 'import_local_media', filePath: '/tmp/demo/sfx_whoosh.wav', targetTrack: 'trk_a2' }
  ])

  const blankProj = createBlankStudioProject({ name: 'Context1163', permissionMode: 'generate_without_asking' })
  assert.equal(blankProj.permissionMode, 'generate_without_asking')
  const ctx = formatOvsChatContext({
    project: blankProj,
    filePath: '/tmp/studio-demo/project.ovs.json'
  })
  assert.ok(Buffer.byteLength(ctx, 'utf8') <= 3072)
  assert.ok(ctx.includes('输出目录："/tmp/studio-demo/assets"'))
  assert.ok(ctx.includes('placeOnTrack'))

  assert.equal(PlaceOnTrackInputSchema.safeParse({ startSec: -1 }).success, false)
  assert.equal(PlaceOnTrackInputSchema.safeParse({ targetTrack: '__proto__' }).success, false)
  assert.equal(
    UniversalProviderInvokeResponseSchema.safeParse({
      ok: true,
      statusCode: 200,
      providerId: 'fal',
      modelId: 'fal-ai/flux/schnell',
      cacheHit: false,
      assets: [{ kind: 'image', localPath: '/tmp/out.png', mimeType: 'image/png', sizeBytes: 12, sha256: 'a'.repeat(64) }],
      primaryAsset: { kind: 'image', localPath: '/tmp/out.png', mimeType: 'image/png', sizeBytes: 12, sha256: 'a'.repeat(64) },
      estimatedCostUsd: 0.05,
      actualCostUsd: 0.05,
      placedClipId: 'clip_univ_1',
      placedTrackId: 'trk_v2'
    }).success,
    true
  )
})

test('Item #1163 (5): SKILL.md parity (72 lines <= 80), provenance 7cd0ca76a766ca00620e43d3e755e8b4564d388c, 10/10 chunks < 500 KiB, and 0 B protected diff', () => {
  const skillPath = path.join(REPO_ROOT, 'skills', 'ovs-cinematic-taste', 'SKILL.md')
  const skillBytes = fs.readFileSync(skillPath)
  const skillText = skillBytes.toString('utf8')
  const skillLines = skillText.trimEnd().split(/\r?\n/)
  assert.equal(skillLines.length, 72)
  assert.ok(skillLines.length <= 80)
  assert.ok(skillText.includes('placeOnTrack'))

  const coreSkillPath = '/Users/mahao/orca/workspaces/video-studio-core/item-1163-r3-core-fix/skills/ovs-cinematic-taste/SKILL.md'
  if (fs.existsSync(coreSkillPath)) {
    assert.equal(Buffer.compare(skillBytes, fs.readFileSync(coreSkillPath)), 0)
  }

  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes)
    assert.ok(buf.length < STRICT_500_KIB, `${file} (${buf.length} B) must be < 500 KiB`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256)
  }

  const baselineHashes = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
    'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a'
  }
  for (const [relPath, expectedHash] of Object.entries(baselineHashes)) {
    const actualHash = createHash('sha256').update(fs.readFileSync(path.join(REPO_ROOT, relPath))).digest('hex')
    assert.equal(actualHash, expectedHash, `${relPath} must have 0 B diff`)
  }
})

test('Item #1163 R2 (P1-01): placeMediaOnOvsJsonFile rejects video/subtitle overlap and invalid fps/durationSec with 400 INVALID_LOCAL_PATH and zero disk writes', () => {
  const tempRoot = makeTempDir('ovs-1163-r2-overlap-')
  try {
    const projPath = path.join(tempRoot, 'project.ovs.json')
    const baseProj = createBlankStudioProject({ name: 'Overlap Guard', fps: 30 })
    fs.writeFileSync(projPath, `${JSON.stringify(baseProj, null, 2)}\n`, 'utf8')

    const vid1 = path.join(tempRoot, 'v1.mp4')
    const vid2 = path.join(tempRoot, 'v2.mp4')
    const sub1 = path.join(tempRoot, 's1.png')
    const aud1 = path.join(tempRoot, 'a1.wav')
    fs.writeFileSync(vid1, MP4_BYTES)
    fs.writeFileSync(vid2, MP4_BYTES)
    fs.writeFileSync(sub1, PNG_BYTES)
    fs.writeFileSync(aud1, WAV_BYTES)

    // Place initial 0..4s clip on trk_v1
    const first = placeMediaOnOvsJsonFile({
      projectFilePath: projPath,
      media: { localPath: vid1, kind: 'video', mimeType: 'video/mp4', durationSec: 4 },
      placeOnTrack: { targetTrack: 'trk_v1', startSec: 0, title: 'Clip 0-4' },
      authorizedProjectRoots: [tempRoot]
    })
    assert.equal(first.skipped, false)
    const snapshotBeforeReject = fs.readFileSync(projPath, 'utf8')

    // Overlapping placement (1..5s) on trk_v1 MUST throw 400 INVALID_LOCAL_PATH with ZERO disk writes
    assert.throws(
      () =>
        placeMediaOnOvsJsonFile({
          projectFilePath: projPath,
          media: { localPath: vid2, kind: 'video', mimeType: 'video/mp4', durationSec: 4 },
          placeOnTrack: { targetTrack: 'trk_v1', startSec: 1, title: 'Overlap 1-5' },
          authorizedProjectRoots: [tempRoot]
        }),
      (err) => err?.code === 'INVALID_LOCAL_PATH' && err?.statusCode === 400 && /overlap/i.test(err.message)
    )
    assert.equal(fs.readFileSync(projPath, 'utf8'), snapshotBeforeReject)

    // Invalid durationSec (0, -2, NaN) MUST throw 400 INVALID_LOCAL_PATH with ZERO disk writes
    for (const badDur of [0, -2, Number.NaN, Number.POSITIVE_INFINITY]) {
      assert.throws(
        () =>
          placeMediaOnOvsJsonFile({
            projectFilePath: projPath,
            media: { localPath: vid2, kind: 'video', mimeType: 'video/mp4', durationSec: badDur },
            placeOnTrack: { targetTrack: 'trk_v1', startSec: 4 },
            authorizedProjectRoots: [tempRoot]
          }),
        (err) => err?.code === 'INVALID_LOCAL_PATH' && err?.statusCode === 400
      )
      assert.equal(fs.readFileSync(projPath, 'utf8'), snapshotBeforeReject)
    }

    // Invalid fps in project.ovs.json MUST throw 400 INVALID_LOCAL_PATH with ZERO disk writes
    const badFpsProjPath = path.join(tempRoot, 'badfps.ovs.json')
    const badFpsDoc = { ...baseProj, settings: { ...baseProj.settings, fps: 0 } }
    const badFpsRaw = `${JSON.stringify(badFpsDoc, null, 2)}\n`
    fs.writeFileSync(badFpsProjPath, badFpsRaw, 'utf8')
    assert.throws(
      () =>
        placeMediaOnOvsJsonFile({
          projectFilePath: badFpsProjPath,
          media: { localPath: vid2, kind: 'video', mimeType: 'video/mp4', durationSec: 2 },
          placeOnTrack: { targetTrack: 'trk_v1' },
          authorizedProjectRoots: [tempRoot]
        }),
      (err) => err?.code === 'INVALID_LOCAL_PATH' && err?.statusCode === 400
    )
    assert.equal(fs.readFileSync(badFpsProjPath, 'utf8'), badFpsRaw)

    // Adjacent non-overlapping (startSec: 4, durationSec: 3) on trk_v1 MUST succeed
    const adjacent = placeMediaOnOvsJsonFile({
      projectFilePath: projPath,
      media: { localPath: vid2, kind: 'video', mimeType: 'video/mp4', durationSec: 3 },
      placeOnTrack: { targetTrack: 'trk_v1', startSec: 4, title: 'Adjacent 4-7' },
      authorizedProjectRoots: [tempRoot]
    })
    assert.equal(adjacent.skipped, false)
    assert.equal(adjacent.project.tracks.find((t) => t.id === 'trk_v1').clips.length, 2)

    // Subtitle track rejects video/image placement cleanly with 400 INVALID_LOCAL_PATH and zero disk writes
    const subProjPath = path.join(tempRoot, 'sub.ovs.json')
    const subDoc = {
      ...baseProj,
      tracks: [
        ...baseProj.tracks,
        {
          id: 'trk_s1',
          name: 'S1',
          kind: 'subtitle',
          clips: [
            {
              id: 'clip_sub_0',
              name: 'Sub 0',
              timelineStart: { value: 0, rate: 30 },
              sourceRange: { startTime: { value: 0, rate: 30 }, duration: { value: 90, rate: 30 } },
              enabled: true
            }
          ],
          markers: [],
          muted: false,
          solo: false,
          locked: false
        }
      ]
    }
    const subRaw = `${JSON.stringify(subDoc, null, 2)}\n`
    fs.writeFileSync(subProjPath, subRaw, 'utf8')
    assert.throws(
      () =>
        placeMediaOnOvsJsonFile({
          projectFilePath: subProjPath,
          media: { localPath: sub1, kind: 'image', mimeType: 'image/png', durationSec: 2 },
          placeOnTrack: { targetTrack: 'trk_s1', startSec: 0 },
          authorizedProjectRoots: [tempRoot]
        }),
      (err) => err?.code === 'INVALID_LOCAL_PATH' && err?.statusCode === 400
    )
    assert.equal(fs.readFileSync(subProjPath, 'utf8'), subRaw)

    // Audio track allows layered overlapping clips
    const audio1 = placeMediaOnOvsJsonFile({
      projectFilePath: projPath,
      media: { localPath: aud1, kind: 'audio', mimeType: 'audio/wav', durationSec: 4 },
      placeOnTrack: { targetTrack: 'trk_a1', startSec: 0, title: 'BGM 0-4' },
      authorizedProjectRoots: [tempRoot]
    })
    const audio2 = placeMediaOnOvsJsonFile({
      projectFilePath: projPath,
      media: { localPath: aud1, kind: 'audio', mimeType: 'audio/wav', durationSec: 4 },
      placeOnTrack: { targetTrack: 'trk_a1', startSec: 1, title: 'Layer 1-5' },
      authorizedProjectRoots: [tempRoot]
    })
    assert.equal(audio1.skipped, false)
    assert.equal(audio2.skipped, false)
    assert.equal(audio2.project.tracks.find((t) => t.id === 'trk_a1').clips.length, 2)

    // replaceTrack: true replaces existing clips even at overlapping startSec
    const replaced = placeMediaOnOvsJsonFile({
      projectFilePath: projPath,
      media: { localPath: vid2, kind: 'video', mimeType: 'video/mp4', durationSec: 2 },
      placeOnTrack: { targetTrack: 'trk_v1', startSec: 1, replaceTrack: true, title: 'Replaced' },
      authorizedProjectRoots: [tempRoot]
    })
    assert.equal(replaced.skipped, false)
    assert.equal(replaced.project.tracks.find((t) => t.id === 'trk_v1').clips.length, 1)
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true })
  }
})

test('Item #1163 R2 (P1-01 lockfile): two concurrent child processes place 20/20 clips cleanly with 0 leftover .lock and reclaim stale locks', async (t) => {
  const tempRoot = makeTempDir('ovs-1163-r2-lock-')
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const projPath = path.join(tempRoot, 'project.ovs.json')
  const baseProj = createBlankStudioProject({ name: 'Concurrent Lock Test', fps: 30 })
  fs.writeFileSync(projPath, `${JSON.stringify(baseProj, null, 2)}\n`, 'utf8')

  const videoFile = path.join(tempRoot, 'clip_v1.mp4')
  const overlayFile = path.join(tempRoot, 'clip_v2.png')
  fs.writeFileSync(videoFile, MP4_BYTES)
  fs.writeFileSync(overlayFile, PNG_BYTES)

  const coreUrl = pathToFileURL(path.join(REPO_ROOT, 'src', 'universal-providers-mcp-core.mjs')).href
  const workerScript = `
    import { placeMediaOnOvsJsonFile } from ${JSON.stringify(coreUrl)};
    const [projPath, mediaPath, kind, mimeType, targetTrack, prefix, countRaw, rootDir] = process.argv.slice(1);
    const count = Number(countRaw);
    for (let i = 0; i < count; i += 1) {
      const res = placeMediaOnOvsJsonFile({
        projectFilePath: projPath,
        media: { localPath: mediaPath, kind, mimeType, durationSec: 1 },
        placeOnTrack: { targetTrack, title: prefix + '_' + i },
        authorizedProjectRoots: [rootDir]
      });
      if (res.skipped) throw new Error('unexpectedly skipped');
    }
  `

  const runWorker = (mediaPath, kind, mimeType, targetTrack, prefix) =>
    new Promise((resolve, reject) => {
      const child = spawn(
        process.execPath,
        ['--input-type=module', '-e', workerScript, projPath, mediaPath, kind, mimeType, targetTrack, prefix, '10', tempRoot],
        { stdio: ['ignore', 'pipe', 'pipe'] }
      )
      let stderr = ''
      child.stderr.on('data', (chunk) => {
        stderr += String(chunk)
      })
      child.on('error', reject)
      child.on('exit', (code) => resolve({ code, stderr }))
    })

  const [p1, p2] = await Promise.all([
    runWorker(videoFile, 'video', 'video/mp4', 'trk_v1', 'v1'),
    runWorker(overlayFile, 'image', 'image/png', 'trk_v2', 'v2')
  ])

  assert.equal(p1.stderr, '')
  assert.equal(p2.stderr, '')
  assert.equal(p1.code, 0)
  assert.equal(p2.code, 0)
  assert.equal(fs.existsSync(`${projPath}.lock`), false)

  const saved = JSON.parse(fs.readFileSync(projPath, 'utf8'))
  assert.equal(saved.tracks.find((x) => x.id === 'trk_v1').clips.length, 10)
  assert.equal(saved.tracks.find((x) => x.id === 'trk_v2').clips.length, 10)
  assert.equal(saved.revision, baseProj.revision + 20)

  // Stale lockfile reclamation (dead PID & expired timestamp)
  fs.writeFileSync(
    `${projPath}.lock`,
    JSON.stringify({ pid: 999_999_999, token: 'stale', createdAtMs: Date.now() - 60_000 }),
    'utf8'
  )
  const afterStale = placeMediaOnOvsJsonFile({
    projectFilePath: projPath,
    media: { localPath: videoFile, kind: 'video', mimeType: 'video/mp4', durationSec: 1 },
    placeOnTrack: { targetTrack: 'trk_v1', title: 'v1_after_stale' },
    authorizedProjectRoots: [tempRoot]
  })
  assert.equal(afterStale.skipped, false)
  assert.equal(fs.existsSync(`${projPath}.lock`), false)
  assert.equal(JSON.parse(fs.readFileSync(projPath, 'utf8')).tracks.find((x) => x.id === 'trk_v1').clips.length, 11)
})

test('Item #1163 R2 (P2-01): explicit authorizedProjectRoots blocks external projectFilePath and mcp-server defaults to [resolveWorkspaceRoot()] while rejecting broad system roots', async (t) => {
  const tempRoot = makeTempDir('ovs-1163-r2-p201-')
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const wsDir = path.join(tempRoot, 'authorized-ws')
  const externalDir = path.join(tempRoot, 'external-dir')
  fs.mkdirSync(wsDir, { recursive: true })
  fs.mkdirSync(externalDir, { recursive: true })

  const externalProjPath = path.join(externalDir, 'project.ovs.json')
  const baseProj = createBlankStudioProject({ name: 'External Proj', fps: 30, permissionMode: 'generate_without_asking' })
  const externalRaw = `${JSON.stringify(baseProj, null, 2)}\n`
  fs.writeFileSync(externalProjPath, externalRaw, 'utf8')

  const mockTransport = makeMockFalTransport({ unitPriceUsd: 0.05 })
  const runtime = createUniversalProviderRuntime({
    getApiKey: async () => makeSyntheticFalKey(),
    authorizedProjectRoots: [wsDir],
    resolveDefaultOutputRoot: () => wsDir,
    getProjectFilePath: () => externalProjPath,
    getProjectDir: () => wsDir,
    sleep: async () => {},
    transport: mockTransport.transport
  })

  // Explicit authorizedProjectRoots must NOT be bypassed by external getProjectFilePath()
  const blockedPlace = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'bypass attempt' },
    placeOnTrack: { targetTrack: 'trk_v2', title: 'Bypass' }
  })
  assert.equal(blockedPlace.ok, false)
  assert.equal(blockedPlace.statusCode, 403)
  assert.equal(blockedPlace.code, 'UNAUTHORIZED_LOCAL_PATH')
  assert.equal(fs.readFileSync(externalProjPath, 'utf8'), externalRaw)

  const blockedReg = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'bypass register' },
    registerAsAsset: { kind: 'scene', name: 'Bypass Asset' }
  })
  assert.equal(blockedReg.ok, false)
  assert.equal(blockedReg.statusCode, 403)
  assert.equal(blockedReg.code, 'UNAUTHORIZED_LOCAL_PATH')
  assert.equal(fs.readFileSync(externalProjPath, 'utf8'), externalRaw)

  // mcp-server without OVS_WORKSPACE_ROOT defaults authorizedProjectRoots to [resolveWorkspaceRoot()] (cwd)
  const unsetClient = startMcpClient(
    {
      OVS_STATE_FILE: path.join(wsDir, 'studio-state.json'),
      OVS_STATE_DIR: path.join(wsDir, 'state')
    },
    wsDir
  )
  t.after(() => unsetClient.close())
  await unsetClient.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1163-p201-unset', version: '1.0.0' }
  })
  const outsideInvoke = await unsetClient.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'outside cwd' },
    projectDir: externalDir
  })
  assert.equal(outsideInvoke.isError, true)
  assert.equal(outsideInvoke.structuredContent.statusCode, 403)
  assert.equal(outsideInvoke.structuredContent.code, 'UNAUTHORIZED_LOCAL_PATH')

  // Broad system roots must be rejected with 403 UNAUTHORIZED_LOCAL_PATH
  for (const broadRoot of ['/', os.homedir(), '/etc', '/var', '/private', '/System', '/Library', '/Applications']) {
    const broadClient = startMcpClient({
      OVS_STATE_FILE: path.join(wsDir, 'studio-state.json'),
      OVS_STATE_DIR: path.join(wsDir, 'state'),
      OVS_WORKSPACE_ROOT: broadRoot
    })
    try {
      await broadClient.request('initialize', {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: { name: 'item1163-p201-broad', version: '1.0.0' }
      })
      const broadRes = await broadClient.callTool('ovs_invoke_provider_model', {
        providerId: 'fal',
        modelId: 'fal-ai/flux/schnell',
        input: { prompt: 'broad root' },
        projectDir: wsDir
      })
      assert.equal(broadRes.isError, true, `broad root ${broadRoot} must fail`)
      assert.equal(broadRes.structuredContent.statusCode, 403, `broad root ${broadRoot} must return 403`)
      assert.equal(broadRes.structuredContent.code, 'UNAUTHORIZED_LOCAL_PATH', `broad root ${broadRoot} code`)
    } finally {
      broadClient.close()
    }
  }
})

test('Item #1163 R2 (P2-02): $0.00 preflight rejects mismatched/locked targetTrack and cache-hit/ComfyUI catch finalizeSuccessfulInvokeResult errors cleanly', async (t) => {
  const tempRoot = makeTempDir('ovs-1163-r2-p202-')
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const projDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(projDir, { recursive: true })
  const projPath = path.join(projDir, 'project.ovs.json')
  const vidFile = path.join(projDir, 'existing.mp4')
  fs.writeFileSync(vidFile, MP4_BYTES)

  const baseProj = createBlankStudioProject({ name: 'P2-02 Test', fps: 30, permissionMode: 'generate_without_asking' })
  // Pre-populate trk_v1 with 0..4s clip, add locked trk_v2 and subtitle trk_s1
  baseProj.tracks = [
    {
      ...baseProj.tracks.find((tr) => tr.id === 'trk_v1'),
      clips: [
        {
          id: 'clip_existing_v1',
          name: 'Existing V1',
          timelineStart: { value: 0, rate: 30 },
          sourceRange: { startTime: { value: 0, rate: 30 }, duration: { value: 120, rate: 30 } },
          activeTakeId: null,
          takes: [],
          markers: [],
          subtitleCues: [],
          beatMarkers: [],
          enabled: true,
          mediaRef: { uri: vidFile, kind: 'video', mimeType: 'video/mp4', availableRange: { startTime: { value: 0, rate: 30 }, duration: { value: 120, rate: 30 } } }
        }
      ]
    },
    { id: 'trk_v2', name: 'V2 Locked', kind: 'video', clips: [], markers: [], muted: false, solo: false, locked: true },
    { id: 'trk_a1', name: 'A1', kind: 'audio', clips: [], markers: [], muted: false, solo: false, locked: false },
    { id: 'trk_s1', name: 'S1', kind: 'subtitle', clips: [], markers: [], muted: false, solo: false, locked: false }
  ]
  fs.writeFileSync(projPath, `${JSON.stringify(baseProj, null, 2)}\n`, 'utf8')

  const synthFalKey = makeSyntheticFalKey()
  const synthComfyKey = ['comfy', 'secret', '1163', 'leakcheck'].join('_')
  const mockTransport = makeMockFalTransport({ unitPriceUsd: 0.05 })
  const runtime = createUniversalProviderRuntime({
    getApiKey: async () => synthFalKey,
    getComfyApiKey: async () => synthComfyKey,
    authorizedProjectRoots: [tempRoot],
    resolveDefaultOutputRoot: () => tempRoot,
    getProjectFilePath: () => projPath,
    getProjectDir: () => projDir,
    sleep: async () => {},
    transport: async (req) => {
      if (req.url.startsWith('http://127.0.0.1:8188/object_info')) {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'application/json' },
          bodyText: JSON.stringify({
            SaveImage: {
              input: { required: { prompt: ['STRING', {}] } },
              output: ['IMAGE']
            }
          })
        }
      }
      if (req.url === 'http://127.0.0.1:8188/prompt') {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'application/json' },
          bodyText: JSON.stringify({ prompt_id: 'comfy_job_1' })
        }
      }
      if (req.url === 'http://127.0.0.1:8188/history/comfy_job_1') {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'application/json' },
          bodyText: JSON.stringify({
            comfy_job_1: {
              outputs: {
                '1': { images: [{ filename: 'out.png', subfolder: '', type: 'output' }] }
              }
            }
          })
        }
      }
      if (req.url.startsWith('http://127.0.0.1:8188/view?')) {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'image/png' },
          bodyBytes: PNG_BYTES
        }
      }
      return mockTransport.transport(req)
    }
  })

  // 1. $0.00 preflight rejections (0 paid provider calls)
  const mismatchedAudioTrack = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'hud' },
    projectDir: projDir,
    placeOnTrack: { targetTrack: 'trk_a1' }
  })
  assert.equal(mismatchedAudioTrack.ok, false)
  assert.equal(mismatchedAudioTrack.statusCode, 400)
  assert.equal(mismatchedAudioTrack.code, 'INVALID_PLACE_ON_TRACK')
  assert.equal(mockTransport.getProviderCalls(), 0)

  const mismatchedVideoTrack = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/elevenlabs/tts/multilingual-v2',
    input: { prompt: 'voice' },
    projectDir: projDir,
    placeOnTrack: { targetTrack: 'trk_v1' }
  })
  assert.equal(mismatchedVideoTrack.ok, false)
  assert.equal(mismatchedVideoTrack.statusCode, 400)
  assert.equal(mismatchedVideoTrack.code, 'INVALID_PLACE_ON_TRACK')
  assert.equal(mockTransport.getProviderCalls(), 0)

  const subtitleTrackReject = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'hud' },
    projectDir: projDir,
    placeOnTrack: { targetTrack: 'trk_s1' }
  })
  assert.equal(subtitleTrackReject.ok, false)
  assert.equal(subtitleTrackReject.statusCode, 400)
  assert.equal(subtitleTrackReject.code, 'INVALID_PLACE_ON_TRACK')
  assert.equal(mockTransport.getProviderCalls(), 0)

  const lockedTrackReject = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'hud' },
    projectDir: projDir,
    placeOnTrack: { targetTrack: 'trk_v2' }
  })
  assert.equal(lockedTrackReject.ok, false)
  assert.equal(lockedTrackReject.statusCode, 400)
  assert.equal(lockedTrackReject.code, 'INVALID_PLACE_ON_TRACK')
  assert.equal(mockTransport.getProviderCalls(), 0)

  // 2. Cache-hit branch catches finalizeSuccessfulInvokeResult errors cleanly (no uncaught throw)
  const warmUp = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'cache hit overlap test', duration: 4 },
    projectDir: projDir
  })
  assert.equal(warmUp.ok, true)
  assert.equal(mockTransport.getProviderCalls(), 1)

  const cacheHitOverlap = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'cache hit overlap test', duration: 4 },
    projectDir: projDir,
    placeOnTrack: { targetTrack: 'trk_v1', startSec: 1 }
  })
  assert.equal(cacheHitOverlap.ok, false)
  assert.equal(cacheHitOverlap.statusCode, 400)
  assert.equal(cacheHitOverlap.code, 'INVALID_LOCAL_PATH')
  assert.equal(mockTransport.getProviderCalls(), 1)
  assert.equal(JSON.stringify(cacheHitOverlap).includes(synthFalKey), false)

  // 3. ComfyUI branch catches finalizeSuccessfulInvokeResult errors cleanly (no uncaught throw) & scrubs comfyKey
  const comfyOverlap = await runtime.invokeProviderModel({
    providerId: 'comfyui',
    modelId: 'SaveImage',
    input: { prompt: `comfy test ${synthComfyKey}` },
    projectDir: projDir,
    placeOnTrack: { targetTrack: 'trk_v1', startSec: 1 }
  })
  assert.equal(comfyOverlap.ok, false)
  assert.equal(comfyOverlap.statusCode, 400)
  assert.equal(comfyOverlap.code, 'INVALID_LOCAL_PATH')
  assert.equal(JSON.stringify(comfyOverlap).includes(synthComfyKey), false)

  // 4. Secret scrubbing inside finalizeSuccessfulInvokeResult errors for both cache-hit & ComfyUI
  const extSecretDir = path.join(tempRoot, 'outside-secret')
  fs.mkdirSync(extSecretDir, { recursive: true })
  const leakProjPath = path.join(extSecretDir, `proj_${synthFalKey}_${synthComfyKey}.ovs.json`)
  fs.writeFileSync(leakProjPath, `${JSON.stringify(baseProj, null, 2)}\n`, 'utf8')

  const leakRuntime = createUniversalProviderRuntime({
    getApiKey: async () => synthFalKey,
    getComfyApiKey: async () => synthComfyKey,
    authorizedProjectRoots: [projDir],
    resolveDefaultOutputRoot: () => projDir,
    getProjectFilePath: () => leakProjPath,
    getProjectDir: () => projDir,
    sleep: async () => {},
    transport: async (req) => {
      if (req.url.startsWith('http://127.0.0.1:8188/object_info')) {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'application/json' },
          bodyText: JSON.stringify({
            SaveImage: {
              input: { required: { prompt: ['STRING', {}] } },
              output: ['IMAGE']
            }
          })
        }
      }
      if (req.url === 'http://127.0.0.1:8188/prompt') {
        return { status: 200, ok: true, headers: { 'content-type': 'application/json' }, bodyText: JSON.stringify({ prompt_id: 'comfy_leak_1' }) }
      }
      if (req.url === 'http://127.0.0.1:8188/history/comfy_leak_1') {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'application/json' },
          bodyText: JSON.stringify({ comfy_leak_1: { outputs: { '1': { images: [{ filename: 'out.png', subfolder: '', type: 'output' }] } } } })
        }
      }
      if (req.url.startsWith('http://127.0.0.1:8188/view?')) {
        return { status: 200, ok: true, headers: { 'content-type': 'image/png' }, bodyBytes: PNG_BYTES }
      }
      return mockTransport.transport(req)
    }
  })

  await leakRuntime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'warm leak cache' }
  })
  const cacheLeakErr = await leakRuntime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'warm leak cache' },
    placeOnTrack: { targetTrack: 'trk_v1', startSec: 5 }
  })
  assert.equal(cacheLeakErr.ok, false)
  assert.equal(cacheLeakErr.statusCode, 403)
  assert.equal(cacheLeakErr.code, 'UNAUTHORIZED_LOCAL_PATH')
  assert.equal(JSON.stringify(cacheLeakErr).includes(synthFalKey), false)

  const comfyLeakErr = await leakRuntime.invokeProviderModel({
    providerId: 'comfyui',
    modelId: 'SaveImage',
    input: { prompt: 'comfy leak' },
    placeOnTrack: { targetTrack: 'trk_v1', startSec: 5 }
  })
  assert.equal(comfyLeakErr.ok, false)
  assert.equal(comfyLeakErr.statusCode, 403)
  assert.equal(comfyLeakErr.code, 'UNAUTHORIZED_LOCAL_PATH')
  assert.equal(JSON.stringify(comfyLeakErr).includes(synthComfyKey), false)
})

test('Item #1163 R3 (P2-03): stale lock reclamation verifies (dev, ino) before rename/unlink (ABA race) and retries cleanly', async (t) => {
  const tempRoot = makeTempDir('ovs1163-r3-aba-')
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const projPath = path.join(tempRoot, 'aba.ovs.json')
  const baseProj = createBlankStudioProject({ name: 'ABA Lock Plugin Test', fps: 30 })
  fs.writeFileSync(projPath, `${JSON.stringify(baseProj, null, 2)}\n`, 'utf8')
  const lockPath = `${projPath}.lock`

  // 1. Matching (dev, ino) -> stale lockfile IS reclaimed cleanly
  fs.writeFileSync(
    lockPath,
    JSON.stringify({ pid: 999_999_999, token: 'stale-match', createdAtMs: Date.now() - 60_000 }),
    'utf8'
  )
  assert.equal(tryReclaimStaleLockFile(lockPath, process.pid), true)
  assert.equal(fs.existsSync(lockPath), false)

  // 2. Replaced lockfile (different ino) between initial lstatSync and preRenameStat -> MUST NOT unlink/steal new lock!
  fs.writeFileSync(
    lockPath,
    JSON.stringify({ pid: 999_999_999, token: 'stale-old', createdAtMs: Date.now() - 60_000 }),
    'utf8'
  )
  const oldIno = fs.lstatSync(lockPath).ino
  const replacementTemp = path.join(tempRoot, 'replacement.lock.tmp')
  const abaResult = tryReclaimStaleLockFile(lockPath, process.pid, {
    onBeforePreRenameStat: () => {
      fs.writeFileSync(
        replacementTemp,
        JSON.stringify({ pid: process.pid, token: 'fresh-winner', createdAtMs: Date.now() }),
        'utf8'
      )
      fs.renameSync(replacementTemp, lockPath)
    }
  })
  assert.equal(abaResult, false)
  assert.equal(fs.existsSync(lockPath), true)
  assert.notEqual(fs.lstatSync(lockPath).ino, oldIno)
  assert.equal(JSON.parse(fs.readFileSync(lockPath, 'utf8')).token, 'fresh-winner')

  // 3. Full acquireProjectFileLock backs off & retries after ABA replacement, then acquires cleanly once winner releases
  fs.unlinkSync(lockPath)
  fs.writeFileSync(
    lockPath,
    JSON.stringify({ pid: 999_999_999, token: 'stale-before-acquire', createdAtMs: Date.now() - 60_000 }),
    'utf8'
  )
  let injected = false
  let releaserChild
  const release = acquireProjectFileLock(projPath, {
    onBeforePreRenameStat: () => {
      if (injected) return
      injected = true
      fs.writeFileSync(
        replacementTemp,
        JSON.stringify({ pid: process.pid, token: 'concurrent-winner', createdAtMs: Date.now() }),
        'utf8'
      )
      fs.renameSync(replacementTemp, lockPath)
      releaserChild = spawn(
        process.execPath,
        ['-e', "setTimeout(() => { try { require('node:fs').unlinkSync(process.argv[1]); } catch {} }, 40);", lockPath],
        { stdio: 'ignore' }
      )
    }
  })
  assert.equal(injected, true)
  assert.equal(fs.existsSync(lockPath), true)
  release()
  assert.equal(fs.existsSync(lockPath), false)
  if (releaserChild) {
    await new Promise((resolve) => {
      if (releaserChild.exitCode !== null) return resolve()
      releaserChild.on('exit', () => resolve())
    })
  }
})

test('Item #1163 R3 (P2-02): omitted placeOnTrack.targetTrack resolves default track and rejects locked default track at $0.00 preflight', async (t) => {
  const tempRoot = makeTempDir('ovs1163-r3-default-lock-')
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const projDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(projDir, { recursive: true })
  const projPath = path.join(projDir, 'project.ovs.json')

  const baseProj = createBlankStudioProject({ name: 'R3 Default Track Lock', fps: 30 })
  const lockedProj = {
    ...baseProj,
    permissionMode: 'generate_without_asking',
    budgetGuard: {
      runCostCapUsd: 1,
      projectCostCapUsd: 10,
      cycleCostCapUsd: 10,
      cyclePeriod: 'monthly',
      maxRetriesPerStep: 1,
      autoFallbackToAskOnCap: true
    },
    tracks: [
      ...baseProj.tracks.map((tr) =>
        tr.id === 'trk_v1' || tr.id === 'trk_a1' ? { ...tr, locked: true } : tr
      ),
      {
        id: 'trk_v2',
        name: 'V2 动效/HUD',
        kind: 'video',
        clips: [],
        markers: [],
        muted: false,
        solo: false,
        locked: true
      },
      {
        id: 'trk_a2',
        name: 'A2 音效 SFX',
        kind: 'audio',
        clips: [],
        markers: [],
        muted: false,
        solo: false,
        locked: true
      }
    ]
  }
  fs.writeFileSync(projPath, `${JSON.stringify(lockedProj, null, 2)}\n`, 'utf8')

  const synthFalKey = makeSyntheticFalKey()
  const mockTransport = makeMockFalTransport({ unitPriceUsd: 0.05 })
  const runtime = createUniversalProviderRuntime({
    getApiKey: async () => synthFalKey,
    authorizedProjectRoots: [projDir],
    resolveDefaultOutputRoot: () => projDir,
    getProjectFilePath: () => projPath,
    getProjectDir: () => projDir,
    sleep: async () => {},
    transport: mockTransport.transport
  })

  // Video model without targetTrack -> defaults to trk_v1 (locked) -> $0.00 preflight reject
  const lockedV1Res = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/veo3',
    input: { prompt: 'locked default trk_v1' },
    projectDir: projDir,
    placeOnTrack: { enabled: true }
  })
  assert.equal(lockedV1Res.ok, false)
  assert.equal(lockedV1Res.statusCode, 400)
  assert.equal(lockedV1Res.code, 'INVALID_PLACE_ON_TRACK')
  assert.equal(mockTransport.getProviderCalls(), 0)

  // Image model without targetTrack -> defaults to trk_v2 (locked) -> $0.00 preflight reject
  const lockedV2Res = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/schnell',
    input: { prompt: 'locked default trk_v2' },
    projectDir: projDir,
    placeOnTrack: { enabled: true }
  })
  assert.equal(lockedV2Res.ok, false)
  assert.equal(lockedV2Res.statusCode, 400)
  assert.equal(lockedV2Res.code, 'INVALID_PLACE_ON_TRACK')
  assert.equal(mockTransport.getProviderCalls(), 0)

  // Audio model without targetTrack -> defaults to trk_a1 (locked) -> $0.00 preflight reject
  const lockedA1Res = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/elevenlabs/tts/multilingual-v2',
    input: { text: 'locked default trk_a1' },
    projectDir: projDir,
    placeOnTrack: { enabled: true }
  })
  assert.equal(lockedA1Res.ok, false)
  assert.equal(lockedA1Res.statusCode, 400)
  assert.equal(lockedA1Res.code, 'INVALID_PLACE_ON_TRACK')
  assert.equal(mockTransport.getProviderCalls(), 0)

  // Audio SFX title without targetTrack -> defaults to trk_a2 (locked) -> $0.00 preflight reject
  const lockedA2Res = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/elevenlabs/tts/multilingual-v2',
    input: { text: 'whoosh' },
    projectDir: projDir,
    placeOnTrack: { enabled: true, title: 'SFX Whoosh' }
  })
  assert.equal(lockedA2Res.ok, false)
  assert.equal(lockedA2Res.statusCode, 400)
  assert.equal(lockedA2Res.code, 'INVALID_PLACE_ON_TRACK')
  assert.equal(mockTransport.getProviderCalls(), 0)
})

test('Item #1163 R3 (P2-01): relative hidden dot-directory guard rejects .hidden/.git/secrets inside authorized root while allowing .ovs and .orca parent roots', (t) => {
  const tempRoot = makeTempDir('ovs1163-r3-dotdir-')
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  // Authorized root itself lives under a parent dot directory (.orca)
  const projRoot = path.join(tempRoot, '.orca', 'userData', 'proj-demo')
  const okAssetsDir = path.join(projRoot, 'assets', 'audio')
  const okOvsDir = path.join(projRoot, '.ovs', 'universal-assets')
  const hiddenDir = path.join(projRoot, '.hidden')
  const secretsDir = path.join(projRoot, 'secrets')
  for (const d of [okAssetsDir, okOvsDir, hiddenDir, secretsDir]) {
    fs.mkdirSync(d, { recursive: true })
  }

  const okAudio = path.join(okAssetsDir, 'bgm.wav')
  const okOvsImg = path.join(okOvsDir, 'render.png')
  const hiddenWav = path.join(hiddenDir, 'secret.wav')
  const secretWav = path.join(secretsDir, 'leak.wav')
  const dotFile = path.join(projRoot, '.env.wav')
  for (const f of [okAudio, okOvsImg, hiddenWav, secretWav, dotFile]) {
    fs.writeFileSync(f, f.endsWith('.png') ? PNG_BYTES : WAV_BYTES)
  }

  // Allowed: normal assets inside .orca parent root AND .ovs/universal-assets inside project root
  assert.equal(readAuthorizedLocalFileBytes(okAudio, [projRoot]).canonicalPath, okAudio)
  assert.equal(readAuthorizedLocalFileBytes(okOvsImg, [projRoot]).canonicalPath, okOvsImg)

  // Rejected: relative hidden dot-dir, secrets dir, and dotfile inside authorized root
  assert.throws(() => readAuthorizedLocalFileBytes(hiddenWav, [projRoot]), { code: 'UNAUTHORIZED_LOCAL_PATH' })
  assert.throws(() => readAuthorizedLocalFileBytes(secretWav, [projRoot]), { code: 'UNAUTHORIZED_LOCAL_PATH' })
  assert.throws(() => readAuthorizedLocalFileBytes(dotFile, [projRoot]), { code: 'UNAUTHORIZED_LOCAL_PATH' })

  // Also check resolveProjectAssetLocalFiles rejects relative .hidden path while allowing assets/audio/bgm.wav
  const resolved = resolveProjectAssetLocalFiles({
    projectDir: projRoot,
    allowedRoots: [projRoot],
    assetIds: ['asset_ok', 'asset_hidden'],
    assetReferences: [
      { id: 'asset_ok', kind: 'audio', name: 'OK', description: 'ok', canonicalTraitTokens: [], referenceUris: ['assets/audio/bgm.wav'] },
      { id: 'asset_hidden', kind: 'audio', name: 'Hidden', description: 'hid', canonicalTraitTokens: [], referenceUris: ['.hidden/secret.wav'] }
    ]
  })
  assert.equal(resolved.ok, false)
  assert.deepEqual(resolved.missingAssetIds, ['asset_hidden'])
})
