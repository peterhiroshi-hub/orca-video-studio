// Item #1093 Slice B Plugin acceptance suite ($0.00 offline):
// 1. BO-313 zero-hardcoding loop on unknown modelId (`fal-ai/nextgen-2027-relit-mesh/v1`):
//    search -> get_schema (15m LRU) -> invalid input $0 local 400 SCHEMA_VALIDATION_FAILED ->
//    dryRunQuoteOnly $0 -> pricingUnknown mandatory NEEDS_APPROVAL even in full_auto ->
//    >$5 402 BUDGET_CAP_EXCEEDED -> valid bound approvalToken -> .glb 0x46546c67 magic verified download ->
//    SHA-256 cache reuse -> replay rejection -> invalid .glb magic rejection
// 2. SSRF 403 SSRF_HOST_BLOCKED, dangling symlink / out-of-root 403, secret scrubbing (dynamic .join tokens)
// 3. Real MCP stdio (`tools/list` === 39 tools, descriptions, loopback desktopBridgeUrl + local guardrails)
// 4. Provenance pinned to `7f239a5a4fc945343c9616d8fa38d28ed5e53ef7`, 10/10 chunks < 500 KiB, 0 B protected diff
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  assertComfyUiAuthorizedUrl,
  assertFalControlPlaneUrl,
  assertFalMediaDownloadUrl,
  assertFalPlatformApiUrl,
  assertLoopbackDesktopBridgeUrl,
  createUniversalProviderRuntime,
  isValidFalEndpointId,
  scrubProviderSecrets
} from './universal-providers-mcp-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(__dirname, 'mcp-server.mjs')
const VENDOR_DIR = path.join(__dirname, 'editor', 'vendor')
const PINNED_CORE_SHA = '7f239a5a4fc945343c9616d8fa38d28ed5e53ef7'
const CHUNK_LIMIT_500_KIB = 500 * 1024 // 512,000 B

function makeSyntheticFalKey() {
  return ['fal', 'test', 'synthetic', 'token', '9x4k'].join('_')
}

function makeSyntheticSkKey() {
  return ['sk', 'proj', 'synthetic', '9911'].join('-')
}

function makeValidGlbBytes(byteLength = 96) {
  const bytes = new Uint8Array(byteLength)
  const view = new DataView(bytes.buffer)
  view.setUint32(0, 0x46546c67, true) // "glTF" LE
  view.setUint32(4, 2, true)
  view.setUint32(8, byteLength, true)
  return bytes
}

function startMcpClient(extraEnv = {}) {
  const child = spawn(process.execPath, [SERVER_PATH], {
    env: {
      ...process.env,
      OVS_ENABLE_LIVE_BRIDGE: '0',
      ...extraEnv
    },
    stdio: ['pipe', 'pipe', 'pipe']
  })

  const pending = new Map()
  let stderrText = ''

  const rl = readline.createInterface({ input: child.stdout })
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
    const payload = { jsonrpc: '2.0', id, method, ...(params !== undefined ? { params } : {}) }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id)
        reject(new Error(`Timed out waiting for MCP response to ${method}. stderr: ${stderrText}`))
      }, 15_000)
      pending.set(id, {
        resolve: (msg) => {
          clearTimeout(timer)
          resolve(msg)
        }
      })
      child.stdin.write(`${JSON.stringify(payload)}\n`)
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

  return { request, callTool, close }
}

test('Item #1093 Slice B (1): BO-313 zero-hardcoding loop on unknown modelId, guardrails, .glb magic, and SHA-256 cache reuse', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1093-b-univ-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const unknownModelId = 'fal-ai/nextgen-2027-relit-mesh/v1'
  const syntheticKey = makeSyntheticFalKey()
  const projectDir = path.join(tempRoot, 'project')
  const outDir = path.join(projectDir, 'outputs')
  const allowedInputDir = path.join(projectDir, 'inputs')
  fs.mkdirSync(allowedInputDir, { recursive: true })
  const refImagePath = path.join(allowedInputDir, 'hero.png')
  fs.writeFileSync(refImagePath, new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1, 2, 3, 4]))

  let glbBytes = makeValidGlbBytes(96)
  let nowMs = 1_700_000_000_000
  let schemaCalls = 0
  let queueCalls = 0
  let currentUnitPrice = null
  let currentPricingUnit = null
  const submittedPayloads = []

  const transport = async (req) => {
    if (req.url.startsWith('https://api.fal.ai/v1/models?')) {
      const u = new URL(req.url)
      if (u.searchParams.get('endpoint_id') === unknownModelId && u.searchParams.get('expand') === 'openapi-3.0') {
        schemaCalls += 1
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: unknownModelId,
                metadata: { display_name: 'NextGen 2027 Relit Mesh', category: 'image-to-3d' },
                openapi: {
                  openapi: '3.0.3',
                  paths: {
                    [`/${unknownModelId}`]: {
                      post: {
                        requestBody: {
                          content: {
                            'application/json': {
                              schema: { $ref: '#/components/schemas/RelitMeshInput' }
                            }
                          }
                        }
                      }
                    }
                  },
                  components: {
                    schemas: {
                      RelitMeshInput: {
                        type: 'object',
                        required: ['prompt', 'image_url'],
                        additionalProperties: false,
                        properties: {
                          prompt: { type: 'string', minLength: 3 },
                          image_url: { type: 'string', format: 'uri' },
                          relight_ev: { type: 'number', minimum: -2, maximum: 2 },
                          quality: { type: 'string', enum: ['draft', 'cinema'] }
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
      return {
        status: 200,
        ok: true,
        bodyText: JSON.stringify({
          models: [
            {
              endpoint_id: unknownModelId,
              metadata: {
                display_name: 'NextGen 2027 Relit Mesh',
                category: 'image-to-3d',
                description: 'Dynamic 3D relight mesh generator'
              }
            }
          ],
          has_more: false
        })
      }
    }

    if (req.url.startsWith('https://api.fal.ai/v1/models/pricing')) {
      return {
        status: 200,
        ok: true,
        bodyText: JSON.stringify({
          prices: [
            {
              endpoint_id: unknownModelId,
              unit_price: currentUnitPrice,
              unit: currentPricingUnit,
              currency: 'USD'
            }
          ]
        })
      }
    }

    if (req.url === `https://queue.fal.run/${unknownModelId}` && req.method === 'POST') {
      queueCalls += 1
      submittedPayloads.push(JSON.parse(req.body ?? '{}'))
      return {
        status: 200,
        ok: true,
        bodyText: JSON.stringify({
          request_id: 'req_relit_001',
          status_url: `https://queue.fal.run/${unknownModelId}/requests/req_relit_001/status`,
          response_url: `https://queue.fal.run/${unknownModelId}/requests/req_relit_001`,
          cancel_url: `https://queue.fal.run/${unknownModelId}/requests/req_relit_001/cancel`
        })
      }
    }

    if (req.url.endsWith('/status')) {
      return { status: 200, ok: true, bodyText: JSON.stringify({ status: 'COMPLETED' }) }
    }
    if (req.url.endsWith('/requests/req_relit_001')) {
      return {
        status: 200,
        ok: true,
        bodyText: JSON.stringify({
          model_mesh: {
            url: 'https://v3.fal.media/files/nextgen/relit.glb',
            content_type: 'model/gltf-binary'
          }
        })
      }
    }
    if (req.url === 'https://v3.fal.media/files/nextgen/relit.glb') {
      return {
        status: 200,
        ok: true,
        headers: { 'content-type': 'model/gltf-binary' },
        bodyBytes: glbBytes
      }
    }
    return { status: 404, ok: false, bodyText: `Unexpected: ${req.url}` }
  }

  const runtime = createUniversalProviderRuntime({
    getApiKey: () => syntheticKey,
    transport,
    allowedInputRoots: [allowedInputDir],
    sleep: async () => {},
    now: () => nowMs
  })

  // 1. Dynamic search
  const found = await runtime.searchProviderModels({ providerId: 'fal', q: 'relit-mesh', modality: '3d' })
  assert.equal(found.source, 'live_provider_catalog')
  assert.equal(found.models.length, 1)
  assert.equal(found.models[0].modelId, unknownModelId)

  // 2. OpenAPI 3.0 schema fetch + 15m LRU cache hit
  const schema1 = await runtime.getProviderModelSchema({ providerId: 'fal', modelId: unknownModelId })
  assert.deepEqual(schema1.requiredFields, ['prompt', 'image_url'])
  assert.deepEqual(schema1.localFileFields, ['image_url'])
  assert.equal(schema1.pricingUnknown, true)
  assert.equal(schemaCalls, 1)

  const schema2 = await runtime.getProviderModelSchema({ providerId: 'fal', modelId: unknownModelId })
  assert.deepEqual(schema2, schema1)
  assert.equal(schemaCalls, 1)

  // Expire after 15m + 1ms
  nowMs += 15 * 60 * 1000 + 1
  await runtime.getProviderModelSchema({ providerId: 'fal', modelId: unknownModelId })
  assert.equal(schemaCalls, 2)

  // 3. $0.00 local Schema Preflight blocks invalid params with 0 queueCalls
  const badSchemaRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: { prompt: 'hi', relight_ev: 9, unknown_field: true },
    outputDir: outDir,
    projectDir
  })
  assert.equal(badSchemaRes.ok, false)
  assert.equal(badSchemaRes.statusCode, 400)
  assert.equal(badSchemaRes.code, 'SCHEMA_VALIDATION_FAILED')
  assert.ok(badSchemaRes.issues.length >= 3)
  assert.equal(queueCalls, 0)

  // 4. Dry-run quote returns estimate ($0.50 recommended ceiling) with 0 queueCalls
  const validInput = {
    prompt: 'Studio dramatic rim relight',
    image_url: refImagePath,
    relight_ev: 1.2,
    quality: 'cinema'
  }
  const quoteRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: validInput,
    outputDir: outDir,
    projectDir,
    dryRunQuoteOnly: true
  })
  assert.equal(quoteRes.ok, true)
  assert.equal(quoteRes.dryRunQuoteOnly, true)
  assert.equal(quoteRes.pricingUnknown, true)
  assert.equal(quoteRes.recommendedCeilingUsd, 0.5)
  assert.equal(queueCalls, 0)

  // 5. pricingUnknown MUST pause even in full_auto / autonomous mode!
  for (const mode of ['full_auto', 'autonomous', 'auto_execute', 'generate_without_asking']) {
    const pauseRes = await runtime.invokeProviderModel({
      providerId: 'fal',
      modelId: unknownModelId,
      input: validInput,
      outputDir: outDir,
      projectDir,
      permissionMode: mode
    })
    assert.equal(pauseRes.ok, false)
    assert.equal(pauseRes.statusCode, 402)
    assert.equal(pauseRes.code, 'NEEDS_APPROVAL')
    assert.equal(pauseRes.approvalRequest.pricingUnknown, true)
    assert.equal(pauseRes.approvalRequest.recommendedCeilingUsd, 0.5)
    assert.equal(pauseRes.needsMeCard.providerBudgetRequest.recommendedCeilingUsd, 0.5)
    assert.equal(queueCalls, 0)
  }

  // 6. Over-budget (>$5.00 project cap / >$1.50 run cap) returns 402 BUDGET_CAP_EXCEEDED with 0 queueCalls
  const overCapRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: validInput,
    outputDir: outDir,
    projectDir,
    maxBudgetCeilingUsd: 6.0
  })
  assert.equal(overCapRes.ok, false)
  assert.equal(overCapRes.statusCode, 402)
  assert.equal(overCapRes.code, 'BUDGET_CAP_EXCEEDED')
  assert.equal(queueCalls, 0)

  // 7. Mint bound approvalToken -> tamper fails -> valid invoke succeeds + verifies .glb magic + SHA-256 reuse
  const pause = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: validInput,
    outputDir: outDir,
    projectDir,
    projectId: 'proj_1093'
  })
  assert.equal(pause.code, 'NEEDS_APPROVAL')
  const boundToken = runtime.tokenManager.issueToken({
    projectId: 'proj_1093',
    providerId: 'fal',
    modelId: unknownModelId,
    inputSha256: pause.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5
  })

  // Tampered input fails closed without consuming or calling queue
  const tamperedRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: { ...validInput, prompt: 'Tampered prompt' },
    outputDir: outDir,
    projectDir,
    projectId: 'proj_1093',
    approvalToken: boundToken
  })
  assert.equal(tamperedRes.ok, false)
  assert.equal(tamperedRes.statusCode, 403)
  assert.equal(tamperedRes.code, 'APPROVAL_TOKEN_INVALID')
  assert.equal(queueCalls, 0)

  // Valid invoke succeeds, bridges local image_url to data URI, writes .glb atomically and verifies 0x46546c67 magic
  const okRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: validInput,
    expectedModality: '3d',
    outputDir: outDir,
    projectDir,
    projectId: 'proj_1093',
    approvalToken: boundToken,
    maxBudgetCeilingUsd: 0.5
  })
  assert.equal(okRes.ok, true)
  assert.equal(okRes.cacheHit, false)
  assert.equal(okRes.primaryAsset.kind, '3d_glb')
  assert.equal(okRes.primaryAsset.sizeBytes, 96)
  assert.match(okRes.primaryAsset.sha256, /^[0-9a-f]{64}$/)
  assert.equal(fs.existsSync(okRes.primaryAsset.localPath), true)
  assert.match(String(submittedPayloads[0]?.image_url), /^data:image\/png;base64,/)
  assert.equal(queueCalls, 1)

  // Repeat call hits SHA-256 asset cache ($0.00, queueCalls stays 1!)
  const cachedRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: validInput,
    outputDir: outDir,
    projectDir,
    projectId: 'proj_1093'
  })
  assert.equal(cachedRes.ok, true)
  assert.equal(cachedRes.cacheHit, true)
  assert.equal(cachedRes.actualCostUsd, 0)
  assert.equal(queueCalls, 1)

  // Replay of consumed token on fresh input fails closed
  const replayRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: { ...validInput, relight_ev: 0.5 },
    outputDir: outDir,
    projectDir,
    projectId: 'proj_1093',
    approvalToken: boundToken
  })
  assert.equal(replayRes.ok, false)
  assert.equal(replayRes.statusCode, 403)
  assert.equal(replayRes.code, 'APPROVAL_TOKEN_INVALID')
  assert.equal(queueCalls, 1)

  // Invalid .glb magic fails closed with 502 INVALID_GLB_ASSET
  glbBytes = new Uint8Array([0xde, 0xad, 0xbe, 0xef, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2])
  const freshInput = { ...validInput, relight_ev: -0.4 }
  const pauseBadGlb = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: freshInput,
    outputDir: outDir,
    projectDir,
    projectId: 'proj_1093'
  })
  const badGlbToken = runtime.tokenManager.issueToken({
    projectId: 'proj_1093',
    providerId: 'fal',
    modelId: unknownModelId,
    inputSha256: pauseBadGlb.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5
  })
  const badGlbRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: freshInput,
    expectedModality: '3d',
    outputDir: outDir,
    projectDir,
    projectId: 'proj_1093',
    approvalToken: badGlbToken,
    maxBudgetCeilingUsd: 0.5
  })
  assert.equal(badGlbRes.ok, false)
  assert.equal(badGlbRes.statusCode, 502)
  assert.equal(badGlbRes.code, 'INVALID_GLB_ASSET')

  // Known priced model exceeding run cap ($1.50) blocks with 402
  currentUnitPrice = 2.25
  currentPricingUnit = 'generation'
  nowMs += 16 * 60 * 1000
  const expensiveRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: { ...validInput, relight_ev: 0.1 },
    outputDir: outDir,
    projectDir
  })
  assert.equal(expensiveRes.ok, false)
  assert.equal(expensiveRes.statusCode, 402)
  assert.equal(expensiveRes.code, 'BUDGET_CAP_EXCEEDED')
})

test('Item #1093 Slice B (2): SSRF 403 guards, secret scrubbing, dangling symlinks, and out-of-root path blocking', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1093-b-sec-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const syntheticKey = makeSyntheticFalKey()
  const syntheticSk = makeSyntheticSkKey()

  // Strict SSRF allowlists
  assert.doesNotThrow(() =>
    assertFalPlatformApiUrl('https://api.fal.ai/v1/models?endpoint_id=fal-ai/flux/dev&expand=openapi-3.0')
  )
  assert.throws(
    () => assertFalPlatformApiUrl('https://api.fal.ai/v1/models?endpoint_id=fal-ai/flux/dev&expand=evil'),
    (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403
  )
  for (const badUrl of [
    'http://api.fal.ai/v1/models?limit=1',
    'https://api.fal.ai:8443/v1/models?limit=1',
    'https://127.0.0.1/v1/models?limit=1',
    'https://[::1]/v1/models?limit=1',
    'https://evil.example.com/v1/models?limit=1'
  ]) {
    assert.throws(
      () => assertFalPlatformApiUrl(badUrl),
      (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403
    )
  }
  assert.throws(
    () => assertFalControlPlaneUrl('https://evil.example.com/fal-ai/flux/dev'),
    (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403
  )
  assert.throws(
    () => assertFalMediaDownloadUrl('https://evil.example.com/mesh.glb'),
    (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403
  )
  assert.throws(
    () => assertComfyUiAuthorizedUrl('http://10.0.0.5:8188'),
    (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403
  )
  assert.throws(
    () => assertLoopbackDesktopBridgeUrl('https://evil.example.com'),
    (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403
  )

  assert.equal(isValidFalEndpointId('fal-ai/__proto__'), false)
  assert.equal(isValidFalEndpointId('fal-ai/constructor'), false)
  assert.equal(isValidFalEndpointId('fal-ai/prototype'), false)

  // 302 redirect on Platform API throws 403 SSRF_HOST_BLOCKED
  const redirectRuntime = createUniversalProviderRuntime({
    getApiKey: () => syntheticKey,
    transport: async () => ({
      status: 302,
      ok: false,
      headers: { location: 'https://evil.example.com/steal' },
      bodyText: `Authorization: Key ${syntheticKey}`
    })
  })
  await assert.rejects(
    () => redirectRuntime.getProviderModelSchema({ providerId: 'fal', modelId: 'fal-ai/flux/dev' }),
    (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403
  )

  // Secret scrubbing on dynamic synthetic tokens
  const scrubbed = scrubProviderSecrets(
    `fail Authorization: Key ${syntheticKey} and ${syntheticSk}`,
    [syntheticKey, syntheticSk]
  )
  assert.equal(scrubbed.includes(syntheticKey), false)
  assert.equal(scrubbed.includes(syntheticSk), false)
  assert.match(scrubbed, /\[REDACTED\]/)

  // Dangling symlink & out-of-root local media input fail closed with 0 queue calls
  const allowedDir = path.join(tempRoot, 'allowed')
  const outsideDir = path.join(tempRoot, 'outside')
  const outDir = path.join(allowedDir, 'out')
  fs.mkdirSync(allowedDir, { recursive: true })
  fs.mkdirSync(outsideDir, { recursive: true })
  const outsideFile = path.join(outsideDir, 'secret.png')
  fs.writeFileSync(outsideFile, new Uint8Array([1, 2, 3]))
  const danglingLink = path.join(allowedDir, 'dangling.png')
  fs.symlinkSync(path.join(outsideDir, 'does-not-exist.png'), danglingLink)

  let queueCalls = 0
  const localGuardRuntime = createUniversalProviderRuntime({
    getApiKey: () => syntheticKey,
    allowedInputRoots: [allowedDir],
    transport: async (req) => {
      if (req.url.includes('expand=openapi-3.0')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: 'fal-ai/i2v-test/v1',
                openapi: {
                  type: 'object',
                  required: ['image_url'],
                  properties: { image_url: { type: 'string', format: 'uri' } }
                }
              }
            ]
          })
        }
      }
      if (req.url.includes('/pricing')) {
        return { status: 200, ok: true, bodyText: JSON.stringify({ prices: [] }) }
      }
      queueCalls += 1
      return { status: 500, ok: false, bodyText: '' }
    }
  })

  await assert.rejects(
    () =>
      localGuardRuntime.invokeProviderModel({
        providerId: 'fal',
        modelId: 'fal-ai/i2v-test/v1',
        input: { image_url: danglingLink },
        outputDir: outDir,
        projectDir: allowedDir
      }),
    (err) => err.code === 'UNAUTHORIZED_LOCAL_PATH' && err.statusCode === 403
  )
  assert.equal(queueCalls, 0)

  await assert.rejects(
    () =>
      localGuardRuntime.invokeProviderModel({
        providerId: 'fal',
        modelId: 'fal-ai/i2v-test/v1',
        input: { image_url: outsideFile },
        outputDir: outDir,
        projectDir: allowedDir
      }),
    (err) => err.code === 'UNAUTHORIZED_LOCAL_PATH' && err.statusCode === 403
  )
  assert.equal(queueCalls, 0)
})

test('Item #1093 Slice B (3): MCP stdio exposes 39 tools and enforces universal provider guardrails', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1093-b-mcp-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const unknownModelId = 'fal-ai/nextgen-2027-relit-mesh/v1'
  let schemaHits = 0
  const server = http.createServer((req, res) => {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
    })
    req.on('end', () => {
      if (req.url === '/api/bridge/v1/universal-providers/search') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            models: [
              {
                providerId: 'fal',
                modelId: unknownModelId,
                displayName: 'NextGen 2027 Relit Mesh',
                modality: '3d',
                description: 'Dynamic 3D relight',
                unitPriceUsd: null,
                pricingUnit: null,
                source: 'live_provider_catalog'
              }
            ],
            nextCursor: null,
            hasMore: false,
            source: 'live_provider_catalog'
          })
        )
        return
      }
      if (req.url === '/api/bridge/v1/universal-providers/schema') {
        schemaHits += 1
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            providerId: 'fal',
            modelId: unknownModelId,
            inputJsonSchema: {
              type: 'object',
              required: ['prompt'],
              additionalProperties: false,
              properties: {
                prompt: { type: 'string', minLength: 3 },
                quality: { type: 'string', enum: ['draft', 'cinema'] }
              }
            },
            requiredFields: ['prompt'],
            localFileFields: [],
            unitPriceUsd: null,
            pricingUnit: null,
            pricingUnknown: true
          })
        )
        return
      }
      res.writeHead(404, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: false }))
    })
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => server.close(resolve)))
  const addr = server.address()
  const bridgeUrl = `http://127.0.0.1:${addr.port}`

  const client = startMcpClient({
    OVS_STATE_FILE: path.join(tempRoot, 'studio-state.json'),
    OVS_STATE_DIR: path.join(tempRoot, 'state')
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1093-mcp-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  const listRes = await client.request('tools/list', {})
  const tools = listRes.result.tools
  const toolNames = tools.map((tool) => tool.name)
  assert.equal(new Set(toolNames).size, 39)
  assert.ok(toolNames.includes('ovs_search_provider_models'))
  assert.ok(toolNames.includes('ovs_get_provider_model_schema'))
  assert.ok(toolNames.includes('ovs_invoke_provider_model'))

  const searchTool = tools.find((x) => x.name === 'ovs_search_provider_models')
  const schemaTool = tools.find((x) => x.name === 'ovs_get_provider_model_schema')
  assert.match(searchTool.description, /native/i)
  assert.match(schemaTool.description, /BEFORE calling any unfamiliar modelId|ALWAYS call ovs_get_provider_model_schema first/i)

  // Offline featured fallback
  const offlineSearch = await client.callTool('ovs_search_provider_models', { providerId: 'fal', modality: '3d' })
  assert.equal(offlineSearch.isError, false)
  assert.equal(offlineSearch.structuredContent.source, 'offline_featured_hint')

  // SSRF block on non-loopback desktopBridgeUrl
  const ssrfSearch = await client.callTool('ovs_search_provider_models', {
    providerId: 'fal',
    desktopBridgeUrl: 'https://evil.example.com'
  })
  assert.equal(ssrfSearch.isError, true)
  assert.equal(ssrfSearch.structuredContent.code, 'SSRF_HOST_BLOCKED')

  // Loopback desktopBridgeUrl search + schema (15m LRU cached)
  const liveSearch = await client.callTool('ovs_search_provider_models', {
    providerId: 'fal',
    q: 'relit',
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(liveSearch.isError, false)
  assert.equal(liveSearch.structuredContent.models[0].modelId, unknownModelId)

  const schemaCall1 = await client.callTool('ovs_get_provider_model_schema', {
    providerId: 'fal',
    modelId: unknownModelId,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(schemaCall1.isError, false)
  assert.deepEqual(schemaCall1.structuredContent.requiredFields, ['prompt'])
  assert.equal(schemaHits, 1)

  const schemaCall2 = await client.callTool('ovs_get_provider_model_schema', {
    providerId: 'fal',
    modelId: unknownModelId,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(schemaCall2.isError, false)
  assert.equal(schemaHits, 1)

  // Local $0.00 preflight 400 over MCP stdio
  const badInvoke = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: unknownModelId,
    input: { prompt: 'x', rogue: true },
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(badInvoke.isError, true)
  assert.equal(badInvoke.structuredContent.code, 'SCHEMA_VALIDATION_FAILED')

  // dryRunQuoteOnly over MCP stdio
  const quoteInvoke = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: unknownModelId,
    input: { prompt: 'Relight product hero mesh', quality: 'cinema' },
    dryRunQuoteOnly: true,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(quoteInvoke.isError, false)
  assert.equal(quoteInvoke.structuredContent.dryRunQuoteOnly, true)
  assert.equal(quoteInvoke.structuredContent.recommendedCeilingUsd, 0.5)

  // pricingUnknown mandatory pause even in full_auto over MCP stdio
  const pauseInvoke = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: unknownModelId,
    input: { prompt: 'Relight product hero mesh', quality: 'cinema' },
    permissionMode: 'full_auto',
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(pauseInvoke.isError, true)
  assert.equal(pauseInvoke.structuredContent.code, 'NEEDS_APPROVAL')
  assert.equal(pauseInvoke.structuredContent.approvalRequest.recommendedCeilingUsd, 0.5)

  // Over-budget >$5.00 returns 402 BUDGET_CAP_EXCEEDED over MCP stdio
  const overBudgetInvoke = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: unknownModelId,
    input: { prompt: 'Relight product hero mesh', quality: 'cinema' },
    maxBudgetCeilingUsd: 6.0,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(overBudgetInvoke.isError, true)
  assert.equal(overBudgetInvoke.structuredContent.code, 'BUDGET_CAP_EXCEEDED')
})

test('Item #1093 Slice B (4): provenance pins 7f239a5a4fc945343c9616d8fa38d28ed5e53ef7, 10/10 chunks < 500 KiB, and 0 B protected diff', () => {
  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceRepo, 'IcestoneTech/video-studio-core')
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)

  const actualFiles = fs.readdirSync(VENDOR_DIR).sort()
  const expectedFiles = [...provenance.files.map((e) => e.file), 'provenance.json'].sort()
  assert.deepEqual(actualFiles, expectedFiles)

  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes, `${file} byte count mismatch`)
    assert.ok(buf.length < CHUNK_LIMIT_500_KIB, `${file} (${buf.length} B) must be < 500 KiB (${CHUNK_LIMIT_500_KIB} B)`)
    assert.ok(buf.length < 524_288, `${file} (${buf.length} B) must be < 524,288 B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }

  const coreSrc = fs.readFileSync(path.join(__dirname, 'universal-providers-mcp-core.mjs'), 'utf8')
  const imports = [...coreSrc.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)].map((m) => m[1])
  assert.ok(imports.length > 0)
  for (const spec of imports) {
    assert.ok(spec.startsWith('node:'), `universal-providers-mcp-core.mjs must use node:* built-ins only, got "${spec}"`)
  }

  const protectedHashes = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
    'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a'
  }
  for (const [relPath, expectedHash] of Object.entries(protectedHashes)) {
    const actualHash = createHash('sha256').update(fs.readFileSync(path.join(REPO_ROOT, relPath))).digest('hex')
    assert.equal(actualHash, expectedHash, `${relPath} must stay 0 B diff`)
  }
})
