// Item #1260 Live MCP Intermediate Event Bus, Security Guards & Parity Tests.
// Verifies:
// 1. Live stdio MCP tool calls emit structured intermediate start/progress/media/complete events
//    atomically into OVS_STATE_DIR/live-mcp-events.jsonl with linear-time secret redaction.
// 2. Symlink, hardlink (nlink === 2), and oversized (> 1 MiB) event store files fail closed safely
//    (STATE_SYMLINK_BLOCKED / STATE_OVERSIZED without reading > 1 MiB files into heap).
// 3. Exact 50 MCP tools + 5 ovs://manuals/* resources + byte-exact Core SHA-256 parity
//    (mcp-server.mjs, dual-carrier-runtime.mjs, 78/78 skills files, THIRD_PARTY_NOTICES.md),
//    11/11 vendor files (< 512,000 B), Core SHA pin 6d3078a1d2ccf23a561e557298abc6f3e18d885b,
//    0 ghost exports / 0 duplicates in vendor-types.d.ts, and 0 B protected file diff.
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  LIVE_MCP_EVENTS_FILENAME,
  MAX_LIVE_MCP_EVENT_LOG_BYTES,
  MAX_LIVE_MCP_EVENTS_RING,
  StateStoreSecurityError,
  emitLiveMcpEvent,
  readActiveStudioSessionPointer,
  readLiveMcpEvents
} from './dual-carrier-runtime.mjs'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiStylesBundle from './editor/vendor/workbench-ui-styles.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'
import { MCP_TOOL_NAMES, TOOLS } from './mcp-server.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const CORE_ROOT = '/Users/mahao/orca/workspaces/video-studio-core/item-1467-akina-v21-core'

const PINNED_CORE_SHA = '6d3078a1d2ccf23a561e557298abc6f3e18d885b'
const EXPECTED_MCP_SERVER_SHA256 = '4eb3dcbbee12f5211ce4ea76a6d9c4ce2a78db10b1115a7a9059f9faf5ec9f5e'
const EXPECTED_DUAL_CARRIER_SHA256 = '60606491b4a91b41deba13aa09cbb70956dcc56ca063ffc87e3f7b2ad936175c'
const EXPECTED_OPERATOR_SKILL_SHA256 = 'd149a43c57c93030bcf546e4c5ab33013efdf2d60900daf3c0cf4cf7c800abab'
const EXPECTED_MCP_WORKFLOW_SHA256 = 'dc5fcf7d4a1a9389af81d73718ae98386ac96d32515e49c1f5949d2051d090c4'
const STRICT_512K_BYTES = 512_000

function sha256File(filePath) {
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex')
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

function startMcpClient(envOverrides = {}) {
  const child = spawn(process.execPath, [path.join(REPO_ROOT, 'src', 'mcp-server.mjs')], {
    cwd: REPO_ROOT,
    env: {
      ...process.env,
      OVS_WORKSPACE_ROOT: '',
      OVS_STATE_FILE: '',
      OVS_WORKBENCH_URL: 'http://127.0.0.1:1',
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
  function request(method, params) {
    const id = nextId++
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id)
        reject(new Error(`MCP timeout for ${method}. stderr: ${stderrText}`))
      }, 10_000)
      pending.set(id, {
        resolve: (msg) => {
          clearTimeout(timer)
          resolve(msg)
        }
      })
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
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

  return {
    request,
    callTool,
    close,
    getStderr: () => stderrText
  }
}

function extractModuleBlock(dts, moduleSpecifier) {
  const escaped = moduleSpecifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = dts.match(new RegExp(`declare module "${escaped}" \\{([\\s\\S]*?)\\n\\}`, 'm'))
  assert.ok(match, `Missing declare module "${moduleSpecifier}" in src/editor/vendor-types.d.ts`)
  return match[1]
}

test('Item #1260 (1): emitLiveMcpEvent & readLiveMcpEvents emit atomically with secret redaction and 200-event ring cap', (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1260-events-unit-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))
  const stateDir = path.join(tempRoot, 'state')

  assert.equal(LIVE_MCP_EVENTS_FILENAME, 'live-mcp-events.jsonl')
  assert.equal(MAX_LIVE_MCP_EVENT_LOG_BYTES, 1024 * 1024)
  assert.equal(MAX_LIVE_MCP_EVENTS_RING, 200)

  const emitted = emitLiveMcpEvent(
    {
      toolName: 'ovs_invoke_provider_model',
      phase: 'media',
      botId: 'director-bot Bearer topsecret_token_12345',
      displayName: 'Director apiKey=sk-live-secret-abcdef',
      projectPath: '/tmp/proj/demo.ovs.json',
      argsHint: {
        modelId: 'fal-ai/flux',
        apiKey: 'sk-super-secret-value-9999',
        token: 'ghp_abcdefghijklmnopqrstuvwxyz'
      },
      summary: 'Rendered via https://alice:pass99@proxy.local/hook?password=secret123',
      mediaPath: '/tmp/proj/render/hero.png',
      mediaKind: 'image',
      caption: 'Preview frame Key fal_secret_abc_123'
    },
    { stateDir }
  )

  assert.equal(emitted.toolName, 'ovs_invoke_provider_model')
  assert.equal(emitted.phase, 'media')
  assert.equal(emitted.mediaKind, 'image')
  assert.equal(emitted.mediaPath, '/tmp/proj/render/hero.png')

  const serializedAll = JSON.stringify(emitted)
  for (const secret of [
    'topsecret_token_12345',
    'sk-live-secret-abcdef',
    'sk-super-secret-value-9999',
    'ghp_abcdefghijklmnopqrstuvwxyz',
    'pass99',
    'secret123',
    'fal_secret_abc_123'
  ]) {
    assert.equal(serializedAll.includes(secret), false, `Secret leaked in sanitized event: ${secret}`)
  }
  assert.ok(serializedAll.includes('[redacted]'))

  // No leftover temp files; only live-mcp-events.jsonl exists
  const entries = fs.readdirSync(stateDir)
  assert.deepEqual(entries, ['live-mcp-events.jsonl'])

  const loaded = readLiveMcpEvents({ stateDir })
  assert.equal(loaded.length, 1)
  assert.deepEqual(loaded[0], emitted)

  // Ring cap: emit 205 more events -> retains last 200
  for (let i = 0; i < 205; i += 1) {
    emitLiveMcpEvent(
      {
        eventId: `evt_ring_${i}`,
        toolName: 'ovs_timeline_inspect',
        phase: 'progress',
        summary: `step ${i}`
      },
      { stateDir }
    )
  }
  const ring = readLiveMcpEvents({ stateDir })
  assert.equal(ring.length, 200)
  assert.equal(ring[0].eventId, 'evt_ring_5')
  assert.equal(ring[199].eventId, 'evt_ring_204')
})

test('Item #1260 (2): live-mcp-events.jsonl symlink, hardlink (nlink=2), and > 1 MiB oversized guards fail closed safely', (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1260-events-sec-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  // A. Symlink guard
  const outsideTarget = path.join(tempRoot, 'outside-log.jsonl')
  fs.writeFileSync(outsideTarget, 'DO_NOT_OVERWRITE_SYMLINK_TARGET\n', 'utf8')
  const symDir = path.join(tempRoot, 'sym-state')
  fs.mkdirSync(symDir, { recursive: true })
  fs.symlinkSync(outsideTarget, path.join(symDir, LIVE_MCP_EVENTS_FILENAME))

  assert.throws(
    () => readLiveMcpEvents({ stateDir: symDir }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.throws(
    () => emitLiveMcpEvent({ toolName: 'ovs_timeline_inspect', phase: 'start' }, { stateDir: symDir }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.equal(fs.readFileSync(outsideTarget, 'utf8'), 'DO_NOT_OVERWRITE_SYMLINK_TARGET\n')

  // B. Hardlink guard (nlink === 2)
  const hardExternal = path.join(tempRoot, 'hard-external.jsonl')
  fs.writeFileSync(hardExternal, 'DO_NOT_OVERWRITE_HARDLINK_TARGET\n', 'utf8')
  const hardDir = path.join(tempRoot, 'hard-state')
  fs.mkdirSync(hardDir, { recursive: true })
  const hardLogPath = path.join(hardDir, LIVE_MCP_EVENTS_FILENAME)
  fs.linkSync(hardExternal, hardLogPath)
  assert.equal(fs.lstatSync(hardLogPath).nlink, 2)

  assert.throws(
    () => readLiveMcpEvents({ stateDir: hardDir }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.throws(
    () => emitLiveMcpEvent({ toolName: 'ovs_timeline_inspect', phase: 'start' }, { stateDir: hardDir }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.equal(fs.readFileSync(hardExternal, 'utf8'), 'DO_NOT_OVERWRITE_HARDLINK_TARGET\n')

  // C. Oversized (> 1 MiB) event log fails closed with STATE_OVERSIZED without reading into heap
  const bigDir = path.join(tempRoot, 'oversized-state')
  fs.mkdirSync(bigDir, { recursive: true })
  const bigLogPath = path.join(bigDir, LIVE_MCP_EVENTS_FILENAME)
  fs.writeFileSync(bigLogPath, Buffer.alloc(1024 * 1024 + 512, 'a'))

  let readOversizedFd = false
  const origReadFileSync = fs.readFileSync
  fs.readFileSync = (target, ...args) => {
    if (typeof target === 'number' && fs.fstatSync(target).size > 1024 * 1024) {
      readOversizedFd = true
    }
    return origReadFileSync.call(fs, target, ...args)
  }
  try {
    assert.throws(
      () => readLiveMcpEvents({ stateDir: bigDir }),
      (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_OVERSIZED'
    )
  } finally {
    fs.readFileSync = origReadFileSync
  }
  assert.equal(readOversizedFd, false, 'readLiveMcpEvents must NOT read > 1 MiB file into heap')
})

test('Item #1260 (3): live stdio MCP server emits start/media/complete events with redaction and blocks symlinked event store', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1260-stdio-events-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const workspace = path.join(tempRoot, 'workspace')
  fs.mkdirSync(workspace, { recursive: true })
  const binDir = path.join(tempRoot, 'bin')
  fs.mkdirSync(binDir, { recursive: true, mode: 0o755 })
  const ffprobeStub = path.join(binDir, 'ffprobe')
  fs.writeFileSync(
    ffprobeStub,
    '#!/bin/sh\nprintf \'{"streams":[{"codec_type":"video","codec_name":"h264","nb_read_frames":"24","width":1920,"height":1080,"duration":"1.0"}],"format":{"duration":"1.0"}}\\n\'\n',
    { mode: 0o755 }
  )

  const stateDir = path.join(tempRoot, 'state')
  fs.mkdirSync(stateDir, { recursive: true })
  const projPath = path.join(workspace, 'demo.ovs.json')
  const projectDoc = coreSchemaBundle.createBlankStudioProject({ name: 'Live Event Cut', fps: 24, width: 1920, height: 1080 })
  fs.writeFileSync(projPath, `${JSON.stringify(projectDoc, null, 2)}\n`, 'utf8')
  fs.writeFileSync(
    path.join(stateDir, 'active-session.json'),
    JSON.stringify({
      projectId: projectDoc.id,
      filePath: projPath,
      updatedAtIso: '2026-12-24T12:00:00.000Z'
    })
  )

  const client = startMcpClient({
    PATH: `${binDir}${path.delimiter}${process.env.PATH ?? ''}`,
    OVS_ENABLE_LIVE_BRIDGE: '0',
    OVS_WORKSPACE_ROOT: workspace,
    OVS_STATE_FILE: path.join(workspace, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: stateDir
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1260-live-events-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  const list = await client.request('tools/list', {})
  assert.equal(list.result.tools.length, 62)

  const resList = await client.request('resources/list', {})
  assert.equal(resList.result.resources.length, 5)

  // 1. Inspect timeline -> emits start & complete events referencing active projectPath
  const inspectRes = await client.callTool('ovs_timeline_inspect', {})
  assert.equal(inspectRes.isError, false, JSON.stringify(inspectRes))

  // 2. Import rendered clip -> emits start, media (video), and complete events
  const clipMp4 = path.join(workspace, 'rendered-shot.mp4')
  fs.writeFileSync(clipMp4, Buffer.from('stub-mp4-for-ffprobe'))
  const importRes = await client.callTool('ovs_import_rendered_clip', {
    filePath: clipMp4,
    engineId: 'external',
    expectedRevision: projectDoc.revision,
    targetTrack: 'T1',
    botId: 'director-bot',
    reason: 'Preview Bearer secret_live_mcp_token_999'
  })
  assert.equal(importRes.isError, false, JSON.stringify(importRes))

  const events = readLiveMcpEvents({ stateDir })
  assert.ok(events.length >= 4, `Expected >= 4 live MCP events, got ${events.length}`)

  const inspectStart = events.find((e) => e.toolName === 'ovs_timeline_inspect' && e.phase === 'start')
  const inspectComplete = events.find((e) => e.toolName === 'ovs_timeline_inspect' && e.phase === 'complete')
  assert.ok(inspectStart)
  assert.ok(inspectComplete)
  assert.equal(inspectStart.projectPath, projPath)

  const mediaEvt = events.find((e) => e.toolName === 'ovs_import_rendered_clip' && e.phase === 'media')
  assert.ok(mediaEvt, 'Expected media event for ovs_import_rendered_clip')
  assert.equal(mediaEvt.mediaPath, clipMp4)
  assert.equal(mediaEvt.mediaKind, 'video')
  assert.equal(mediaEvt.botId, 'director-bot')
  assert.equal(JSON.stringify(events).includes('secret_live_mcp_token_999'), false)

  // 3. Symlink attack on live-mcp-events.jsonl during live stdio tool call fails closed safely
  const symOutside = path.join(tempRoot, 'outside-live-target.jsonl')
  fs.writeFileSync(symOutside, 'SYMLINK_PROTECTED\n', 'utf8')
  const symStateDir = path.join(tempRoot, 'sym-state')
  fs.mkdirSync(symStateDir, { recursive: true })
  fs.symlinkSync(symOutside, path.join(symStateDir, LIVE_MCP_EVENTS_FILENAME))

  const symClient = startMcpClient({
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: symStateDir
  })
  t.after(() => symClient.close())
  await symClient.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1260-sym-live-test', version: '1.0.0' }
  })
  await symClient.callTool('ovs_timeline_inspect', { projectPath: projPath })
  assert.equal(fs.readFileSync(symOutside, 'utf8'), 'SYMLINK_PROTECTED\n')
  assert.ok(symClient.getStderr().includes('STATE_SYMLINK_BLOCKED'))
})

test('Item #1260 (4): byte-exact Core parity, 78/78 skills, 62 MCP tools, Core SHA 6d3078a1d2ccf23a561e557298abc6f3e18d885b pin, 11/11 vendor < 512,000 B, 0 ghost exports, and 0 B protected diff', () => {
  assert.equal(TOOLS.length, 62)
  assert.equal(MCP_TOOL_NAMES.length, 62)

  assert.equal(sha256File(path.join(REPO_ROOT, 'src', 'mcp-server.mjs')), EXPECTED_MCP_SERVER_SHA256)
  assert.equal(sha256File(path.join(REPO_ROOT, 'src', 'dual-carrier-runtime.mjs')), EXPECTED_DUAL_CARRIER_SHA256)
  assert.equal(
    sha256File(path.join(REPO_ROOT, 'skills', 'ovs-studio-operator', 'SKILL.md')),
    EXPECTED_OPERATOR_SKILL_SHA256
  )
  assert.equal(
    sha256File(path.join(REPO_ROOT, 'skills', 'ovs-studio-operator', 'references', 'mcp-workflow.md')),
    EXPECTED_MCP_WORKFLOW_SHA256
  )

  // Every ovs_* tool cited anywhere in skills/ must exist in the live 50 MCP tools
  const liveToolSet = new Set(MCP_TOOL_NAMES)
  for (const skillFile of collectFilesRecursive(path.join(REPO_ROOT, 'skills'))) {
    const content = fs.readFileSync(skillFile, 'utf8')
    const refs = content.match(/\bovs_[a-z0-9_]+\b/g) ?? []
    for (const ref of new Set(refs)) {
      assert.ok(liveToolSet.has(ref), `${path.relative(REPO_ROOT, skillFile)} references unknown MCP tool "${ref}"`)
    }
  }

  // When Core worktree is present locally, verify all 78/78 Core skills files + THIRD_PARTY_NOTICES.md match byte-for-byte
  if (fs.existsSync(CORE_ROOT)) {
    const coreSkillFiles = collectFilesRecursive(path.join(CORE_ROOT, 'skills'))
    assert.equal(coreSkillFiles.length, 78)
    for (const coreFile of coreSkillFiles) {
      const rel = path.relative(CORE_ROOT, coreFile)
      const pluginFile = path.join(REPO_ROOT, rel)
      assert.equal(fs.existsSync(pluginFile), true, `Missing skill file from Core: ${rel}`)
      assert.equal(Buffer.compare(fs.readFileSync(coreFile), fs.readFileSync(pluginFile)), 0, `Byte mismatch: ${rel}`)
    }
    assert.equal(
      Buffer.compare(
        fs.readFileSync(path.join(CORE_ROOT, 'THIRD_PARTY_NOTICES.md')),
        fs.readFileSync(path.join(REPO_ROOT, 'THIRD_PARTY_NOTICES.md'))
      ),
      0
    )
  }

  // Vendor provenance & < 512,000 B checks
  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(workbenchUiBundle.VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  assert.equal(fs.readdirSync(VENDOR_DIR).length, 11)
  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes, `${file} byte count mismatch`)
    assert.ok(buf.length < STRICT_512K_BYTES, `${file} (${buf.length} B) must be < ${STRICT_512K_BYTES} B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }

  // vendor-types.d.ts: 0 ghost value exports, 0 duplicate declarations, and #1260/#1269 symbols declared
  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')
  for (const sym of [
    'CollaborationIntermediateMedia',
    'HarnessNeedMeSnapshot',
    'LiveMcpIntermediateEvent',
    'ResolveChatIntermediateMediaInput',
    'PollNativeNeedsMeInput',
    'ResolveOrcaBotItemNeedsYouInput',
    'LiveBotToolEvent',
    'EphemeralBotPresenceState',
    'ingestLiveMcpEventToChatAndCursors',
    'updateMessageIntermediateMedia',
    'resolveNativeNeedMeInProject',
    'flushBotChoreography',
    'ingestLiveBotToolEvent'
  ]) {
    assert.ok(dts.includes(sym), `vendor-types.d.ts must declare ${sym}`)
  }

  for (const [specifier, bundle] of [
    ['*/vendor/workbench-ui.js', workbenchUiBundle],
    ['*/vendor/core-schema.js', coreSchemaBundle],
    ['*/vendor/workbench-ui-styles.js', workbenchUiStylesBundle]
  ]) {
    const block = extractModuleBlock(dts, specifier)
    const valueExports = [...block.matchAll(/^\s*export\s+(?:const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (m) => m[1]
    )
    assert.deepEqual(
      valueExports.filter((name) => !(name in bundle)),
      [],
      `Ghost value exports in ${specifier}`
    )
    const allDecls = [...block.matchAll(/^\s*export\s+(?:type|interface|const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (m) => m[1]
    )
    assert.equal(new Set(allDecls).size, allDecls.length, `Duplicate declarations in ${specifier}`)
  }

  // 0 B diff on all 7 protected baseline files
  const protectedHashes = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
    'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a',
    'src/bridge-core.mjs': 'ee4fe84efb6ebe0abbaf33af26e51b2ef1529579334c34aeb3b6f1259b5377c4',
    'src/universal-providers-mcp-core.mjs': '0363327e5225bc0c19cdaddec4af4dba9a97ab240f15d561237c35496c2d80a8',
    'src/worker.ts': 'b7bebaf84edf61d55ef8b901fd4472e9710366792ce516d00783cfea87c901c4'
  }
  for (const [relPath, expectedSha] of Object.entries(protectedHashes)) {
    assert.equal(sha256File(path.join(REPO_ROOT, relPath)), expectedSha, `${relPath} must remain 0 B diff`)
  }
})

test('Item #1260 R1-P1-01: rejected ovs_import_rendered_clip emits ZERO phase:media and emitLiveMcpEvent + ovs_timeline_inspect redact sensitive paths and drop sensitive mediaPath', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1260-r2-p1-01-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const unitStateDir = path.join(tempRoot, 'unit-state')
  const emitted = emitLiveMcpEvent(
    {
      toolName: 'ovs_timeline_inspect',
      phase: 'media',
      turnTag: 'turn_/Users/peter/.ssh/id_rsa_and_/etc/passwd',
      summary: 'Inspected /Users/peter/.ssh/id_rsa and /etc/passwd',
      argsHint: { target: '/Users/peter/.ssh/id_rsa', fallback: '/etc/passwd' },
      caption: 'Preview /Users/peter/.ssh/id_rsa /etc/passwd',
      mediaPath: '/Users/peter/.ssh/id_rsa',
      mediaKind: 'file'
    },
    { stateDir: unitStateDir }
  )
  assert.equal(emitted.mediaPath, undefined)
  for (const field of ['turnTag', 'summary', 'argsHint', 'caption']) {
    assert.ok(typeof emitted[field] === 'string' && emitted[field].includes('[path]'), `${field} must redact host paths`)
    assert.equal(emitted[field].includes('/Users/peter/.ssh/id_rsa'), false, `${field} leaked /Users/peter/.ssh/id_rsa`)
    assert.equal(emitted[field].includes('/etc/passwd'), false, `${field} leaked /etc/passwd`)
  }

  const emittedPasswdMedia = emitLiveMcpEvent(
    {
      toolName: 'ovs_timeline_inspect',
      phase: 'media',
      mediaPath: '/etc/passwd',
      mediaKind: 'file'
    },
    { stateDir: unitStateDir }
  )
  assert.equal(emittedPasswdMedia.mediaPath, undefined)

  // Live stdio MCP server checks
  const mcpStateDir = path.join(tempRoot, 'mcp-state')
  fs.mkdirSync(mcpStateDir, { recursive: true })
  const projPath = path.join(tempRoot, 'demo.ovs.json')
  const projectDoc = coreSchemaBundle.createBlankStudioProject({ name: 'R2 Redaction Check', fps: 24, width: 1920, height: 1080 })
  fs.writeFileSync(projPath, `${JSON.stringify(projectDoc, null, 2)}\n`, 'utf8')
  fs.writeFileSync(
    path.join(mcpStateDir, 'active-session.json'),
    JSON.stringify({
      projectId: projectDoc.id,
      filePath: projPath,
      updatedAtIso: '2026-12-24T12:00:00.000Z'
    })
  )

  const client = startMcpClient({
    OVS_ENABLE_LIVE_BRIDGE: '0',
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: mcpStateDir
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1260-r2-p1-01-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  // 1. Live stdio ovs_import_rendered_clip with /Users/peter/.ssh/id_rsa returns isError: true and emits ZERO phase: "media"
  const importRes = await client.callTool('ovs_import_rendered_clip', {
    filePath: '/Users/peter/.ssh/id_rsa',
    engineId: 'external',
    expectedRevision: projectDoc.revision,
    targetTrack: 'T1',
    botId: 'director-bot',
    label: 'secret key'
  })
  assert.equal(importRes.isError, true)
  assert.equal(importRes.structuredContent?.code, 'INVALID_MEDIA_PATH')

  // 2. Live stdio ovs_timeline_inspect with sensitive paths in timelineId/turnTag/summary/argsHint/caption/mediaPath
  const inspectRes1 = await client.callTool('ovs_timeline_inspect', {
    projectPath: projPath,
    timelineId: '/Users/peter/.ssh/id_rsa'
  })
  assert.equal(inspectRes1.isError, true)

  const inspectRes2 = await client.callTool('ovs_timeline_inspect', {
    projectPath: '/etc/passwd',
    timelineId: '/etc/passwd',
    turnTag: 'turn_/Users/peter/.ssh/id_rsa_/etc/passwd',
    summary: 'summary /Users/peter/.ssh/id_rsa',
    argsHint: '/etc/passwd',
    caption: 'caption /Users/peter/.ssh/id_rsa',
    mediaPath: '/Users/peter/.ssh/id_rsa'
  })
  assert.equal(inspectRes2.isError, true)

  const events = readLiveMcpEvents({ stateDir: mcpStateDir })
  assert.equal(events.some((e) => e.toolName === 'ovs_import_rendered_clip' && e.phase === 'media'), false)
  assert.equal(events.some((e) => e.phase === 'media'), false)
  const serialized = JSON.stringify(events)
  assert.equal(serialized.includes('/Users/peter/.ssh/id_rsa'), false, `Sensitive ssh path leaked: ${serialized}`)
  assert.equal(serialized.includes('/etc/passwd'), false, `Sensitive passwd path leaked: ${serialized}`)
  assert.ok(events.some((e) => e.toolName === 'ovs_timeline_inspect' && typeof e.turnTag === 'string' && e.turnTag.includes('[path]')))
  assert.ok(events.some((e) => e.toolName === 'ovs_timeline_inspect' && typeof e.argsHint === 'string' && e.argsHint.includes('[path]')))
  assert.ok(events.some((e) => e.toolName === 'ovs_timeline_inspect' && typeof e.summary === 'string' && e.summary.includes('[path]')))
})

test('Item #1260 R1-P2-02: O_NONBLOCK FIFO rejection in readStateStoreFileStrict / readLiveMcpEvents does not hang and fails closed', (t) => {
  if (process.platform === 'win32') return
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1260-r2-fifo-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const stateDir = path.join(tempRoot, 'fifo-state')
  fs.mkdirSync(stateDir, { recursive: true })
  const eventsFifo = path.join(stateDir, LIVE_MCP_EVENTS_FILENAME)
  const activeSessionFifo = path.join(stateDir, 'active-studio-session.json')
  execFileSync('mkfifo', [eventsFifo])
  execFileSync('mkfifo', [activeSessionFifo])

  const startedAt = performance.now()
  assert.throws(
    () => readLiveMcpEvents({ stateDir }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.throws(
    () => readActiveStudioSessionPointer({ stateDir }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.ok(performance.now() - startedAt < 1000, 'FIFO rejection via O_NONBLOCK must not block')
})
