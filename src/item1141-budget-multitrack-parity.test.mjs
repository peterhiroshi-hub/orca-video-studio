// Item #1141 P0 Plugin Parity Tests:
// 1. Pillar 1 Autonomous Atomic Pre-Deduction Within Outer Budget (`runCap`, `projectCap`, `cycleCap`),
//    concurrent reservation lock, actualCostUsd reconciliation & failure release, and ALL Hard Guardrails
//    (`pricingUnknown`, `$0` local-only, over-cap, `requirePerCallApproval: true`, signed single-use token & anti-replay).
// 2. MCP stdio schema (`requirePerCallApproval` on `ovs_invoke_provider_model`, strictly 41 tools) & bridge/standalone parity.
// 3. Pillar 3-6 Synced Bundle Parity: zero `propose_only` stagnation text in `[OVS-Context]` & team templates,
//    `pos`/`dur` shorthand & `replaceTrack` on `import_local_media`, `pending-media-batch-bar`/`confirm-all-pending-media-btn`
//    UI markers, `SKILL.md` <= 80 lines & Core parity, `provenance.json` pin `9dbd0560404675f5023866e7405137ed67a3c49b`,
//    10/10 vendor chunks < 500 KiB, and 0 B protected file diff.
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
  ImportLocalMediaActionSchema,
  createBlankStudioProject,
  formatOvsChatContext,
  parseOvsActionsFromReply
} from './editor/vendor/core-schema.js'
import {
  UniversalApprovalTokenManager,
  createUniversalProviderRuntime,
  estimateInvocationCostUsd,
  evaluateUniversalInvokeGuardrails,
  readAuthorizedLocalFileBytes
} from './universal-providers-mcp-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '9dbd0560404675f5023866e7405137ed67a3c49b'
const CHUNK_LIMIT_500_KIB = 500 * 1024

function makeSyntheticFalKey() {
  return ['fal', 'synth', '1141', 'deadbeef'].join('_')
}

function makeTinyPngBytes() {
  return new Uint8Array([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10, 0, 0, 0, 1])
}

function makeTinyMp4Bytes() {
  return new Uint8Array([
    0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70,
    0x69, 0x73, 0x6f, 0x6d, 0x00, 0x00, 0x02, 0x00
  ])
}

function startMcpClient(envOverrides = {}) {
  const proc = spawn(process.execPath, [path.join(REPO_ROOT, 'src', 'mcp-server.mjs')], {
    cwd: REPO_ROOT,
    env: { ...process.env, ...envOverrides },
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
        // ignore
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
    async initialize() {
      return await request('initialize', {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: { name: 'item1141-test', version: '1.0.0' }
      })
    },
    async listTools() {
      const resp = await request('tools/list', {})
      return resp.result?.tools || []
    },
    async callTool(name, args) {
      const resp = await request('tools/call', { name, arguments: args })
      if (resp.error) {
        throw new Error(`MCP JSON-RPC error: ${JSON.stringify(resp.error)}`)
      }
      const parsed =
        resp.result?.structuredContent ??
        (resp.result?.content?.[0]?.text ? JSON.parse(resp.result.content[0].text) : undefined)
      return {
        isError: Boolean(resp.result?.isError),
        structuredContent: parsed
      }
    },
    close() {
      try {
        proc.kill('SIGKILL')
      } catch {
        // ignore
      }
    }
  }
}

function makeFalOpenApiResponse(modelId) {
  return {
    openapi: '3.0.4',
    paths: {
      [`/${modelId}`]: {
        post: {
          requestBody: {
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Input' }
              }
            }
          }
        }
      }
    },
    components: {
      schemas: {
        Input: {
          type: 'object',
          required: ['prompt'],
          properties: {
            prompt: { type: 'string' },
            image_url: { type: 'string', format: 'uri' }
          }
        }
      }
    }
  }
}

test('Item #1141 Pillar 1 (1): Autonomous atomic pre-deduction within budget, concurrent lock, reconciliation & failure release', async (t) => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1141-p1-auto-'))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const projectDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(projectDir, { recursive: true })
  const refImg = path.join(projectDir, 'ref.png')
  fs.writeFileSync(refImg, makeTinyPngBytes())

  let projectSpent = 0.5
  let cycleSpent = 0.2
  let budgetGuard = {
    runCostCapUsd: 1.5,
    projectCostCapUsd: 5.0,
    cycleCostCapUsd: 10.0,
    requirePerCallApproval: false
  }
  let unitPriceUsd = 0.25
  let actualCostFromBilling = 0.3
  let submitBehavior = 'ok'
  let releaseConcurrentGate
  let concurrentHoldCount = 0
  const ledgerCalls = []
  const needsMeCards = []
  let uploadCalls = 0
  let submitCalls = 0
  const assetBytes = makeTinyMp4Bytes()

  const runtime = createUniversalProviderRuntime({
    getApiKey: () => makeSyntheticFalKey(),
    sleep: async () => {},
    defaultOutputRoot: projectDir,
    authorizedProjectRoots: [tempRoot],
    getProjectDir: () => projectDir,
    getBudgetGuard: () => ({ ...budgetGuard }),
    getProjectSpentUsd: () => projectSpent,
    getCycleSpentUsd: () => cycleSpent,
    recordCostLedgerEntry: (entry) => {
      ledgerCalls.push(entry)
      projectSpent = Number((projectSpent + entry.actualCostUsd).toFixed(6))
      cycleSpent = Number((cycleSpent + entry.actualCostUsd).toFixed(6))
    },
    onNeedsMeCard: (card) => needsMeCards.push(card),
    uploadLocalFile: async () => {
      uploadCalls += 1
      return 'https://v3.fal.media/files/synth/ref.png'
    },
    transport: async ({ url, method }) => {
      if (url.startsWith('https://api.fal.ai/v1/models?')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: 'fal-ai/kling-video/v1.6/standard',
                metadata: { display_name: 'Kling' },
                openapi: makeFalOpenApiResponse('fal-ai/kling-video/v1.6/standard')
              }
            ]
          })
        }
      }
      if (url.startsWith('https://api.fal.ai/v1/models/pricing?')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            prices: [{ endpoint_id: 'fal-ai/kling-video/v1.6/standard', unit_price: unitPriceUsd, unit: 'video', currency: 'USD' }]
          })
        }
      }
      if (url.startsWith('https://queue.fal.run/fal-ai/kling-video')) {
        if (method === 'POST') {
          submitCalls += 1
          if (submitBehavior === 'hold_once') {
            concurrentHoldCount += 1
            if (concurrentHoldCount === 1) {
              await new Promise((resolve) => {
                releaseConcurrentGate = resolve
              })
            }
          }
        }
        if (submitBehavior === 'fail_500') {
          return { status: 500, ok: false, bodyText: '{"detail":"upstream failed"}' }
        }
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            status: 'COMPLETED',
            video: { url: 'https://v3.fal.media/files/synth/out.mp4' },
            billing: { cost: actualCostFromBilling }
          })
        }
      }
      if (url === 'https://v3.fal.media/files/synth/out.mp4') {
        return { status: 200, ok: true, bodyBytes: assetBytes }
      }
      throw new Error(`Unexpected URL: ${url}`)
    }
  })

  // 1a. Within-budget known-price auto-execution (0 approval popup, exact reconciled ledger)
  const autoRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'cinematic night touge', image_url: refImg }
  })
  assert.equal(autoRes.ok, true)
  assert.equal(autoRes.statusCode, 200)
  assert.equal(autoRes.estimatedCostUsd, 0.25)
  assert.equal(autoRes.actualCostUsd, 0.25)
  assert.equal(needsMeCards.length, 0)
  assert.equal(uploadCalls, 1)
  assert.equal(submitCalls, 1)
  assert.equal(runtime.getPendingSpendUsd(), 0)
  assert.equal(ledgerCalls.length, 1)
  assert.equal(ledgerCalls[0].actualCostUsd, 0.25)
  assert.equal(ledgerCalls[0].approvedBy, 'auto_within_budget_cap')
  assert.equal(projectSpent, 0.75)
  assert.equal(cycleSpent, 0.45)

  // 1b. Concurrent reservation lock on warm schemaCache prevents Promise.all TOCTOU budget overshoot
  projectSpent = 0
  cycleSpent = 0
  budgetGuard = { runCostCapUsd: 1.0, projectCostCapUsd: 1.0, cycleCostCapUsd: 5.0, requirePerCallApproval: false }
  runtime.schemaCache.clear()
  unitPriceUsd = 0.6
  actualCostFromBilling = 0.6
  await runtime.getProviderModelSchema({ providerId: 'fal', modelId: 'fal-ai/kling-video/v1.6/standard' })
  submitBehavior = 'hold_once'
  const prevUploadCalls = uploadCalls
  const prevSubmitCalls = submitCalls
  const firstPromise = runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'concurrent shot 1', image_url: refImg }
  })
  assert.equal(runtime.getPendingSpendUsd(), 0.6)
  const secondPromise = runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'concurrent shot 2 should exceed cap with pending spend', image_url: refImg }
  })
  const secondRes = await secondPromise
  assert.equal(secondRes.ok, false)
  assert.equal(secondRes.statusCode, 402)
  assert.equal(secondRes.code, 'BUDGET_CAP_EXCEEDED')
  // Wait for first call to reach held POST submit before releasing gate
  for (let i = 0; i < 40 && !releaseConcurrentGate; i += 1) {
    await new Promise((r) => setTimeout(r, 5))
  }
  assert.equal(uploadCalls, prevUploadCalls + 1)
  assert.equal(submitCalls, prevSubmitCalls + 1)

  releaseConcurrentGate()
  const firstRes = await firstPromise
  assert.equal(firstRes.ok, true)
  assert.equal(runtime.getPendingSpendUsd(), 0)
  assert.equal(projectSpent, 0.6)

  // 1c. Failure release returns reservation cleanly with 0 ledger charges and allows next within-cap call
  projectSpent = 0
  cycleSpent = 0
  submitBehavior = 'fail_500'
  const ledgerBeforeFail = ledgerCalls.length
  const failedRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'upstream fails' }
  })
  assert.equal(failedRes.ok, false)
  assert.equal(runtime.getPendingSpendUsd(), 0)
  assert.equal(ledgerCalls.length, ledgerBeforeFail)
  assert.equal(projectSpent, 0)

  submitBehavior = 'ok'
  const recoveryRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'recovery succeeds after reservation release' }
  })
  assert.equal(recoveryRes.ok, true)
  assert.equal(runtime.getPendingSpendUsd(), 0)
  assert.equal(projectSpent, 0.6)
})

test('Item #1141 Pillar 1 (2): Hard guardrails (pricingUnknown, $0 local-only vs ComfyUI $0, over-caps, requirePerCallApproval & anti-replay)', async (t) => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1141-p1-guards-'))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const projectDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(projectDir, { recursive: true })
  const refImg = path.join(projectDir, 'ref.png')
  fs.writeFileSync(refImg, makeTinyPngBytes())

  let budgetGuard = { runCostCapUsd: 1.5, projectCostCapUsd: 5.0, cycleCostCapUsd: 10.0, requirePerCallApproval: false }
  let projectSpent = 0
  let cycleSpent = 0
  let priceAvailable = true
  let unitPriceUsd = 0.25
  let uploadCalls = 0
  let providerCalls = 0
  const needsMeCards = []
  const ledgerCalls = []
  const tokenManager = new UniversalApprovalTokenManager()

  const runtime = createUniversalProviderRuntime({
    getApiKey: () => makeSyntheticFalKey(),
    sleep: async () => {},
    defaultOutputRoot: projectDir,
    authorizedProjectRoots: [tempRoot],
    tokenManager,
    getProjectDir: () => projectDir,
    getBudgetGuard: () => ({ ...budgetGuard }),
    getProjectSpentUsd: () => projectSpent,
    getCycleSpentUsd: () => cycleSpent,
    recordCostLedgerEntry: (entry) => {
      ledgerCalls.push(entry)
      projectSpent = Number((projectSpent + entry.actualCostUsd).toFixed(6))
      cycleSpent = Number((cycleSpent + entry.actualCostUsd).toFixed(6))
    },
    onNeedsMeCard: (card) => needsMeCards.push(card),
    uploadLocalFile: async () => {
      uploadCalls += 1
      return 'https://v3.fal.media/files/synth/ref.png'
    },
    transport: async ({ url, method }) => {
      if (url.startsWith('https://api.fal.ai/v1/models?')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: 'fal-ai/kling-video/v1.6/standard',
                metadata: { display_name: 'Kling' },
                openapi: makeFalOpenApiResponse('fal-ai/kling-video/v1.6/standard')
              }
            ]
          })
        }
      }
      if (url.startsWith('https://api.fal.ai/v1/models/pricing?')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            prices: priceAvailable
              ? [{ endpoint_id: 'fal-ai/kling-video/v1.6/standard', unit_price: unitPriceUsd, unit: 'video', currency: 'USD' }]
              : []
          })
        }
      }
      if (url.startsWith('https://queue.fal.run/fal-ai/kling-video')) {
        if (method === 'POST') {
          providerCalls += 1
        }
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            status: 'COMPLETED',
            video: { url: 'https://v3.fal.media/files/synth/out.mp4' }
          })
        }
      }
      if (url === 'https://v3.fal.media/files/synth/out.mp4') {
        return { status: 200, ok: true, bodyBytes: makeTinyMp4Bytes() }
      }
      if (url === 'http://127.0.0.1:8188/object_info') {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            CheckpointLoaderSimple: { input: { required: { ckpt_name: [['local.safetensors']] } } }
          })
        }
      }
      if (url === 'http://127.0.0.1:8188/prompt') {
        return { status: 200, ok: true, bodyText: JSON.stringify({ prompt_id: 'comfy_1141' }) }
      }
      if (url === 'http://127.0.0.1:8188/history/comfy_1141') {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            comfy_1141: {
              outputs: {
                '9': { images: [{ filename: 'local_out.png', subfolder: '', type: 'output' }] }
              }
            }
          })
        }
      }
      if (url.startsWith('http://127.0.0.1:8188/view?')) {
        return { status: 200, ok: true, bodyBytes: makeTinyPngBytes() }
      }
      throw new Error(`Unexpected URL: ${url}`)
    }
  })

  // 2a. pricingUnknown === true -> ALWAYS 402 NEEDS_APPROVAL + needsMeCard, then signed token & anti-replay
  priceAvailable = false
  const unknownRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'unknown price pauses', image_url: refImg }
  })
  assert.equal(unknownRes.ok, false)
  assert.equal(unknownRes.statusCode, 402)
  assert.equal(unknownRes.code, 'NEEDS_APPROVAL')
  assert.ok(unknownRes.approvalRequest?.inputSha256)
  assert.ok(unknownRes.needsMeCard?.decisionId)
  assert.equal(needsMeCards.length, 1)
  assert.equal(uploadCalls, 0)
  assert.equal(providerCalls, 0)
  assert.equal(ledgerCalls.length, 0)

  const unknownApproval = runtime.approveBudget({
    ...unknownRes.approvalRequest,
    maxBudgetCeilingUsd: unknownRes.approvalRequest.recommendedCeilingUsd
  })
  assert.equal(unknownApproval.ok, true)
  const approvedUnknownRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'unknown price pauses', image_url: refImg },
    maxBudgetCeilingUsd: unknownApproval.maxBudgetCeilingUsd,
    approvalToken: unknownApproval.approvalToken
  })
  assert.equal(approvedUnknownRes.ok, true)
  assert.equal(uploadCalls, 1)
  assert.equal(providerCalls, 1)
  assert.equal(ledgerCalls.length, 1)
  assert.equal(ledgerCalls[0].approvedBy, 'human_manual')

  const replayUnknown = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'unknown price pauses', image_url: refImg },
    approvalToken: unknownApproval.approvalToken
  })
  assert.equal(replayUnknown.ok, false)
  assert.equal(replayUnknown.statusCode, 403)
  assert.equal(replayUnknown.code, 'APPROVAL_TOKEN_INVALID')

  // 2b. Over runCap / projectCap / cycleCap -> ALWAYS 402 BUDGET_CAP_EXCEEDED (0 uploads, 0 submits)
  runtime.schemaCache.clear()
  priceAvailable = true
  unitPriceUsd = 2.0 // exceeds runCostCapUsd 1.5
  const uploadsBeforeCap = uploadCalls
  const submitsBeforeCap = providerCalls
  const overRunRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'over run cap', image_url: refImg }
  })
  assert.equal(overRunRes.ok, false)
  assert.equal(overRunRes.statusCode, 402)
  assert.equal(overRunRes.code, 'BUDGET_CAP_EXCEEDED')
  assert.equal(uploadCalls, uploadsBeforeCap)
  assert.equal(providerCalls, submitsBeforeCap)

  runtime.schemaCache.clear()
  budgetGuard = { runCostCapUsd: 1.5, projectCostCapUsd: 5.0, cycleCostCapUsd: 5.0, requirePerCallApproval: false }
  unitPriceUsd = 0.8
  cycleSpent = 4.5 // 4.5 + 0.8 = 5.3 > cycleCostCapUsd 5.0
  const overCycleRes = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'over cycle cap', image_url: refImg }
  })
  assert.equal(overCycleRes.ok, false)
  assert.equal(overCycleRes.statusCode, 402)
  assert.equal(overCycleRes.code, 'BUDGET_CAP_EXCEEDED')
  assert.equal(uploadCalls, uploadsBeforeCap)
  assert.equal(providerCalls, submitsBeforeCap)

  // 2c. $0 local-only blocks paid fal (even with force bypass attempt) while $0 ComfyUI passes
  runtime.schemaCache.clear()
  cycleSpent = 0
  projectSpent = 0
  unitPriceUsd = 0.25
  budgetGuard = { runCostCapUsd: 0, projectCostCapUsd: 0, cycleCostCapUsd: 0, requirePerCallApproval: false }
  const localOnlyPaid = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'local only blocks paid fal', image_url: refImg }
  })
  assert.equal(localOnlyPaid.ok, false)
  assert.equal(localOnlyPaid.statusCode, 402)
  assert.equal(localOnlyPaid.code, 'BUDGET_CAP_EXCEEDED')
  assert.equal(uploadCalls, uploadsBeforeCap)
  assert.equal(providerCalls, submitsBeforeCap)

  const comfyFreeRes = await runtime.invokeProviderModel({
    providerId: 'comfyui',
    modelId: 'CheckpointLoaderSimple',
    input: { ckpt_name: 'local.safetensors' }
  })
  assert.equal(comfyFreeRes.ok, true)
  assert.equal(comfyFreeRes.estimatedCostUsd, 0)

  // 2d. requirePerCallApproval: true (arg & config) -> 402 NEEDS_APPROVAL -> token approval -> anti-replay
  budgetGuard = { runCostCapUsd: 1.5, projectCostCapUsd: 5.0, cycleCostCapUsd: 5.0, requirePerCallApproval: false }
  const perCallPaused = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'explicit per-call gate', image_url: refImg },
    requirePerCallApproval: true
  })
  assert.equal(perCallPaused.ok, false)
  assert.equal(perCallPaused.statusCode, 402)
  assert.equal(perCallPaused.code, 'NEEDS_APPROVAL')
  assert.equal(uploadCalls, uploadsBeforeCap)
  assert.equal(providerCalls, submitsBeforeCap)

  budgetGuard = { runCostCapUsd: 1.5, projectCostCapUsd: 5.0, cycleCostCapUsd: 5.0, requirePerCallApproval: true }
  const configPaused = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'explicit per-call gate', image_url: refImg }
  })
  assert.equal(configPaused.ok, false)
  assert.equal(configPaused.statusCode, 402)
  assert.equal(configPaused.code, 'NEEDS_APPROVAL')

  const perCallApproval = runtime.approveBudget({
    ...configPaused.approvalRequest,
    maxBudgetCeilingUsd: configPaused.approvalRequest.estimatedCostUsd
  })
  assert.equal(perCallApproval.ok, true)
  const approvedManual = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'explicit per-call gate', image_url: refImg },
    requirePerCallApproval: true,
    maxBudgetCeilingUsd: perCallApproval.maxBudgetCeilingUsd,
    approvalToken: perCallApproval.approvalToken
  })
  assert.equal(approvedManual.ok, true)
  assert.equal(uploadCalls, uploadsBeforeCap + 1)
  assert.equal(providerCalls, submitsBeforeCap + 1)

  const replayManual = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'explicit per-call gate', image_url: refImg },
    requirePerCallApproval: true,
    approvalToken: perCallApproval.approvalToken
  })
  assert.equal(replayManual.ok, false)
  assert.equal(replayManual.statusCode, 403)
  assert.equal(replayManual.code, 'APPROVAL_TOKEN_INVALID')
})

test('Item #1141 MCP stdio: strictly 41 tools, requirePerCallApproval exposed on ovs_invoke_provider_model, and active project budget gates', async (t) => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1141-mcp-'))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const homeDir = path.join(tempRoot, 'home')
  const stateDir = path.join(tempRoot, 'state')
  const projectDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(homeDir, { recursive: true })
  fs.mkdirSync(stateDir, { recursive: true })
  fs.mkdirSync(projectDir, { recursive: true })

  const projPath = path.join(projectDir, 'project.ovs.json')
  fs.writeFileSync(
    projPath,
    JSON.stringify({
      schemaVersion: 'ovs.bridge.v1',
      projectId: 'proj_1141_mcp',
      name: 'Item 1141 MCP Parity',
      revision: 1,
      tracks: [],
      settings: {
        budgetGuard: {
          runCostCapUsd: 1.5,
          projectCostCapUsd: 5.0,
          cycleCostCapUsd: 5.0
        }
      },
      modelPoolConfig: {
        localMotionGraphicAlwaysOn: true,
        preferMotionGraphicForGraphics: true,
        allowAllProviderModels: true,
        enabledModelIds: [],
        blockedModelIds: []
      }
    }),
    'utf8'
  )

  const stateFile = path.join(stateDir, 'mcp-state.json')
  fs.writeFileSync(
    stateFile,
    JSON.stringify({
      schemaVersion: 'ovs.bridge.v1',
      projectId: 'proj_1141_mcp',
      activeProjectPath: projPath,
      revision: 1,
      tracks: [],
      batches: []
    }),
    'utf8'
  )

  const bridgeRequests = []
  const bridgeServer = http.createServer((req, res) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk.toString('utf8')
    })
    req.on('end', () => {
      bridgeRequests.push(JSON.parse(raw))
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(
        JSON.stringify({
          ok: true,
          providerId: 'fal',
          modelId: 'fal-ai/kling-video/v1.6/standard',
          inputJsonSchema: {
            type: 'object',
            required: ['prompt'],
            properties: { prompt: { type: 'string' } }
          },
          requiredFields: ['prompt'],
          localFileFields: [],
          unitPriceUsd: 0.25,
          pricingUnit: 'video',
          pricingUnknown: false,
          estimatedCostUsd: 0.25,
          actualCostUsd: 0.25,
          outputUrl: 'https://v3.fal.media/files/synth/mcp-bridge-out.mp4'
        })
      )
    })
  })
  await new Promise((resolve) => bridgeServer.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => bridgeServer.close(resolve)))
  const bridgeUrl = `http://127.0.0.1:${bridgeServer.address().port}`

  const client = startMcpClient({
    HOME: homeDir,
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: stateFile,
    FAL_KEY: makeSyntheticFalKey()
  })
  t.after(() => client.close())
  await client.initialize()

  const tools = await client.listTools()
  assert.equal(new Set(tools.map((tool) => tool.name)).size, 41)
  const invokeTool = tools.find((tool) => tool.name === 'ovs_invoke_provider_model')
  assert.ok(invokeTool)
  assert.equal(invokeTool.inputSchema.properties?.requirePerCallApproval?.type, 'boolean')

  // Invalid non-boolean requirePerCallApproval must fail closed with 400
  const invalidFlag = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'invalid flag type' },
    requirePerCallApproval: 'yes'
  })
  assert.equal(invalidFlag.isError, true)
  assert.equal(invalidFlag.structuredContent.statusCode, 400)
  assert.equal(bridgeRequests.length, 0)

  // Local guardrail requirePerCallApproval=true pauses with 402 NEEDS_APPROVAL before bridge execution
  const gatedBridge = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'require per call pause via bridge' },
    requirePerCallApproval: true,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(gatedBridge.isError, true)
  assert.equal(gatedBridge.structuredContent.statusCode, 402)
  assert.equal(gatedBridge.structuredContent.code, 'NEEDS_APPROVAL')
  assert.ok(gatedBridge.structuredContent.approvalRequest?.inputSha256)
  assert.ok(gatedBridge.structuredContent.needsMeCard?.decisionId)

  // Within-budget known-price bridge invocation auto-executes without approvalToken
  const autoBridge = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/kling-video/v1.6/standard',
    input: { prompt: 'within outer budget auto executes' },
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(autoBridge.isError, false)
  assert.equal(autoBridge.structuredContent.ok, true)
  assert.equal(bridgeRequests.some((req) => req.prompt === 'within outer budget auto executes' || req.input?.prompt === 'within outer budget auto executes'), true)
})

test('Item #1141 Pillars 3-6: Synced bundle team/context stagnation removal, pos/dur/replaceTrack, UI batch bar, SKILL.md parity & vendor invariants', () => {
  // 1. [OVS-Context] contains zero propose_only / 仅提案 and enforces V1/V2/A1/A2/S1 + @成员名
  const blankProject = createBlankStudioProject('Item1141 Parity')
  const ctx = formatOvsChatContext({ project: blankProject })
  assert.ok(Buffer.byteLength(ctx, 'utf8') <= 3072)
  assert.ok(!ctx.includes('propose_only'), '[OVS-Context] must not contain propose_only')
  assert.ok(!ctx.includes('仅提案'), '[OVS-Context] must not contain 仅提案')
  assert.match(ctx, /V1\/V2\/A1\/A2\/S1/)
  assert.ok(ctx.includes('@成员名'))

  // 2. Synced core-schema.js PRESET_VIDEO_TEAM_TEMPLATES & teamProvisioning text contains zero propose_only stagnation wording
  const coreSchemaCode = fs.readFileSync(path.join(VENDOR_DIR, 'core-schema.js'), 'utf8')
  const workbenchUiCode = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-ui.js'), 'utf8')
  const teamStart = coreSchemaCode.indexOf('templateId: "ai-ad-4bot-crew"')
  assert.ok(teamStart >= 0, 'Synced core-schema.js missing ai-ad-4bot-crew team template preset')
  const teamWindow = coreSchemaCode.slice(Math.max(0, teamStart - 100), teamStart + 8000)
  assert.ok(!teamWindow.includes('propose_only'), 'Team preset templates must not contain propose_only')
  assert.ok(!teamWindow.includes('仅提案'), 'Team preset templates must not contain 仅提案')
  assert.ok(teamWindow.includes('@成员名'), 'Team preset templates must mention @成员名 handoff')
  assert.match(teamWindow, /V1\/V2\/A1\/A2\/S1/)

  // 3. pos / dur shorthand normalization & replaceTrack on import_local_media in core-schema.js
  const parsedActions = parseOvsActionsFromReply([
    '```ovs-actions',
    JSON.stringify({
      actions: [
        { type: 'add_shot_clip', trackId: 'V1', trackKind: 'video', title: 'Shot A', pos: 2.5, dur: 4.0 },
        { type: 'import_local_media', filePath: '/tmp/hero.mp4', targetTrack: 'V1', pos: 0.5, replaceTrack: true }
      ]
    }),
    '```'
  ].join('\n'))
  assert.deepEqual(parsedActions.warnings, [])
  assert.equal(parsedActions.actions.length, 2)
  assert.equal(parsedActions.actions[0].startSec, 2.5)
  assert.equal(parsedActions.actions[0].durationSec, 4.0)
  assert.equal(parsedActions.actions[1].startSec, 0.5)
  assert.equal(parsedActions.actions[1].replaceTrack, true)
  const validImport = ImportLocalMediaActionSchema.safeParse({
    type: 'import_local_media',
    filePath: '/tmp/hero.mp4',
    targetTrack: 'V1',
    startSec: 0,
    replaceTrack: true
  })
  assert.equal(validImport.success, true)

  // 4. pending-media-batch-bar & confirm-all-pending-media-btn present in synced UI bundle
  const componentsCode = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  assert.ok(componentsCode.includes('pending-media-batch-bar'), 'workbench-components.js missing pending-media-batch-bar')
  assert.ok(componentsCode.includes('confirm-all-pending-media-btn'), 'workbench-components.js missing confirm-all-pending-media-btn')
  assert.ok(workbenchUiCode.includes('replaceTrack'), 'workbench-ui.js missing replaceTrack wiring')

  // 5. Provenance SHA, 10/10 vendor chunks < 500 KiB, SKILL.md <= 80 lines (+ Core byte parity if Core checkout present)
  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes)
    assert.ok(buf.length < CHUNK_LIMIT_500_KIB, `${file} (${buf.length} B) must be < 500 KiB`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256)
  }

  const skillPath = path.join(REPO_ROOT, 'skills', 'ovs-cinematic-taste', 'SKILL.md')
  const skillText = fs.readFileSync(skillPath, 'utf8')
  const skillLines = skillText.trimEnd().split(/\r?\n/)
  assert.ok(skillLines.length <= 80, `SKILL.md line count (${skillLines.length}) exceeds 80`)
  for (const token of ['V1', 'V2', 'A1', 'A2', 'S1', '@成员名']) {
    assert.ok(skillText.includes(token), `SKILL.md missing ${token}`)
  }
  const coreSkillPath = '/Users/mahao/orca/workspaces/video-studio-core/item-1141-r3-core-fix/skills/ovs-cinematic-taste/SKILL.md'
  if (fs.existsSync(coreSkillPath)) {
    assert.equal(Buffer.compare(fs.readFileSync(skillPath), fs.readFileSync(coreSkillPath)), 0)
  }

  // 6. 4 protected files strictly 0 B diff vs baseline hashes
  const baselineHashes = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
    'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a'
  }
  for (const [relPath, expectedHash] of Object.entries(baselineHashes)) {
    const content = fs.readFileSync(path.join(REPO_ROOT, relPath))
    assert.equal(createHash('sha256').update(content).digest('hex'), expectedHash)
  }
})

test('Item #1141 R2 (P1-01): non-finite/negative/missing unitPriceUsd with pricingUnknown=false never bypasses at $0', async (t) => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1141-r2-p1-01-'))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const outDir = path.join(tempRoot, 'out')
  fs.mkdirSync(outDir, { recursive: true })
  const tokenManager = new UniversalApprovalTokenManager()

  const baseSchema = {
    providerId: 'fal',
    modelId: 'fal-ai/bad-price/v1',
    inputJsonSchema: { type: 'object', required: ['prompt'], properties: { prompt: { type: 'string' } } },
    requiredFields: ['prompt'],
    localFileFields: [],
    pricingUnit: 'generation',
    pricingUnknown: false
  }

  for (const badPrice of [null, undefined, Number.NaN, Number.POSITIVE_INFINITY, -0.5]) {
    const schema = { ...baseSchema, unitPriceUsd: badPrice }
    assert.equal(estimateInvocationCostUsd(schema, { prompt: 'hello' }), null)

    const paidOutcome = evaluateUniversalInvokeGuardrails({
      providerId: 'fal',
      modelId: 'fal-ai/bad-price/v1',
      input: { prompt: 'hello' },
      schema,
      projectId: 'proj_bad_price',
      outputDir: outDir,
      budgetGuard: { runCostCapUsd: 1.5, projectCostCapUsd: 5.0, cycleCostCapUsd: 10.0, requirePerCallApproval: false },
      tokenManager
    })
    assert.equal(paidOutcome.proceed, false, `unitPriceUsd=${String(badPrice)} must NEVER proceed at $0`)
    assert.equal(paidOutcome.result.statusCode, 402)
    assert.equal(paidOutcome.result.code, 'NEEDS_APPROVAL')
    assert.equal(paidOutcome.result.approvalRequest.pricingUnknown, true)

    const localOutcome = evaluateUniversalInvokeGuardrails({
      providerId: 'fal',
      modelId: 'fal-ai/bad-price/v1',
      input: { prompt: 'hello' },
      schema,
      projectId: 'proj_bad_price',
      outputDir: outDir,
      budgetGuard: { runCostCapUsd: 0, projectCostCapUsd: 0, cycleCostCapUsd: 0, requirePerCallApproval: false },
      tokenManager
    })
    assert.equal(localOutcome.proceed, false)
    assert.equal(localOutcome.result.statusCode, 402)
    assert.equal(localOutcome.result.code, 'BUDGET_CAP_EXCEEDED')
  }

  // Per-second overflow to Infinity must also fail closed to null / NEEDS_APPROVAL
  const overflowSchema = {
    ...baseSchema,
    unitPriceUsd: Number.MAX_VALUE,
    pricingUnit: 'second'
  }
  assert.equal(estimateInvocationCostUsd(overflowSchema, { prompt: 'hi', duration: 10 }), null)
  const overflowOutcome = evaluateUniversalInvokeGuardrails({
    providerId: 'fal',
    modelId: 'fal-ai/bad-price/v1',
    input: { prompt: 'hi', duration: 10 },
    schema: overflowSchema,
    projectId: 'proj_bad_price',
    outputDir: outDir,
    budgetGuard: { runCostCapUsd: 1.5, projectCostCapUsd: 5.0, cycleCostCapUsd: 10.0 },
    tokenManager
  })
  assert.equal(overflowOutcome.proceed, false)
  assert.equal(overflowOutcome.result.code, 'NEEDS_APPROVAL')

  // Genuine $0 local ComfyUI still passes under $0 local-only mode
  const comfySchema = {
    providerId: 'comfyui',
    modelId: 'KSampler',
    inputJsonSchema: { type: 'object', required: ['prompt'], properties: { prompt: { type: 'string' } } },
    requiredFields: ['prompt'],
    localFileFields: [],
    unitPriceUsd: 0,
    pricingUnit: 'local',
    pricingUnknown: false
  }
  assert.equal(estimateInvocationCostUsd(comfySchema, { prompt: 'local' }), 0)
  const comfyOutcome = evaluateUniversalInvokeGuardrails({
    providerId: 'comfyui',
    modelId: 'KSampler',
    input: { prompt: 'local' },
    schema: comfySchema,
    projectId: 'proj_bad_price',
    outputDir: outDir,
    budgetGuard: { runCostCapUsd: 0, projectCostCapUsd: 0, cycleCostCapUsd: 0 },
    tokenManager
  })
  assert.equal(comfyOutcome.proceed, true)
  assert.equal(comfyOutcome.estimatedCostUsd, 0)
  assert.equal(comfyOutcome.pricingUnknown, false)

  // Bridged schema returning unitPriceUsd: null with pricingUnknown: false must also be normalized & blocked
  let bridgeCalls = 0
  const bridgeServer = http.createServer((req, res) => {
    if (req.url === '/api/bridge/v1/universal-providers/schema') {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(
        JSON.stringify({
          ok: true,
          providerId: 'fal',
          modelId: 'fal-ai/bridge-null/v1',
          inputJsonSchema: { type: 'object', required: ['prompt'], properties: { prompt: { type: 'string' } } },
          requiredFields: ['prompt'],
          localFileFields: [],
          unitPriceUsd: null,
          pricingUnit: null,
          pricingUnknown: false
        })
      )
      return
    }
    bridgeCalls += 1
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ ok: true }))
  })
  await new Promise((resolve) => bridgeServer.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => bridgeServer.close(resolve)))
  const bridgeUrl = `http://127.0.0.1:${bridgeServer.address().port}`

  const rt = createUniversalProviderRuntime({
    defaultOutputRoot: tempRoot,
    authorizedProjectRoots: [tempRoot],
    getProjectDir: () => tempRoot,
    getBudgetGuard: () => ({ runCostCapUsd: 1.5, projectCostCapUsd: 5.0, cycleCostCapUsd: 10.0 })
  })
  const bridgedSchema = await rt.getProviderModelSchema({
    providerId: 'fal',
    modelId: 'fal-ai/bridge-null/v1',
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(bridgedSchema.pricingUnknown, true)
  const bridgedInvoke = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/bridge-null/v1',
    input: { prompt: 'bridge null price' },
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(bridgedInvoke.ok, false)
  assert.equal(bridgedInvoke.statusCode, 402)
  assert.equal(bridgedInvoke.code, 'NEEDS_APPROVAL')
  assert.equal(bridgeCalls, 0)
})

test('Item #1141 R2 (P1-02): approveBudget counts in-flight pendingSpend strictly once into cycleSpent', async (t) => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1141-r2-p1-02-'))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const projectDir = path.join(tempRoot, 'proj')
  fs.mkdirSync(projectDir, { recursive: true })

  let settledProjectSpent = 0
  let settledCycleSpent = 0
  let releaseInFlight
  const runtime = createUniversalProviderRuntime({
    getApiKey: () => makeSyntheticFalKey(),
    sleep: async () => {},
    defaultOutputRoot: projectDir,
    authorizedProjectRoots: [tempRoot],
    getProjectDir: () => projectDir,
    getBudgetGuard: () => ({
      runCostCapUsd: 2.0,
      projectCostCapUsd: 2.0,
      cycleCostCapUsd: 2.0,
      requirePerCallApproval: false
    }),
    getProjectSpentUsd: () => settledProjectSpent,
    getCycleSpentUsd: () => settledCycleSpent,
    recordCostLedgerEntry: (entry) => {
      settledProjectSpent = Number((settledProjectSpent + entry.actualCostUsd).toFixed(6))
      settledCycleSpent = Number((settledCycleSpent + entry.actualCostUsd).toFixed(6))
    },
    transport: async ({ url, method }) => {
      if (url.startsWith('https://api.fal.ai/v1/models?')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [{ endpoint_id: 'fal-ai/p1-02/v1', openapi: makeFalOpenApiResponse('fal-ai/p1-02/v1') }]
          })
        }
      }
      if (url.startsWith('https://api.fal.ai/v1/models/pricing?')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            prices: [{ endpoint_id: 'fal-ai/p1-02/v1', unit_price: 1.0, unit: 'generation', currency: 'USD' }]
          })
        }
      }
      if (url.startsWith('https://queue.fal.run/fal-ai/p1-02')) {
        if (method === 'POST') {
          await new Promise((resolve) => {
            releaseInFlight = resolve
          })
        }
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({ status: 'COMPLETED', video: { url: 'https://v3.fal.media/files/synth/p102.mp4' } })
        }
      }
      if (url === 'https://v3.fal.media/files/synth/p102.mp4') {
        return { status: 200, ok: true, bodyBytes: makeTinyMp4Bytes() }
      }
      throw new Error(`Unexpected URL: ${url}`)
    }
  })

  await runtime.getProviderModelSchema({ providerId: 'fal', modelId: 'fal-ai/p1-02/v1' })
  const inFlightPromise = runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/p1-02/v1',
    projectId: 'proj_p102',
    input: { prompt: 'in-flight $1.00' }
  })
  assert.equal(runtime.getPendingSpendUsd('proj_p102'), 1.0)

  // settled(0) + pending(1.0) + ceiling(1.0) = 2.0 <= cycleCap(2.0) MUST succeed!
  const approveOk = runtime.approveBudget({
    projectId: 'proj_p102',
    providerId: 'fal',
    modelId: 'fal-ai/p1-02/v1',
    input: { prompt: 'second $1.00' },
    maxBudgetCeilingUsd: 1.0
  })
  assert.equal(approveOk.ok, true)

  // Over cycle cap when settled(0) + pending(1.0) + ceiling(1.01) > 2.0 MUST fail
  const approveOver = runtime.approveBudget({
    projectId: 'proj_p102',
    providerId: 'fal',
    modelId: 'fal-ai/p1-02/v1',
    input: { prompt: 'over $1.01' },
    maxBudgetCeilingUsd: 1.01
  })
  assert.equal(approveOver.ok, false)
  assert.equal(approveOver.code, 'BUDGET_CAP_EXCEEDED')

  for (let i = 0; i < 40 && !releaseInFlight; i += 1) {
    await new Promise((r) => setTimeout(r, 5))
  }
  releaseInFlight()
  const finished = await inFlightPromise
  assert.equal(finished.ok, true)
  assert.equal(runtime.getPendingSpendUsd('proj_p102'), 0)
})

test('Item #1141 R2 (P2-02 & Core R2 Parity): cold-schema concurrency lock, reservation held across async ledger, decisionId project/model hash, hardlink nlink!==1 rejection, and decisionId validation', async (t) => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1141-r2-parity-'))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const projectDir = path.join(tempRoot, 'proj')
  const outsideDir = path.join(tempRoot, 'outside')
  fs.mkdirSync(projectDir, { recursive: true })
  fs.mkdirSync(outsideDir, { recursive: true })

  let projectSpent = 0
  let schemaCalls = 0
  let queueCalls = 0
  let pendingDuringLedger = null
  const needsMeCards = []

  const runtime = createUniversalProviderRuntime({
    getApiKey: () => makeSyntheticFalKey(),
    sleep: async () => {},
    defaultOutputRoot: projectDir,
    authorizedProjectRoots: [projectDir],
    getProjectDir: () => projectDir,
    getBudgetGuard: () => ({
      runCostCapUsd: 2.0,
      projectCostCapUsd: 3.0,
      cycleCostCapUsd: 10.0,
      requirePerCallApproval: false
    }),
    getProjectSpentUsd: () => projectSpent,
    getCycleSpentUsd: () => projectSpent,
    recordCostLedgerEntry: async (entry) => {
      // Reservation MUST still be held while async ledger write is in flight
      pendingDuringLedger = runtime.getPendingSpendUsd('proj_r2_conc')
      await new Promise((r) => setTimeout(r, 15))
      projectSpent = Number((projectSpent + entry.actualCostUsd).toFixed(6))
    },
    onNeedsMeCard: (card) => needsMeCards.push(card),
    uploadLocalFile: async () => 'https://v3.fal.media/files/synth/up.png',
    transport: async ({ url, method }) => {
      if (url.startsWith('https://api.fal.ai/v1/models?')) {
        schemaCalls += 1
        await new Promise((r) => setTimeout(r, 10))
        const isUnknown = url.includes('unknown-r2')
        const eid = isUnknown ? 'fal-ai/unknown-r2/v1' : 'fal-ai/dollar-r2/v1'
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [{ endpoint_id: eid, openapi: makeFalOpenApiResponse(eid) }]
          })
        }
      }
      if (url.startsWith('https://api.fal.ai/v1/models/pricing?')) {
        const isUnknown = url.includes('unknown-r2')
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            prices: isUnknown
              ? []
              : [{ endpoint_id: 'fal-ai/dollar-r2/v1', unit_price: 1.0, unit: 'generation', currency: 'USD' }]
          })
        }
      }
      if (url.startsWith('https://queue.fal.run/')) {
        if (method === 'POST') {
          queueCalls += 1
          const n = queueCalls
          await new Promise((r) => setTimeout(r, n === 1 ? 5 : 25))
        }
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            status: 'COMPLETED',
            video: { url: 'https://v3.fal.media/files/synth/r2.mp4' }
          })
        }
      }
      if (url === 'https://v3.fal.media/files/synth/r2.mp4') {
        return { status: 200, ok: true, bodyBytes: makeTinyMp4Bytes() }
      }
      throw new Error(`Unexpected URL: ${url}`)
    }
  })

  // 1. P2-02 + Core P0-01: Cold schemaCache, 4 x $1.00 concurrent calls against $3.00 cap
  const concurrent = await Promise.all(
    [1, 2, 3, 4].map((idx) =>
      runtime.invokeProviderModel({
        providerId: 'fal',
        modelId: 'fal-ai/dollar-r2/v1',
        projectId: 'proj_r2_conc',
        input: { prompt: `cold concurrent ${idx}` }
      })
    )
  )
  assert.equal(schemaCalls, 1, 'cold-schema concurrent fetches must deduplicate to 1 HTTP fetch')
  const passed = concurrent.filter((r) => r.ok)
  const capped = concurrent.filter((r) => !r.ok && r.code === 'BUDGET_CAP_EXCEEDED')
  assert.ok(passed.length <= 3)
  assert.equal(passed.length, 3)
  assert.equal(capped.length, 1)
  assert.ok(projectSpent <= 3.0)
  assert.equal(projectSpent, 3.0)
  assert.equal(runtime.getPendingSpendUsd('proj_r2_conc'), 0)
  assert.ok(pendingDuringLedger !== null && pendingDuringLedger > 0, 'reservation must remain held until after recordCostLedgerEntry resolves')

  // 2. Core P2-02: Non-finite / non-positive maxBudgetCeilingUsd rejected with 400 INVALID_BUDGET_CEILING
  for (const badCeiling of [Number.NaN, Number.POSITIVE_INFINITY, -1, 0]) {
    const badRes = await runtime.invokeProviderModel({
      providerId: 'fal',
      modelId: 'fal-ai/dollar-r2/v1',
      projectId: 'proj_r2_conc',
      input: { prompt: 'bad ceiling' },
      maxBudgetCeilingUsd: badCeiling
    })
    assert.equal(badRes.ok, false)
    assert.equal(badRes.statusCode, 400)
    assert.equal(badRes.code, 'INVALID_BUDGET_CEILING')
  }

  // 3. Core P0-04: Hardlink (nlink !== 1) inside authorized projectDir rejected across readAuthorizedLocalFileBytes & invokeProviderModel
  projectSpent = 0
  const secretOutside = path.join(outsideDir, 'outside-secret.png')
  const hardlinkInside = path.join(projectDir, 'leaked-hardlink.png')
  fs.writeFileSync(secretOutside, makeTinyPngBytes())
  fs.linkSync(secretOutside, hardlinkInside)
  assert.throws(
    () => readAuthorizedLocalFileBytes(hardlinkInside, [projectDir]),
    /single-link|hardlink|UNAUTHORIZED_LOCAL_PATH/i
  )
  await assert.rejects(
    () =>
      runtime.invokeProviderModel({
        providerId: 'fal',
        modelId: 'fal-ai/dollar-r2/v1',
        projectId: 'proj_r2_other',
        input: { prompt: 'hardlink upload attempt', image_url: hardlinkInside }
      }),
    (err) => err.code === 'UNAUTHORIZED_LOCAL_PATH' && err.statusCode === 403
  )
  assert.equal(runtime.getPendingSpendUsd('proj_r2_other'), 0)

  // 4. Core P1-01: decisionId hash includes projectId, providerId & modelId
  const tm = new UniversalApprovalTokenManager()
  const unknownSchemaA = {
    providerId: 'fal',
    modelId: 'fal-ai/model-a/v1',
    inputJsonSchema: { type: 'object', required: ['prompt'], properties: { prompt: { type: 'string' } } },
    requiredFields: ['prompt'],
    localFileFields: [],
    unitPriceUsd: null,
    pricingUnit: null,
    pricingUnknown: true
  }
  const unknownSchemaB = { ...unknownSchemaA, modelId: 'fal-ai/model-b/v1' }
  const gA = evaluateUniversalInvokeGuardrails({
    providerId: 'fal',
    modelId: 'fal-ai/model-a/v1',
    input: { prompt: 'identical prompt' },
    schema: unknownSchemaA,
    projectId: 'proj_alpha',
    outputDir: projectDir,
    tokenManager: tm
  })
  const gB = evaluateUniversalInvokeGuardrails({
    providerId: 'fal',
    modelId: 'fal-ai/model-b/v1',
    input: { prompt: 'identical prompt' },
    schema: unknownSchemaB,
    projectId: 'proj_alpha',
    outputDir: projectDir,
    tokenManager: tm
  })
  const gProjB = evaluateUniversalInvokeGuardrails({
    providerId: 'fal',
    modelId: 'fal-ai/model-a/v1',
    input: { prompt: 'identical prompt' },
    schema: unknownSchemaA,
    projectId: 'proj_beta',
    outputDir: projectDir,
    tokenManager: tm
  })
  assert.notEqual(gA.result.needsMeCard.decisionId, gB.result.needsMeCard.decisionId)
  assert.notEqual(gA.result.needsMeCard.decisionId, gProjB.result.needsMeCard.decisionId)

  // 5. Core P1-02 & P1-03: Duplicate NEEDS_APPROVAL pushes onNeedsMeCard strictly once; approveBudget validates supplied decisionId
  projectSpent = 0
  const unknownInput = { prompt: 'dedupe unknown decision' }
  const pause1 = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/unknown-r2/v1',
    projectId: 'proj_r2_dec',
    input: unknownInput
  })
  const pause2 = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/unknown-r2/v1',
    projectId: 'proj_r2_dec',
    input: unknownInput
  })
  assert.equal(pause1.code, 'NEEDS_APPROVAL')
  assert.equal(pause2.code, 'NEEDS_APPROVAL')
  assert.equal(needsMeCards.length, 1)

  const forgedApprove = runtime.approveBudget({
    projectId: 'proj_r2_dec',
    providerId: 'fal',
    modelId: 'fal-ai/unknown-r2/v1',
    input: unknownInput,
    maxBudgetCeilingUsd: 0.5,
    decisionId: 'needs_provider_fal_forged_000'
  })
  assert.equal(forgedApprove.ok, false)
  assert.equal(forgedApprove.statusCode, 403)
  assert.equal(forgedApprove.code, 'DECISION_NOT_FOUND')

  const mismatchApprove = runtime.approveBudget({
    projectId: 'proj_r2_dec',
    providerId: 'fal',
    modelId: 'fal-ai/dollar-r2/v1',
    input: unknownInput,
    maxBudgetCeilingUsd: 0.5,
    decisionId: pause1.needsMeCard.decisionId
  })
  assert.equal(mismatchApprove.ok, false)
  assert.equal(mismatchApprove.statusCode, 403)
  assert.equal(mismatchApprove.code, 'DECISION_MISMATCH')

  const validApprove = runtime.approveBudget({
    projectId: 'proj_r2_dec',
    providerId: 'fal',
    modelId: 'fal-ai/unknown-r2/v1',
    inputSha256: pause1.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5,
    decisionId: pause1.needsMeCard.decisionId
  })
  assert.equal(validApprove.ok, true)

  const replayApprove = runtime.approveBudget({
    projectId: 'proj_r2_dec',
    providerId: 'fal',
    modelId: 'fal-ai/unknown-r2/v1',
    inputSha256: pause1.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5,
    decisionId: pause1.needsMeCard.decisionId
  })
  assert.equal(replayApprove.ok, false)
  assert.equal(replayApprove.statusCode, 403)
  assert.equal(replayApprove.code, 'DECISION_ALREADY_CONSUMED')

  // 6. Core R3 P1-01: rejectDecision pending->rejected idempotently, never overwrites consumed, approveBudget rejects rejected, retry mints fresh decisionId & re-notifies
  assert.equal(runtime.getDecisionStatus(pause1.needsMeCard.decisionId), 'consumed')
  const rejectConsumed = runtime.rejectDecision(pause1.needsMeCard.decisionId)
  assert.equal(rejectConsumed.ok, false)
  assert.equal(rejectConsumed.statusCode, 403)
  assert.equal(rejectConsumed.code, 'DECISION_ALREADY_CONSUMED')
  assert.equal(runtime.getDecisionStatus(pause1.needsMeCard.decisionId), 'consumed')

  const emptyReject = runtime.rejectDecision('   ')
  assert.equal(emptyReject.ok, false)
  assert.equal(emptyReject.statusCode, 400)
  assert.equal(emptyReject.code, 'DECISION_ID_REQUIRED')

  const missingReject = runtime.rejectDecision('needs_provider_fal_missing_999')
  assert.equal(missingReject.ok, false)
  assert.equal(missingReject.statusCode, 404)
  assert.equal(missingReject.code, 'DECISION_NOT_FOUND')

  const retryInput = { prompt: 'retry after reject r3' }
  const pauseR3First = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/unknown-r2/v1',
    projectId: 'proj_r2_dec',
    input: retryInput
  })
  const pauseR3FirstDup = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/unknown-r2/v1',
    projectId: 'proj_r2_dec',
    input: retryInput
  })
  assert.equal(pauseR3First.code, 'NEEDS_APPROVAL')
  assert.equal(pauseR3FirstDup.needsMeCard.decisionId, pauseR3First.needsMeCard.decisionId)
  assert.equal(needsMeCards.length, 2)
  assert.equal(runtime.getDecisionStatus(pauseR3First.needsMeCard.decisionId), 'pending')

  const mismatchReject = runtime.rejectDecision(pauseR3First.needsMeCard.decisionId, 'proj_other')
  assert.equal(mismatchReject.ok, false)
  assert.equal(mismatchReject.statusCode, 403)
  assert.equal(mismatchReject.code, 'PROJECT_ID_MISMATCH')
  assert.equal(runtime.getDecisionStatus(pauseR3First.needsMeCard.decisionId), 'pending')

  const rej1 = runtime.rejectDecision(pauseR3First.needsMeCard.decisionId)
  assert.deepEqual(rej1, {
    ok: true,
    decisionId: pauseR3First.needsMeCard.decisionId,
    status: 'rejected'
  })
  assert.equal(runtime.getDecisionStatus(pauseR3First.needsMeCard.decisionId), 'rejected')
  const rej2 = runtime.rejectDecision(pauseR3First.needsMeCard.decisionId)
  assert.deepEqual(rej2, {
    ok: true,
    decisionId: pauseR3First.needsMeCard.decisionId,
    status: 'rejected'
  })

  const approveRejected = runtime.approveBudget({
    projectId: 'proj_r2_dec',
    providerId: 'fal',
    modelId: 'fal-ai/unknown-r2/v1',
    inputSha256: pauseR3First.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5,
    decisionId: pauseR3First.needsMeCard.decisionId
  })
  assert.equal(approveRejected.ok, false)
  assert.equal(approveRejected.statusCode, 403)
  assert.equal(approveRejected.code, 'DECISION_ALREADY_REJECTED')

  const pauseR3Retry = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/unknown-r2/v1',
    projectId: 'proj_r2_dec',
    input: retryInput
  })
  assert.equal(pauseR3Retry.code, 'NEEDS_APPROVAL')
  assert.notEqual(pauseR3Retry.needsMeCard.decisionId, pauseR3First.needsMeCard.decisionId)
  assert.equal(needsMeCards.length, 3)
  assert.equal(needsMeCards[2].decisionId, pauseR3Retry.needsMeCard.decisionId)
  assert.equal(runtime.getDecisionStatus(pauseR3Retry.needsMeCard.decisionId), 'pending')
  assert.equal(runtime.getDecisionStatus(pauseR3First.needsMeCard.decisionId), 'rejected')

  const pauseR3RetryDup = await runtime.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/unknown-r2/v1',
    projectId: 'proj_r2_dec',
    input: retryInput
  })
  assert.equal(pauseR3RetryDup.needsMeCard.decisionId, pauseR3Retry.needsMeCard.decisionId)
  assert.equal(needsMeCards.length, 3)

  const approveRetried = runtime.approveBudget({
    projectId: 'proj_r2_dec',
    providerId: 'fal',
    modelId: 'fal-ai/unknown-r2/v1',
    inputSha256: pauseR3Retry.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.5,
    decisionId: pauseR3Retry.needsMeCard.decisionId
  })
  assert.equal(approveRetried.ok, true)
  assert.equal(runtime.getDecisionStatus(pauseR3Retry.needsMeCard.decisionId), 'consumed')
  const rejectAfterApprove = runtime.rejectDecision(pauseR3Retry.needsMeCard.decisionId)
  assert.equal(rejectAfterApprove.ok, false)
  assert.equal(rejectAfterApprove.statusCode, 403)
  assert.equal(rejectAfterApprove.code, 'DECISION_ALREADY_CONSUMED')
  assert.equal(runtime.getDecisionStatus(pauseR3Retry.needsMeCard.decisionId), 'consumed')
})
