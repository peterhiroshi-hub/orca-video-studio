// Item #1139 Surgical Hotfix + Addendum Regression Tests:
// 1. `resolveFalQueueBaseAppId` normalization/validation & fallback queue URL stripping (`queue.fal.run/<baseAppId>/requests/<id>`)
// 2. Backend Allowlist Policy Parity (`403 MODEL_NOT_IN_ALLOWLIST` when `allowAllProviderModels === false`, 0 uploads, 0 provider calls, $0.00)
// 3. Core SHA `7cd0ca76a766ca00620e43d3e755e8b4564d388c` pin, 10/10 vendor chunks < 500 KiB, autonomous UI markers, and 0 B protected diff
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
  UniversalProviderError,
  createUniversalProviderRuntime,
  isValidFalEndpointId,
  resolveFalQueueBaseAppId
} from './universal-providers-mcp-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '7cd0ca76a766ca00620e43d3e755e8b4564d388c'
const CHUNK_LIMIT_500_KIB = 500 * 1024

function makeSyntheticFalKey() {
  return ['fal', 'synth', '1139', 'deadbeef'].join('_')
}

function makeTinyPngBytes() {
  return new Uint8Array([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10, 0, 0, 0, 1])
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
        clientInfo: { name: 'item1139-test', version: '1.0.0' }
      })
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
        proc.kill('SIGTERM')
      } catch {
        // ignore
      }
    }
  }
}

test('Item #1139 (1a): resolveFalQueueBaseAppId normalizes 2/3/4+ segment, workflows/, comfy/ endpoints and rejects invalid IDs', () => {
  assert.equal(resolveFalQueueBaseAppId('fal-ai/flux'), 'fal-ai/flux')
  assert.equal(resolveFalQueueBaseAppId('google/nano-banana-3'), 'google/nano-banana-3')
  assert.equal(resolveFalQueueBaseAppId('fal-ai/flux/dev'), 'fal-ai/flux')
  assert.equal(
    resolveFalQueueBaseAppId('fal-ai/kling-video/v3/pro/image-to-video'),
    'fal-ai/kling-video'
  )
  assert.equal(resolveFalQueueBaseAppId('workflows/owner/app'), 'workflows/owner/app')
  assert.equal(resolveFalQueueBaseAppId('workflows/owner/app/sub'), 'workflows/owner/app')
  assert.equal(resolveFalQueueBaseAppId('comfy/owner/app'), 'comfy/owner/app')
  assert.equal(resolveFalQueueBaseAppId('comfy/owner/app/sub/node'), 'comfy/owner/app')

  const invalidIds = [
    '',
    '   ',
    null,
    undefined,
    'single-segment',
    '../etc/passwd',
    'fal-ai/../secret',
    'fal-ai/flux?evil=1',
    'fal-ai/flux#frag',
    'FAL-AI/UPPER',
    'fal-ai//flux',
    'workflows/owner',
    'comfy/owner',
    '-fal-ai/flux',
    ' fal-ai/flux '
  ]
  for (const badId of invalidIds) {
    assert.equal(isValidFalEndpointId(badId), false, `expected isValidFalEndpointId(${JSON.stringify(badId)}) === false`)
    assert.throws(
      () => resolveFalQueueBaseAppId(badId),
      (err) => err instanceof UniversalProviderError && err.code === 'INVALID_FAL_ENDPOINT' && err.statusCode === 400
    )
  }
})

test('Item #1139 (1b): fallback queue polling/response URLs strip subpaths via resolveFalQueueBaseAppId when submit omits status_url/response_url', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1139-fallback-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const seenRequests = []
  const rt = createUniversalProviderRuntime({
    getApiKey: () => makeSyntheticFalKey(),
    sleep: async () => {},
    defaultOutputRoot: tempRoot,
    authorizedProjectRoots: [tempRoot],
    getBudgetGuard: () => ({
      runCostCapUsd: 2.0,
      projectCostCapUsd: 5.0,
      cycleCostCapUsd: 20.0,
      cyclePeriod: 'monthly',
      maxRetriesPerStep: 2,
      autoFallbackToAskOnCap: true
    }),
    transport: async (req) => {
      seenRequests.push(`${req.method} ${req.url}`)
      if (req.url.includes('expand=openapi-3.0')) {
        const epMatch = /endpoint_id=([^&]+)/.exec(req.url)
        const ep = epMatch ? decodeURIComponent(epMatch[1]) : 'fal-ai/kling-video/v3/pro/image-to-video'
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: ep,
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
        const epMatch = /endpoint_id=([^&]+)/.exec(req.url)
        const ep = epMatch ? decodeURIComponent(epMatch[1]) : 'fal-ai/kling-video/v3/pro/image-to-video'
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            prices: [{ endpoint_id: ep, unit_price: 0.05, unit: 'generation', currency: 'USD' }]
          })
        }
      }
      if (req.url.startsWith('https://queue.fal.run/')) {
        const parsed = new URL(req.url)
        // Simulate real fal queue routing rule: GET /requests/* rejects >2-seg (or >3-seg workflows/comfy) with 405
        if (req.method === 'GET') {
          const m = /^\/(.+)\/requests\/([^/]+)(?:\/(status|cancel))?$/.exec(parsed.pathname)
          if (m) {
            const segs = m[1].split('/').filter(Boolean)
            const maxSegs = segs[0] === 'workflows' || segs[0] === 'comfy' ? 3 : 2
            if (segs.length > maxSegs) {
              return { status: 405, ok: false, bodyText: JSON.stringify({ detail: 'Method Not Allowed' }) }
            }
          }
          if (parsed.pathname.endsWith('/status')) {
            return { status: 200, ok: true, bodyText: JSON.stringify({ status: 'COMPLETED' }) }
          }
          return {
            status: 200,
            ok: true,
            bodyText: JSON.stringify({
              images: [{ url: 'https://v3.fal.media/files/out/fallback-ok.png', content_type: 'image/png' }]
            })
          }
        }
        // Submit intentionally omits status_url and response_url
        if (req.method === 'POST') {
          const reqId = parsed.pathname.startsWith('/workflows/') ? 'req_wf_1139' : 'req_kling_1139'
          return {
            status: 200,
            ok: true,
            bodyText: JSON.stringify({ request_id: reqId })
          }
        }
      }
      if (req.url === 'https://v3.fal.media/files/out/fallback-ok.png') {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'image/png' },
          bodyBytes: makeTinyPngBytes()
        }
      }
      return { status: 404, ok: false, bodyText: '' }
    }
  })

  // Multi-segment fal-ai/kling-video/v3/pro/image-to-video
  const klingId = 'fal-ai/kling-video/v3/pro/image-to-video'
  const pause1 = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: klingId,
    input: { prompt: 'cinematic sunset' },
    outputDir: tempRoot,
    requirePerCallApproval: true
  })
  assert.equal(pause1.code, 'NEEDS_APPROVAL')
  const approved1 = rt.approveBudget({
    providerId: 'fal',
    modelId: klingId,
    projectId: 'default_project',
    inputSha256: pause1.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.1
  })
  const ok1 = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: klingId,
    input: { prompt: 'cinematic sunset' },
    outputDir: tempRoot,
    approvalToken: approved1.approvalToken,
    maxBudgetCeilingUsd: 0.1
  })
  assert.equal(ok1.ok, true)
  assert.ok(seenRequests.includes('POST https://queue.fal.run/fal-ai/kling-video/v3/pro/image-to-video'))
  assert.ok(seenRequests.includes('GET https://queue.fal.run/fal-ai/kling-video/requests/req_kling_1139/status'))
  assert.ok(seenRequests.includes('GET https://queue.fal.run/fal-ai/kling-video/requests/req_kling_1139'))

  // workflows/owner/app/sub
  const wfId = 'workflows/owner/app/sub'
  const pause2 = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: wfId,
    input: { prompt: 'workflow run' },
    outputDir: tempRoot,
    requirePerCallApproval: true
  })
  assert.equal(pause2.code, 'NEEDS_APPROVAL')
  const approved2 = rt.approveBudget({
    providerId: 'fal',
    modelId: wfId,
    projectId: 'default_project',
    inputSha256: pause2.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.1
  })
  const ok2 = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: wfId,
    input: { prompt: 'workflow run' },
    outputDir: tempRoot,
    approvalToken: approved2.approvalToken,
    maxBudgetCeilingUsd: 0.1
  })
  assert.equal(ok2.ok, true)
  assert.ok(seenRequests.includes('POST https://queue.fal.run/workflows/owner/app/sub'))
  assert.ok(seenRequests.includes('GET https://queue.fal.run/workflows/owner/app/requests/req_wf_1139/status'))
  assert.ok(seenRequests.includes('GET https://queue.fal.run/workflows/owner/app/requests/req_wf_1139'))
})

test('Item #1139 (2): allowAllProviderModels=false returns 403 MODEL_NOT_IN_ALLOWLIST (0 uploads, 0 provider calls, $0.00) while allowAllProviderModels=true permits unlisted non-blocked models', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1139-allowlist-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const inDir = path.join(tempRoot, 'in')
  const outDir = path.join(tempRoot, 'out')
  fs.mkdirSync(inDir, { recursive: true })
  fs.mkdirSync(outDir, { recursive: true })
  const refImg = path.join(inDir, 'ref.png')
  fs.writeFileSync(refImg, makeTinyPngBytes())

  const listedModelId = 'fal-ai/flux-pro/v1.1'
  const unlistedModelId = 'fal-ai/custom-unlisted-model/v2'
  const blockedModelId = 'fal-ai/blocked-model/v1'
  let allowAll = false
  let uploadCalls = 0
  let transportCalls = 0

  const rt = createUniversalProviderRuntime({
    getApiKey: () => makeSyntheticFalKey(),
    sleep: async () => {},
    defaultOutputRoot: tempRoot,
    allowedInputRoots: [inDir],
    authorizedProjectRoots: [tempRoot],
    getModelPoolConfig: () => ({
      localMotionGraphicAlwaysOn: true,
      preferMotionGraphicForGraphics: true,
      allowAllProviderModels: allowAll,
      enabledModelIds: [listedModelId],
      blockedModelIds: [blockedModelId]
    }),
    getBudgetGuard: () => ({
      runCostCapUsd: 2.0,
      projectCostCapUsd: 5.0,
      cycleCostCapUsd: 20.0,
      cyclePeriod: 'monthly',
      maxRetriesPerStep: 2,
      autoFallbackToAskOnCap: true
    }),
    uploadLocalFile: async () => {
      uploadCalls += 1
      return 'https://v3.fal.media/files/should-not-upload.png'
    },
    transport: async (req) => {
      transportCalls += 1
      if (req.url.includes('expand=openapi-3.0')) {
        const epMatch = /endpoint_id=([^&]+)/.exec(req.url)
        const ep = epMatch ? decodeURIComponent(epMatch[1]) : unlistedModelId
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              {
                endpoint_id: ep,
                openapi: {
                  type: 'object',
                  required: ['prompt'],
                  properties: {
                    prompt: { type: 'string' },
                    image_url: { type: 'string', format: 'uri' }
                  }
                }
              }
            ]
          })
        }
      }
      if (req.url.includes('/v1/models/pricing')) {
        const epMatch = /endpoint_id=([^&]+)/.exec(req.url)
        const ep = epMatch ? decodeURIComponent(epMatch[1]) : unlistedModelId
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            prices: [{ endpoint_id: ep, unit_price: 0.05, unit: 'image', currency: 'USD' }]
          })
        }
      }
      if (req.url.startsWith('https://queue.fal.run/')) {
        if (req.method === 'POST') {
          return { status: 200, ok: true, bodyText: JSON.stringify({ request_id: 'req_allow_1139' }) }
        }
        if (req.url.endsWith('/status')) {
          return { status: 200, ok: true, bodyText: JSON.stringify({ status: 'COMPLETED' }) }
        }
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            images: [{ url: 'https://v3.fal.media/files/out/allow.png', content_type: 'image/png' }]
          })
        }
      }
      if (req.url === 'https://v3.fal.media/files/out/allow.png') {
        return {
          status: 200,
          ok: true,
          headers: { 'content-type': 'image/png' },
          bodyBytes: makeTinyPngBytes()
        }
      }
      return { status: 404, ok: false, bodyText: '' }
    }
  })

  // 1. allowAllProviderModels: false blocks unlisted model immediately (0 uploads, 0 transport calls, $0.00)
  const blockedUnlisted = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: unlistedModelId,
    input: { prompt: 'blocked by allowlist', image_url: refImg },
    outputDir: outDir
  })
  assert.equal(blockedUnlisted.ok, false)
  assert.equal(blockedUnlisted.statusCode, 403)
  assert.equal(blockedUnlisted.code, 'MODEL_NOT_IN_ALLOWLIST')
  assert.equal(uploadCalls, 0)
  assert.equal(transportCalls, 0)

  // 2. allowAllProviderModels: false permits model explicitly in enabledModelIds
  const pauseListed = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: listedModelId,
    input: { prompt: 'listed allowed', image_url: refImg },
    outputDir: outDir,
    requirePerCallApproval: true
  })
  assert.equal(pauseListed.code, 'NEEDS_APPROVAL')
  const approvedListed = rt.approveBudget({
    providerId: 'fal',
    modelId: listedModelId,
    projectId: 'default_project',
    inputSha256: pauseListed.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.1
  })
  const okListed = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: listedModelId,
    input: { prompt: 'listed allowed', image_url: refImg },
    outputDir: outDir,
    approvalToken: approvedListed.approvalToken,
    maxBudgetCeilingUsd: 0.1
  })
  assert.equal(okListed.ok, true)
  assert.equal(uploadCalls, 1)

  // 3. allowAllProviderModels: true permits unlisted non-blocked model dynamically
  allowAll = true
  const pauseUnlisted = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: unlistedModelId,
    input: { prompt: 'autonomous allowed', image_url: refImg },
    outputDir: outDir,
    requirePerCallApproval: true
  })
  assert.equal(pauseUnlisted.code, 'NEEDS_APPROVAL')
  const approvedUnlisted = rt.approveBudget({
    providerId: 'fal',
    modelId: unlistedModelId,
    projectId: 'default_project',
    inputSha256: pauseUnlisted.approvalRequest.inputSha256,
    maxBudgetCeilingUsd: 0.1
  })
  const okUnlisted = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: unlistedModelId,
    input: { prompt: 'autonomous allowed', image_url: refImg },
    outputDir: outDir,
    approvalToken: approvedUnlisted.approvalToken,
    maxBudgetCeilingUsd: 0.1
  })
  assert.equal(okUnlisted.ok, true)

  // 4. blockedModelIds still blocks with 403 MODEL_BLOCKED_BY_POLICY even when allowAllProviderModels is true
  const callsBeforeBlocked = transportCalls
  const uploadsBeforeBlocked = uploadCalls
  const blockedPolicy = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: blockedModelId,
    input: { prompt: 'policy blocked', image_url: refImg },
    outputDir: outDir
  })
  assert.equal(blockedPolicy.ok, false)
  assert.equal(blockedPolicy.statusCode, 403)
  assert.equal(blockedPolicy.code, 'MODEL_BLOCKED_BY_POLICY')
  assert.equal(transportCalls, callsBeforeBlocked)
  assert.equal(uploadCalls, uploadsBeforeBlocked)
})

test('Item #1139 (2b): MCP server enforces project modelPoolConfig allowAllProviderModels=false with 403 MODEL_NOT_IN_ALLOWLIST', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1139-mcp-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const workspaceDir = path.join(tempRoot, 'ws')
  const homeDir = path.join(tempRoot, 'home')
  fs.mkdirSync(workspaceDir, { recursive: true })
  fs.mkdirSync(homeDir, { recursive: true })

  const projPath = path.join(workspaceDir, 'project.ovs.json')
  fs.writeFileSync(
    projPath,
    JSON.stringify({
      schemaVersion: 'ovs.bridge.v1',
      projectId: 'proj_1139',
      name: '1139 Allowlist Test',
      revision: 1,
      tracks: [],
      modelPoolConfig: {
        localMotionGraphicAlwaysOn: true,
        preferMotionGraphicForGraphics: true,
        allowAllProviderModels: false,
        enabledModelIds: ['fal-ai/flux-pro/v1.1'],
        blockedModelIds: []
      }
    }),
    'utf8'
  )

  const stateDir = path.join(workspaceDir, '.ovs')
  fs.mkdirSync(stateDir, { recursive: true })
  fs.writeFileSync(
    path.join(stateDir, 'mcp-state.json'),
    JSON.stringify({
      schemaVersion: 'ovs.bridge.v1',
      projectId: 'proj_1139',
      activeProjectPath: projPath,
      revision: 1,
      tracks: [],
      batches: []
    }),
    'utf8'
  )

  const client = startMcpClient({
    HOME: homeDir,
    OVS_WORKSPACE_ROOT: workspaceDir,
    OVS_STATE_FILE: path.join(stateDir, 'mcp-state.json'),
    FAL_KEY: makeSyntheticFalKey()
  })
  t.after(() => client.close())
  await client.initialize()

  const res = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/unlisted-remote/v1',
    input: { prompt: 'should be blocked' },
    projectDir: workspaceDir
  })
  assert.equal(res.isError, true)
  assert.equal(res.structuredContent.statusCode, 403)
  assert.equal(res.structuredContent.code, 'MODEL_NOT_IN_ALLOWLIST')
})

test('Item #1139 R2 (P1-01): explicit projectDir manual allowlist overrides active autonomous project with 403 MODEL_NOT_IN_ALLOWLIST (0 bridge hits, 0 uploads)', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1139-r2-p1-01-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const projADir = path.join(tempRoot, 'proj-a')
  const projBDir = path.join(tempRoot, 'proj-b')
  const homeDir = path.join(tempRoot, 'home')
  const stateDir = path.join(tempRoot, 'state')
  fs.mkdirSync(projADir, { recursive: true })
  fs.mkdirSync(projBDir, { recursive: true })
  fs.mkdirSync(homeDir, { recursive: true })
  fs.mkdirSync(stateDir, { recursive: true })

  const projAPath = path.join(projADir, 'project.ovs.json')
  fs.writeFileSync(
    projAPath,
    JSON.stringify({
      schemaVersion: 'ovs.bridge.v1',
      projectId: 'proj_a_auto',
      name: 'Project A Autonomous',
      revision: 1,
      tracks: [],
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

  const projBPath = path.join(projBDir, 'project.ovs.json')
  fs.writeFileSync(
    projBPath,
    JSON.stringify({
      schemaVersion: 'ovs.bridge.v1',
      projectId: 'proj_b_manual',
      name: 'Project B Manual Allowlist',
      revision: 1,
      tracks: [],
      modelPoolConfig: {
        localMotionGraphicAlwaysOn: true,
        preferMotionGraphicForGraphics: true,
        allowAllProviderModels: false,
        enabledModelIds: ['fal-ai/flux-pro/v1.1'],
        blockedModelIds: ['fal-ai/blocked-model/v1']
      }
    }),
    'utf8'
  )

  const refImg = path.join(projBDir, 'ref.png')
  fs.writeFileSync(refImg, makeTinyPngBytes())

  const stateFile = path.join(stateDir, 'mcp-state.json')
  fs.writeFileSync(
    stateFile,
    JSON.stringify({
      schemaVersion: 'ovs.bridge.v1',
      projectId: 'proj_a_auto',
      activeProjectPath: projAPath,
      revision: 1,
      tracks: [],
      batches: []
    }),
    'utf8'
  )

  let bridgeHits = 0
  const bridgeServer = http.createServer((req, res) => {
    bridgeHits += 1
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(
      JSON.stringify({
        ok: true,
        providerId: 'fal',
        modelId: 'fal-ai/unlisted-remote/v1',
        inputJsonSchema: {
          type: 'object',
          required: ['prompt'],
          properties: { prompt: { type: 'string' }, image_url: { type: 'string', format: 'uri' } }
        },
        requiredFields: ['prompt'],
        localFileFields: ['image_url'],
        unitPriceUsd: 0.05,
        pricingUnit: 'image',
        pricingUnknown: false
      })
    )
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

  const res = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/unlisted-remote/v1',
    input: { prompt: 'explicit projectDir must enforce Project B allowlist', image_url: refImg },
    projectDir: projBDir,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(res.isError, true)
  assert.equal(res.structuredContent.statusCode, 403)
  assert.equal(res.structuredContent.code, 'MODEL_NOT_IN_ALLOWLIST')
  assert.equal(bridgeHits, 0)

  const resDryRun = await client.callTool('ovs_invoke_provider_model', {
    providerId: 'fal',
    modelId: 'fal-ai/unlisted-remote/v1',
    input: { prompt: 'dry run must also fail closed on allowlist', image_url: refImg },
    projectDir: projBDir,
    desktopBridgeUrl: bridgeUrl,
    dryRunQuoteOnly: true
  })
  assert.equal(resDryRun.isError, true)
  assert.equal(resDryRun.structuredContent.statusCode, 403)
  assert.equal(resDryRun.structuredContent.code, 'MODEL_NOT_IN_ALLOWLIST')
  assert.equal(bridgeHits, 0)

  let uploadCalls = 0
  const rt = createUniversalProviderRuntime({
    getApiKey: () => makeSyntheticFalKey(),
    sleep: async () => {},
    defaultOutputRoot: tempRoot,
    authorizedProjectRoots: [tempRoot],
    getProjectDir: () => projADir,
    getProjectFilePath: () => projAPath,
    getModelPoolConfig: () => ({
      localMotionGraphicAlwaysOn: true,
      preferMotionGraphicForGraphics: true,
      allowAllProviderModels: true,
      enabledModelIds: [],
      blockedModelIds: []
    }),
    uploadLocalFile: async () => {
      uploadCalls += 1
      return 'https://v3.fal.media/files/should-not-upload.png'
    },
    transport: async () => {
      bridgeHits += 1
      return { status: 500, ok: false, bodyText: '' }
    }
  })

  const rtBlocked = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/unlisted-remote/v1',
    input: { prompt: 'runtime parity check', image_url: refImg },
    projectDir: projBDir,
    desktopBridgeUrl: bridgeUrl
  })
  assert.equal(rtBlocked.ok, false)
  assert.equal(rtBlocked.statusCode, 403)
  assert.equal(rtBlocked.code, 'MODEL_NOT_IN_ALLOWLIST')
  assert.equal(bridgeHits, 0)
  assert.equal(uploadCalls, 0)

  const rtPolicyBlocked = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: 'fal-ai/blocked-model/v1',
    input: { prompt: 'blocked policy check', image_url: refImg },
    projectDir: projBDir,
    desktopBridgeUrl: bridgeUrl,
    dryRunQuoteOnly: true
  })
  assert.equal(rtPolicyBlocked.ok, false)
  assert.equal(rtPolicyBlocked.statusCode, 403)
  assert.equal(rtPolicyBlocked.code, 'MODEL_BLOCKED_BY_POLICY')
  assert.equal(bridgeHits, 0)
  assert.equal(uploadCalls, 0)
})

test('Item #1139 (3): Core SHA 7cd0ca76a766ca00620e43d3e755e8b4564d388c pin, 10/10 chunks < 500 KiB, autonomous UI markers, and 0 B protected diff', () => {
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

  const modalsCode = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-modals.js'), 'utf8')
  assert.ok(modalsCode.includes('model-selection-mode-selector'), 'workbench-modals.js missing model-selection-mode-selector')
  assert.ok(modalsCode.includes('autonomous-mode-banner'), 'workbench-modals.js missing autonomous-mode-banner')

  const schemaCode = fs.readFileSync(path.join(VENDOR_DIR, 'core-schema.js'), 'utf8')
  assert.ok(schemaCode.includes('allowAllProviderModels'), 'core-schema.js missing allowAllProviderModels')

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
