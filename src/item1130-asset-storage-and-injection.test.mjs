// Item #1130 Plugin Delivery Tests (RED -> GREEN):
// 1. ovs_invoke_provider_model MCP schema (registerAsAsset + assetIds) & strict 39-tool contract
// 2. Structured <project>/assets/{characters,products,scenes,3d,audio}/ storage, symlink check, GLB magic, idempotent .ovs.json upsert, 0-write on dryRun/402/NEEDS_APPROVAL
// 3. assetIds preflight (400 ASSET_REFERENCE_NOT_FOUND), budget/approval before upload, never overwrite explicit fields, OpenAPI 3.0 mapping & non-silent 400
// 4. Desktop bridge forwarding of registerAsAsset & assetIds
// 5. [OVS-Context] 1-line asset index via synced vendor core-schema.js (0 assets = 0 B; 50 long assets + 3D <= 3072 B), SKILL.md parity & 0 B protected diff
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  assertSafeAssetIdentifier,
  createUniversalProviderRuntime,
  extractOpenApi3ModelSchema,
  getAssetSubdirForKind,
  planOpenApiAssetInjection,
  resolveProjectAssetLocalFiles,
  upsertProjectAssetReferenceInOvsJsonFile,
  writeManagedAssetAtomically,
  writeStructuredProjectAsset
} from './universal-providers-mcp-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(REPO_ROOT, 'src', 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '3560cb859a26153008ef17add40cd503b8b97f7b'

const PNG_BYTES = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3, 4])
const WAV_BYTES = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x41, 0x56, 0x45])

function makeSyntheticFalKey() {
  return ['fal', 'synth', '1130', 'deadbeef'].join('_')
}

function makeValidGlbBytes(byteLength = 64) {
  const bytes = new Uint8Array(byteLength)
  const view = new DataView(bytes.buffer)
  view.setUint32(0, 0x46546c67, true)
  view.setUint32(4, 2, true)
  view.setUint32(8, byteLength, true)
  return bytes
}

function startMcpClient(envOverrides = {}) {
  const cleanEnv = { ...process.env }
  delete cleanEnv.FAL_KEY
  delete cleanEnv.FAL_API_KEY
  delete cleanEnv.OVS_FAL_KEY
  const proc = spawn(process.execPath, [SERVER_PATH], {
    cwd: REPO_ROOT,
    env: { ...cleanEnv, OVS_ENABLE_LIVE_BRIDGE: '0', ...envOverrides },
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
      return res.result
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

test('Item #1130 (1): ovs_invoke_provider_model exposes registerAsAsset & assetIds in MCP schema while preserving 39 tools', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1130-mcp-schema-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const client = startMcpClient({
    OVS_STATE_FILE: path.join(tempRoot, 'studio-state.json'),
    OVS_STATE_DIR: path.join(tempRoot, 'state'),
    OVS_WORKSPACE_ROOT: tempRoot
  })
  t.after(() => client.close())

  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1130-schema-test', version: '1.0.0' }
  })

  const listRes = await client.request('tools/list', {})
  const tools = listRes.result.tools
  assert.equal(new Set(tools.map((x) => x.name)).size, 39)

  const invokeTool = tools.find((x) => x.name === 'ovs_invoke_provider_model')
  assert.ok(invokeTool, 'Missing ovs_invoke_provider_model')
  assert.match(invokeTool.description, /registerAsAsset/)
  assert.match(invokeTool.description, /assetIds/)

  const props = invokeTool.inputSchema.properties
  assert.ok(props.assetIds, 'Missing assetIds property')
  assert.equal(props.assetIds.type, 'array')
  assert.equal(props.assetIds.maxItems, 32)

  assert.ok(props.registerAsAsset, 'Missing registerAsAsset property')
  assert.equal(props.registerAsAsset.type, 'object')
  assert.deepEqual(props.registerAsAsset.required, ['kind', 'name'])
  const kindEnum = props.registerAsAsset.properties.kind.enum
  for (const expectedKind of ['character', 'product_sku', 'scene', '3d_model', '3d', 'audio', 'brand_palette', 'lut_preset']) {
    assert.ok(kindEnum.includes(expectedKind), `Missing asset kind "${expectedKind}"`)
  }
})

test('Item #1130 (2): structured <project>/assets/{characters,products,scenes,3d,audio}/ storage, symlink check, GLB magic & lossless .ovs.json upsert', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1130-storage-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const projDir = path.join(tempRoot, 'proj-alpha')
  const outsideDir = path.join(tempRoot, 'outside')
  fs.mkdirSync(projDir, { recursive: true })
  fs.mkdirSync(outsideDir, { recursive: true })

  // 1. Category directory mapping + atomic writes + GLB magic verification
  const charRes = writeStructuredProjectAsset({
    projectDir: projDir,
    kind: 'character',
    assetId: 'hero_01',
    name: 'Hero Driver',
    bytes: PNG_BYTES,
    mimeType: 'image/png',
    authorizedProjectRoots: [projDir]
  })
  assert.match(charRes.relativePath, /^assets\/characters\/hero_01-[0-9a-f]{12}\.png$/)
  assert.equal(charRes.contentSha256, createHash('sha256').update(PNG_BYTES).digest('hex'))

  const prodRes = writeStructuredProjectAsset({
    projectDir: projDir,
    kind: 'product_sku',
    assetId: 'sku_01',
    name: 'Espresso SKU',
    bytes: PNG_BYTES,
    mimeType: 'image/png',
    authorizedProjectRoots: [projDir]
  })
  assert.match(prodRes.relativePath, /^assets\/products\//)

  const sceneRes = writeStructuredProjectAsset({
    projectDir: projDir,
    kind: 'scene',
    assetId: 'scene_01',
    name: 'Touge Pass',
    bytes: PNG_BYTES,
    mimeType: 'image/png',
    authorizedProjectRoots: [projDir]
  })
  assert.match(sceneRes.relativePath, /^assets\/scenes\//)

  const audioRes = writeStructuredProjectAsset({
    projectDir: projDir,
    kind: 'audio',
    assetId: 'sfx_01',
    name: 'Engine Roar',
    bytes: WAV_BYTES,
    mimeType: 'audio/wav',
    authorizedProjectRoots: [projDir]
  })
  assert.match(audioRes.relativePath, /^assets\/audio\/.*\.wav$/)

  const meshRes = writeStructuredProjectAsset({
    projectDir: projDir,
    kind: '3d_model',
    assetId: 'car_mesh',
    name: 'Coupe Mesh',
    bytes: makeValidGlbBytes(64),
    mimeType: 'model/gltf-binary',
    authorizedProjectRoots: [projDir]
  })
  assert.match(meshRes.relativePath, /^assets\/3d\/.*\.glb$/)

  const alias3dRes = writeStructuredProjectAsset({
    projectDir: projDir,
    kind: '3d',
    assetId: 'car_mesh_alias',
    name: 'Coupe Mesh Alias',
    bytes: makeValidGlbBytes(64),
    mimeType: 'model/gltf-binary',
    authorizedProjectRoots: [projDir]
  })
  assert.match(alias3dRes.relativePath, /^assets\/3d\/.*\.glb$/)

  // Invalid GLB magic rejected
  assert.throws(
    () =>
      writeStructuredProjectAsset({
        projectDir: projDir,
        kind: '3d_model',
        assetId: 'fake_glb',
        name: 'Fake GLB',
        bytes: new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
        mimeType: 'model/gltf-binary',
        authorizedProjectRoots: [projDir]
      }),
    (err) => err.code === 'INVALID_GLB_ASSET'
  )

  // Unsafe assetIds rejected
  for (const badId of ['../escape', 'dir/file', 'dir\\file', 'bad\0id', '.hidden', '-flag']) {
    assert.throws(() =>
      writeStructuredProjectAsset({
        projectDir: projDir,
        kind: 'character',
        assetId: badId,
        name: 'Bad',
        bytes: PNG_BYTES,
        mimeType: 'image/png',
        authorizedProjectRoots: [projDir]
      })
    )
  }

  // Symlink ancestor escape rejected
  const symProj = path.join(tempRoot, 'sym-proj')
  fs.mkdirSync(path.join(symProj, 'assets'), { recursive: true })
  fs.symlinkSync(outsideDir, path.join(symProj, 'assets', 'characters'))
  assert.throws(
    () =>
      writeStructuredProjectAsset({
        projectDir: symProj,
        kind: 'character',
        assetId: 'sym_char',
        name: 'Symlink Escape',
        bytes: PNG_BYTES,
        mimeType: 'image/png',
        authorizedProjectRoots: [symProj]
      }),
    (err) => err.code === 'UNAUTHORIZED_LOCAL_PATH'
  )

  // 2. Lossless idempotent .ovs.json upsert
  const projectFilePath = path.join(projDir, 'project.ovs.json')
  const baseDoc = {
    schemaVersion: '1.0.0',
    id: 'proj_1130_lossless',
    name: 'Lossless 1130',
    revision: 1,
    tracks: [{ id: 'trk_v1', name: 'V1', kind: 'video', clips: [] }],
    customPreserveField: { nested: ['keep-me', 42] },
    createdAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z'
  }
  fs.writeFileSync(projectFilePath, `${JSON.stringify(baseDoc, null, 2)}\n`, 'utf8')

  const assetEntry = {
    id: 'hero_01',
    kind: 'character',
    name: 'Hero Driver',
    description: 'Studio reference',
    canonicalTraitTokens: ['red_suit'],
    referenceUris: [charRes.localPath],
    contentSha256: charRes.contentSha256
  }
  const u1 = upsertProjectAssetReferenceInOvsJsonFile({
    projectFilePath,
    asset: assetEntry,
    authorizedProjectRoots: [projDir]
  })
  assert.equal(u1.action, 'inserted')
  assert.equal(u1.assetReferences.length, 1)

  const u2 = upsertProjectAssetReferenceInOvsJsonFile({
    projectFilePath,
    asset: assetEntry,
    authorizedProjectRoots: [projDir]
  })
  assert.equal(u2.assetReferences.length, 1)
  assert.equal(u2.action, 'reused')

  const u3 = upsertProjectAssetReferenceInOvsJsonFile({
    projectFilePath,
    asset: { ...assetEntry, name: 'Hero Driver v2', canonicalTraitTokens: ['silver_helmet'] },
    replaceExisting: true,
    authorizedProjectRoots: [projDir]
  })
  assert.equal(u3.action, 'updated')
  assert.equal(u3.assetReferences.length, 1)
  assert.equal(u3.assetReferences[0].name, 'Hero Driver v2')
  assert.deepEqual(u3.assetReferences[0].canonicalTraitTokens, ['silver_helmet'])

  const diskAfter = JSON.parse(fs.readFileSync(projectFilePath, 'utf8'))
  assert.deepEqual(diskAfter.customPreserveField, { nested: ['keep-me', 42] })
  assert.equal(diskAfter.tracks.length, 1)
})

test('Item #1130 (3): runtime registerAsAsset writes 0 files/0 .ovs.json on dryRun/402/NEEDS_APPROVAL/fail and persists idempotently on success', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1130-rt-reg-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const projDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(projDir, { recursive: true })
  const projectFilePath = path.join(projDir, 'project.ovs.json')
  const initialDoc = {
    schemaVersion: '1.0.0',
    id: 'proj_rt_reg',
    name: 'Runtime Register',
    revision: 1,
    tracks: [],
    keepCustomTag: 'preserved_1130'
  }
  fs.writeFileSync(projectFilePath, `${JSON.stringify(initialDoc, null, 2)}\n`, 'utf8')
  const diskBefore = fs.readFileSync(projectFilePath, 'utf8')

  const genModel = 'fal-ai/flux/dev'
  const failModel = 'fal-ai/fail-gen'
  let queueCalls = 0
  const synthKey = makeSyntheticFalKey()

  const rt = createUniversalProviderRuntime({
    getApiKey: () => synthKey,
    authorizedProjectRoots: [projDir],
    sleep: async () => {},
    transport: async (req) => {
      if (req.url.includes('expand=openapi-3.0')) {
        const mId = req.url.includes('fail-gen') ? failModel : genModel
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [{
              endpoint_id: mId,
              openapi: { type: 'object', required: ['prompt'], properties: { prompt: { type: 'string' } } }
            }]
          })
        }
      }
      if (req.url.includes('/pricing')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            prices: [
              { endpoint_id: genModel, unit_price: 0.15, unit: 'generation', currency: 'USD' },
              { endpoint_id: failModel, unit_price: 0.15, unit: 'generation', currency: 'USD' }
            ]
          })
        }
      }
      if (req.url === `https://queue.fal.run/${failModel}` && req.method === 'POST') {
        queueCalls += 1
        return { status: 500, ok: false, bodyText: JSON.stringify({ detail: 'fail' }) }
      }
      if (req.url === `https://queue.fal.run/${genModel}` && req.method === 'POST') {
        queueCalls += 1
        return { status: 200, ok: true, bodyText: JSON.stringify({ request_id: 'req_reg_1' }) }
      }
      if (req.url.endsWith('/status')) {
        return { status: 200, ok: true, bodyText: JSON.stringify({ status: 'COMPLETED' }) }
      }
      if (req.url.endsWith('/requests/req_reg_1')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({ image: { url: 'https://v3.fal.media/files/1130/hero.png', content_type: 'image/png' } })
        }
      }
      if (req.url === 'https://v3.fal.media/files/1130/hero.png') {
        return { status: 200, ok: true, headers: { 'content-type': 'image/png' }, bodyBytes: PNG_BYTES }
      }
      return { status: 404, ok: false, bodyText: '' }
    }
  })

  const regPayload = {
    assetId: 'hero_driver',
    kind: 'character',
    name: 'Hero Driver',
    description: 'Studio hero portrait',
    canonicalTraitTokens: ['red_jacket', 'rim_light']
  }

  // 1. dryRunQuoteOnly -> 0 disk writes, 0 .ovs.json edits
  const dryRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: genModel,
    input: { prompt: 'driver portrait' },
    projectDir: projDir,
    projectId: 'proj_rt_reg',
    dryRunQuoteOnly: true,
    registerAsAsset: regPayload
  })
  assert.equal(dryRes.ok, true)
  assert.equal(dryRes.dryRunQuoteOnly, true)
  assert.equal(fs.existsSync(path.join(projDir, 'assets')), false)
  assert.equal(fs.readFileSync(projectFilePath, 'utf8'), diskBefore)

  // 2. NEEDS_APPROVAL (when requirePerCallApproval=true) -> 0 disk writes, 0 .ovs.json edits
  const pauseRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: genModel,
    input: { prompt: 'driver portrait' },
    projectDir: projDir,
    projectId: 'proj_rt_reg',
    requirePerCallApproval: true,
    registerAsAsset: regPayload
  })
  assert.equal(pauseRes.ok, false)
  assert.equal(pauseRes.code, 'NEEDS_APPROVAL')
  assert.equal(fs.existsSync(path.join(projDir, 'assets')), false)
  assert.equal(fs.readFileSync(projectFilePath, 'utf8'), diskBefore)

  // 3. 402 BUDGET_CAP_EXCEEDED -> 0 disk writes, 0 .ovs.json edits
  const overCapRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: genModel,
    input: { prompt: 'driver portrait' },
    projectDir: projDir,
    projectId: 'proj_rt_reg',
    maxBudgetCeilingUsd: 50,
    registerAsAsset: regPayload
  })
  assert.equal(overCapRes.ok, false)
  assert.equal(overCapRes.code, 'BUDGET_CAP_EXCEEDED')
  assert.equal(fs.existsSync(path.join(projDir, 'assets')), false)
  assert.equal(fs.readFileSync(projectFilePath, 'utf8'), diskBefore)

  // 4. Failed provider invocation -> 0 disk writes, 0 .ovs.json edits
  const failPause = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: failModel,
    input: { prompt: 'fail portrait' },
    projectDir: projDir,
    projectId: 'proj_rt_reg',
    requirePerCallApproval: true,
    registerAsAsset: regPayload
  })
  const failApproved = rt.approveBudget({
    providerId: 'fal',
    modelId: failModel,
    projectId: 'proj_rt_reg',
    inputSha256: failPause.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5
  })
  const failRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: failModel,
    input: { prompt: 'fail portrait' },
    projectDir: projDir,
    projectId: 'proj_rt_reg',
    approvalToken: failApproved.approvalToken,
    registerAsAsset: regPayload
  })
  assert.equal(failRes.ok, false)
  assert.equal(fs.existsSync(path.join(projDir, 'assets')), false)
  assert.equal(fs.readFileSync(projectFilePath, 'utf8'), diskBefore)

  // 5. Approved success -> persists under <projDir>/assets/characters/ and atomically upserts .ovs.json
  const approved = rt.approveBudget({
    providerId: 'fal',
    modelId: genModel,
    projectId: 'proj_rt_reg',
    inputSha256: pauseRes.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5
  })
  const okRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: genModel,
    input: { prompt: 'driver portrait' },
    projectDir: projDir,
    projectId: 'proj_rt_reg',
    approvalToken: approved.approvalToken,
    registerAsAsset: regPayload
  })
  assert.equal(okRes.ok, true)
  assert.equal(okRes.registeredAsset?.id, 'hero_driver')
  assert.equal(okRes.registeredAsset?.kind, 'character')
  assert.equal(okRes.registeredAsset?.contentSha256, createHash('sha256').update(PNG_BYTES).digest('hex'))
  assert.ok(okRes.registeredAsset.referenceUris[0].startsWith(path.join(projDir, 'assets', 'characters')))
  assert.equal(fs.existsSync(okRes.registeredAsset.referenceUris[0]), true)

  const diskAfter = JSON.parse(fs.readFileSync(projectFilePath, 'utf8'))
  assert.equal(diskAfter.keepCustomTag, 'preserved_1130')
  assert.equal(diskAfter.assetReferences.length, 1)

  // 6. Repeat cacheHit with replaceExisting: true -> idempotent (still 1 entry, zero duplicates)
  const repeatRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: genModel,
    input: { prompt: 'driver portrait' },
    projectDir: projDir,
    projectId: 'proj_rt_reg',
    registerAsAsset: { ...regPayload, name: 'Hero Driver Replaced', replaceExisting: true }
  })
  assert.equal(repeatRes.ok, true)
  assert.equal(repeatRes.cacheHit, true)
  assert.equal(repeatRes.registeredAsset?.name, 'Hero Driver Replaced')
  const diskRepeat = JSON.parse(fs.readFileSync(projectFilePath, 'utf8'))
  assert.equal(diskRepeat.assetReferences.length, 1)
  assert.equal(diskRepeat.assetReferences[0].name, 'Hero Driver Replaced')
  assert.equal(queueCalls, 2)
})

test('Item #1130 (4): assetIds preflight 400, budget/approval before upload, never overwrite explicit fields, OpenAPI 3.0 mapping & non-silent 400', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1130-inject-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const projDir = path.join(tempRoot, 'proj')
  const unauthDir = path.join(tempRoot, 'outside')
  fs.mkdirSync(path.join(projDir, 'assets', 'characters'), { recursive: true })
  fs.mkdirSync(path.join(projDir, 'assets', 'scenes'), { recursive: true })
  fs.mkdirSync(path.join(projDir, 'assets', 'audio'), { recursive: true })
  fs.mkdirSync(path.join(projDir, 'assets', '3d'), { recursive: true })
  fs.mkdirSync(unauthDir, { recursive: true })

  const heroPath = path.join(projDir, 'assets', 'characters', 'hero.png')
  const scenePath = path.join(projDir, 'assets', 'scenes', 'touge.png')
  const wavPath = path.join(projDir, 'assets', 'audio', 'roar.wav')
  const glbPath = path.join(projDir, 'assets', '3d', 'coupe.glb')
  const outsidePath = path.join(unauthDir, 'secret.png')
  const symEscapePath = path.join(projDir, 'assets', 'characters', 'sym_escape.png')

  fs.writeFileSync(heroPath, PNG_BYTES)
  fs.writeFileSync(scenePath, PNG_BYTES)
  fs.writeFileSync(wavPath, WAV_BYTES)
  fs.writeFileSync(glbPath, makeValidGlbBytes(64))
  fs.writeFileSync(outsidePath, PNG_BYTES)
  fs.symlinkSync(outsidePath, symEscapePath)
  const heroShaBefore = createHash('sha256').update(fs.readFileSync(heroPath)).digest('hex')

  const projectFilePath = path.join(projDir, 'project.ovs.json')
  fs.writeFileSync(
    projectFilePath,
    JSON.stringify({
      schemaVersion: '1.0.0',
      id: 'proj_inject',
      name: 'Injection Test',
      revision: 1,
      tracks: [],
      assetReferences: [
        { id: 'hero_img', kind: 'character', name: 'Hero', description: 'Hero', referenceUris: ['assets/characters/hero.png'] },
        { id: 'scene_img', kind: 'scene', name: 'Scene', description: 'Scene', referenceUris: ['assets/scenes/touge.png'] },
        { id: 'roar_wav', kind: 'audio', name: 'Roar', description: 'Roar', referenceUris: ['assets/audio/roar.wav'] },
        { id: 'coupe_3d', kind: '3d_model', name: 'Coupe', description: 'Coupe', referenceUris: [glbPath] },
        { id: 'missing_disk', kind: 'scene', name: 'Missing', description: 'Missing', referenceUris: ['assets/scenes/missing.png'] },
        { id: 'unauth_asset', kind: 'character', name: 'Outside', description: 'Outside', referenceUris: [outsidePath] },
        { id: 'sym_asset', kind: 'character', name: 'Symlink', description: 'Symlink', referenceUris: [symEscapePath] }
      ]
    }, null, 2),
    'utf8'
  )

  let uploadCalls = 0
  let queueCalls = 0
  const capturedPayloads = []
  const synthKey = makeSyntheticFalKey()

  const rt = createUniversalProviderRuntime({
    getApiKey: () => synthKey,
    authorizedProjectRoots: [projDir],
    sleep: async () => {},
    uploadLocalFile: async (file) => {
      uploadCalls += 1
      return `https://v3.fal.media/files/uploaded/${path.basename(file.filePath)}`
    },
    transport: async (req) => {
      if (req.url.includes('expand=openapi-3.0')) {
        if (req.url.includes('prompt-only')) {
          return {
            status: 200,
            ok: true,
            bodyText: JSON.stringify({
              models: [{
                endpoint_id: 'fal-ai/prompt-only/v1',
                openapi: { type: 'object', required: ['prompt'], properties: { prompt: { type: 'string' } } }
              }]
            })
          }
        }
        if (req.url.includes('multi-image')) {
          return {
            status: 200,
            ok: true,
            bodyText: JSON.stringify({
              models: [{
                endpoint_id: 'fal-ai/multi-image/v1',
                openapi: {
                  type: 'object',
                  required: ['prompt', 'image_urls'],
                  properties: {
                    prompt: { type: 'string' },
                    image_urls: { type: 'array', items: { type: 'string', format: 'uri' }, maxItems: 4 }
                  }
                }
              }]
            })
          }
        }
        if (req.url.includes('mesh-relight')) {
          return {
            status: 200,
            ok: true,
            bodyText: JSON.stringify({
              models: [{
                endpoint_id: 'fal-ai/mesh-relight/v1',
                openapi: {
                  type: 'object',
                  required: ['prompt', 'mesh_url'],
                  properties: { prompt: { type: 'string' }, mesh_url: { type: 'string', format: 'uri' } }
                }
              }]
            })
          }
        }
        if (req.url.includes('audio-dub')) {
          return {
            status: 200,
            ok: true,
            bodyText: JSON.stringify({
              models: [{
                endpoint_id: 'fal-ai/audio-dub/v1',
                openapi: {
                  type: 'object',
                  required: ['prompt', 'reference_audio_url'],
                  properties: {
                    prompt: { type: 'string' },
                    audio: { type: 'boolean' },
                    reference_audio_url: { type: 'string', format: 'uri' }
                  }
                }
              }]
            })
          }
        }
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [{
              endpoint_id: 'fal-ai/i2v-hero/v1',
              openapi: {
                type: 'object',
                required: ['prompt', 'image_url'],
                properties: { prompt: { type: 'string' }, image_url: { type: 'string', format: 'uri' } }
              }
            }]
          })
        }
      }
      if (req.url.includes('/pricing')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            prices: [
              { endpoint_id: 'fal-ai/i2v-hero/v1', unit_price: 0.35, unit: 'generation', currency: 'USD' },
              { endpoint_id: 'fal-ai/multi-image/v1', unit_price: 0.25, unit: 'generation', currency: 'USD' },
              { endpoint_id: 'fal-ai/mesh-relight/v1', unit_price: 0.25, unit: 'generation', currency: 'USD' },
              { endpoint_id: 'fal-ai/audio-dub/v1', unit_price: 0.15, unit: 'generation', currency: 'USD' },
              { endpoint_id: 'fal-ai/prompt-only/v1', unit_price: 0.1, unit: 'generation', currency: 'USD' }
            ]
          })
        }
      }
      if (req.url.startsWith('https://queue.fal.run/') && req.method === 'POST') {
        queueCalls += 1
        capturedPayloads.push(JSON.parse(req.body || '{}'))
        const ep = req.url.replace('https://queue.fal.run/', '')
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            request_id: `req_${queueCalls}`,
            status_url: `https://queue.fal.run/${ep}/requests/req_${queueCalls}/status`,
            response_url: `https://queue.fal.run/${ep}/requests/req_${queueCalls}`
          })
        }
      }
      if (req.url.endsWith('/status')) {
        return { status: 200, ok: true, bodyText: JSON.stringify({ status: 'COMPLETED' }) }
      }
      if (req.url.includes('/requests/')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({ image: { url: 'https://v3.fal.media/files/1130/out.png', content_type: 'image/png' } })
        }
      }
      if (req.url === 'https://v3.fal.media/files/1130/out.png') {
        return { status: 200, ok: true, headers: { 'content-type': 'image/png' }, bodyBytes: PNG_BYTES }
      }
      return { status: 404, ok: false, bodyText: '' }
    }
  })

  // Invariant 1: 400 ASSET_REFERENCE_NOT_FOUND preflight (0 uploads, 0 provider calls)
  for (const badId of ['does_not_exist', 'missing_disk', 'unauth_asset', 'sym_asset', '../escape']) {
    const badRes = await rt.invokeProviderModel({
      providerId: 'fal',
      modelId: 'fal-ai/i2v-hero/v1',
      input: { prompt: 'test' },
      projectDir: projDir,
      projectId: 'proj_inject',
      assetIds: [badId]
    })
    assert.equal(badRes.ok, false)
    assert.equal(badRes.statusCode, 400)
    assert.equal(badRes.code, 'ASSET_REFERENCE_NOT_FOUND')
    assert.deepEqual(badRes.missingAssetIds, [badId])
  }
  assert.equal(uploadCalls, 0)
  assert.equal(queueCalls, 0)

  // Invariant 2: dryRunQuoteOnly, 402 BUDGET_CAP_EXCEEDED, NEEDS_APPROVAL all evaluate BEFORE upload
  const dryRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-hero/v1',
    input: { prompt: 'hero drift' },
    projectDir: projDir,
    projectId: 'proj_inject',
    assetIds: ['hero_img'],
    dryRunQuoteOnly: true
  })
  assert.equal(dryRes.ok, true)
  assert.equal(dryRes.dryRunQuoteOnly, true)
  assert.equal(dryRes.estimatedCostUsd, 0.35)
  assert.equal(uploadCalls, 0)
  assert.equal(queueCalls, 0)

  const overCapRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-hero/v1',
    input: { prompt: 'hero drift' },
    projectDir: projDir,
    projectId: 'proj_inject',
    assetIds: ['hero_img'],
    maxBudgetCeilingUsd: 50
  })
  assert.equal(overCapRes.ok, false)
  assert.equal(overCapRes.statusCode, 402)
  assert.equal(overCapRes.code, 'BUDGET_CAP_EXCEEDED')
  assert.equal(uploadCalls, 0)
  assert.equal(queueCalls, 0)

  const pauseRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-hero/v1',
    input: { prompt: 'hero drift' },
    projectDir: projDir,
    projectId: 'proj_inject',
    requirePerCallApproval: true,
    assetIds: ['hero_img']
  })
  assert.equal(pauseRes.ok, false)
  assert.equal(pauseRes.statusCode, 402)
  assert.equal(pauseRes.code, 'NEEDS_APPROVAL')
  assert.equal(uploadCalls, 0)
  assert.equal(queueCalls, 0)

  // Approve & execute single-image -> uploads once, injects image_url
  const approved1 = rt.approveBudget({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-hero/v1',
    projectId: 'proj_inject',
    inputSha256: pauseRes.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5
  })
  const ok1 = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-hero/v1',
    input: { prompt: 'hero drift' },
    projectDir: projDir,
    projectId: 'proj_inject',
    assetIds: ['hero_img'],
    approvalToken: approved1.approvalToken
  })
  assert.equal(ok1.ok, true)
  assert.equal(uploadCalls, 1)
  assert.equal(queueCalls, 1)
  assert.equal(capturedPayloads[0].image_url, 'https://v3.fal.media/files/uploaded/hero.png')
  assert.deepEqual(ok1.assetInjection.assetIds, ['hero_img'])

  // Invariant 3: Explicit caller field MUST NOT be overwritten
  const expPause = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-hero/v1',
    input: { prompt: 'explicit', image_url: 'https://cdn.example.com/custom.png' },
    projectDir: projDir,
    projectId: 'proj_inject',
    requirePerCallApproval: true,
    assetIds: ['hero_img']
  })
  const expApproved = rt.approveBudget({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-hero/v1',
    projectId: 'proj_inject',
    inputSha256: expPause.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5
  })
  const expOk = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-hero/v1',
    input: { prompt: 'explicit', image_url: 'https://cdn.example.com/custom.png' },
    projectDir: projDir,
    projectId: 'proj_inject',
    assetIds: ['hero_img'],
    approvalToken: expApproved.approvalToken
  })
  assert.equal(expOk.ok, true)
  assert.equal(uploadCalls, 1)
  assert.equal(capturedPayloads[1].image_url, 'https://cdn.example.com/custom.png')

  // Invariant 4a: Prompt-only model returns 400 ASSET_INJECTION_UNSUPPORTED_BY_SCHEMA (never silent drop)
  const promptOnlyRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/prompt-only/v1',
    input: { prompt: 'text only' },
    projectDir: projDir,
    projectId: 'proj_inject',
    assetIds: ['hero_img']
  })
  assert.equal(promptOnlyRes.ok, false)
  assert.equal(promptOnlyRes.statusCode, 400)
  assert.equal(promptOnlyRes.code, 'ASSET_INJECTION_UNSUPPORTED_BY_SCHEMA')

  // Invariant 4b: Multi-image array injection
  const multiPause = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/multi-image/v1',
    input: { prompt: 'multi ref' },
    projectDir: projDir,
    projectId: 'proj_inject',
    requirePerCallApproval: true,
    assetIds: ['hero_img', 'scene_img']
  })
  const multiApproved = rt.approveBudget({
    providerId: 'fal',
    modelId: 'fal-ai/multi-image/v1',
    projectId: 'proj_inject',
    inputSha256: multiPause.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5
  })
  const multiOk = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/multi-image/v1',
    input: { prompt: 'multi ref' },
    projectDir: projDir,
    projectId: 'proj_inject',
    assetIds: ['hero_img', 'scene_img'],
    approvalToken: multiApproved.approvalToken
  })
  assert.equal(multiOk.ok, true)
  assert.deepEqual(capturedPayloads[2].image_urls, [
    'https://v3.fal.media/files/uploaded/hero.png',
    'https://v3.fal.media/files/uploaded/touge.png'
  ])

  // Invariant 4c: 3D GLB injection into mesh_url
  const meshPause = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/mesh-relight/v1',
    input: { prompt: 'relight coupe' },
    projectDir: projDir,
    projectId: 'proj_inject',
    requirePerCallApproval: true,
    assetIds: ['coupe_3d']
  })
  const meshApproved = rt.approveBudget({
    providerId: 'fal',
    modelId: 'fal-ai/mesh-relight/v1',
    projectId: 'proj_inject',
    inputSha256: meshPause.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5
  })
  const meshOk = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/mesh-relight/v1',
    input: { prompt: 'relight coupe' },
    projectDir: projDir,
    projectId: 'proj_inject',
    assetIds: ['coupe_3d'],
    approvalToken: meshApproved.approvalToken
  })
  assert.equal(meshOk.ok, true)
  assert.equal(capturedPayloads[3].mesh_url, 'https://v3.fal.media/files/uploaded/coupe.glb')

  // Invariant 4d: Audio injection ignores boolean `audio` flag and targets `reference_audio_url`
  const audioPause = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/audio-dub/v1',
    input: { prompt: 'engine roar', audio: true },
    projectDir: projDir,
    projectId: 'proj_inject',
    requirePerCallApproval: true,
    assetIds: ['roar_wav']
  })
  const audioApproved = rt.approveBudget({
    providerId: 'fal',
    modelId: 'fal-ai/audio-dub/v1',
    projectId: 'proj_inject',
    inputSha256: audioPause.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5
  })
  const audioOk = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/audio-dub/v1',
    input: { prompt: 'engine roar', audio: true },
    projectDir: projDir,
    projectId: 'proj_inject',
    assetIds: ['roar_wav'],
    approvalToken: audioApproved.approvalToken
  })
  assert.equal(audioOk.ok, true)
  assert.equal(capturedPayloads[4].audio, true)
  assert.equal(capturedPayloads[4].reference_audio_url, 'https://v3.fal.media/files/uploaded/roar.wav')

  // Original master media untouched
  assert.equal(createHash('sha256').update(fs.readFileSync(heroPath)).digest('hex'), heroShaBefore)

  // Direct unit check on planOpenApiAssetInjection & resolveProjectAssetLocalFiles exports
  const resolved = resolveProjectAssetLocalFiles({
    assetIds: ['hero_img'],
    assetReferences: [{ id: 'hero_img', kind: 'character', name: 'Hero', description: '', canonicalTraitTokens: [], referenceUris: ['assets/characters/hero.png'] }],
    projectDir: projDir,
    allowedRoots: [projDir]
  })
  assert.equal(resolved.ok, true)
  const plan = planOpenApiAssetInjection({
    inputJsonSchema: { type: 'object', properties: { prompt: { type: 'string' }, start_image_url: { type: 'string' } } },
    input: { prompt: 'test' },
    resolvedAssets: resolved.resolvedAssets
  })
  assert.equal(plan.ok, true)
  assert.equal(plan.plannedInput.start_image_url, heroPath)

  // Video modality & maxItems overflow diagnostic
  const vidPath = path.join(projDir, 'assets', 'scenes', 'clip.mp4')
  fs.writeFileSync(vidPath, new Uint8Array([0, 0, 0, 24, 0x66, 0x74, 0x79, 0x70]))
  const vidPlan = planOpenApiAssetInjection({
    inputJsonSchema: { type: 'object', properties: { prompt: { type: 'string' }, video_url: { type: 'string' } } },
    input: { prompt: 'v2v' },
    resolvedAssets: [{ assetId: 'vid_1', kind: 'scene', localPath: vidPath, mimeType: 'video/mp4' }]
  })
  assert.equal(vidPlan.ok, true)
  assert.equal(vidPlan.plannedInput.video_url, vidPath)

  const overflowPlan = planOpenApiAssetInjection({
    inputJsonSchema: {
      type: 'object',
      properties: { prompt: { type: 'string' }, image_urls: { type: 'array', items: { type: 'string' }, maxItems: 1 } }
    },
    input: { prompt: 'too many' },
    resolvedAssets: [
      { assetId: 'a1', kind: 'character', localPath: heroPath, mimeType: 'image/png' },
      { assetId: 'a2', kind: 'scene', localPath: scenePath, mimeType: 'image/png' }
    ]
  })
  assert.equal(overflowPlan.ok, false)
  assert.equal(overflowPlan.code, 'ASSET_INJECTION_UNSUPPORTED_BY_SCHEMA')
  assert.deepEqual(overflowPlan.unmappedAssetIds, ['a1', 'a2'])

  // Invalid registerAsAsset -> 400 INVALID_REGISTER_AS_ASSET
  const badReg = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-hero/v1',
    input: { prompt: 'test' },
    projectDir: projDir,
    registerAsAsset: { kind: 'invalid_kind', name: 'Bad' }
  })
  assert.equal(badReg.ok, false)
  assert.equal(badReg.statusCode, 400)
  assert.equal(badReg.code, 'INVALID_REGISTER_AS_ASSET')
})

test('Item #1130 (5): MCP stdio forwards registerAsAsset & assetIds to Desktop bridge and enforces standalone 400 preflight', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1130-mcp-fwd-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const projDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(projDir, { recursive: true })
  fs.writeFileSync(
    path.join(projDir, 'project.ovs.json'),
    JSON.stringify({ schemaVersion: '1.0.0', id: 'proj_mcp', name: 'MCP Proj', revision: 1, tracks: [], assetReferences: [] })
  )

  const forwardedBodies = []
  const tok = ['dtok', '1130', 'bridge', 'ok'].join('_')
  const server = http.createServer((req, res) => {
    let body = ''
    req.on('data', (c) => {
      body += c
    })
    req.on('end', () => {
      if (req.url === '/api/bridge/v1/universal-providers/schema') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            providerId: 'fal',
            modelId: 'fal-ai/i2v-bridge/v1',
            inputJsonSchema: {
              type: 'object',
              required: ['prompt', 'image_url'],
              properties: { prompt: { type: 'string' }, image_url: { type: 'string' } }
            },
            requiredFields: ['prompt', 'image_url'],
            localFileFields: ['image_url'],
            unitPriceUsd: 0.25,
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
            modelId: 'fal-ai/i2v-bridge/v1',
            cacheHit: false,
            assets: [{ kind: 'video', localPath: '/tmp/out.mp4', mimeType: 'video/mp4', sizeBytes: 12, sha256: 'a'.repeat(64) }],
            primaryAsset: { kind: 'video', localPath: '/tmp/out.mp4', mimeType: 'video/mp4', sizeBytes: 12, sha256: 'a'.repeat(64) },
            estimatedCostUsd: 0.25,
            actualCostUsd: 0.25,
            registeredAsset: { id: 'bridged_vid', kind: 'scene', name: 'Bridged', description: '', canonicalTraitTokens: [], referenceUris: ['/tmp/out.mp4'] },
            assetInjection: { assetIds: parsed.assetIds ?? [], injectedFields: [{ field: 'image_url', assetId: 'hero_img', uri: 'https://v3.fal.media/x.png' }] }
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
    clientInfo: { name: 'item1130-fwd-test', version: '1.0.0' }
  })

  // Standalone MCP preflight rejects missing assetIds with 400 ASSET_REFERENCE_NOT_FOUND
  const standaloneMiss = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/flux/dev',
    input: { prompt: 'hello' },
    projectDir: projDir,
    assetIds: ['nonexistent_asset']
  })
  assert.equal(standaloneMiss.isError, true)
  assert.equal(standaloneMiss.structuredContent.statusCode, 400)
  assert.equal(standaloneMiss.structuredContent.code, 'ASSET_REFERENCE_NOT_FOUND')

  // Desktop bridge forwarding passes assetIds & registerAsAsset cleanly
  const reg = { assetId: 'bridged_vid', kind: 'scene', name: 'Bridged Scene' }
  const fwdRes = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/i2v-bridge/v1',
    input: { prompt: 'bridge pan' },
    projectId: 'proj_mcp',
    approvalToken: tok,
    maxBudgetCeilingUsd: 0.5,
    assetIds: ['hero_img'],
    registerAsAsset: reg,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(fwdRes.isError, false)
  assert.equal(forwardedBodies.length, 1)
  assert.deepEqual(forwardedBodies[0].assetIds, ['hero_img'])
  assert.deepEqual(forwardedBodies[0].registerAsAsset, reg)
})

test('Item #1130 (6): [OVS-Context] 1-line asset index via synced vendor bundle, SKILL.md parity & 0 B protected diff', async () => {
  const schema = await import('./editor/vendor/core-schema.js')
  assert.equal(typeof schema.formatOvsChatContext, 'function')
  assert.equal(typeof schema.getAssetSubdirForKind, 'function')
  assert.equal(schema.getAssetSubdirForKind('3d_model'), 'assets/3d')
  assert.equal(schema.getAssetSubdirForKind('audio'), 'assets/audio')

  // 1. 0 assets -> 0 extra bytes
  const projMissing = schema.createBlankStudioProject({ name: 'Zero Assets' })
  const projEmpty = schema.ProjectDocumentSchema.parse({ ...projMissing, assetReferences: [] })
  const ctxMissing = schema.formatOvsChatContext({ project: projMissing, playheadFrame: 0 })
  const ctxEmpty = schema.formatOvsChatContext({ project: projEmpty, playheadFrame: 0 })
  assert.equal(ctxMissing, ctxEmpty)
  assert.equal(ctxMissing.includes('assets('), false)
  assert.ok(Buffer.byteLength(ctxMissing, 'utf8') <= 3072)

  // 2. 50 long CJK assets + 3D + cinema invariant -> 1-line index & <= 3072 B UTF-8
  const base = schema.createBlankStudioProject({ name: '极限压力工程🎬'.repeat(12) })
  base.tracks[0].clips = [
    schema.ClipSchema.parse({
      id: 'clip_3d_hero',
      name: 'PBR 3D Hero Orbit',
      timelineStart: schema.createRationalTime(0, 30),
      sourceRange: schema.createTimeRange(schema.createRationalTime(0, 30), schema.createRationalTime(150, 30)),
      mediaRef: { uri: 'assets/3d/hero.glb', kind: 'generated' },
      motion3DScene: {
        preset: 'hero_kinetic_3d_bloom',
        durationSec: 5,
        cameraMove: 'orbit_slow',
        background: 'studio_dark',
        lightingPreset: 'rim_dramatic'
      }
    })
  ]
  const stressAssets = Array.from({ length: 50 }, (_, i) => ({
    id: `asset_stress_${String(i + 1).padStart(2, '0')}`,
    kind: ['character', 'product_sku', 'scene', '3d_model', 'audio'][i % 5],
    name: `超长中文资产名称_${i + 1}_电影级光影_${'甲乙丙丁'.repeat(4)}`,
    description: 'Stress test asset',
    referenceUris: [`assets/characters/stress_${i + 1}.png`]
  }))
  const stressProj = schema.ProjectDocumentSchema.parse({ ...base, assetReferences: stressAssets })
  const stressCtx = schema.formatOvsChatContext({
    project: stressProj,
    playheadFrame: 30,
    filePath: '/Users/example/Projects/StressTest/project.ovs.json'
  })
  assert.ok(Buffer.byteLength(stressCtx, 'utf8') <= 3072)
  assert.ok(stressCtx.includes('【成片铁律】'))
  const assetLines = stressCtx.split('\n').filter((l) => l.startsWith('assets(50):'))
  assert.equal(assetLines.length, 1)
  assert.match(assetLines[0], /\(\+\d+ more\)$/)

  // 3. SKILL.md <= 80 lines with registerAsAsset & assetIds
  const skillText = fs.readFileSync(path.join(REPO_ROOT, 'skills', 'ovs-cinematic-taste', 'SKILL.md'), 'utf8')
  const skillLines = skillText.trimEnd().split(/\r?\n/)
  assert.ok(skillLines.length <= 80)
  assert.ok(skillText.includes('registerAsAsset'))
  assert.ok(skillText.includes('assetIds'))

  // 4. Vendor provenance pinned to 3560cb859a26153008ef17add40cd503b8b97f7b & all 10 chunks < 500 KiB
  const prov = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(prov.sourceCommit, PINNED_CORE_SHA)
  assert.equal(prov.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(prov.files.length, 10)
  for (const { file, bytes, sha256 } of prov.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes)
    assert.ok(buf.length < 500 * 1024, `${file} (${buf.length} B) must be < 500 KiB`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256)
  }

  // 5. Protected 4 files strictly 0 B diff vs origin/main baseline hashes
  const baselineHashes = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
    'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a'
  }
  for (const [relPath, expectedHash] of Object.entries(baselineHashes)) {
    assert.equal(createHash('sha256').update(fs.readFileSync(path.join(REPO_ROOT, relPath))).digest('hex'), expectedHash)
  }
})

test('Item #1130 R2 (P1-01): desktopBridgeUrl + assetIds never uploads before 402/NEEDS_APPROVAL and preserves local guardrails', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1130-r2-p101-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const projDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(projDir, { recursive: true })
  const explicitImg = path.join(projDir, 'explicit.png')
  fs.writeFileSync(explicitImg, PNG_BYTES)

  let bridgeStatus = 402
  let bridgeCode = 'BUDGET_CAP_EXCEEDED'
  const bridgeInvokeBodies = []
  const server = http.createServer((req, res) => {
    let body = ''
    req.on('data', (c) => {
      body += c
    })
    req.on('end', () => {
      if (req.url === '/api/bridge/v1/universal-providers/schema') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            providerId: 'fal',
            modelId: 'fal-ai/i2v-r2-bridge/v1',
            inputJsonSchema: {
              type: 'object',
              required: ['prompt', 'image_url'],
              properties: {
                prompt: { type: 'string' },
                image_url: { type: 'string' },
                tail_image_url: { type: 'string' }
              }
            },
            requiredFields: ['prompt', 'image_url'],
            localFileFields: ['image_url', 'tail_image_url'],
            unitPriceUsd: 0.35,
            pricingUnit: 'generation',
            pricingUnknown: false
          })
        )
        return
      }
      if (req.url === '/api/bridge/v1/universal-providers/invoke') {
        const parsed = JSON.parse(body || '{}')
        bridgeInvokeBodies.push(parsed)
        if (bridgeStatus !== 200) {
          res.writeHead(bridgeStatus, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ ok: false, statusCode: bridgeStatus, code: bridgeCode, messageZh: 'Bridge blocked' }))
          return
        }
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            ok: true,
            statusCode: 200,
            providerId: 'fal',
            modelId: 'fal-ai/i2v-r2-bridge/v1',
            cacheHit: false,
            assets: [{ kind: 'video', localPath: '/tmp/out.mp4', mimeType: 'video/mp4', sizeBytes: 12, sha256: 'a'.repeat(64) }],
            primaryAsset: { kind: 'video', localPath: '/tmp/out.mp4', mimeType: 'video/mp4', sizeBytes: 12, sha256: 'a'.repeat(64) },
            estimatedCostUsd: 0.35,
            actualCostUsd: 0.35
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

  let uploadCalls = 0
  let budgetMode = 'standard'
  const rt = createUniversalProviderRuntime({
    authorizedProjectRoots: [projDir],
    getBudgetGuard: () =>
      budgetMode === 'zero'
        ? { runCostCapUsd: 0, projectCostCapUsd: 0 }
        : { runCostCapUsd: 1.5, projectCostCapUsd: 5.0 },
    uploadLocalFile: async () => {
      uploadCalls += 1
      return 'https://v3.fal.media/should-never-upload-on-bridge.png'
    }
  })

  // 1. Local dryRunQuoteOnly short-circuits at $0 with 0 uploads and 0 bridge invoke calls
  const dryRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-r2-bridge/v1',
    input: { prompt: 'pan', tail_image_url: explicitImg },
    projectDir: projDir,
    assetIds: ['hero_img'],
    dryRunQuoteOnly: true,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(dryRes.ok, true)
  assert.equal(dryRes.dryRunQuoteOnly, true)
  assert.equal(uploadCalls, 0)
  assert.equal(bridgeInvokeBodies.length, 0)

  // 2. Local $0 budget mode short-circuits with 402 BUDGET_CAP_EXCEEDED, 0 uploads, 0 bridge invoke calls
  budgetMode = 'zero'
  const zeroRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-r2-bridge/v1',
    input: { prompt: 'pan', tail_image_url: explicitImg },
    projectDir: projDir,
    assetIds: ['hero_img'],
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(zeroRes.ok, false)
  assert.equal(zeroRes.statusCode, 402)
  assert.equal(zeroRes.code, 'BUDGET_CAP_EXCEEDED')
  assert.equal(uploadCalls, 0)
  assert.equal(bridgeInvokeBodies.length, 0)

  // 3. Missing approvalToken when requirePerCallApproval=true short-circuits locally with 402 NEEDS_APPROVAL, 0 uploads, 0 bridge invoke calls
  budgetMode = 'standard'
  const noTokRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-r2-bridge/v1',
    input: { prompt: 'pan', tail_image_url: explicitImg },
    projectDir: projDir,
    assetIds: ['hero_img'],
    requirePerCallApproval: true,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(noTokRes.ok, false)
  assert.equal(noTokRes.statusCode, 402)
  assert.equal(noTokRes.code, 'NEEDS_APPROVAL')
  assert.equal(uploadCalls, 0)
  assert.equal(bridgeInvokeBodies.length, 0)

  // 4. Desktop 402 / NEEDS_APPROVAL with approvalToken forwarded -> uploadCalls === 0
  const desktopTok = ['dtok', 'r2', 'p101', 'test'].join('_')
  for (const [st, code] of [
    [402, 'BUDGET_CAP_EXCEEDED'],
    [402, 'NEEDS_APPROVAL']
  ]) {
    bridgeStatus = st
    bridgeCode = code
    const res = await rt.invokeProviderModel({
      providerId: 'fal',
      modelId: 'fal-ai/i2v-r2-bridge/v1',
      input: { prompt: 'pan', tail_image_url: explicitImg },
      projectDir: projDir,
      approvalToken: desktopTok,
      maxBudgetCeilingUsd: 0.5,
      assetIds: ['hero_img'],
      desktopBridgeUrl: bridgeUrl
    })
    assert.equal(res.ok, false)
    assert.equal(res.statusCode, 402)
    assert.equal(res.code, code)
    assert.equal(uploadCalls, 0)
  }

  // 5. Desktop 200 OK forwards raw local path & assetIds cleanly without plugin-side upload
  bridgeStatus = 200
  const okRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/i2v-r2-bridge/v1',
    input: { prompt: 'pan', tail_image_url: explicitImg },
    projectDir: projDir,
    approvalToken: desktopTok,
    maxBudgetCeilingUsd: 0.5,
    assetIds: ['hero_img', 'hero_img'],
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(okRes.ok, true)
  assert.equal(uploadCalls, 0)
  const lastFwd = bridgeInvokeBodies[bridgeInvokeBodies.length - 1]
  assert.equal(lastFwd.input.tail_image_url, explicitImg)
  assert.deepEqual(lastFwd.assetIds, ['hero_img'])
})

test('Item #1130 R2 (P1-02): prototype-key guards on assertSafeAssetIdentifier/getAssetSubdirForKind, assetIds bounds & order-preserving dedup', async (t) => {
  for (const protoKey of ['__proto__', 'constructor', 'prototype']) {
    assert.throws(
      () => assertSafeAssetIdentifier(protoKey),
      (err) => err.statusCode === 400 && err.code === 'INVALID_LOCAL_PATH'
    )
  }
  for (const badKind of ['toString', 'constructor', '__proto__', 'valueOf', 'hasOwnProperty']) {
    assert.throws(
      () => getAssetSubdirForKind(badKind),
      (err) => err.statusCode === 400 && err.code === 'INVALID_REGISTER_AS_ASSET'
    )
  }

  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1130-r2-p102-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const projDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(path.join(projDir, 'assets', 'characters'), { recursive: true })
  const imgA = path.join(projDir, 'assets', 'characters', 'a.png')
  const imgB = path.join(projDir, 'assets', 'characters', 'b.png')
  fs.writeFileSync(imgA, PNG_BYTES)
  fs.writeFileSync(imgB, PNG_BYTES)
  const refs = [
    { id: 'asset_b', kind: 'character', name: 'B', referenceUris: [imgB] },
    { id: 'asset_a', kind: 'character', name: 'A', referenceUris: [imgA] }
  ]

  // Order-preserving dedup
  const deduped = resolveProjectAssetLocalFiles({
    assetIds: ['asset_b', 'asset_a', 'asset_b', ' asset_a '],
    assetReferences: refs,
    projectDir: projDir,
    allowedRoots: [projDir]
  })
  assert.equal(deduped.ok, true)
  assert.deepEqual(
    deduped.resolvedAssets.map((a) => a.assetId),
    ['asset_b', 'asset_a']
  )

  const rt = createUniversalProviderRuntime({
    authorizedProjectRoots: [projDir],
    getProjectDir: () => projDir,
    getProjectAssetReferences: () => refs
  })

  for (const protoKey of ['__proto__', 'constructor', 'prototype']) {
    const res = await rt.invokeProviderModel({
      providerId: 'fal',
      modelId: 'fal-ai/flux/dev',
      input: { prompt: 'hello' },
      projectDir: projDir,
      assetIds: [protoKey]
    })
    assert.equal(res.ok, false)
    assert.equal(res.statusCode, 400)
  }

  const nonArr = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/dev',
    input: { prompt: 'hello' },
    projectDir: projDir,
    assetIds: 'not_an_array'
  })
  assert.equal(nonArr.ok, false)
  assert.equal(nonArr.statusCode, 400)

  const tooMany = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/dev',
    input: { prompt: 'hello' },
    projectDir: projDir,
    assetIds: Array.from({ length: 33 }, (_, i) => `id_${i}`)
  })
  assert.equal(tooMany.ok, false)
  assert.equal(tooMany.statusCode, 400)
})

test('Item #1130 R2 (P1-03): writeManagedAssetAtomically refuses live and dangling symlinks at finalPath with zero temp residue', (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1130-r2-p103-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const outDir = path.join(tempRoot, 'out')
  const outsideTarget = path.join(tempRoot, 'outside-secret.png')
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(outsideTarget, new Uint8Array([1, 2, 3, 4]))

  const sha12 = createHash('sha256').update(PNG_BYTES).digest('hex').slice(0, 12)
  const expectedFinalName = `hero-${sha12}.png`
  const finalPath = path.join(outDir, expectedFinalName)

  // 1. Live symlink at finalPath
  fs.symlinkSync(outsideTarget, finalPath)
  assert.throws(
    () =>
      writeManagedAssetAtomically({
        outputDir: outDir,
        baseNameHint: 'hero',
        bytes: PNG_BYTES,
        mimeType: 'image/png',
        kind: 'image'
      }),
    (err) => err.statusCode === 403 && err.code === 'UNAUTHORIZED_LOCAL_PATH'
  )
  assert.deepEqual(fs.readdirSync(outDir), [expectedFinalName])
  assert.deepEqual(fs.readFileSync(outsideTarget), Buffer.from([1, 2, 3, 4]))

  // 2. Dangling symlink at finalPath
  fs.unlinkSync(finalPath)
  fs.symlinkSync(path.join(tempRoot, 'does-not-exist-target.png'), finalPath)
  assert.throws(
    () =>
      writeManagedAssetAtomically({
        outputDir: outDir,
        baseNameHint: 'hero',
        bytes: PNG_BYTES,
        mimeType: 'image/png',
        kind: 'image'
      }),
    (err) => err.statusCode === 403 && err.code === 'UNAUTHORIZED_LOCAL_PATH'
  )
  assert.deepEqual(fs.readdirSync(outDir), [expectedFinalName])
})

test('Item #1130 R2 (P1-04): allOf + standalone $defs $ref OpenAPI mapping and mixed-modality per-field cursor URIs', async (t) => {
  // 1. Standalone $defs $ref + object-level/property-level allOf + cycle & proto-key guard
  const extracted = extractOpenApi3ModelSchema({
    $defs: {
      ImageUrl: { type: 'string' },
      AudioBlock: {
        type: 'object',
        required: ['prompt'],
        properties: {
          prompt: { type: 'string' },
          audio_url: { allOf: [{ $ref: '#/$defs/ImageUrl' }, { description: 'audio' }] }
        }
      }
    },
    allOf: [
      { $ref: '#/$defs/AudioBlock' },
      {
        type: 'object',
        properties: {
          image_urls: { type: 'array', maxItems: 4, items: { $ref: '#/$defs/ImageUrl' } },
          bad_proto: { $ref: '#/$defs/__proto__' }
        }
      }
    ]
  })
  assert.ok(extracted.requiredFields.includes('prompt'))
  assert.ok(extracted.localFileFields.includes('audio_url'))
  assert.ok(extracted.localFileFields.includes('image_urls'))

  // Direct standalone schema planOpenApiAssetInjection with $defs + allOf
  const standaloneSchema = {
    $defs: {
      UrlStr: { type: 'string' },
      SelfCycle: { $ref: '#/$defs/SelfCycle' }
    },
    allOf: [
      {
        type: 'object',
        properties: {
          image_urls: { type: 'array', items: { $ref: '#/$defs/UrlStr' } }
        }
      },
      {
        type: 'object',
        properties: {
          audio_url: { allOf: [{ $ref: '#/$defs/UrlStr' }] },
          cycle: { $ref: '#/$defs/SelfCycle' }
        }
      }
    ]
  }
  const directPlan = planOpenApiAssetInjection({
    inputJsonSchema: standaloneSchema,
    input: { prompt: 'mixed' },
    resolvedAssets: [
      { assetId: 'aud_1', kind: 'audio', localPath: '/tmp/a.wav', mimeType: 'audio/wav' },
      { assetId: 'img_1', kind: 'character', localPath: '/tmp/1.png', mimeType: 'image/png' },
      { assetId: 'img_2', kind: 'scene', localPath: '/tmp/2.png', mimeType: 'image/png' }
    ]
  })
  assert.equal(directPlan.ok, true)
  assert.deepEqual(directPlan.plannedInput.image_urls, ['/tmp/1.png', '/tmp/2.png'])
  assert.equal(directPlan.plannedInput.audio_url, '/tmp/a.wav')

  // 2. End-to-end mixed-modality per-field cursor URI accuracy
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1130-r2-p104-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const projDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(path.join(projDir, 'assets', 'characters'), { recursive: true })
  fs.mkdirSync(path.join(projDir, 'assets', 'audio'), { recursive: true })
  const img1 = path.join(projDir, 'assets', 'characters', 'i1.png')
  const img2 = path.join(projDir, 'assets', 'characters', 'i2.png')
  const aud1 = path.join(projDir, 'assets', 'audio', 'a1.wav')
  fs.writeFileSync(img1, PNG_BYTES)
  fs.writeFileSync(img2, PNG_BYTES)
  fs.writeFileSync(aud1, WAV_BYTES)

  const synthKey = makeSyntheticFalKey()
  const rt = createUniversalProviderRuntime({
    getApiKey: () => synthKey,
    authorizedProjectRoots: [projDir],
    getProjectDir: () => projDir,
    getProjectAssetReferences: () => [
      { id: 'img_1', kind: 'character', name: 'I1', referenceUris: [img1] },
      { id: 'img_2', kind: 'character', name: 'I2', referenceUris: [img2] },
      { id: 'aud_1', kind: 'audio', name: 'A1', referenceUris: [aud1] }
    ],
    uploadLocalFile: async ({ filePath }) => `https://v3.fal.media/u/${path.basename(filePath)}`,
    transport: async (req) => {
      if (req.url.includes('expand=openapi-3.0')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: 'fal-ai/mixed/v1',
                openapi: {
                  openapi: '3.0.0',
                  paths: {
                    '/fal-ai/mixed/v1': {
                      post: {
                        requestBody: {
                          content: {
                            'application/json': {
                              schema: standaloneSchema
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            ]
          })
        }
      }
      if (req.url === 'https://queue.fal.run/fal-ai/mixed/v1') {
        return { status: 200, ok: true, bodyText: JSON.stringify({ request_id: 'req_mix' }) }
      }
      if (req.url.endsWith('/status')) {
        return { status: 200, ok: true, bodyText: JSON.stringify({ status: 'COMPLETED' }) }
      }
      if (req.url.endsWith('/requests/req_mix')) {
        return { status: 200, ok: true, bodyText: JSON.stringify({ video: { url: 'https://v3.fal.media/out.mp4' } }) }
      }
      if (req.url === 'https://v3.fal.media/out.mp4') {
        return { status: 200, ok: true, headers: { 'content-type': 'video/mp4' }, bodyBytes: new Uint8Array([0, 0, 0, 24]) }
      }
      return { status: 404, ok: false, bodyText: '' }
    }
  })

  const pause = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/mixed/v1',
    input: { prompt: 'mixed' },
    projectDir: projDir,
    assetIds: ['aud_1', 'img_1', 'img_2']
  })
  assert.equal(pause.code, 'NEEDS_APPROVAL')
  const approved = rt.approveBudget({
    projectId: 'default_project',
    providerId: 'fal',
    modelId: 'fal-ai/mixed/v1',
    inputSha256: pause.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5
  })
  assert.equal(approved.ok, true)

  const ok = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/mixed/v1',
    input: { prompt: 'mixed' },
    projectDir: projDir,
    assetIds: ['aud_1', 'img_1', 'img_2'],
    approvalToken: approved.approvalToken,
    maxBudgetCeilingUsd: 0.5
  })
  assert.equal(ok.ok, true)
  assert.deepEqual(ok.assetInjection.injectedFields, [
    { field: 'audio_url', assetId: 'aud_1', uri: 'https://v3.fal.media/u/a1.wav' },
    { field: 'image_urls', assetId: 'img_1', uri: 'https://v3.fal.media/u/i1.png' },
    { field: 'image_urls', assetId: 'img_2', uri: 'https://v3.fal.media/u/i2.png' }
  ])
})

test('Item #1130 R2 (P2-01 & P2-03): direct-call error body secret scrubbing & OVS_WORKSPACE_ROOT authorizedProjectRoots enforcement', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1130-r2-p2-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const wsRoot = path.join(tempRoot, 'workspace')
  const outsideDir = path.join(tempRoot, 'outside')
  fs.mkdirSync(wsRoot, { recursive: true })
  fs.mkdirSync(outsideDir, { recursive: true })

  // P2-01: direct invokeProviderModel error payload scrubs embedded secrets
  const synthKey = makeSyntheticFalKey()
  const synthSk = ['sk', 'leak', 'test', '998877'].join('-')
  const rt = createUniversalProviderRuntime({
    getApiKey: () => synthKey,
    authorizedProjectRoots: [wsRoot],
    getProjectDir: () => wsRoot,
    getProjectAssetReferences: () => [
      { id: 'bad_asset', kind: 'character', name: 'Leak', referenceUris: [`/nonexistent/${synthKey}/${synthSk}`] }
    ]
  })
  const directErr = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/flux/dev',
    input: { prompt: 'hello' },
    projectDir: wsRoot,
    assetIds: ['bad_asset', `missing_${synthKey}`]
  })
  assert.equal(directErr.ok, false)
  assert.equal(directErr.statusCode, 400)
  const serialized = JSON.stringify(directErr)
  assert.equal(serialized.includes(synthKey), false, 'API key must be scrubbed from direct error body')
  assert.equal(serialized.includes(synthSk), false, 'sk-* secret must be scrubbed from direct error body')

  // P2-03: MCP server forwards OVS_WORKSPACE_ROOT as authorizedProjectRoots
  const client = startMcpClient({
    OVS_STATE_FILE: path.join(wsRoot, 'studio-state.json'),
    OVS_STATE_DIR: path.join(wsRoot, 'state'),
    OVS_WORKSPACE_ROOT: wsRoot
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1130-p203-test', version: '1.0.0' }
  })

  const outsideRes = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/flux/dev',
    input: { prompt: 'hello' },
    projectDir: outsideDir
  })
  assert.equal(outsideRes.isError, true)
  assert.equal(outsideRes.structuredContent.statusCode, 403)
  assert.equal(outsideRes.structuredContent.code, 'UNAUTHORIZED_LOCAL_PATH')
})
