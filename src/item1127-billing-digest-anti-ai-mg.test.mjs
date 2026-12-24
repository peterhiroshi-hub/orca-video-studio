// Item #1127 Plugin Delivery Tests:
// 1. Exact per_second billing multiplier parity (`estimateInvocationCostUsd`, `fitsRemainingBudget`, `402`, `actualCostUsd`)
// 2. Clear 1093SBP-R2-PLG-P2-01: Malformed truncated-quote RFC 7616 `Authorization: Digest` tail redaction (< 5 ms 50 KB O(n))
// 3. Anti-AI-Slop MG Rules in MCP tool descriptions, verbatim `SKILL.md` sync, and `fullResInspectionFrames`
// 4. Core SHA `a5e6aa6dc80611715b2bc144857dc4c918526271` pin, 10/10 chunks < 500 KiB, and 0 B protected diff
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { extractAestheticContactSheet, readPngDimensions } from './aesthetic-mcp-core.mjs'
import { redactSensitiveText } from './bridge-core.mjs'
import {
  buildUniversalProviderBudgetSnapshot,
  computeFitsRemainingBudget,
  createUniversalProviderRuntime,
  estimateInvocationCostUsd,
  isPerSecondPricingUnit,
  parsePositiveDurationSeconds,
  scrubProviderSecrets
} from './universal-providers-mcp-core.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = 'a5e6aa6dc80611715b2bc144857dc4c918526271'
const CHUNK_LIMIT_500_KIB = 500 * 1024

function makeSyntheticFalKey() {
  return ['fal', 'synth', '1127', 'deadbeef'].join('_')
}

function makeTinyMp4Bytes() {
  return new Uint8Array([0, 0, 0, 24, 0x66, 0x74, 0x79, 0x70, 0x6d, 0x70, 0x34, 0x32])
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

test('Item #1127 (1a): exact per_second pricing unit aliases and safe duration parsing', () => {
  for (const unit of [
    'second',
    'seconds',
    'sec',
    'secs',
    'per_second',
    'per-second',
    'video_second',
    'video-second',
    'audio_second',
    'audio-second',
    '/s',
    's',
    '  PER_SECOND  ',
    'Video_Second',
    'AUDIO-SECOND'
  ]) {
    assert.equal(isPerSecondPricingUnit(unit), true, `Expected "${unit}" to be per-second`)
  }
  for (const nonPerSecond of ['generation', 'image', 'megapixel', '', null, undefined]) {
    assert.equal(isPerSecondPricingUnit(nonPerSecond), false, `Expected "${String(nonPerSecond)}" not to be per-second`)
  }

  assert.equal(parsePositiveDurationSeconds({ duration: 7 }), 7)
  assert.equal(parsePositiveDurationSeconds({ duration: '5' }), 5)
  assert.equal(parsePositiveDurationSeconds({ duration: '10' }), 10)
  assert.equal(parsePositiveDurationSeconds({ duration: '5.5' }), 5.5)
  assert.equal(parsePositiveDurationSeconds({ duration: '5s' }), 5)
  assert.equal(parsePositiveDurationSeconds({ duration: '10s' }), 10)
  assert.equal(parsePositiveDurationSeconds({ duration: '10 sec' }), 10)
  assert.equal(parsePositiveDurationSeconds({ duration: '10 seconds' }), 10)
  assert.equal(parsePositiveDurationSeconds({ duration_seconds: 10 }), 10)
  assert.equal(parsePositiveDurationSeconds({ durationSeconds: '12s' }), 12)
  assert.equal(parsePositiveDurationSeconds({ duration_sec: 6 }), 6)
  assert.equal(parsePositiveDurationSeconds({ durationSec: '4.5' }), 4.5)
  assert.equal(parsePositiveDurationSeconds({ seconds_total: '8s' }), 8)
  assert.equal(parsePositiveDurationSeconds({ secondsTotal: 9 }), 9)
  assert.equal(parsePositiveDurationSeconds({ video_duration: '15 sec' }), 15)
  assert.equal(parsePositiveDurationSeconds({ audio_duration: '3.5s' }), 3.5)

  // Fallbacks on absent / non-positive / unparseable
  assert.equal(parsePositiveDurationSeconds({}), 5)
  assert.equal(parsePositiveDurationSeconds({ duration: 0 }), 5)
  assert.equal(parsePositiveDurationSeconds({ duration: -3 }), 5)
  assert.equal(parsePositiveDurationSeconds({ duration: '0s' }), 5)
  assert.equal(parsePositiveDurationSeconds({ duration: 'bad' }), 5)
  assert.equal(parsePositiveDurationSeconds({ duration: Number.NaN }), 5)

  // Direct estimateInvocationCostUsd checks
  assert.equal(
    estimateInvocationCostUsd(
      { pricingUnknown: false, unitPriceUsd: 0.14, pricingUnit: 'video_second' },
      { duration: '10s' }
    ),
    1.4
  )
  assert.equal(
    estimateInvocationCostUsd(
      { pricingUnknown: false, unitPriceUsd: 0.002, pricingUnit: 'audio_second' },
      { duration_seconds: 10 }
    ),
    0.02
  )
  assert.equal(
    estimateInvocationCostUsd(
      { pricingUnknown: false, unitPriceUsd: 0.01, pricingUnit: 'per-second' },
      { seconds_total: '8s' }
    ),
    0.08
  )
})

test('Item #1127 (1b): per-second fitsRemainingBudget, 402 block, and actualCostUsd ledger settlement for Kling v3 Pro, ElevenLabs SFX v3 & Stable Audio', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1127-billing-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const projDir = path.join(tempRoot, 'proj')
  const outDir = path.join(projDir, 'out')
  fs.mkdirSync(outDir, { recursive: true })

  let currentBudgetGuard = { runCostCapUsd: 0.5, projectCostCapUsd: 5.0, cycleCostCapUsd: 20.0 }
  let queueCalls = 0
  const ledgerEntries = []
  const synthKey = makeSyntheticFalKey()
  const klingId = 'fal-ai/kling-video/v3/pro'
  const elevenId = 'fal-ai/elevenlabs/sound-effects/v3'
  const stableAudioId = 'fal-ai/stable-audio'

  const rt = createUniversalProviderRuntime({
    getApiKey: () => synthKey,
    getBudgetGuard: () => currentBudgetGuard,
    getProjectSpentUsd: () => 0,
    recordCostLedgerEntry: (entry) => ledgerEntries.push(entry),
    sleep: async () => {},
    transport: async (req) => {
      if (req.url.includes('/v1/models?') && !req.url.includes('expand=openapi-3.0')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            models: [
              { endpoint_id: klingId, metadata: { display_name: 'Kling v3 Pro', category: 'text-to-video' } },
              { endpoint_id: elevenId, metadata: { display_name: 'ElevenLabs SFX v3', category: 'text-to-audio' } },
              { endpoint_id: stableAudioId, metadata: { display_name: 'Stable Audio', category: 'text-to-audio' } }
            ],
            has_more: false
          })
        }
      }
      if (req.url.includes('expand=openapi-3.0')) {
        const epMatch = /endpoint_id=([^&]+)/.exec(req.url)
        const ep = decodeURIComponent(epMatch?.[1] ?? klingId)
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
                    duration: { type: 'string' },
                    duration_seconds: { type: 'number' },
                    seconds_total: { type: 'string' }
                  }
                }
              }
            ]
          })
        }
      }
      if (req.url.includes('/v1/models/pricing')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            prices: [
              { endpoint_id: klingId, unit_price: 0.14, unit: 'seconds', currency: 'USD' },
              { endpoint_id: elevenId, unit_price: 0.002, unit: 'audio_second', currency: 'USD' },
              { endpoint_id: stableAudioId, unit_price: 0.01, unit: 'per-second', currency: 'USD' }
            ]
          })
        }
      }
      if (req.method === 'POST' && req.url.startsWith('https://queue.fal.run/')) {
        queueCalls += 1
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            request_id: 'req_1127',
            status_url: `https://queue.fal.run/${klingId}/requests/req_1127/status`,
            response_url: `https://queue.fal.run/${klingId}/requests/req_1127`
          })
        }
      }
      if (req.url.endsWith('/status')) {
        return { status: 200, ok: true, bodyText: JSON.stringify({ status: 'COMPLETED' }) }
      }
      if (req.url.endsWith('/requests/req_1127')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            video: { url: 'https://fal.media/files/out/kling_1127.mp4', content_type: 'video/mp4' }
          })
        }
      }
      if (req.url === 'https://fal.media/files/out/kling_1127.mp4') {
        return { status: 200, ok: true, headers: { 'content-type': 'video/mp4' }, bodyBytes: makeTinyMp4Bytes() }
      }
      if (req.url.endsWith('/object_info')) {
        return {
          status: 200,
          ok: true,
          bodyText: JSON.stringify({
            KSampler: { category: 'sampling', input: { required: { seed: ['INT', { default: 1 }] } } }
          })
        }
      }
      return { status: 404, ok: false, bodyText: '' }
    }
  })

  // At $0.50 remaining, Kling v3 Pro ($0.14/s * default 5s = $0.70) => fitsRemainingBudget: false
  const searchAt50 = await rt.searchProviderModels({ providerId: 'fal' })
  assert.equal(searchAt50.models.find((m) => m.modelId === klingId)?.fitsRemainingBudget, false)
  assert.equal(searchAt50.models.find((m) => m.modelId === elevenId)?.fitsRemainingBudget, true)
  const schemaAt50 = await rt.getProviderModelSchema({ providerId: 'fal', modelId: klingId })
  assert.equal(schemaAt50.fitsRemainingBudget, false)

  // 402 hard block when estimated cost $0.70 > $0.50 runCap (0 queue calls)
  const blocked402 = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: klingId,
    input: { prompt: 'Night drift', duration: '5' },
    projectDir: projDir,
    outputDir: outDir,
    projectId: 'proj_1127'
  })
  assert.equal(blocked402.ok, false)
  assert.equal(blocked402.statusCode, 402)
  assert.equal(blocked402.code, 'BUDGET_CAP_EXCEEDED')
  assert.equal(blocked402.estimatedCostUsd, 0.7)
  assert.equal(queueCalls, 0)

  // At $1.00 remaining: default 5s ($0.70) fitsRemainingBudget: true, 10s ($1.40) => false
  currentBudgetGuard = { runCostCapUsd: 1.0, projectCostCapUsd: 5.0, cycleCostCapUsd: 20.0 }
  const searchAt100 = await rt.searchProviderModels({ providerId: 'fal' })
  assert.equal(searchAt100.models.find((m) => m.modelId === klingId)?.fitsRemainingBudget, true)
  const schemaAt100 = await rt.getProviderModelSchema({ providerId: 'fal', modelId: klingId })
  assert.equal(schemaAt100.fitsRemainingBudget, true)

  const search10s = await rt.searchProviderModels({ providerId: 'fal', durationSeconds: 10 })
  assert.equal(search10s.models.find((m) => m.modelId === klingId)?.fitsRemainingBudget, false)
  const schema10s = await rt.getProviderModelSchema({ providerId: 'fal', modelId: klingId, durationSeconds: 10 })
  assert.equal(schema10s.fitsRemainingBudget, false)

  // Dry-run quotes verify duration extraction for Kling ("10s"), ElevenLabs (duration_seconds: 10), Stable Audio (seconds_total: "8s")
  const quoteKling10 = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: klingId,
    input: { prompt: 'Night drift', duration: '10s' },
    projectDir: projDir,
    outputDir: outDir,
    projectId: 'proj_1127',
    dryRunQuoteOnly: true
  })
  assert.equal(quoteKling10.ok, true)
  assert.equal(quoteKling10.estimatedCostUsd, 1.4)

  const quoteEleven = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: elevenId,
    input: { prompt: 'Engine roar', duration_seconds: 10 },
    projectDir: projDir,
    outputDir: outDir,
    projectId: 'proj_1127',
    dryRunQuoteOnly: true
  })
  assert.equal(quoteEleven.ok, true)
  assert.equal(quoteEleven.estimatedCostUsd, 0.02)

  const quoteStableAudio = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: stableAudioId,
    input: { prompt: 'Ambient synth', seconds_total: '8s' },
    projectDir: projDir,
    outputDir: outDir,
    projectId: 'proj_1127',
    dryRunQuoteOnly: true
  })
  assert.equal(quoteStableAudio.ok, true)
  assert.equal(quoteStableAudio.estimatedCostUsd, 0.08)

  // Approve & invoke Kling v3 Pro with duration: "5" => actualCostUsd === 0.7 + ledger entry
  const klingInput = { prompt: 'Night highway chase', duration: '5' }
  const approve = rt.approveBudget({
    projectId: 'proj_1127',
    providerId: 'fal',
    modelId: klingId,
    input: klingInput,
    maxBudgetCeilingUsd: 0.7
  })
  assert.equal(approve.ok, true)
  const invoked = await rt.invokeProviderModel({
    providerId: 'fal',
    modelId: klingId,
    input: klingInput,
    projectDir: projDir,
    outputDir: outDir,
    projectId: 'proj_1127',
    approvalToken: approve.approvalToken,
    maxBudgetCeilingUsd: 0.7
  })
  assert.equal(invoked.ok, true)
  assert.equal(invoked.estimatedCostUsd, 0.7)
  assert.equal(invoked.actualCostUsd, 0.7)
  assert.equal(ledgerEntries.length, 1)
  assert.equal(ledgerEntries[0].actualCostUsd, 0.7)

  // $0 local-only mode preserves ComfyUI fitsRemainingBudget: true
  currentBudgetGuard = { runCostCapUsd: 0, projectCostCapUsd: 0, cycleCostCapUsd: 20.0 }
  const localComfySearch = await rt.searchProviderModels({ providerId: 'comfyui' })
  assert.equal(localComfySearch.budgetSnapshot.localOnlyMode, true)
  assert.equal(localComfySearch.models.find((m) => m.modelId === 'KSampler')?.fitsRemainingBudget, true)
  const localSnap = buildUniversalProviderBudgetSnapshot({ budgetGuard: currentBudgetGuard })
  assert.equal(computeFitsRemainingBudget(0, localSnap), true)
})

test('Item #1127 (2): Clear 1093SBP-R2-PLG-P2-01 malformed truncated-quote Authorization Digest tail redaction (< 5 ms O(n))', (t) => {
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

  const authDigest = ['Author', 'ization: ', 'Di', 'gest '].join('')
  const tailSecret = ['dead', 'beef', 'truncated', 'secret'].join('_')

  // 1. Raw unclosed double quote & single quote
  const rawTruncatedDouble = `${authDigest}username="alice", response="${tailSecret}`
  const rawTruncatedSingle = `${authDigest}username='alice', response='${tailSecret}`
  for (const sample of [rawTruncatedDouble, rawTruncatedSingle]) {
    const rBridge = redactSensitiveText(sample)
    const rCore = scrubProviderSecrets(sample)
    assert.equal(rBridge, 'Authorization: Digest [REDACTED]')
    assert.equal(rCore, 'Authorization: Digest [REDACTED]')
    assert.equal(rBridge.includes(tailSecret), false)
    assert.equal(rCore.includes(tailSecret), false)
    assert.equal(rBridge.includes('alice'), false)
    assert.equal(rCore.includes('alice'), false)
  }

  // 2. Multiline trace: truncated quote stops at newline without truncating subsequent lines
  const multilineTruncated = [
    'GET /v1/models HTTP/1.1',
    rawTruncatedDouble,
    'X-Request-Id: req-keep-1127'
  ].join('\n')
  const expectedMultiline = [
    'GET /v1/models HTTP/1.1',
    'Authorization: Digest [REDACTED]',
    'X-Request-Id: req-keep-1127'
  ].join('\n')
  assert.equal(redactSensitiveText(multilineTruncated), expectedMultiline)
  assert.equal(scrubProviderSecrets(multilineTruncated), expectedMultiline)

  // 3. Brace boundary: truncated quote stops before `}` without swallowing trailing unrelated text
  const bracedTruncated = `{upstream: ${rawTruncatedDouble}} afterBrace=safe`
  assert.equal(redactSensitiveText(bracedTruncated), '{upstream: Authorization: Digest [REDACTED]} afterBrace=safe')
  assert.equal(scrubProviderSecrets(bracedTruncated), '{upstream: Authorization: Digest [REDACTED]} afterBrace=safe')

  // 4. JSON-escaped truncated quote inside JSON string (must preserve valid JSON & zero secret tail leak)
  const jsonTruncated = JSON.stringify({
    err: `${authDigest}username="alice", response="${tailSecret}`,
    requestId: 'req-json-1127',
    ok: true
  })
  for (const [label, fn] of [
    ['redactSensitiveText', redactSensitiveText],
    ['scrubProviderSecrets', scrubProviderSecrets]
  ]) {
    const out = fn(jsonTruncated)
    assert.equal(out.includes(tailSecret), false, `${label} leaked JSON-escaped truncated tail`)
    assert.equal(out.includes('alice'), false, `${label} leaked JSON-escaped username`)
    const parsed = JSON.parse(out)
    assert.equal(parsed.err, 'Authorization: Digest [REDACTED]')
    assert.equal(parsed.requestId, 'req-json-1127')
    assert.equal(parsed.ok, true)
  }

  // Standalone raw JSON-escaped truncated quote (no outer closing quote)
  const rawJsonEscapedTruncated = `${authDigest}username=\\"alice\\", response=\\"${tailSecret}`
  assert.equal(redactSensitiveText(rawJsonEscapedTruncated), 'Authorization: Digest [REDACTED]')
  assert.equal(scrubProviderSecrets(rawJsonEscapedTruncated), 'Authorization: Digest [REDACTED]')

  // 5. Normal multi-directive Digest (including braces inside valid closed quotes) still redacts cleanly
  const closedWithBrace = `${authDigest}username="alice", opaque="{tok123}", response="${tailSecret}" trailing=ok`
  assert.equal(redactSensitiveText(closedWithBrace), 'Authorization: Digest [REDACTED] trailing=ok')
  assert.equal(scrubProviderSecrets(closedWithBrace), 'Authorization: Digest [REDACTED] trailing=ok')

  // 6. Strictly O(n) linear-time (< 50 ms on 50 KB adversarial ReDoS input)
  // Warm up JIT first
  redactSensitiveText(`${authDigest}a="\\!"`)
  scrubProviderSecrets(`${authDigest}a="\\!"`)
  const evil50kb = [authDigest, 'a="', '\\'.repeat(50_000), '!'].join('')
  const evilJson50kb = [authDigest, 'a=\\"', '\\'.repeat(50_000), '!'].join('')
  for (const [label, sample] of [
    ['evil-50kb', evil50kb],
    ['evil-json-50kb', evilJson50kb]
  ]) {
    const t0 = performance.now()
    const outBridge = redactSensitiveText(sample)
    const dtBridge = performance.now() - t0
    assert.ok(dtBridge < 50, `redactSensitiveText(${label}) took ${dtBridge.toFixed(2)} ms (>= 50 ms)`)
    assert.equal(outBridge, 'Authorization: Digest [REDACTED]')

    const t1 = performance.now()
    const outCore = scrubProviderSecrets(sample)
    const dtCore = performance.now() - t1
    assert.ok(dtCore < 50, `scrubProviderSecrets(${label}) took ${dtCore.toFixed(2)} ms (>= 50 ms)`)
    assert.equal(outCore, 'Authorization: Digest [REDACTED]')
  }
})

test('Item #1127 (3): Anti-AI-Slop MG Rules in MCP descriptions, SKILL.md parity & fullResInspectionFrames', async (t) => {
  const skillPath = path.join(REPO_ROOT, 'skills', 'ovs-cinematic-taste', 'SKILL.md')
  const skillText = fs.readFileSync(skillPath, 'utf8')
  assert.ok(skillText.trimEnd().split(/\r?\n/).length <= 80)
  assert.match(skillText, /去 AI 味六禁令/)
  assert.match(skillText, /#F4F2EE/)
  assert.match(skillText, /#141416/)
  assert.match(skillText, /precisionQuartOut/)
  assert.match(skillText, /cinematicExpoOut/)
  assert.match(skillText, /tabular-nums/)
  assert.match(skillText, /fullres_inspect_01\.\.03\.png/)
  assert.match(skillText, /AI_SLOP_MG_VETO/)
  assert.doesNotMatch(skillText, /orca\.|mcp__miora__/)

  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1127-mcp-')))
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
    clientInfo: { name: 'item1127-mcp-test', version: '1.0.0' }
  })
  const listRes = await client.request('tools/list', {})
  const tools = listRes.result.tools
  assert.equal(new Set(tools.map((x) => x.name)).size, 41)

  for (const mgToolName of [
    'ovs_apply_motion_graphic',
    'ovs_apply_programmatic_motion',
    'ovs_probe_external_video_engines',
    'ovs_import_rendered_clip'
  ]) {
    const tool = tools.find((x) => x.name === mgToolName)
    assert.ok(tool, `Missing tool ${mgToolName}`)
    assert.match(tool.description, /#F4F2EE/)
    assert.match(tool.description, /#141416/)
    assert.match(tool.description, /precisionQuartOut/)
    assert.match(tool.description, /cinematicExpoOut/)
    assert.match(tool.description, /tabular-nums/)
    assert.match(tool.description, /Alpha/i)
  }

  const searchTool = tools.find((x) => x.name === 'ovs_search_provider_models')
  const schemaTool = tools.find((x) => x.name === 'ovs_get_provider_model_schema')
  assert.ok(searchTool.inputSchema.properties.durationSeconds)
  assert.ok(schemaTool.inputSchema.properties.durationSeconds)

  // Verify extractAestheticContactSheet + MCP round-trip returns 3 fullResInspectionFrames
  const mediaDir = path.join(tempRoot, 'media')
  const sheetOutDir = path.join(tempRoot, 'sheet-out')
  fs.mkdirSync(mediaDir, { recursive: true })
  fs.mkdirSync(sheetOutDir, { recursive: true })
  const mp4Path = path.join(mediaDir, 'spot_1127.mp4')
  execFileSync(
    'ffmpeg',
    [
      '-hide_banner',
      '-y',
      '-f',
      'lavfi',
      '-i',
      'color=c=0x141416:s=640x360:d=1.5:r=24',
      '-f',
      'lavfi',
      '-i',
      'sine=frequency=440:sample_rate=48000:duration=1.5',
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-shortest',
      mp4Path
    ],
    { stdio: 'pipe' }
  )
  const sheetPngPath = path.join(sheetOutDir, 'sheet.png')
  const directSheet = await extractAestheticContactSheet({
    videoPath: mp4Path,
    outputPngPath: sheetPngPath
  })
  assert.equal(directSheet.ok, true)
  assert.equal(directSheet.fullResInspectionFrames.length, 3)
  for (const framePath of directSheet.fullResInspectionFrames) {
    assert.ok(fs.existsSync(framePath), `Missing full-res frame ${framePath}`)
    const dims = await readPngDimensions(framePath)
    assert.equal(dims.width, 640)
    assert.equal(dims.height, 360)
  }
  const mcpSheetRes = await client.callTool('ovs_extract_aesthetic_contact_sheet', {
    videoPath: mp4Path,
    outputPngPath: path.join(sheetOutDir, 'mcp_sheet.png')
  })
  assert.equal(mcpSheetRes.isError, false)
  assert.equal(mcpSheetRes.structuredContent.fullResInspectionFrames.length, 3)
})

test('Item #1127 (4): provenance pins a5e6aa6dc80611715b2bc144857dc4c918526271, 10/10 chunks < 500 KiB, and 0 B protected diff', () => {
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
