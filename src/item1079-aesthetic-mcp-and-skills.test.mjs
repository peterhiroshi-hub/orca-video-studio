// Item #1079 Slice P0-B (`BO-210`) plugin acceptance suite:
// 1. MCP stdio round-trip (`ovs_extract_aesthetic_contact_sheet` & `ovs_manage_aesthetic_sim`)
// 2. Real FFmpeg 1920x1080 4x3 PNG contact sheet + telemetry <= 5.0s, 12-slot distribution, symlink & %03d guards
// 3. Atomic SIM store (`0700`/`0600`), secret rejection, <= 3 mutations/cycle, RRSI pruning, top-K retrieval & rollback
// 4. Bundled `skills/ovs-cinematic-taste/SKILL.md` contract & zero banned tokens
// 5. Pinned Core SHA `b2c478a802de30bea338cccf72ef2a731e40795a`, 10/10 vendor chunks < 500 KiB, UI symbols & 0 B protected diff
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
  appendCreativeSimRules,
  computeSimSnapshotHash,
  extractAestheticContactSheet,
  manageAestheticSim,
  readPngDimensions,
  selectContactSheetTimestamps
} from './aesthetic-mcp-core.mjs'
import { BANNED_TEAM_JARGON_TOKENS } from './dual-carrier-runtime.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.join(__dirname, 'mcp-server.mjs')
const VENDOR_DIR = path.join(__dirname, 'editor', 'vendor')
const PINNED_CORE_SHA = 'b2c478a802de30bea338cccf72ef2a731e40795a'
const CHUNK_LIMIT_500_KIB = 500 * 1024 // 512,000 B

function resolveFfmpegBin() {
  for (const candidate of ['/opt/homebrew/bin/ffmpeg', '/usr/local/bin/ffmpeg', 'ffmpeg']) {
    if (candidate === 'ffmpeg' || fs.existsSync(candidate)) {
      return candidate
    }
  }
  return 'ffmpeg'
}

function synthesizeFixtureMp4(mp4Path, durationSec = 2.5) {
  execFileSync(
    resolveFfmpegBin(),
    [
      '-hide_banner',
      '-y',
      '-f',
      'lavfi',
      '-i',
      `color=c=0x2B4C7E:s=640x360:d=${durationSec}:r=24,drawbox=x=80:y=60:w=220:h=140:color=0xE89B3C:t=fill`,
      '-f',
      'lavfi',
      '-i',
      `sine=frequency=440:duration=${durationSec}`,
      '-c:v',
      'libx264',
      '-preset',
      'ultrafast',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      mp4Path
    ],
    { shell: false, stdio: 'ignore', timeout: 15_000 }
  )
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

test('Item #1079 BO-210 (1): selectContactSheetTimestamps distributes 12 slots across [0, duration] even without clips metadata', () => {
  const slots120 = selectContactSheetTimestamps(120)
  assert.equal(slots120.length, 12)
  assert.ok(slots120[0] >= 0)
  assert.ok(slots120[slots120.length - 1] >= 119)
  // Ensure no 48s-119s blind gap exists when clips metadata is omitted
  const midToLate = slots120.filter((t) => t > 48 && t < 119)
  assert.ok(midToLate.length >= 5, `Expected dense coverage in (48, 119), got ${JSON.stringify(slots120)}`)
  for (let i = 1; i < slots120.length; i += 1) {
    assert.ok(slots120[i] > slots120[i - 1], `Timestamps must be strictly sorted: ${JSON.stringify(slots120)}`)
  }
})

test('Item #1079 BO-210 (1): MCP stdio round-trip for ovs_extract_aesthetic_contact_sheet & ovs_manage_aesthetic_sim', async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1079-mcp-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))

  const mediaDir = path.join(root, 'media')
  const outDir = path.join(root, 'out')
  const stateDir = path.join(root, 'state')
  const simStorePath = path.join(stateDir, 'aesthetic-sim.json')
  fs.mkdirSync(mediaDir, { recursive: true })
  fs.mkdirSync(outDir, { recursive: true })

  const mp4Path = path.join(mediaDir, 'spot.mp4')
  synthesizeFixtureMp4(mp4Path, 2.5)
  const outPngPath = path.join(outDir, 'contact_sheet.png')

  const client = startMcpClient({
    OVS_STATE_FILE: path.join(root, 'studio-state.json'),
    OVS_STATE_DIR: stateDir,
    OVS_AESTHETIC_SIM_FILE: simStorePath
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1079-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)

  const listRes = await client.request('tools/list', {})
  const toolNames = listRes.result.tools.map((tool) => tool.name)
  assert.ok(toolNames.includes('ovs_extract_aesthetic_contact_sheet'))
  assert.ok(toolNames.includes('ovs_manage_aesthetic_sim'))
  assert.equal(new Set(toolNames).size, 39)

  // Real FFmpeg contact sheet via MCP stdio (<= 5.0s, 1920x1080 PNG + telemetry)
  const extractRes = await client.callTool('ovs_extract_aesthetic_contact_sheet', {
    videoPath: mp4Path,
    outputPngPath: outPngPath
  })
  assert.equal(extractRes.isError, false, JSON.stringify(extractRes))
  const sheet = extractRes.structuredContent
  assert.equal(sheet.ok, true)
  assert.equal(sheet.width, 1920)
  assert.equal(sheet.height, 1080)
  assert.equal(sheet.sampleTimestampsSec.length, 12)
  assert.equal(sheet.tileLabels.length, 12)
  assert.ok(sheet.elapsedMs <= 5000, `Expected contact sheet extraction <= 5000ms, got ${sheet.elapsedMs}ms`)
  assert.equal(sheet.telemetry.blackFrameRatio, 0)
  assert.ok(Number.isFinite(sheet.telemetry.lumaStats.meanYavg))
  assert.ok(Number.isFinite(sheet.telemetry.audioStats.integratedLufs))

  const pngDims = await readPngDimensions(outPngPath)
  assert.deepEqual(pngDims, { width: 1920, height: 1080 })

  // Rejects %03d frame-sequence placeholder in outputPngPath
  const patternErr = await client.callTool('ovs_extract_aesthetic_contact_sheet', {
    videoPath: mp4Path,
    outputPngPath: path.join(outDir, 'frame_%03d.png')
  })
  assert.equal(patternErr.isError, true)
  assert.equal(patternErr.structuredContent.code, 'INVALID_FILE_PATH')

  // Rejects ancestor symlink in outputPngPath (pre-mkdir guard) AND symlinked videoPath
  const realTarget = path.join(root, 'real-target')
  fs.mkdirSync(realTarget, { recursive: true })
  const symlinkParent = path.join(root, 'symlink-parent')
  fs.symlinkSync(realTarget, symlinkParent)
  const ancestorErr = await client.callTool('ovs_extract_aesthetic_contact_sheet', {
    videoPath: mp4Path,
    outputPngPath: path.join(symlinkParent, 'new-subdir', 'sheet.png')
  })
  assert.equal(ancestorErr.isError, true)
  assert.equal(ancestorErr.structuredContent.code, 'SANDBOX_VIOLATION')
  assert.equal(fs.existsSync(path.join(realTarget, 'new-subdir')), false)

  const symlinkVideo = path.join(mediaDir, 'linked.mp4')
  fs.symlinkSync(mp4Path, symlinkVideo)
  const symlinkVideoErr = await client.callTool('ovs_extract_aesthetic_contact_sheet', {
    videoPath: symlinkVideo,
    outputPngPath: path.join(outDir, 'should_not_exist.png')
  })
  assert.equal(symlinkVideoErr.isError, true)
  assert.equal(symlinkVideoErr.structuredContent.code, 'SANDBOX_VIOLATION')

  // Also test direct helper rejects non-darwin ancestor / traversal
  await assert.rejects(
    () =>
      extractAestheticContactSheet({
        videoPath: `${mediaDir}/../media/spot.mp4`,
        outputPngPath: outPngPath
      }),
    (err) => err.code === 'SANDBOX_VIOLATION'
  )

  // Secret rejection fail-closed on ovs_manage_aesthetic_sim
  for (const secretText of [
    'use sk-proj-secret1234567890abcdef',
    'token fal_prod_secret_9911',
    '-----BEGIN RSA PRIVATE KEY----- MIIEowIBAAKCAQEA'
  ]) {
    const secRes = await client.callTool('ovs_manage_aesthetic_sim', {
      action: 'adopt',
      rules: [
        {
          ruleId: 'secret_reject_rule',
          scopeTag: 'global',
          problemClass: 'security',
          hypothesisZh: 'no secrets',
          actionableDirectiveZh: secretText,
          beforeScore: 70,
          afterScore: 88
        }
      ]
    })
    assert.equal(secRes.isError, true)
    assert.equal(secRes.structuredContent.code, 'STATE_SECRET_REJECTED')
  }
  assert.equal(fs.existsSync(simStorePath), false)

  // Rejects > 3 mutations per cycle
  const overCapRes = await client.callTool('ovs_manage_aesthetic_sim', {
    action: 'adopt',
    rules: [1, 2, 3, 4].map((idx) => ({
      ruleId: `over_${idx}`,
      scopeTag: 'global',
      problemClass: 'cap',
      hypothesisZh: `h${idx}`,
      actionableDirectiveZh: `规则${idx} 保持主体清晰`,
      beforeScore: 78,
      afterScore: 88
    }))
  })
  assert.equal(overCapRes.isError, true)
  assert.equal(overCapRes.structuredContent.code, 'INVALID_SCHEMA')

  // Full adopt -> query -> rollback round-trip via MCP stdio
  const adopt1 = await client.callTool('ovs_manage_aesthetic_sim', {
    action: 'adopt',
    rules: [
      {
        ruleId: 'taste_global_01',
        scopeTag: 'global',
        problemClass: 'typography_restraint',
        hypothesisZh: '字卡缩小并靠边可避免遮挡主体',
        actionableDirectiveZh: '字卡更克制靠边',
        beforeScore: 80,
        afterScore: 91
      }
    ]
  })
  assert.equal(adopt1.isError, false)
  assert.equal(adopt1.structuredContent.ok, true)
  assert.match(adopt1.structuredContent.rollbackSnapshotHash, /^[a-f0-9]{64}$/)
  assert.equal(adopt1.structuredContent.activeCount, 1)

  // Verify 0700 dir / 0600 file permissions
  const dirMode = fs.statSync(stateDir).mode & 0o777
  const fileMode = fs.statSync(simStorePath).mode & 0o777
  assert.equal(dirMode, 0o700)
  assert.equal(fileMode, 0o600)

  const query1 = await client.callTool('ovs_manage_aesthetic_sim', {
    action: 'query',
    scopeTag: 'brand-launch',
    limit: 5
  })
  assert.equal(query1.isError, false)
  assert.equal(query1.structuredContent.rules.length, 1)
  assert.equal(query1.structuredContent.rules[0].actionableDirectiveZh, '字卡更克制靠边')

  const adopt2 = await client.callTool('ovs_manage_aesthetic_sim', {
    action: 'adopt',
    rules: [
      {
        ruleId: 'taste_launch_02',
        scopeTag: 'brand-launch',
        problemClass: 'rhythm',
        hypothesisZh: '加快开场切换提升留存',
        actionableDirectiveZh: '节奏加快多硬切',
        beforeScore: 82,
        afterScore: 89
      }
    ]
  })
  assert.equal(adopt2.isError, false)
  assert.equal(adopt2.structuredContent.activeCount, 2)

  // Rollback by ruleId
  const rbRule = await client.callTool('ovs_manage_aesthetic_sim', {
    action: 'rollback',
    ruleId: 'taste_launch_02'
  })
  assert.equal(rbRule.isError, false)
  assert.equal(rbRule.structuredContent.restored, true)
  assert.deepEqual(rbRule.structuredContent.rolledBackRuleIds, ['taste_launch_02'])
  assert.deepEqual(
    rbRule.structuredContent.rules.map((r) => r.ruleId),
    ['taste_global_01']
  )

  // Deterministic rollback by rollbackSnapshotHash back to zero active rules (preserving ROLLED_BACK audit)
  const rbHash = await client.callTool('ovs_manage_aesthetic_sim', {
    action: 'rollback',
    rollbackSnapshotHash: adopt1.structuredContent.rollbackSnapshotHash
  })
  assert.equal(rbHash.isError, false)
  assert.equal(rbHash.structuredContent.restored, true)
  assert.deepEqual(rbHash.structuredContent.rules, [])
  assert.match(rbHash.structuredContent.snapshotHash, /^[a-f0-9]{64}$/)
  assert.notEqual(rbHash.structuredContent.snapshotHash, adopt1.structuredContent.snapshotHash)
  const persistedAfterRb = JSON.parse(fs.readFileSync(simStorePath, 'utf8'))
  assert.equal(persistedAfterRb.snapshotHash, computeSimSnapshotHash(persistedAfterRb.rules))
  assert.ok(persistedAfterRb.rules.every((r) => r.status === 'ROLLED_BACK'))

  // Verify RRSI dedup, soft/hard pruning (20/50), and top-K (<= 5) retrieval
  const isolatedStore = path.join(root, 'rrsi', 'aesthetic-sim.json')
  for (let batch = 0; batch < 8; batch += 1) {
    const mutations = []
    for (let j = 0; j < 3; j += 1) {
      const idx = batch * 3 + j + 1
      mutations.push({
        ruleId: `rrsi_${idx}`,
        scopeTag: idx % 2 === 0 ? 'global' : 'product-spot',
        problemClass: `cls_${idx}`,
        hypothesisZh: `假设 ${idx}`,
        actionableDirectiveZh: `指令 ${idx} 保持画面清晰`,
        beforeScore: 70,
        afterScore: 75 + (idx % 20)
      })
    }
    appendCreativeSimRules(mutations, { storePath: isolatedStore })
  }
  const prunedQuery = manageAestheticSim(
    { action: 'query', scopeTag: 'product-spot', limit: 5 },
    { storePath: isolatedStore }
  )
  assert.ok(prunedQuery.activeCount <= 20, `Expected soft-pruned activeCount <= 20, got ${prunedQuery.activeCount}`)
  assert.equal(prunedQuery.rules.length, 5)
})

test('Item #1079 BO-210 (2): skills/ovs-cinematic-taste/SKILL.md satisfies contract, <= 80 lines, and 0 banned tokens', () => {
  const skillPath = path.join(REPO_ROOT, 'skills', 'ovs-cinematic-taste', 'SKILL.md')
  assert.ok(fs.existsSync(skillPath), 'skills/ovs-cinematic-taste/SKILL.md must exist')
  const content = fs.readFileSync(skillPath, 'utf8')
  const lines = content.trimEnd().split(/\r?\n/)
  assert.ok(lines.length <= 80, `SKILL.md must be <= 80 lines, got ${lines.length}`)
  for (const token of BANNED_TEAM_JARGON_TOKENS) {
    assert.equal(content.includes(token), false, `SKILL.md must not contain banned token "${token}"`)
  }
  assert.match(content, /^---\r?\nname:\s*ovs-cinematic-taste\r?\n/)
  assert.match(content, /Director Taste Ten Commandments/)
  assert.match(content, />=\s*85/)
  assert.match(content, /\bovs_extract_aesthetic_contact_sheet\b/)
  assert.match(content, /\bD6_visual_purity\b/)
})

test('Item #1079 BO-210 (3): provenance pins b2c478a802de30bea338cccf72ef2a731e40795a, 10/10 chunks < 500 KiB, exact SHA-256, and UI exports aesthetic symbols', async () => {
  const provenancePath = path.join(VENDOR_DIR, 'provenance.json')
  const provenance = JSON.parse(fs.readFileSync(provenancePath, 'utf8'))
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
    assert.ok(buf.length < CHUNK_LIMIT_500_KIB, `${file} (${buf.length} B) must be strictly < 500 KiB (${CHUNK_LIMIT_500_KIB} B)`)
    assert.ok(buf.length < 524_288, `${file} (${buf.length} B) must be < 524,288 B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }

  const workbenchUi = await import('./editor/vendor/workbench-ui.js')
  assert.equal(typeof workbenchUi.VisualTreatmentCard, 'function')
  assert.equal(typeof workbenchUi.AestheticScoreBadge, 'function')
  assert.equal(typeof workbenchUi.AestheticTasteFeedbackPopover, 'function')

  const componentsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-components.js'), 'utf8')
  const modalsJs = fs.readFileSync(path.join(VENDOR_DIR, 'workbench-modals.js'), 'utf8')
  assert.match(componentsJs, /visual-treatment-card/)
  assert.match(componentsJs, /aesthetic-score-badge/)
  assert.match(modalsJs, /taste-correction-popover/)
})

test('Item #1079 BO-210 (4): protected plugin files retain exact 0-byte diff relative to baseline', () => {
  const baselineHashes = {
    'orca-plugin.json': '0e70fb33f141e23e236d66e525f9e39889717854c852e1ba7d9287af74c50c63',
    'package.json': 'f1331b8e025dd747f34f9d131996d8e09df37272cd534fe9c3914f8490e0aa5e',
    'package-lock.json': '9673310bf8c58a2545ed71d73b44fcfe8b5528c08df40f6648e666a8f69f2ad6',
    'README.md': '6b99c3dbafaabba925a385e0726f96a2e21d9c7afe780e5beacfa041d9ef9d7a'
  }
  for (const [relPath, expectedHash] of Object.entries(baselineHashes)) {
    const content = fs.readFileSync(path.join(REPO_ROOT, relPath))
    assert.equal(
      createHash('sha256').update(content).digest('hex'),
      expectedHash,
      `${relPath} must have 0-byte diff relative to 3549990ceec9e1c7d210d060b1ca5c8a19000054`
    )
  }
})
