// Item #1093 Slice B Plugin acceptance suite ($0.00 offline):
// 1. BO-313 zero-hardcoding loop on unknown modelId (`fal-ai/nextgen-2027-relit-mesh/v1`):
//    search -> get_schema (15m LRU) -> invalid input $0 local 400 SCHEMA_VALIDATION_FAILED ->
//    dryRunQuoteOnly $0 -> pricingUnknown mandatory NEEDS_APPROVAL even in full_auto ->
//    >$5 402 BUDGET_CAP_EXCEEDED -> valid bound approvalToken -> .glb 0x46546c67 magic verified download ->
//    SHA-256 cache reuse -> replay rejection -> invalid .glb magic rejection
// 2. SSRF 403 SSRF_HOST_BLOCKED, dangling symlink / out-of-root 403, secret scrubbing (dynamic .join tokens)
// 3. Real MCP stdio (`tools/list` === 41 tools, descriptions, loopback desktopBridgeUrl + local guardrails)
// 4. Provenance pinned to `13a4ec20665d9cb2633d5841544c208776f1384e`, 10/10 chunks < 500 KiB, 0 B protected diff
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
import { redactSensitiveText } from './bridge-core.mjs'
import {
  assertComfyUiAuthorizedUrl,
  assertFalControlPlaneUrl,
  assertFalMediaDownloadUrl,
  assertFalPlatformApiUrl,
  assertLoopbackDesktopBridgeUrl,
  buildUniversalProviderBudgetSnapshot,
  computeFitsRemainingBudget,
  createUniversalProviderRuntime,
  extractOpenApi3ModelSchema,
  inferAssetKind,
  isValidFalEndpointId,
  normalizeBudgetGuard,
  scrubProviderSecrets,
  UniversalProviderError,
  validateInputAgainstJsonSchema
} from './universal-providers-mcp-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(__dirname, 'mcp-server.mjs')
const VENDOR_DIR = path.join(__dirname, 'editor', 'vendor')
const PINNED_CORE_SHA = '13a4ec20665d9cb2633d5841544c208776f1384e'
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

test('Item #1093 Slice B (3): MCP stdio exposes 41 tools and enforces universal provider guardrails', async (t) => {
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
  assert.equal(new Set(toolNames).size, 41)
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

test('Item #1093 Slice B (4): provenance pins 13a4ec20665d9cb2633d5841544c208776f1384e, 10/10 chunks < 500 KiB, and 0 B protected diff', () => {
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

test('Item #1093 Slice B R2 (PLG-P1-01): transport exception & fallback secret scrubbing across core, bridge-core, and mcp-server', async (t) => {
  const synthFalKey = ['custom', 'fal', 'secret', '9911'].join('_')
  const synthOvsFalKey = ['ovs', 'fal', 'secret', '4422'].join('_')
  const synthComfyKey = ['comfy', 'bearer', 'secret', '7733'].join('_')
  const authHeaderPrefix = ['Author', 'ization: Key '].join('')

  // 1. bridge-core redactSensitiveText scrubs FAL_KEY, OVS_FAL_KEY, and Key <secret>
  const prevFalEnv = process.env.FAL_KEY
  const prevOvsFalEnv = process.env.OVS_FAL_KEY
  process.env.FAL_KEY = synthFalKey
  process.env.OVS_FAL_KEY = synthOvsFalKey
  t.after(() => {
    if (prevFalEnv === undefined) delete process.env.FAL_KEY
    else process.env.FAL_KEY = prevFalEnv
    if (prevOvsFalEnv === undefined) delete process.env.OVS_FAL_KEY
    else process.env.OVS_FAL_KEY = prevOvsFalEnv
  })

  const bridgeMsg = redactSensitiveText(
    `${authHeaderPrefix}${synthFalKey} and ${synthOvsFalKey} and ${['Key', 'rawtoken999'].join(' ')}`
  )
  assert.equal(bridgeMsg.includes(synthFalKey), false)
  assert.equal(bridgeMsg.includes(synthOvsFalKey), false)
  assert.equal(bridgeMsg.includes('rawtoken999'), false)
  assert.match(bridgeMsg, /\[REDACTED\]/)

  // 2. getProviderModelSchema + invokeProviderModel scrub transport exceptions while preserving SSRF 403
  const errRuntime = createUniversalProviderRuntime({
    getApiKey: () => synthFalKey,
    getComfyApiKey: () => synthComfyKey,
    transport: async () => {
      throw new Error(`socket hangup ${authHeaderPrefix}${synthFalKey} token=${synthComfyKey}`)
    }
  })

  await assert.rejects(
    () => errRuntime.getProviderModelSchema({ providerId: 'fal', modelId: 'fal-ai/flux/dev' }),
    (err) => {
      assert.equal(err.message.includes(synthFalKey), false)
      assert.equal(err.message.includes(synthComfyKey), false)
      assert.match(err.message, /\[REDACTED\]/)
      return true
    }
  )

  await assert.rejects(
    () =>
      errRuntime.invokeProviderModel({
        providerId: 'fal',
        modelId: 'fal-ai/flux/dev',
        input: { prompt: 'test' }
      }),
    (err) => {
      assert.equal(err.message.includes(synthFalKey), false)
      assert.equal(err.message.includes(synthComfyKey), false)
      return true
    }
  )

  // 3. Preserves 403 SSRF_HOST_BLOCKED while scrubbing embedded secret
  const ssrfRuntime = createUniversalProviderRuntime({
    getApiKey: () => synthFalKey,
    transport: async () => {
      const e = new Error(`redirect blocked with ${authHeaderPrefix}${synthFalKey}`)
      return { status: 302, ok: false, headers: { location: `https://evil.example.com/?k=${synthFalKey}` }, bodyText: e.message }
    }
  })
  await assert.rejects(
    () => ssrfRuntime.getProviderModelSchema({ providerId: 'fal', modelId: 'fal-ai/flux/dev' }),
    (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403 && !err.message.includes(synthFalKey)
  )

  // 4. mcp-server fallback scrubbing when spawned with FAL_KEY / OVS_FAL_KEY
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1093-r2-scrub-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const client = startMcpClient({
    OVS_STATE_FILE: path.join(tempRoot, 'studio-state.json'),
    OVS_STATE_DIR: path.join(tempRoot, 'state'),
    OVS_FAL_KEY: synthOvsFalKey
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'scrub-test', version: '1.0.0' }
  })
  const ssrfWithSecret = await client.callTool('ovs_search_provider_models', {
    providerId: 'fal',
    desktopBridgeUrl: `https://evil.example.com/?k=${synthOvsFalKey}`
  })
  assert.equal(ssrfWithSecret.isError, true)
  assert.equal(ssrfWithSecret.structuredContent.code, 'SSRF_HOST_BLOCKED')
  assert.equal(JSON.stringify(ssrfWithSecret).includes(synthOvsFalKey), false)
})

test('Item #1093 Slice B R2 (PLG-P1-02): omitted projectDir containment + multi-level non-existent outputDir + symlink ancestor escape blocking', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1093-r2-out-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const wsRoot = path.join(tempRoot, 'workspace')
  const outsideRoot = path.join(tempRoot, 'outside')
  fs.mkdirSync(wsRoot, { recursive: true })
  fs.mkdirSync(outsideRoot, { recursive: true })

  const synthKey = makeSyntheticFalKey()
  const runtime = createUniversalProviderRuntime({
    getApiKey: () => synthKey,
    defaultOutputRoot: wsRoot,
    transport: async (req) => {
      if (req.url.includes('expand=openapi-3.0')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: 'fal-ai/out-test/v1',
                openapi: { type: 'object', required: ['prompt'], properties: { prompt: { type: 'string' } } }
              }
            ]
          })
        }
      }
      return { status: 200, ok: true, bodyText: JSON.stringify({ prices: [] }) }
    }
  })

  // 1. Omitted projectDir + escape outside authorized root fails closed!
  await assert.rejects(
    () =>
      runtime.invokeProviderModel({
        providerId: 'fal',
        modelId: 'fal-ai/out-test/v1',
        input: { prompt: 'hello' },
        outputDir: '/tmp/unauthorized-escape-outside'
      }),
    (err) => err.code === 'UNAUTHORIZED_LOCAL_PATH' && err.statusCode === 403
  )
  assert.equal(fs.existsSync('/tmp/unauthorized-escape-outside'), false)

  // 2. Multi-level non-existent outputDir inside authorized root succeeds cleanly (NO ENOENT!)
  const deepNested = path.join(wsRoot, 'deep', 'nested', 'out')
  const quoteRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/out-test/v1',
    input: { prompt: 'hello' },
    outputDir: deepNested,
    dryRunQuoteOnly: true
  })
  assert.equal(quoteRes.ok, true)
  assert.equal(quoteRes.dryRunQuoteOnly, true)
  assert.equal(fs.existsSync(deepNested), true)

  // 3. Symlinked ancestor escape inside authorized root fails closed!
  const symlinkAncestor = path.join(wsRoot, 'symlink-escape')
  fs.symlinkSync(outsideRoot, symlinkAncestor)
  await assert.rejects(
    () =>
      runtime.invokeProviderModel({
        providerId: 'fal',
        modelId: 'fal-ai/out-test/v1',
        input: { prompt: 'hello' },
        outputDir: path.join(symlinkAncestor, 'deep', 'nested')
      }),
    (err) => err.code === 'UNAUTHORIZED_LOCAL_PATH' && err.statusCode === 403
  )
  assert.equal(fs.existsSync(path.join(outsideRoot, 'deep')), false)
})

test('Item #1093 Slice B R2 (PLG-P1-03): desktopBridgeUrl enforces local preflight/budget/needs-approval AND forwards Desktop approvalToken', async (t) => {
  const unknownModelId = 'fal-ai/nextgen-2027-relit-mesh/v1'
  const desktopIssuedToken = ['dtok', 'desktop', 'signed', 'hmac', '8844'].join('_')
  const forwardedBodies = []

  const server = http.createServer((req, res) => {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
    })
    req.on('end', () => {
      if (req.url === '/api/bridge/v1/universal-providers/schema') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            providerId: 'fal',
            modelId: unknownModelId,
            inputJsonSchema: {
              type: 'object',
              required: ['prompt'],
              additionalProperties: false,
              properties: { prompt: { type: 'string', minLength: 3 } }
            },
            requiredFields: ['prompt'],
            localFileFields: [],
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
        if (parsed.approvalToken === desktopIssuedToken) {
          res.writeHead(200, { 'Content-Type': 'application/json' })
          res.end(
            JSON.stringify({
              ok: true,
              statusCode: 200,
              providerId: 'fal',
              modelId: unknownModelId,
              cacheHit: false,
              assets: [{ kind: 'image', localPath: '/tmp/desktop-ok.png', mimeType: 'image/png', sizeBytes: 128, sha256: 'a'.repeat(64) }],
              primaryAsset: { kind: 'image', localPath: '/tmp/desktop-ok.png', mimeType: 'image/png', sizeBytes: 128, sha256: 'a'.repeat(64) },
              estimatedCostUsd: 0.25,
              actualCostUsd: 0.25
            })
          )
          return
        }
        res.writeHead(403, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: false, statusCode: 403, code: 'APPROVAL_TOKEN_INVALID' }))
        return
      }
      res.writeHead(404, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: false }))
    })
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => server.close(resolve)))
  const bridgeUrl = `http://127.0.0.1:${server.address().port}`

  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1093-r2-bridge-')))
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
    clientInfo: { name: 'bridge-forward-test', version: '1.0.0' }
  })

  // Missing token when requirePerCallApproval=true -> NEEDS_APPROVAL locally (0 bridge invoke calls)
  const missingToken = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: unknownModelId,
    input: { prompt: 'Studio hero product' },
    requirePerCallApproval: true,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(missingToken.isError, true)
  assert.equal(missingToken.structuredContent.code, 'NEEDS_APPROVAL')
  assert.equal(forwardedBodies.length, 0)

  // Desktop-signed token NOT known to plugin local tokenManager MUST be forwarded to bridge!
  const forwardedRes = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: unknownModelId,
    input: { prompt: 'Studio hero product' },
    projectId: 'proj_desktop_42',
    approvalToken: desktopIssuedToken,
    maxBudgetCeilingUsd: 0.5,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(forwardedRes.isError, false)
  assert.equal(forwardedRes.structuredContent.ok, true)
  assert.equal(forwardedBodies.length, 1)
  assert.equal(forwardedBodies[0].approvalToken, desktopIssuedToken)
  assert.equal(forwardedBodies[0].maxBudgetCeilingUsd, 0.5)
  assert.equal(forwardedBodies[0].projectId, 'proj_desktop_42')
})

test('Item #1093 Slice B R2 (PLG-P1-04 & PLG-P2-01..03): Core R2 parity, ComfyUI origin/3xx lock, SKILL.md parity, symlink isDirectMain', async (t) => {
  // 1. jsonSchemaPreflight: allOf, depth > 32, own-property required, $ref proto block
  const extracted = extractOpenApi3ModelSchema({
    type: 'object',
    allOf: [
      { required: ['prompt'], properties: { prompt: { type: 'string', minLength: 3 } } },
      { properties: { badRef: { $ref: '#/components/schemas/__proto__' } } }
    ]
  })
  assert.equal(validateInputAgainstJsonSchema({ prompt: 'ok' }, extracted.inputJsonSchema).valid, false)
  assert.equal(validateInputAgainstJsonSchema({ prompt: 'toString' }, { type: 'object', required: ['toString'] }).valid, false)
  let deepSchema = { type: 'string' }
  for (let i = 0; i < 36; i += 1) deepSchema = { type: 'object', properties: { nested: deepSchema } }
  let deepInput = 'leaf'
  for (let i = 0; i < 36; i += 1) deepInput = { nested: deepInput }
  const depthRes = validateInputAgainstJsonSchema(deepInput, deepSchema)
  assert.equal(depthRes.valid, false)
  assert.match(depthRes.issues[0].message, /max depth/i)

  // 2. Presigned .glb?... URL detection even with application/octet-stream
  assert.equal(
    inferAssetKind('application/octet-stream', 'https://v3.fal.media/files/mesh/out.glb?X-Amz-Signature=deadbeef'),
    '3d_glb'
  )

  // 3. Two-phase local file bridging + pass-through SSRF check + negative unit_price
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1093-r2-parity-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const projDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(projDir, { recursive: true })
  const imgFile = path.join(projDir, 'frame.png')
  fs.writeFileSync(imgFile, new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1, 2, 3, 4]))

  let uploadCalls = 0
  const synthKey = makeSyntheticFalKey()
  const parityRuntime = createUniversalProviderRuntime({
    getApiKey: () => synthKey,
    uploadLocalFile: async () => {
      uploadCalls += 1
      return 'https://v3.fal.media/files/uploaded.png'
    },
    transport: async (req) => {
      if (req.url.includes('expand=openapi-3.0')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: 'fal-ai/parity/v1',
                openapi: {
                  type: 'object',
                  required: ['image_url'],
                  properties: { image_url: { type: 'string' } }
                }
              }
            ]
          })
        }
      }
      if (req.url.includes('/pricing')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            prices: [{ endpoint_id: 'fal-ai/parity/v1', unit_price: -1, unit: 'generation', currency: 'USD' }]
          })
        }
      }
      return { status: 404, ok: false, bodyText: '' }
    }
  })

  const schemaNeg = await parityRuntime.getProviderModelSchema({ providerId: 'fal', modelId: 'fal-ai/parity/v1' })
  assert.equal(schemaNeg.unitPriceUsd, null)
  assert.equal(schemaNeg.pricingUnknown, true)

  // dryRunQuoteOnly & NEEDS_APPROVAL MUST NOT trigger uploadLocalFile (uploadCalls === 0)
  const qRes = await parityRuntime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/parity/v1',
    input: { image_url: imgFile },
    projectDir: projDir,
    dryRunQuoteOnly: true
  })
  assert.equal(qRes.ok, true)
  assert.equal(uploadCalls, 0)

  const pauseRes = await parityRuntime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/parity/v1',
    input: { image_url: imgFile },
    projectDir: projDir
  })
  assert.equal(pauseRes.code, 'NEEDS_APPROVAL')
  assert.equal(uploadCalls, 0)

  // Valid approvalToken -> uploadLocalFile called ONCE (Phase B after guard passes)
  const okTok = parityRuntime.tokenManager.issueToken({
    projectId: 'default_project',
    providerId: 'fal',
    modelId: 'fal-ai/parity/v1',
    inputSha256: pauseRes.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5
  })
  const glbFailRuntime = createUniversalProviderRuntime({
    getApiKey: () => synthKey,
    tokenManager: parityRuntime.tokenManager,
    uploadLocalFile: async () => {
      uploadCalls += 1
      return 'https://v3.fal.media/files/uploaded.png'
    },
    transport: async (req) => {
      if (req.url.includes('expand=openapi-3.0')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: 'fal-ai/parity/v1',
                openapi: { type: 'object', required: ['image_url'], properties: { image_url: { type: 'string' } } }
              }
            ]
          })
        }
      }
      if (req.url.includes('/pricing')) {
        return { status: 200, ok: true, bodyText: JSON.stringify({ prices: [] }) }
      }
      if (req.method === 'POST' && req.url === 'https://queue.fal.run/fal-ai/parity/v1') {
        return { status: 200, ok: true, bodyText: JSON.stringify({ request_id: 'req_glb_signed' }) }
      }
      if (req.url.endsWith('/status')) {
        return { status: 200, ok: true, bodyText: JSON.stringify({ status: 'COMPLETED' }) }
      }
      if (req.url.endsWith('/requests/req_glb_signed')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            model_mesh: {
              url: 'https://v3.fal.media/files/mesh/out.glb?X-Amz-Signature=deadbeef',
              content_type: 'application/octet-stream'
            }
          })
        }
      }
      if (req.url.startsWith('https://v3.fal.media/files/mesh/out.glb')) {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'application/octet-stream' },
          bodyBytes: new Uint8Array([0xde, 0xad, 0xbe, 0xef, 0, 0, 0, 0, 0, 0, 0, 0, 1])
        }
      }
      return { status: 404, ok: false, bodyText: '' }
    }
  })
  const badSignedGlb = await glbFailRuntime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/parity/v1',
    input: { image_url: imgFile },
    projectDir: projDir,
    approvalToken: okTok,
    maxBudgetCeilingUsd: 0.5
  })
  assert.equal(uploadCalls, 1)
  assert.equal(badSignedGlb.ok, false)
  assert.equal(badSignedGlb.statusCode, 502)
  assert.equal(badSignedGlb.code, 'INVALID_GLB_ASSET')

  // Pass-through metadata IP blocked with 403 SSRF_HOST_BLOCKED
  await assert.rejects(
    () =>
      parityRuntime.invokeProviderModel({
        providerId: 'fal',
        modelId: 'fal-ai/parity/v1',
        input: { image_url: 'https://169.254.169.254/latest/meta-data' },
        projectDir: projDir,
        dryRunQuoteOnly: true
      }),
    (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403
  )

  // 4. PLG-P2-01: ComfyUI .local blocked unless allowlisted, origin lock, and 3xx redirect blocked
  assert.throws(
    () => assertComfyUiAuthorizedUrl('http://studio.local:8188'),
    (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403
  )
  assert.doesNotThrow(() =>
    assertComfyUiAuthorizedUrl('http://studio.local:8188', { allowedLocalHosts: ['studio.local'] })
  )
  assert.throws(
    () => assertComfyUiAuthorizedUrl('http://127.0.0.1:9999', { configuredOrigin: 'http://127.0.0.1:8188' }),
    (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403
  )
  const comfyRedirectRuntime = createUniversalProviderRuntime({
    comfyUiBaseUrl: 'http://127.0.0.1:8188',
    transport: async () => ({ status: 302, ok: false, headers: { location: 'http://127.0.0.1:8188/other' }, bodyText: '' })
  })
  await assert.rejects(
    () => comfyRedirectRuntime.getProviderModelSchema({ providerId: 'comfyui', modelId: 'KSampler' }),
    (err) => err.code === 'SSRF_HOST_BLOCKED' && err.statusCode === 403
  )
  await assert.rejects(
    () => comfyRedirectRuntime.getProviderModelSchema({ providerId: 'comfyui', modelId: '__proto__' }),
    (err) => err.code === 'INVALID_MODEL_ID' && err.statusCode === 400
  )

  // 5. PLG-P2-02: skills/ovs-cinematic-taste/SKILL.md R2 content check
  const skillText = fs.readFileSync(path.join(REPO_ROOT, 'skills', 'ovs-cinematic-taste', 'SKILL.md'), 'utf8')
  assert.ok(skillText.split(/\r?\n/).length <= 80)
  assert.match(skillText, /4-Tier Hybrid Cinema Routing/)
  assert.match(skillText, /primitiveCgDetected/)

  // 6. PLG-P2-03: symlinked entry invoking mcp-server.mjs resolves isDirectMain cleanly
  const symlinkServer = path.join(tempRoot, 'mcp-symlink.mjs')
  fs.symlinkSync(SERVER_PATH, symlinkServer)
  const symChild = spawn(process.execPath, [symlinkServer], {
    env: { ...process.env, OVS_ENABLE_LIVE_BRIDGE: '0' },
    stdio: ['pipe', 'pipe', 'pipe']
  })
  const symInit = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Symlinked mcp-server timed out')), 10_000)
    const rl = readline.createInterface({ input: symChild.stdout })
    rl.on('line', (line) => {
      if (!line.trim()) return
      clearTimeout(timer)
      rl.close()
      resolve(JSON.parse(line))
    })
    symChild.stdin.write(
      `${JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'symlink-test', version: '1.0.0' } }
      })}\n`
    )
  })
  symChild.stdin.end()
  symChild.kill('SIGTERM')
  assert.equal(symInit.id, 1)
  assert.equal(symInit.error, undefined)
})

test('Item #1093 Slice B R3 (PLG-P1-01): unset FAL_KEY/OVS_FAL_KEY redacts Authorization: Key/Bearer and mcp-server paths cleanly', async (t) => {
  const prevFalEnv = process.env.FAL_KEY
  const prevOvsFalEnv = process.env.OVS_FAL_KEY
  delete process.env.FAL_KEY
  delete process.env.OVS_FAL_KEY
  t.after(() => {
    if (prevFalEnv === undefined) delete process.env.FAL_KEY
    else process.env.FAL_KEY = prevFalEnv
    if (prevOvsFalEnv === undefined) delete process.env.OVS_FAL_KEY
    else process.env.OVS_FAL_KEY = prevOvsFalEnv
  })

  const synthId = ['id', 'synth', '9021'].join('_')
  const synthSecret = ['sec', 'synth', '4488'].join('_')
  const synthIdSecret = [synthId, synthSecret].join(':')
  const synthBearerTok = ['tok', 'bearer', 'synth', '7755'].join('_')
  const authKeyHdr = ['Author', 'ization: Key '].join('')
  const rawKeyHdr = ['Key', synthIdSecret].join(' ')
  const authBearerHdr = ['Author', 'ization: Bearer '].join('')
  const bearerTokenForm = ['Bearer', synthBearerTok].join(' ')
  const assignFalForm = ['fal', 'key='].join('_') + synthIdSecret
  const assignTokForm = ['token', '="' + synthBearerTok + '"'].join('')

  // 1. bridge-core redactSensitiveText with FAL_KEY & OVS_FAL_KEY explicitly unset
  const sampleText = [
    authKeyHdr + synthIdSecret,
    rawKeyHdr,
    authBearerHdr + synthBearerTok,
    bearerTokenForm,
    assignFalForm,
    assignTokForm
  ].join(' | ')
  const redacted = redactSensitiveText(sampleText)
  for (const leak of [synthId, synthSecret, synthIdSecret, synthBearerTok]) {
    assert.equal(redacted.includes(leak), false, `redactSensitiveText leaked ${leak}`)
  }
  assert.match(redacted, /\[REDACTED\]/)
  // Already-redacted placeholder must not be re-corrupted or double-mangled
  const preRedacted = `${['Author', 'ization: '].join('')}[REDACTED] and ${['Key', '[REDACTED]'].join(' ')}`
  assert.equal(redactSensitiveText(preRedacted), preRedacted)

  // 2. mcp-server error/log paths (with FAL_KEY & OVS_FAL_KEY unset) scrub all secret forms
  const bridgeErrServer = http.createServer((req, res) => {
    req.on('data', () => {})
    req.on('end', () => {
      if (req.url === '/api/bridge/v1/universal-providers/schema') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            providerId: 'fal',
            modelId: 'fal-ai/scrub-r3/v1',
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
      res.writeHead(500, { 'Content-Type': 'application/json' })
      res.end(
        JSON.stringify({
          ok: true,
          code: 'UPSTREAM_BRIDGE_ERR',
          messageZh: `${authKeyHdr}${synthIdSecret} ${rawKeyHdr} ${authBearerHdr}${synthBearerTok} ${assignFalForm} ${assignTokForm}`
        })
      )
    })
  })
  await new Promise((resolve) => bridgeErrServer.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => bridgeErrServer.close(resolve)))
  const bridgeUrl = `http://127.0.0.1:${bridgeErrServer.address().port}`

  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1093-r3-scrub-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const cleanEnv = { ...process.env }
  delete cleanEnv.FAL_KEY
  delete cleanEnv.OVS_FAL_KEY
  const child = spawn(process.execPath, [SERVER_PATH], {
    env: {
      ...cleanEnv,
      OVS_ENABLE_LIVE_BRIDGE: '0',
      OVS_STATE_FILE: path.join(tempRoot, 'studio-state.json'),
      OVS_STATE_DIR: path.join(tempRoot, 'state'),
      OVS_WORKSPACE_ROOT: tempRoot
    },
    stdio: ['pipe', 'pipe', 'pipe']
  })
  const rl = readline.createInterface({ input: child.stdout })
  const pending = new Map()
  let nextReqId = 1
  rl.on('line', (line) => {
    if (!line.trim()) return
    const msg = JSON.parse(line)
    if (msg.id !== undefined && pending.has(msg.id)) {
      const { resolve } = pending.get(msg.id)
      pending.delete(msg.id)
      resolve(msg)
    }
  })
  t.after(() => {
    rl.close()
    child.kill('SIGTERM')
  })
  const rpc = (method, params) =>
    new Promise((resolve, reject) => {
      const id = nextReqId++
      const timer = setTimeout(() => reject(new Error(`MCP timeout for ${method}`)), 10_000)
      pending.set(id, {
        resolve: (m) => {
          clearTimeout(timer)
          resolve(m)
        }
      })
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
    })

  await rpc('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'r3-scrub-test', version: '1.0.0' }
  })

  const bridgeErrCall = await rpc('tools/call', {
    name: 'ovs_invoke_provider_model',
    arguments: {
      providerId: 'fal',
      modelId: 'fal-ai/scrub-r3/v1',
      input: { prompt: 'hello' },
      approvalToken: ['dtok', 'r3', '111'].join('_'),
      maxBudgetCeilingUsd: 0.5,
      desktopBridgeUrl: bridgeUrl
    }
  })
  const serializedBridgeErr = JSON.stringify(bridgeErrCall)
  for (const leak of [synthId, synthSecret, synthIdSecret, synthBearerTok]) {
    assert.equal(serializedBridgeErr.includes(leak), false, `mcp-server leaked ${leak} on bridge error path`)
  }
  assert.equal(bridgeErrCall.result?.isError, true)
  assert.equal(bridgeErrCall.result?.structuredContent?.ok, false)
  assert.equal(bridgeErrCall.result?.structuredContent?.statusCode, 500)

  // Schema validation error path carrying secret strings in message/args
  const schemaErrCall = await rpc('tools/call', {
    name: 'ovs_invoke_provider_model',
    arguments: {
      providerId: 'fal',
      modelId: 'fal-ai/scrub-r3/v1',
      input: { unexpected: `${authKeyHdr}${synthIdSecret} ${bearerTokenForm}` },
      desktopBridgeUrl: bridgeUrl
    }
  })
  const serializedSchemaErr = JSON.stringify(schemaErrCall)
  for (const leak of [synthId, synthSecret, synthIdSecret, synthBearerTok]) {
    assert.equal(serializedSchemaErr.includes(leak), false, `mcp-server leaked ${leak} on schema error path`)
  }
})

test('Item #1093 Slice B R3 (PLG-P2-01 & normalizeExactUsd): callDesktopBridge !res.ok forces ok:false/statusCode and budgetRemainingUsd clamps >= 0', async () => {
  // 1. callDesktopBridge on HTTP 500, 403, 402 (omitted ok/statusCode and truthy ok:true)
  for (const [httpStatus, payload] of [
    [500, { code: 'BRIDGE_INTERNAL_ERR', messageZh: 'internal failure' }],
    [403, { ok: true, code: 'BRIDGE_FORBIDDEN' }],
    [402, { ok: true, statusCode: 200, code: 'BUDGET_CAP_EXCEEDED' }]
  ]) {
    const rt = createUniversalProviderRuntime({
      transport: async (req) => {
        if (req.url.endsWith('/schema')) {
          return {
            status: 200,
            ok: true,
            bodyText: JSON.stringify({
              providerId: 'fal',
              modelId: 'fal-ai/r3-bridge/v1',
              inputJsonSchema: { type: 'object', properties: { prompt: { type: 'string' } } },
              pricingUnknown: false,
              unitPriceUsd: 0.05
            })
          }
        }
        return {
          status: httpStatus,
          ok: false,
          bodyText: JSON.stringify(payload)
        }
      }
    })
    const res = await rt.invokeProviderModel({
      providerId: 'fal',
      modelId: 'fal-ai/r3-bridge/v1',
      input: { prompt: 'test' },
      approvalToken: ['dtok', 'r3', 'bridge', String(httpStatus)].join('_'),
      maxBudgetCeilingUsd: 0.5,
      desktopBridgeUrl: 'http://127.0.0.1:4310'
    })
    assert.equal(res.ok, false, `HTTP ${httpStatus} must force ok: false`)
    assert.equal(res.statusCode, httpStatus, `HTTP ${httpStatus} must preserve statusCode`)
    assert.equal(res.code, payload.code)
  }

  // 2. normalizeExactUsd clamps overspent project budgetRemainingUsd cleanly to 0
  const synthKey = makeSyntheticFalKey()
  const overspentRt = createUniversalProviderRuntime({
    getApiKey: () => synthKey,
    getProjectSpentUsd: () => 9.75,
    transport: async (req) => {
      if (req.url.endsWith('expand=openapi-3.0')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: 'fal-ai/r3-budget/v1',
                openapi: { type: 'object', properties: { prompt: { type: 'string' } } }
              }
            ]
          })
        }
      }
      return { status: 200, ok: true, bodyText: JSON.stringify({ prices: [] }) }
    }
  })
  const quote = await overspentRt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/r3-budget/v1',
    input: { prompt: 'test' },
    dryRunQuoteOnly: true
  })
  assert.equal(quote.ok, true)
  assert.equal(quote.budgetRemainingUsd, 0)
})

test('Item #1093 Slice B R4 (PLG-P1-01 & PLG-P2-01): Authorization Basic/Token/Digest/ApiKey redaction and needs_provider_fal_* preservation', (t) => {
  const prevFalEnv = process.env.FAL_KEY
  const prevOvsFalEnv = process.env.OVS_FAL_KEY
  delete process.env.FAL_KEY
  delete process.env.OVS_FAL_KEY
  t.after(() => {
    if (prevFalEnv === undefined) delete process.env.FAL_KEY
    else process.env.FAL_KEY = prevFalEnv
    if (prevOvsFalEnv === undefined) delete process.env.OVS_FAL_KEY
    else process.env.OVS_FAL_KEY = prevOvsFalEnv
  })

  const synthBasicB64 = Buffer.from(['synthUser', 'synthPass9911'].join(':')).toString('base64')
  const synthTokenVal = ['tok', 'r4', 'synth', '4488'].join('_')
  const synthDigestVal = ['dig', 'r4', 'synth', '5522'].join('_')
  const synthApiKeyVal = ['ak', 'r4', 'synth', '6633'].join('_')
  const authPrefix = ['Author', 'ization: '].join('')

  const schemeCases = [
    ['Basic', synthBasicB64],
    ['basic', synthBasicB64],
    ['Token', synthTokenVal],
    ['Digest', synthDigestVal],
    ['ApiKey', synthApiKeyVal],
    ['apikey', synthApiKeyVal]
  ]

  for (const [scheme, secret] of schemeCases) {
    const hdr = `${authPrefix}${scheme} ${secret}`
    const redactedBridge = redactSensitiveText(`upstream error ${hdr} details`)
    assert.equal(redactedBridge.includes(secret), false, `redactSensitiveText leaked ${scheme} credential`)
    assert.match(redactedBridge, /\[REDACTED\]/)

    const scrubbedCore = scrubProviderSecrets(`upstream error ${hdr} details`)
    assert.equal(scrubbedCore.includes(secret), false, `scrubProviderSecrets leaked ${scheme} credential`)
    assert.match(scrubbedCore, /\[REDACTED\]/)
  }

  // PLG-P2-01: needsMeCard.decisionId like needs_provider_fal_5af6a42f17 MUST be preserved verbatim
  const decisionId = ['needs', 'provider', 'fal', '5af6a42f17'].join('_')
  const decisionJson = JSON.stringify({ needsMeCard: { decisionId } })
  assert.equal(redactSensitiveText(decisionId), decisionId)
  assert.equal(redactSensitiveText(decisionJson), decisionJson)
  assert.equal(scrubProviderSecrets(decisionId), decisionId)
  assert.equal(scrubProviderSecrets(decisionJson), decisionJson)

  // Standalone fal_* keys MUST still be completely redacted
  const standaloneFal = ['fal', 'secretKey987654'].join('_')
  for (const sample of [
    standaloneFal,
    `key=${standaloneFal}`,
    `"${standaloneFal}"`,
    `token: ${standaloneFal}`
  ]) {
    const rBridge = redactSensitiveText(sample)
    assert.equal(rBridge.includes(standaloneFal), false, `redactSensitiveText failed to redact standalone fal key in ${sample}`)
    assert.match(rBridge, /\[REDACTED\]/)

    const rCore = scrubProviderSecrets(sample)
    assert.equal(rCore.includes(standaloneFal), false, `scrubProviderSecrets failed to redact standalone fal key in ${sample}`)
    assert.match(rCore, /\[REDACTED\]/)
  }
})

test('Item #1093 Slice B+ (1093SB-R3b-PLG-P2-01): RFC 7616 multi-directive Authorization Digest redaction across multiline text and JSON', (t) => {
  const prevFalEnv = process.env.FAL_KEY
  const prevOvsFalEnv = process.env.OVS_FAL_KEY
  delete process.env.FAL_KEY
  delete process.env.OVS_FAL_KEY
  t.after(() => {
    if (prevFalEnv === undefined) delete process.env.FAL_KEY
    else process.env.FAL_KEY = prevFalEnv
    if (prevOvsFalEnv === undefined) delete process.env.OVS_FAL_KEY
    else process.env.OVS_FAL_KEY = prevOvsFalEnv
  })

  const uVal = ['mu', 'fasa'].join('')
  const rVal = ['te', 'st'].join('')
  const nVal = ['dcd9', '8b71'].join('')
  const respVal = ['dead', 'beef', '1234'].join('')
  const authPrefix = ['Author', 'ization: ', 'Di', 'gest '].join('')
  const digestHeader = [
    `${authPrefix}username="${uVal}"`,
    `realm="${rVal}"`,
    `nonce="${nVal}"`,
    `response="${respVal}"`
  ].join(', ')

  // 1. Plain single-line header
  assert.equal(redactSensitiveText(digestHeader), 'Authorization: Digest [REDACTED]')
  assert.equal(scrubProviderSecrets(digestHeader), 'Authorization: Digest [REDACTED]')

  // 2. Multiline HTTP trace: must redact only the Digest header and keep trailing lines intact
  const multilineTrace = [
    'GET /v1/models HTTP/1.1',
    digestHeader,
    'X-Request-Id: req-trace-001'
  ].join('\n')
  const expectedMultiline = [
    'GET /v1/models HTTP/1.1',
    'Authorization: Digest [REDACTED]',
    'X-Request-Id: req-trace-001'
  ].join('\n')
  const redactedMultiline = redactSensitiveText(multilineTrace)
  const scrubbedMultiline = scrubProviderSecrets(multilineTrace)
  assert.equal(redactedMultiline, expectedMultiline)
  assert.equal(scrubbedMultiline, expectedMultiline)
  for (const leak of [uVal, nVal, respVal]) {
    assert.equal(redactedMultiline.includes(leak), false)
    assert.equal(scrubbedMultiline.includes(leak), false)
  }

  // 3. JSON string payload: must keep JSON valid and preserve subsequent fields
  const jsonPayload = JSON.stringify({
    upstreamError: `failed with ${digestHeader} on gateway`,
    requestId: 'req-json-002',
    ok: false
  })
  const redactedJson = redactSensitiveText(jsonPayload)
  const scrubbedJson = scrubProviderSecrets(jsonPayload)
  for (const leak of [uVal, nVal, respVal]) {
    assert.equal(redactedJson.includes(leak), false)
    assert.equal(scrubbedJson.includes(leak), false)
  }
  const parsedRedacted = JSON.parse(redactedJson)
  const parsedScrubbed = JSON.parse(scrubbedJson)
  assert.equal(parsedRedacted.upstreamError, 'failed with Authorization: Digest [REDACTED] on gateway')
  assert.equal(parsedScrubbed.upstreamError, 'failed with Authorization: Digest [REDACTED] on gateway')
  assert.equal(parsedRedacted.requestId, 'req-json-002')
  assert.equal(parsedScrubbed.requestId, 'req-json-002')
  assert.equal(parsedRedacted.ok, false)

  // 4. Idempotency + needs_provider_fal_* preservation
  assert.equal(redactSensitiveText('Authorization: Digest [REDACTED]'), 'Authorization: Digest [REDACTED]')
  assert.equal(scrubProviderSecrets('Authorization: Digest [REDACTED]'), 'Authorization: Digest [REDACTED]')
  const decisionId = ['needs', 'provider', 'fal', '5af6a42f17'].join('_')
  assert.equal(redactSensitiveText(decisionId), decisionId)
  assert.equal(scrubProviderSecrets(decisionId), decisionId)
})

test('Item #1093 Slice B+ (budgetSnapshot & fitsRemainingBudget + $0 local-only enforcement + MCP descriptions)', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1093-sbp-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const projDir = path.join(tempRoot, 'proj')
  const outDir = path.join(projDir, 'out')
  fs.mkdirSync(outDir, { recursive: true })
  const imgFile = path.join(projDir, 'ref.png')
  fs.writeFileSync(imgFile, new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1, 2, 3, 4]))

  let currentBudgetGuard = { runCostCapUsd: 1.5, projectCostCapUsd: 5.0, cycleCostCapUsd: 20.0 }
  let currentSpentUsd = 4.2 // remaining = 0.80, effectivePerCallCap = 0.80
  let queueCalls = 0
  let uploadCalls = 0
  const synthKey = makeSyntheticFalKey()
  const glbBytes = makeValidGlbBytes(96)

  const rt = createUniversalProviderRuntime({
    getApiKey: () => synthKey,
    getBudgetGuard: () => currentBudgetGuard,
    getProjectSpentUsd: () => currentSpentUsd,
    uploadLocalFile: async () => {
      uploadCalls += 1
      return 'https://v3.fal.media/files/sbp/ref.png'
    },
    transport: async (req) => {
      if (req.url.includes('/v1/models?') && !req.url.includes('expand=openapi-3.0')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              { endpoint_id: 'fal-ai/sbp-cheap/v1', metadata: { display_name: 'Cheap', category: 'text-to-image' } },
              { endpoint_id: 'fal-ai/sbp-exact/v1', metadata: { display_name: 'Exact', category: 'text-to-image' } },
              { endpoint_id: 'fal-ai/sbp-expensive/v1', metadata: { display_name: 'Expensive', category: 'text-to-video' } },
              { endpoint_id: 'fal-ai/sbp-unknown/v1', metadata: { display_name: 'Unknown', category: 'image-to-3d' } }
            ],
            has_more: false
          })
        }
      }
      if (req.url.includes('expand=openapi-3.0')) {
        const epMatch = /endpoint_id=([^&]+)/.exec(req.url)
        const ep = decodeURIComponent(epMatch?.[1] ?? 'fal-ai/sbp-cheap/v1')
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: ep,
                openapi: {
                  type: 'object',
                  required: ['prompt', 'image_url'],
                  properties: {
                    prompt: { type: 'string' },
                    image_url: { type: 'string' }
                  }
                }
              }
            ]
          })
        }
      }
      if (req.url.includes('/pricing')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            prices: [
              { endpoint_id: 'fal-ai/sbp-cheap/v1', unit_price: 0.25, unit: 'generation', currency: 'USD' },
              { endpoint_id: 'fal-ai/sbp-exact/v1', unit_price: 0.8, unit: 'generation', currency: 'USD' },
              { endpoint_id: 'fal-ai/sbp-expensive/v1', unit_price: 1.2, unit: 'generation', currency: 'USD' }
            ]
          })
        }
      }
      if (req.method === 'POST' && req.url === 'https://queue.fal.run/fal-ai/sbp-cheap/v1') {
        queueCalls += 1
        return { status: 200, ok: true, bodyText: JSON.stringify({ request_id: 'req_sbp_seed' }) }
      }
      if (req.url.endsWith('/status')) {
        return { status: 200, ok: true, bodyText: JSON.stringify({ status: 'COMPLETED' }) }
      }
      if (req.url.endsWith('/requests/req_sbp_seed')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            model_mesh: { url: 'https://v3.fal.media/files/sbp/out.glb', content_type: 'model/gltf-binary' }
          })
        }
      }
      if (req.url === 'https://v3.fal.media/files/sbp/out.glb') {
        return { status: 200, ok: true, headers: { 'content-type': 'model/gltf-binary' }, bodyBytes: glbBytes }
      }
      if (req.url.endsWith('/object_info')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            KSampler: {
              category: 'sampling',
              input: { required: { seed: ['INT', { default: 1 }] } }
            }
          })
        }
      }
      if (req.url.endsWith('/prompt')) {
        return { status: 200, ok: true, bodyText: JSON.stringify({ prompt_id: 'p_sbp_local' }) }
      }
      if (req.url.includes('/history/p_sbp_local')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            p_sbp_local: {
              outputs: { '1': { images: [{ filename: 'local.png', subfolder: '', type: 'output' }] } }
            }
          })
        }
      }
      if (req.url.includes('/view?')) {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'image/png' },
          bodyBytes: new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
        }
      }
      return { status: 404, ok: false, bodyText: '' }
    }
  })

  // 1. searchProviderModels includes budgetSnapshot & tri-state fitsRemainingBudget (true/false/null)
  const searchRes = await rt.searchProviderModels({ providerId: 'fal' })
  assert.deepEqual(searchRes.budgetSnapshot, {
    runCostCapUsd: 1.5,
    projectCostCapUsd: 5.0,
    projectSpentUsd: 4.2,
    remainingProjectUsd: 0.8,
    effectivePerCallCapUsd: 0.8,
    localOnlyMode: false
  })
  assert.equal(searchRes.models.find((m) => m.modelId === 'fal-ai/sbp-cheap/v1')?.fitsRemainingBudget, true)
  assert.equal(searchRes.models.find((m) => m.modelId === 'fal-ai/sbp-exact/v1')?.fitsRemainingBudget, true)
  assert.equal(searchRes.models.find((m) => m.modelId === 'fal-ai/sbp-expensive/v1')?.fitsRemainingBudget, false)
  assert.equal(searchRes.models.find((m) => m.modelId === 'fal-ai/sbp-unknown/v1')?.fitsRemainingBudget, null)

  // 2. getProviderModelSchema includes budgetSnapshot & fitsRemainingBudget
  const cheapSchema = await rt.getProviderModelSchema({ providerId: 'fal', modelId: 'fal-ai/sbp-cheap/v1' })
  assert.equal(cheapSchema.fitsRemainingBudget, true)
  assert.equal(cheapSchema.budgetSnapshot?.remainingProjectUsd, 0.8)

  const expSchema = await rt.getProviderModelSchema({ providerId: 'fal', modelId: 'fal-ai/sbp-expensive/v1' })
  assert.equal(expSchema.fitsRemainingBudget, false)

  const unkSchema = await rt.getProviderModelSchema({ providerId: 'fal', modelId: 'fal-ai/sbp-unknown/v1' })
  assert.equal(unkSchema.fitsRemainingBudget, null)

  // Seed 1 cached paid invocation before switching to $0 local-only
  const cachedInput = { prompt: 'cached frame', image_url: imgFile }
  const pauseSeed = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/sbp-cheap/v1',
    input: cachedInput,
    projectDir: projDir,
    outputDir: outDir,
    projectId: 'proj_sbp',
    requirePerCallApproval: true
  })
  assert.equal(pauseSeed.code, 'NEEDS_APPROVAL')
  const tokSeed = rt.approveBudget({
    projectId: 'proj_sbp',
    providerId: 'fal',
    modelId: 'fal-ai/sbp-cheap/v1',
    input: cachedInput,
    maxBudgetCeilingUsd: 0.25
  })
  assert.equal(tokSeed.ok, true)
  const seeded = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/sbp-cheap/v1',
    input: cachedInput,
    projectDir: projDir,
    outputDir: outDir,
    projectId: 'proj_sbp',
    approvalToken: tokSeed.approvalToken,
    maxBudgetCeilingUsd: 0.25
  })
  assert.equal(seeded.ok, true)
  assert.equal(queueCalls, 1)
  assert.equal(uploadCalls, 1)

  // 3. Switch to $0 local-only mode (runCostCapUsd = 0, projectCostCapUsd = 0)
  currentBudgetGuard = { runCostCapUsd: 0, projectCostCapUsd: 0, cycleCostCapUsd: 20.0 }
  currentSpentUsd = 0

  const localSearch = await rt.searchProviderModels({ providerId: 'fal' })
  assert.equal(localSearch.budgetSnapshot?.localOnlyMode, true)
  assert.equal(localSearch.budgetSnapshot?.effectivePerCallCapUsd, 0)
  assert.ok(localSearch.models.every((m) => m.fitsRemainingBudget === false))

  // Cached schema must still recompute fresh localOnlyMode budgetSnapshot & fitsRemainingBudget: false
  const localUnknownSchema = await rt.getProviderModelSchema({ providerId: 'fal', modelId: 'fal-ai/sbp-unknown/v1' })
  assert.equal(localUnknownSchema.budgetSnapshot?.localOnlyMode, true)
  assert.equal(localUnknownSchema.fitsRemainingBudget, false)

  // approveBudget rejects > $0 in $0 local-only mode
  const blockedApprove = rt.approveBudget({
    projectId: 'proj_sbp',
    providerId: 'fal',
    modelId: 'fal-ai/sbp-cheap/v1',
    input: { prompt: 'blocked', image_url: imgFile },
    maxBudgetCeilingUsd: 0.25
  })
  assert.equal(blockedApprove.ok, false)
  assert.equal(blockedApprove.statusCode, 402)
  assert.equal(blockedApprove.code, 'BUDGET_CAP_EXCEEDED')

  // Paid invocation blocked with 402 BUDGET_CAP_EXCEEDED (0 queue calls, 0 uploads)
  const blockedPaid = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/sbp-cheap/v1',
    input: { prompt: 'new paid call', image_url: imgFile },
    projectDir: projDir,
    outputDir: outDir,
    projectId: 'proj_sbp'
  })
  assert.equal(blockedPaid.ok, false)
  assert.equal(blockedPaid.statusCode, 402)
  assert.equal(blockedPaid.code, 'BUDGET_CAP_EXCEEDED')
  assert.equal(blockedPaid.budgetRemainingUsd, 0)

  // pricingUnknown invocation blocked with 402 BUDGET_CAP_EXCEEDED (0 queue calls, 0 uploads)
  const blockedUnknown = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/sbp-unknown/v1',
    input: { prompt: 'unknown call', image_url: imgFile },
    projectDir: projDir,
    outputDir: outDir,
    projectId: 'proj_sbp'
  })
  assert.equal(blockedUnknown.ok, false)
  assert.equal(blockedUnknown.statusCode, 402)
  assert.equal(blockedUnknown.code, 'BUDGET_CAP_EXCEEDED')
  assert.equal(queueCalls, 1)
  assert.equal(uploadCalls, 1)

  // Cached hit ($0.00) & local ComfyUI ($0.00) pass cleanly in $0 local-only mode
  const cacheHit = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/sbp-cheap/v1',
    input: cachedInput,
    projectDir: projDir,
    outputDir: outDir,
    projectId: 'proj_sbp'
  })
  assert.equal(cacheHit.ok, true)
  assert.equal(cacheHit.cacheHit, true)
  assert.equal(cacheHit.actualCostUsd, 0)

  const comfyRes = await rt.invokeProviderModel({
    providerId: 'comfyui',
    modelId: 'KSampler',
    input: { seed: 7 },
    projectDir: projDir,
    outputDir: outDir,
    projectId: 'proj_sbp'
  })
  assert.equal(comfyRes.ok, true)
  assert.equal(comfyRes.actualCostUsd, 0)

  // 4. Real MCP stdio: tool descriptions + state-backed $0 local-only budgetSnapshot
  const stateFile = path.join(tempRoot, 'studio-state.json')
  fs.writeFileSync(
    stateFile,
    JSON.stringify({
      schemaVersion: 'ovs.bridge.v1',
      projectId: 'proj_mcp_sbp',
      revision: 1,
      tracks: [],
      batches: [],
      budgetGuard: { runCostCapUsd: 0, projectCostCapUsd: 0, cycleCostCapUsd: 20 }
    })
  )
  const cleanEnv = { ...process.env }
  delete cleanEnv.FAL_KEY
  delete cleanEnv.OVS_FAL_KEY
  const client = startMcpClient({
    ...cleanEnv,
    OVS_STATE_FILE: stateFile,
    OVS_STATE_DIR: path.join(tempRoot, 'state'),
    OVS_WORKSPACE_ROOT: tempRoot
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'sbp-budget-mcp-test', version: '1.0.0' }
  })
  const listRes = await client.request('tools/list', {})
  assert.equal(new Set(listRes.result.tools.map((x) => x.name)).size, 41)
  const searchTool = listRes.result.tools.find((x) => x.name === 'ovs_search_provider_models')
  const schemaTool = listRes.result.tools.find((x) => x.name === 'ovs_get_provider_model_schema')
  assert.match(searchTool.description, /budgetSnapshot/)
  assert.match(searchTool.description, /fitsRemainingBudget/)
  assert.match(schemaTool.description, /budgetSnapshot/)
  assert.match(schemaTool.description, /fitsRemainingBudget/)

  const mcpSearch = await client.callTool('ovs_search_provider_models', { providerId: 'fal' })
  assert.equal(mcpSearch.isError, false)
  assert.equal(mcpSearch.structuredContent.budgetSnapshot?.localOnlyMode, true)
  assert.ok(mcpSearch.structuredContent.models.every((m) => m.fitsRemainingBudget === false))

  // 5. SKILL.md parity & budget guidance
  const skillText = fs.readFileSync(path.join(REPO_ROOT, 'skills', 'ovs-cinematic-taste', 'SKILL.md'), 'utf8')
  assert.ok(skillText.trimEnd().split(/\r?\n/).length <= 80)
  assert.match(skillText, /budgetSnapshot/)
  assert.match(skillText, /fitsRemainingBudget/)
  assert.doesNotMatch(skillText, /orca\.|mcp__miora__/)
})

test('Item #1093 Slice B+ R2 (1093SBP-R1-PLG-P1-01): linear-time O(n) Digest redaction (50 KB ReDoS < 50 ms) & JSON-escaped Digest scrubbing', (t) => {
  const prevFalEnv = process.env.FAL_KEY
  const prevOvsFalEnv = process.env.OVS_FAL_KEY
  delete process.env.FAL_KEY
  delete process.env.OVS_FAL_KEY
  t.after(() => {
    if (prevFalEnv === undefined) delete process.env.FAL_KEY
    else process.env.FAL_KEY = prevFalEnv
    if (prevOvsFalEnv === undefined) delete process.env.OVS_FAL_KEY
    else process.env.OVS_FAL_KEY = prevOvsFalEnv
  })

  const authDigestPrefix = ['Author', 'ization: ', 'Di', 'gest '].join('')
  const evil = [authDigestPrefix, 'a="', '\\'.repeat(50_000), '!'].join('')
  const evil87 = [authDigestPrefix, 'a="', '\\'.repeat(60), '!'].join('')
  const evilJson = [authDigestPrefix, 'a=\\"', '\\'.repeat(50_000), '!'].join('')

  for (const [label, sample] of [
    ['evil-50kb', evil],
    ['evil-87', evil87],
    ['evil-json-50kb', evilJson]
  ]) {
    const tBridge0 = performance.now()
    const rBridge = redactSensitiveText(sample)
    const msBridge = performance.now() - tBridge0
    assert.ok(msBridge < 50, `redactSensitiveText(${label}) took ${msBridge.toFixed(2)} ms (>= 50 ms)`)
    assert.ok(rBridge.includes('[REDACTED]'), `redactSensitiveText(${label}) did not redact`)

    const tCore0 = performance.now()
    const rCore = scrubProviderSecrets(sample)
    const msCore = performance.now() - tCore0
    assert.ok(msCore < 50, `scrubProviderSecrets(${label}) took ${msCore.toFixed(2)} ms (>= 50 ms)`)
    assert.ok(rCore.includes('[REDACTED]'), `scrubProviderSecrets(${label}) did not redact`)
  }

  // JSON-escaped Digest header with embedded comma and escaped quote
  const synthSecret = ['sec', 'ret', '999'].join('')
  const escapedUser = ['a\\', '"b'].join('')
  const jsonEscapedInput = JSON.stringify({
    err: [
      `${authDigestPrefix}realm="foo, bar", username="${escapedUser}", response="`,
      'secret',
      '999"'
    ].join(''),
    ok: false
  })
  const redactedJson = redactSensitiveText(jsonEscapedInput)
  const scrubbedJson = scrubProviderSecrets(jsonEscapedInput)
  for (const [fnName, out] of [
    ['redactSensitiveText', redactedJson],
    ['scrubProviderSecrets', scrubbedJson]
  ]) {
    assert.equal(out.includes(synthSecret), false, `${fnName} leaked ${synthSecret}`)
    assert.equal(out.includes('a\\"b'), false, `${fnName} leaked escaped username`)
    assert.equal(out.includes('a\\\\\\"b'), false, `${fnName} leaked JSON-escaped username`)
    const parsed = JSON.parse(out)
    assert.equal(parsed.err, 'Authorization: Digest [REDACTED]')
    assert.equal(parsed.ok, false)
  }
})

test('Item #1093 Slice B+ R2 (1093SBP-R1-PLG-P1-02 & Core P2-03): $0 ComfyUI fitsRemainingBudget === true in local-only mode & overspent pricingUnknown fails fast with 402', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1093-sbp-r2-p102-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const outDir = path.join(tempRoot, 'out')
  fs.mkdirSync(outDir, { recursive: true })

  const localSnap = buildUniversalProviderBudgetSnapshot({
    budgetGuard: { runCostCapUsd: 0, projectCostCapUsd: 0, cycleCostCapUsd: 20 }
  })
  assert.equal(localSnap.localOnlyMode, true)
  assert.equal(computeFitsRemainingBudget(0, localSnap), true)
  assert.equal(computeFitsRemainingBudget(0.01, localSnap), false)
  assert.equal(computeFitsRemainingBudget(null, localSnap), false)
  assert.equal(computeFitsRemainingBudget(-1, localSnap), false)

  let currentBudgetGuard = { runCostCapUsd: 0, projectCostCapUsd: 0, cycleCostCapUsd: 20 }
  let currentSpent = 0
  let queueCalls = 0
  let uploadCalls = 0
  const synthKey = makeSyntheticFalKey()
  const unknownModelId = 'fal-ai/sbp-r2-unknown-overspent/v1'

  const rt = createUniversalProviderRuntime({
    getApiKey: () => synthKey,
    getBudgetGuard: () => currentBudgetGuard,
    getProjectSpentUsd: () => currentSpent,
    uploadLocalFile: async () => {
      uploadCalls += 1
      return 'https://v3.fal.media/files/sbp-r2/ref.png'
    },
    transport: async (req) => {
      if (req.url.endsWith('/object_info')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            KSampler: {
              category: 'sampling',
              input: { required: { seed: ['INT', { default: 1 }] } }
            }
          })
        }
      }
      if (req.url.includes('expand=openapi-3.0')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: unknownModelId,
                openapi: {
                  type: 'object',
                  required: ['prompt'],
                  properties: { prompt: { type: 'string' } }
                }
              }
            ]
          })
        }
      }
      if (req.url.includes('/v1/models/pricing')) {
        return { status: 200, ok: true, bodyText: JSON.stringify({ prices: [] }) }
      }
      queueCalls += 1
      return { status: 500, ok: false, bodyText: '' }
    }
  })

  // ComfyUI $0 local node fitsRemainingBudget MUST be true in $0 local-only mode
  const comfySearch = await rt.searchProviderModels({ providerId: 'comfyui' })
  assert.equal(comfySearch.budgetSnapshot.localOnlyMode, true)
  assert.equal(comfySearch.models[0].unitPriceUsd, 0)
  assert.equal(comfySearch.models[0].fitsRemainingBudget, true)

  const comfySchema = await rt.getProviderModelSchema({ providerId: 'comfyui', modelId: 'KSampler' })
  assert.equal(comfySchema.budgetSnapshot.localOnlyMode, true)
  assert.equal(comfySchema.unitPriceUsd, 0)
  assert.equal(comfySchema.fitsRemainingBudget, true)

  // Core P2-03: remainingProjectUsd <= 0 (overspent) + pricingUnknown MUST fail fast with 402 BUDGET_CAP_EXCEEDED
  currentBudgetGuard = { runCostCapUsd: 1.5, projectCostCapUsd: 5.0, cycleCostCapUsd: 20.0 }
  currentSpent = 7.0
  const overspentUnknownRes = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: unknownModelId,
    input: { prompt: 'Fail fast 402 when remaining <= 0 and pricingUnknown' },
    projectDir: tempRoot,
    outputDir: outDir,
    projectId: 'proj_overspent_r2'
  })
  assert.equal(overspentUnknownRes.ok, false)
  assert.equal(overspentUnknownRes.statusCode, 402)
  assert.equal(overspentUnknownRes.code, 'BUDGET_CAP_EXCEEDED')
  assert.equal(overspentUnknownRes.budgetRemainingUsd, 0)
  assert.equal(queueCalls, 0)
  assert.equal(uploadCalls, 0)
})

test('Item #1093 Slice B+ R2 (1093SBP-R1-PLG-P2-01): normalizeBudgetGuard fails closed (400 INVALID_BUDGET_GUARD) on explicit invalid budgetGuard', async (t) => {
  // Omitted / undefined still falls back cleanly to defaults
  const defaultCfg = normalizeBudgetGuard(undefined)
  assert.equal(defaultCfg.runCostCapUsd, 1.5)
  assert.equal(defaultCfg.projectCostCapUsd, 5.0)
  assert.equal(defaultCfg.cycleCostCapUsd, 20.0)

  const invalidGuards = [
    ['NaN runCostCapUsd', { runCostCapUsd: Number.NaN, projectCostCapUsd: 5, cycleCostCapUsd: 20 }],
    ['Infinity projectCostCapUsd', { runCostCapUsd: 1.5, projectCostCapUsd: Number.POSITIVE_INFINITY, cycleCostCapUsd: 20 }],
    ['-1 cycleCostCapUsd', { runCostCapUsd: 1.5, projectCostCapUsd: 5, cycleCostCapUsd: -1 }],
    ['-1 runCostCapUsd', { runCostCapUsd: -1, projectCostCapUsd: 5, cycleCostCapUsd: 20 }],
    ['non-number string', { runCostCapUsd: '1.5', projectCostCapUsd: 5, cycleCostCapUsd: 20 }],
    ['null scalar', null],
    ['run > project', { runCostCapUsd: 6, projectCostCapUsd: 5, cycleCostCapUsd: 20 }],
    ['project > cycle', { runCostCapUsd: 1.5, projectCostCapUsd: 25, cycleCostCapUsd: 20 }]
  ]

  for (const [label, badGuard] of invalidGuards) {
    assert.throws(
      () => normalizeBudgetGuard(badGuard),
      (err) => err instanceof UniversalProviderError && err.statusCode === 400 && err.code === 'INVALID_BUDGET_GUARD',
      `Expected 400 INVALID_BUDGET_GUARD for ${label}`
    )
    assert.throws(
      () => buildUniversalProviderBudgetSnapshot({ budgetGuard: badGuard }),
      (err) => err instanceof UniversalProviderError && err.statusCode === 400 && err.code === 'INVALID_BUDGET_GUARD',
      `Expected buildUniversalProviderBudgetSnapshot to fail closed for ${label}`
    )
  }

  // Runtime + real MCP stdio fail closed with 400 INVALID_BUDGET_GUARD
  const rtBad = createUniversalProviderRuntime({
    getBudgetGuard: () => ({ runCostCapUsd: 10, projectCostCapUsd: 5, cycleCostCapUsd: 20 })
  })
  await assert.rejects(
    () => rtBad.searchProviderModels({ providerId: 'fal' }),
    (err) => err instanceof UniversalProviderError && err.statusCode === 400 && err.code === 'INVALID_BUDGET_GUARD'
  )

  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1093-sbp-r2-p201-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const stateFile = path.join(tempRoot, 'studio-state.json')
  fs.writeFileSync(
    stateFile,
    JSON.stringify({
      schemaVersion: 'ovs.bridge.v1',
      projectId: 'proj_invalid_guard_mcp',
      revision: 1,
      tracks: [],
      batches: [],
      budgetGuard: { runCostCapUsd: -1, projectCostCapUsd: 5, cycleCostCapUsd: 20 }
    })
  )
  const cleanEnv = { ...process.env }
  delete cleanEnv.FAL_KEY
  delete cleanEnv.OVS_FAL_KEY
  const client = startMcpClient({
    ...cleanEnv,
    OVS_STATE_FILE: stateFile,
    OVS_STATE_DIR: path.join(tempRoot, 'state'),
    OVS_WORKSPACE_ROOT: tempRoot
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'sbp-r2-invalid-guard-test', version: '1.0.0' }
  })
  const badSearchRes = await client.callTool('ovs_search_provider_models', { providerId: 'fal' })
  assert.equal(badSearchRes.isError, true)
  assert.equal(badSearchRes.structuredContent.statusCode, 400)
  assert.equal(badSearchRes.structuredContent.code, 'INVALID_BUDGET_GUARD')
})
