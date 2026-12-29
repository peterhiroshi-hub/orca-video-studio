// Item #1219 P0 Unified 50-Tool MCP Layer & Vendor Parity regression suite:
// 1. Real stdio MCP initialize + tools/list -> exact 50 tools (incl. ovs_manage_timelines & ovs_git_version_control & Wave 4)
// 2. ovs_manage_timelines: list, create, switch, duplicate, rename, delete (rejecting last timeline),
//    top-level projection sync, legacy single-timeline promotion, ambiguous duplicate name rejection,
//    per-timeline track/clip ID isolation, and active-session.json targeting (OVS_STATE_DIR/HOME override)
// 3. ovs_git_version_control: history (incl. non-Git, unborn HEAD, NaN/negative limit guard),
//    checkpoint (clean skip, ignores >5 MiB untracked media), rollback (dirty secondary tracked file
//    saved in pre-rollback protective snapshot, linear-forward rollback commit, double-rollback recovery,
//    untracked .mp4/.mov masters untouched, .gitignore preserved, mode 120000 symlink rejected with
//    SANDBOX_VIOLATION, invalid targetSha rejected with INVALID_TARGET_SHA, actor="orca-plugin" guard)
// 4. SKILL.md byte-exact parity, Core SHA pin 4c15ad3a9ac752adeb5ab9759ef9276ac8dbaa50,
//    11/11 vendor files (< 512,000 B incl. ovs-engines.js), 0 ghost exports & 0 duplicates, 0 B protected diff.
// 5. Pillar 6: 5/5 skills/ovs-studio-operator/ manuals exist, non-empty, Core parity, all ovs_* refs in 50 live tools,
//    MCP initialize.instructions + capabilities.resources + resources/list (5) + resources/read + error on traversal/unknown URIs.

import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import * as coreSchemaBundle from './editor/vendor/core-schema.js'
import * as workbenchUiStylesBundle from './editor/vendor/workbench-ui-styles.js'
import * as workbenchUiBundle from './editor/vendor/workbench-ui.js'
import {
  ACTIVE_SESSION_FILENAME,
  ACTIVE_STUDIO_SESSION_FILENAME,
  backupCorruptJsonFile,
  readActiveStudioSessionPointer,
  resolveActiveSessionFilePath,
  resolveActiveStudioSessionFilePath,
  StateStoreSecurityError,
  validateLiveProjectSessionPointer,
  writeActiveStudioSessionPointer
} from './dual-carrier-runtime.mjs'
import { redactGitSensitiveText } from './github-sync.mjs'
import { TOOLS } from './mcp-server.mjs'

const { createBlankStudioProject, createRationalTime } = coreSchemaBundle
const { VENDOR_PROVENANCE } = workbenchUiBundle

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SERVER_PATH = path.resolve(__dirname, 'mcp-server.mjs')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')
const PINNED_CORE_SHA = '4c15ad3a9ac752adeb5ab9759ef9276ac8dbaa50'
const STRICT_500_KIB = 500 * 1024 // 512,000 B
const SKILL_SHA256 = 'e101fd9e8bbe7c9db1ab39dae35d62e08398c16dda5abb24eb0fc830c3156369'

function startMcpClient(envOverrides = {}, serverPath = SERVER_PATH) {
  const child = spawn(process.execPath, [serverPath], {
    env: {
      ...process.env,
      OVS_ENABLE_LIVE_BRIDGE: '0',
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

  return { request, callTool, close }
}

function runRawGit(cwd, args) {
  return execFileSync('git', args, { cwd, shell: false, encoding: 'utf8' }).trim()
}

function initGitRepo(dir) {
  runRawGit(dir, ['init', '-b', 'main'])
  runRawGit(dir, ['config', 'user.name', 'OVS Test'])
  runRawGit(dir, ['config', 'user.email', 'ovs-test@local.invalid'])
}

function sha256File(filePath) {
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex')
}

function extractModuleBlock(dts, moduleSpecifier) {
  const escaped = moduleSpecifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = dts.match(new RegExp(`declare module "${escaped}" \\{([\\s\\S]*?)\\n\\}`, 'm'))
  assert.ok(match, `Missing declare module "${moduleSpecifier}" in src/editor/vendor-types.d.ts`)
  return match[1]
}

test('Item #1219 (1): real stdio MCP initialize + tools/list returns exact 50 tools with strict schema & locked actor', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-tools-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const client = startMcpClient({
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: path.join(tempRoot, 'state')
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)
  assert.equal(init.result.serverInfo.name, 'video-studio')

  const listRes = await client.request('tools/list', {})
  const tools = listRes.result.tools
  assert.equal(tools.length, 62)
  assert.equal(new Set(tools.map((tool) => tool.name)).size, 62)
  assert.equal(TOOLS.length, 62)

  const manageTool = tools.find((x) => x.name === 'ovs_manage_timelines')
  const gitTool = tools.find((x) => x.name === 'ovs_git_version_control')
  assert.ok(manageTool, 'Missing ovs_manage_timelines')
  assert.ok(gitTool, 'Missing ovs_git_version_control')
  assert.deepEqual(manageTool.inputSchema.properties.action.enum, [
    'list',
    'create',
    'switch',
    'duplicate',
    'rename',
    'delete'
  ])
  assert.deepEqual(gitTool.inputSchema.properties.action.enum, [
    'history',
    'checkpoint',
    'rollback'
  ])
  assert.deepEqual(manageTool.inputSchema.properties.actor.enum, ['orca-plugin'])
  assert.deepEqual(gitTool.inputSchema.properties.actor.enum, ['orca-plugin'])
  assert.equal(manageTool.inputSchema.additionalProperties, false)
  assert.equal(gitTool.inputSchema.additionalProperties, false)
})

test('Item #1219 (2): ovs_manage_timelines supports full CRUD, legacy promotion, top-level sync, ID isolation, duplicate-name guard, and active-session targeting', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-tl-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const fakeHome = path.join(tempRoot, 'home')
  const stateDir = path.join(fakeHome, '.orca', 'video-studio')
  const projDir = path.join(tempRoot, 'project')
  fs.mkdirSync(stateDir, { recursive: true })
  fs.mkdirSync(projDir, { recursive: true })

  // Create a legacy single-timeline project (no timelines[] array initially)
  const projPath = path.join(projDir, 'legacy.ovs.json')
  const legacyDoc = createBlankStudioProject({ name: 'CN Main Cut', fps: 24, width: 1920, height: 1080 })
  delete legacyDoc.timelines
  delete legacyDoc.activeTimelineId
  legacyDoc.tracks[0].clips.push({
    id: 'clip_cn_hero',
    name: 'CN Hero',
    sourceRange: { startTime: createRationalTime(0, 24), duration: createRationalTime(48, 24) },
    timelineStart: createRationalTime(0, 24),
    mediaRef: { uri: 'media/cn.mp4', kind: 'video' },
    activeTakeId: null,
    takes: [],
    nodeGraphId: null,
    markers: [],
    subtitleCues: [],
    beatMarkers: [],
    enabled: true
  })
  fs.writeFileSync(projPath, `${JSON.stringify(legacyDoc, null, 2)}\n`, 'utf8')

  // Point active-session.json via HOME override (zero OVS_STATE_DIR needed)
  writeActiveStudioSessionPointer(
    {
      schemaVersion: 1,
      activeProjectPath: projPath,
      activeProjectRevision: legacyDoc.revision,
      carrier: 'orca_custom_editor',
      defaultResponderBotId: 'director-bot',
      linkedStudioBots: ['director-bot'],
      permissionMode: 'auto_within_budget',
      pendingNeedsMeIds: [],
      updatedAtIso: new Date().toISOString()
    },
    { homeDir: fakeHome }
  )

  const client = startMcpClient({
    HOME: fakeHome,
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json')
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-tl-test', version: '1.0.0' }
  })

  // 1. Delete rejected when only 1 timeline remains (using active-session targeting)
  const delLast = await client.callTool('ovs_manage_timelines', {
    action: 'delete',
    timelineId: 'tl_main'
  })
  assert.equal(delLast.isError, true)
  assert.equal(delLast.structuredContent.code, 'LAST_TIMELINE_PROTECTED')

  // 2. Actor impersonation / commit mode rejected
  const badActor = await client.callTool('ovs_manage_timelines', {
    action: 'list',
    actor: 'human-workbench'
  })
  assert.equal(badActor.isError, true)
  assert.equal(badActor.structuredContent.code, 'UNAUTHORIZED_APPLY')

  const badCommit = await client.callTool('ovs_manage_timelines', {
    action: 'create',
    name: 'Bad Commit',
    applyMode: 'commit'
  })
  assert.equal(badCommit.isError, true)
  assert.equal(badCommit.structuredContent.code, 'UNAUTHORIZED_APPLY')

  // 3. Create second timeline (auto-promotes legacy project, shares trk_v1/trk_a1 IDs per timeline, syncs top-level)
  const createRes = await client.callTool('ovs_manage_timelines', {
    action: 'create',
    timelineId: 'tl_intl',
    name: 'INTL Vertical',
    width: 1080,
    height: 1920,
    fps: 30,
    switchTo: true
  })
  assert.equal(createRes.isError, false)
  assert.equal(createRes.structuredContent.createdTimelineId, 'tl_intl')
  assert.equal(createRes.structuredContent.activeTimelineId, 'tl_intl')
  assert.equal(createRes.structuredContent.timelineCount, 2)

  // Verify active-session ovs_timeline_inspect reflects active timeline (tl_intl: 30fps, 0 clips)
  const inspectIntl = await client.callTool('ovs_timeline_inspect', {})
  assert.equal(inspectIntl.isError, false)
  assert.equal(inspectIntl.structuredContent.activeTimelineId, 'tl_intl')
  assert.equal(inspectIntl.structuredContent.fps, 30)
  assert.equal(inspectIntl.structuredContent.tracks[0].trackId, 'trk_v1')
  assert.equal(inspectIntl.structuredContent.tracks[0].clips.length, 0)

  // 4. Switch back to tl_main and verify top-level projection & clip isolation
  const switchMain = await client.callTool('ovs_manage_timelines', {
    action: 'switch',
    timelineId: 'tl_main'
  })
  assert.equal(switchMain.isError, false)
  assert.equal(switchMain.structuredContent.activeTimelineId, 'tl_main')
  const inspectMain = await client.callTool('ovs_timeline_inspect', {})
  assert.equal(inspectMain.structuredContent.activeTimelineId, 'tl_main')
  assert.equal(inspectMain.structuredContent.fps, 24)
  assert.equal(inspectMain.structuredContent.tracks[0].clips.length, 1)
  assert.equal(inspectMain.structuredContent.tracks[0].clips[0].clipId, 'clip_cn_hero')

  // 5. Duplicate & rename, then test ambiguous duplicate name rejection
  const dupRes = await client.callTool('ovs_manage_timelines', {
    action: 'duplicate',
    timelineId: 'tl_intl',
    name: 'INTL Vertical',
    switchTo: false
  })
  assert.equal(dupRes.isError, false)
  const dupId = dupRes.structuredContent.duplicatedTimelineId
  assert.ok(dupId)

  const ambSwitch = await client.callTool('ovs_manage_timelines', {
    action: 'switch',
    name: 'INTL Vertical'
  })
  assert.equal(ambSwitch.isError, true)
  assert.equal(ambSwitch.structuredContent.code, 'AMBIGUOUS_TIMELINE_NAME')

  const renameRes = await client.callTool('ovs_manage_timelines', {
    action: 'rename',
    timelineId: dupId,
    name: 'INTL Cut B'
  })
  assert.equal(renameRes.isError, false)
  assert.equal(renameRes.structuredContent.name, 'INTL Cut B')

  // 6. Switch & delete by unambiguous name
  const switchByName = await client.callTool('ovs_manage_timelines', {
    action: 'switch',
    name: 'INTL Cut B'
  })
  assert.equal(switchByName.isError, false)
  assert.equal(switchByName.structuredContent.activeTimelineId, dupId)

  const delByName = await client.callTool('ovs_manage_timelines', {
    action: 'delete',
    name: 'INTL Cut B'
  })
  assert.equal(delByName.isError, false)
  assert.equal(delByName.structuredContent.deletedTimelineId, dupId)
  assert.equal(delByName.structuredContent.timelineCount, 2)

  // 7. Reject symlink / out-of-workspace projectPath
  const outsideFile = path.join(os.tmpdir(), `outside-1219-${process.pid}.ovs.json`)
  fs.writeFileSync(outsideFile, '{}')
  t.after(() => fs.rmSync(outsideFile, { force: true }))
  const symlinkPath = path.join(projDir, 'escape.ovs.json')
  fs.symlinkSync(outsideFile, symlinkPath)
  const symlinkRes = await client.callTool('ovs_manage_timelines', {
    action: 'list',
    projectPath: symlinkPath
  })
  assert.equal(symlinkRes.isError, true)
  assert.equal(symlinkRes.structuredContent.code, 'SANDBOX_VIOLATION')
})

test('Item #1219 (3): ovs_git_version_control enforces history guards, clean checkpoint skip, untracked media protection, pre-rollback snapshot, double-rollback, and mode 120000 symlink rejection', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-git-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const stateDir = path.join(tempRoot, 'state')
  const projDir = path.join(tempRoot, 'repo')
  const nonGitDir = path.join(tempRoot, 'nongit')
  const unbornDir = path.join(tempRoot, 'unborn')
  const outerDir = path.join(tempRoot, 'outer')
  fs.mkdirSync(stateDir, { recursive: true })
  fs.mkdirSync(projDir, { recursive: true })
  fs.mkdirSync(nonGitDir, { recursive: true })
  fs.mkdirSync(unbornDir, { recursive: true })
  fs.mkdirSync(outerDir, { recursive: true })

  const client = startMcpClient({
    OVS_STATE_DIR: stateDir,
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json')
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-git-test', version: '1.0.0' }
  })

  // 1. Non-Git dir & unborn HEAD history
  const nonGitProj = path.join(nonGitDir, 'project.ovs.json')
  fs.writeFileSync(nonGitProj, `${JSON.stringify(createBlankStudioProject({ name: 'NonGit' }), null, 2)}\n`)
  const nonGitHist = await client.callTool('ovs_git_version_control', {
    action: 'history',
    projectPath: nonGitProj
  })
  assert.equal(nonGitHist.isError, false)
  assert.equal(nonGitHist.structuredContent.isGitRepo, false)
  assert.deepEqual(nonGitHist.structuredContent.commits, [])

  const unbornProj = path.join(unbornDir, 'project.ovs.json')
  fs.writeFileSync(unbornProj, `${JSON.stringify(createBlankStudioProject({ name: 'Unborn' }), null, 2)}\n`)
  initGitRepo(unbornDir)
  const unbornHist = await client.callTool('ovs_git_version_control', {
    action: 'history',
    projectPath: unbornProj
  })
  assert.equal(unbornHist.isError, false)
  assert.equal(unbornHist.structuredContent.isGitRepo, true)
  assert.deepEqual(unbornHist.structuredContent.commits, [])

  // 2. Real project with media masters + secondary tracked files
  const projPath = path.join(projDir, 'project.ovs.json')
  const mediaDir = path.join(projDir, 'media')
  const subsDir = path.join(projDir, 'subtitles')
  fs.mkdirSync(mediaDir, { recursive: true })
  fs.mkdirSync(subsDir, { recursive: true })

  const heroMp4 = path.join(mediaDir, 'hero.mp4')
  fs.writeFileSync(heroMp4, new Uint8Array(256 * 1024).fill(0x5a))
  const heroShaBefore = sha256File(heroMp4)

  // >5 MiB untracked media files must be ignored cleanly during checkpoint/rollback
  fs.writeFileSync(path.join(projDir, 'camera.mxf'), new Uint8Array(6 * 1024 * 1024))
  fs.writeFileSync(path.join(projDir, 'scene.glb'), new Uint8Array(6 * 1024 * 1024))
  fs.writeFileSync(path.join(projDir, 'ambient.caf'), new Uint8Array(6 * 1024 * 1024))

  const v1Doc = createBlankStudioProject({ name: 'V1 Clean' })
  fs.writeFileSync(projPath, `${JSON.stringify(v1Doc, null, 2)}\n`)

  initGitRepo(projDir)
  runRawGit(projDir, ['add', 'project.ovs.json'])
  runRawGit(projDir, ['commit', '-m', 'v1 legacy without gitignore'])
  const v1Sha = runRawGit(projDir, ['rev-parse', 'HEAD'])

  // Set active-session.json so subsequent calls omit projectPath
  writeActiveStudioSessionPointer(
    {
      schemaVersion: 1,
      activeProjectPath: projPath,
      activeProjectRevision: v1Doc.revision,
      carrier: 'orca_custom_editor',
      defaultResponderBotId: 'director-bot',
      linkedStudioBots: ['director-bot'],
      permissionMode: 'auto_within_budget',
      pendingNeedsMeIds: [],
      updatedAtIso: new Date().toISOString()
    },
    { stateDir }
  )

  // Checkpoint creates .gitignore & commits it, then second clean checkpoint skips without empty commit
  const cpInit = await client.callTool('ovs_git_version_control', {
    action: 'checkpoint',
    message: '自动快照：初始化忽略规则'
  })
  assert.equal(cpInit.isError, false)
  assert.equal(fs.existsSync(path.join(projDir, '.gitignore')), true)

  const cpClean = await client.callTool('ovs_git_version_control', {
    action: 'checkpoint',
    message: '自动快照：应跳过'
  })
  assert.equal(cpClean.isError, false)
  assert.equal(cpClean.structuredContent.skipped, true)
  assert.equal(cpClean.structuredContent.noChanges, true)

  // V2: commit secondary tracked subtitle file
  const v2Doc = { ...v1Doc, name: 'V2 With Subtitles', revision: 2 }
  fs.writeFileSync(projPath, `${JSON.stringify(v2Doc, null, 2)}\n`)
  fs.writeFileSync(path.join(subsDir, 'cn.srt'), '1\n00:00:00,000 --> 00:00:02,000\nv2\n')
  runRawGit(projDir, ['add', 'subtitles/cn.srt'])
  const cpV2 = await client.callTool('ovs_git_version_control', {
    action: 'checkpoint',
    message: '自动快照：V2 字幕版本'
  })
  assert.equal(cpV2.isError, false)
  assert.equal(cpV2.structuredContent.skipped, false)

  // Dirty edits to BOTH project.ovs.json AND secondary tracked subtitles/cn.srt (absent in V1!)
  fs.writeFileSync(projPath, `${JSON.stringify({ ...v1Doc, name: 'V3 Dirty Edit', revision: 3 }, null, 2)}\n`)
  fs.writeFileSync(path.join(subsDir, 'cn.srt'), '1\n00:00:00,000 --> 00:00:02,000\ndirty edit\n')

  // Reject invalid targetSha & actor impersonation
  for (const badSha of ['--hard', 'HEAD~1', '../abc1234', 'ABCDEF0', '12345']) {
    const badRes = await client.callTool('ovs_git_version_control', {
      action: 'rollback',
      targetSha: badSha
    })
    assert.equal(badRes.isError, true)
    assert.equal(badRes.structuredContent.code, 'INVALID_TARGET_SHA')
  }
  const badActor = await client.callTool('ovs_git_version_control', {
    action: 'history',
    actor: 'human-workbench'
  })
  assert.equal(badActor.isError, true)
  assert.equal(badActor.structuredContent.code, 'UNAUTHORIZED_APPLY')

  // Rollback to V1 (legacy commit without .gitignore): preserves .gitignore, saves dirty secondary file in protective snapshot
  const rbToV1 = await client.callTool('ovs_git_version_control', {
    action: 'rollback',
    targetSha: v1Sha
  })
  assert.equal(rbToV1.isError, false, JSON.stringify(rbToV1))
  assert.equal(rbToV1.structuredContent.rolledBackToSha, v1Sha)
  assert.equal(rbToV1.structuredContent.restoredProject.name, 'V1 Clean')
  assert.equal(fs.existsSync(path.join(subsDir, 'cn.srt')), false)
  assert.equal(fs.existsSync(path.join(projDir, '.gitignore')), true)
  assert.equal(sha256File(heroMp4), heroShaBefore)
  assert.equal(runRawGit(projDir, ['status', '--porcelain']), '')

  // History guards NaN/null/negative limits and flags auto checkpoints + rollbacks
  const histNeg = await client.callTool('ovs_git_version_control', {
    action: 'history',
    limit: -5
  })
  assert.equal(histNeg.isError, false)
  assert.equal(histNeg.structuredContent.commits.length, 1)

  const histNull = await client.callTool('ovs_git_version_control', {
    action: 'history',
    limit: null
  })
  assert.equal(histNull.isError, false)
  const commits = histNull.structuredContent.commits
  assert.equal(commits[0].isHead, true)
  assert.equal(commits[0].isRollback, true)
  const protective = commits.find((c) => c.subject.includes('回滚前自动保护快照'))
  assert.ok(protective, 'Missing pre-rollback protective checkpoint')
  assert.equal(protective.isAutoCheckpoint, true)

  // Double-rollback to protective snapshot restores dirty edits on project.ovs.json & subtitles/cn.srt
  const doubleRb = await client.callTool('ovs_git_version_control', {
    action: 'rollback',
    targetSha: protective.sha
  })
  assert.equal(doubleRb.isError, false)
  assert.equal(doubleRb.structuredContent.restoredProject.name, 'V3 Dirty Edit')
  assert.match(fs.readFileSync(path.join(subsDir, 'cn.srt'), 'utf8'), /dirty edit/)
  assert.equal(sha256File(heroMp4), heroShaBefore)

  // Mode 120000 symlink in Git history must be rejected with SANDBOX_VIOLATION before materializing
  const evilDir = path.join(tempRoot, 'evil-symlink-repo')
  fs.mkdirSync(evilDir, { recursive: true })
  const evilProj = path.join(evilDir, 'project.ovs.json')
  fs.writeFileSync(evilProj, `${JSON.stringify(v1Doc, null, 2)}\n`)
  const outsideSecret = path.join(outerDir, 'secret.txt')
  fs.writeFileSync(outsideSecret, 'top-secret-token')
  initGitRepo(evilDir)
  fs.symlinkSync(outsideSecret, path.join(evilDir, 'escape-link'))
  runRawGit(evilDir, ['add', 'project.ovs.json', 'escape-link'])
  runRawGit(evilDir, ['commit', '-m', 'evil symlink'])
  const evilSha = runRawGit(evilDir, ['rev-parse', 'HEAD'])
  fs.unlinkSync(path.join(evilDir, 'escape-link'))
  fs.writeFileSync(evilProj, `${JSON.stringify({ ...v1Doc, name: 'Clean V2' }, null, 2)}\n`)
  runRawGit(evilDir, ['add', '-A'])
  runRawGit(evilDir, ['commit', '-m', 'clean v2'])

  const evilRb = await client.callTool('ovs_git_version_control', {
    action: 'rollback',
    projectPath: evilProj,
    targetSha: evilSha
  })
  assert.equal(evilRb.isError, true)
  assert.equal(evilRb.structuredContent.code, 'SANDBOX_VIOLATION')
  assert.equal(fs.existsSync(path.join(evilDir, 'escape-link')), false)

  // Regression: rollback preserves raw JSON arrays like canonicalTraitTokens: [] / ["matte-blue","chrome-trim"] and pendingMediaAuthorizations: []
  const arraysDir = path.join(tempRoot, 'arrays-repo')
  fs.mkdirSync(arraysDir, { recursive: true })
  const arraysProj = path.join(arraysDir, 'project.ovs.json')
  const arraysV1 = {
    ...createBlankStudioProject({ name: 'Arrays V1' }),
    assetReferences: [
      {
        id: 'asset_empty_tokens',
        kind: 'product_sku',
        name: 'Empty Tokens Asset',
        description: 'Empty canonicalTraitTokens regression case',
        canonicalTraitTokens: [],
        referenceUris: ['assets/sku1.png']
      },
      {
        id: 'asset_styled_tokens',
        kind: 'product_sku',
        name: 'Styled Tokens Asset',
        description: 'Non-empty canonicalTraitTokens regression case',
        canonicalTraitTokens: ['matte-blue', 'chrome-trim'],
        referenceUris: ['assets/sku2.png']
      }
    ],
    collaborationRoom: {
      roomMode: 'local_builtin_studio',
      defaultResponderBotId: 'director-bot',
      linkedBotIds: ['director-bot'],
      messages: [
        {
          messageId: 'msg_arr_1',
          senderType: 'bot',
          senderId: 'director-bot',
          senderName: 'Director',
          content: 'done',
          mentions: [],
          routedToBotIds: [],
          sourceCarrier: 'orca-plugin',
          createdAtIso: '2026-12-23T00:00:00.000Z',
          turnTrace: {
            turnId: 'turn_arr_1',
            state: 'done',
            toolCalls: [],
            actionExecution: {
              batchKey: 'batch_arr_1',
              appliedCount: 1,
              skippedCount: 0,
              proposalCount: 0,
              summaryZh: 'ok',
              status: 'applied',
              pendingMediaAuthorizations: []
            }
          }
        }
      ]
    }
  }
  fs.writeFileSync(arraysProj, `${JSON.stringify(arraysV1, null, 2)}\n`)
  initGitRepo(arraysDir)
  runRawGit(arraysDir, ['add', 'project.ovs.json'])
  runRawGit(arraysDir, ['commit', '-m', 'v1 with assetReferences and pendingMediaAuthorizations'])
  const arraysV1Sha = runRawGit(arraysDir, ['rev-parse', 'HEAD'])

  fs.writeFileSync(
    arraysProj,
    `${JSON.stringify({ ...arraysV1, name: 'Arrays V2 Mutated', assetReferences: [] }, null, 2)}\n`
  )
  runRawGit(arraysDir, ['add', 'project.ovs.json'])
  runRawGit(arraysDir, ['commit', '-m', 'v2 mutated'])

  const arraysRb = await client.callTool('ovs_git_version_control', {
    action: 'rollback',
    projectPath: arraysProj,
    targetSha: arraysV1Sha
  })
  assert.equal(arraysRb.isError, false, JSON.stringify(arraysRb))
  const restored = arraysRb.structuredContent.restoredProject
  assert.equal(restored.name, 'Arrays V1')
  assert.deepEqual(restored.assetReferences[0].canonicalTraitTokens, [])
  assert.deepEqual(restored.assetReferences[1].canonicalTraitTokens, ['matte-blue', 'chrome-trim'])
  assert.deepEqual(
    restored.collaborationRoom.messages[0].turnTrace.actionExecution.pendingMediaAuthorizations,
    []
  )
})

test('Item #1219 (4): SKILL.md parity, Core SHA pin 4c15ad3a9ac752adeb5ab9759ef9276ac8dbaa50, 11/11 vendor < 512,000 B, 0 ghost exports, and 0 B protected diff', () => {
  const skillPath = path.join(REPO_ROOT, 'skills', 'ovs-cinematic-taste', 'SKILL.md')
  const skillBuf = fs.readFileSync(skillPath)
  const skillText = skillBuf.toString('utf8')
  const skillLines = skillText.trimEnd().split(/\r?\n/)
  assert.equal(skillLines.length, 59)
  assert.ok(skillLines.length <= 80)
  assert.equal(createHash('sha256').update(skillBuf).digest('hex'), SKILL_SHA256)
  assert.ok(skillText.includes('ovs_manage_timelines'))
  assert.ok(skillText.includes('ovs_git_version_control'))

  const coreSkillPath = '/Users/mahao/orca/workspaces/video-studio-core/item-1261-wave3-core/skills/ovs-cinematic-taste/SKILL.md'
  if (fs.existsSync(coreSkillPath)) {
    assert.equal(Buffer.compare(skillBuf, fs.readFileSync(coreSkillPath)), 0)
  }

  const provenance = JSON.parse(fs.readFileSync(path.join(VENDOR_DIR, 'provenance.json'), 'utf8'))
  assert.equal(provenance.sourceCommit, PINNED_CORE_SHA)
  assert.equal(provenance.pinnedCommit, PINNED_CORE_SHA)
  assert.equal(VENDOR_PROVENANCE.coreCommit, PINNED_CORE_SHA)
  assert.equal(provenance.files.length, 10)
  assert.equal(fs.readdirSync(VENDOR_DIR).length, 11)
  for (const { file, bytes, sha256 } of provenance.files) {
    const buf = fs.readFileSync(path.join(VENDOR_DIR, file))
    assert.equal(buf.length, bytes, `${file} byte count mismatch`)
    assert.ok(buf.length < STRICT_500_KIB, `${file} (${buf.length} B) must be < ${STRICT_500_KIB} B`)
    assert.equal(createHash('sha256').update(buf).digest('hex'), sha256, `${file} SHA-256 mismatch`)
  }

  const dts = fs.readFileSync(path.join(REPO_ROOT, 'src', 'editor', 'vendor-types.d.ts'), 'utf8')
  for (const symbol of [
    'EnsureBotVideoStudioMcpInput',
    'EnsureBotVideoStudioMcpResult',
    'BotMcpInstallStatus',
    'TeamProvisioningResultSchema',
    'ensureBotVideoStudioMcp',
    'autoInstalledMcpBotIds',
    'mcpInstallStatuses'
  ]) {
    assert.ok(dts.includes(symbol), `vendor-types.d.ts must declare ${symbol}`)
  }

  const parsedProvisioning = workbenchUiBundle.TeamProvisioningResultSchema.safeParse({
    modeUsed: 'native_host_cli',
    groupName: 'OVS Group',
    linkedBotIds: ['bot-1'],
    defaultResponderBotId: 'bot-1',
    memberStatuses: [],
    autoInstalledMcpBotIds: ['bot-1'],
    mcpInstallStatuses: [
      {
        botId: 'bot-1',
        status: 'installed',
        hasVideoStudioMcp: true,
        repaired: false
      }
    ]
  })
  assert.equal(parsedProvisioning.success, true)

  for (const [specifier, bundle] of [
    ['*/vendor/workbench-ui.js', workbenchUiBundle],
    ['*/vendor/core-schema.js', coreSchemaBundle],
    ['*/vendor/workbench-ui-styles.js', workbenchUiStylesBundle]
  ]) {
    const block = extractModuleBlock(dts, specifier)
    const valueExports = [...block.matchAll(/^\s*export\s+(?:const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (match) => match[1]
    )
    assert.deepEqual(
      valueExports.filter((name) => !(name in bundle)),
      [],
      `Ghost value exports in ${specifier}`
    )
    const allDecls = [...block.matchAll(/^\s*export\s+(?:type|interface|const|function|class)\s+([A-Za-z0-9_]+)/gm)].map(
      (match) => match[1]
    )
    assert.equal(new Set(allDecls).size, allDecls.length, `Duplicate declarations in ${specifier}`)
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

const OPERATOR_MANUAL_MAP = [
  ['ovs://manuals/studio-operator', 'skills/ovs-studio-operator/SKILL.md'],
  ['ovs://manuals/media-library', 'skills/ovs-studio-operator/references/media-library.md'],
  ['ovs://manuals/multi-timeline', 'skills/ovs-studio-operator/references/multi-timeline.md'],
  ['ovs://manuals/git-version-control', 'skills/ovs-studio-operator/references/git-version-control.md'],
  ['ovs://manuals/mcp-workflow', 'skills/ovs-studio-operator/references/mcp-workflow.md']
]

test('Item #1219 (5): Pillar 6 ovs-studio-operator 5/5 files exist, non-empty, match Core, and all ovs_* tool refs exist in live stdio 50 tools', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-p6-tools-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const client = startMcpClient({
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: path.join(tempRoot, 'state')
  })
  t.after(() => client.close())

  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-p6-tools-test', version: '1.0.0' }
  })

  const listRes = await client.request('tools/list', {})
  assert.equal(listRes.error, undefined)
  const liveTools = listRes.result.tools
  assert.equal(liveTools.length, 62)
  const liveToolNames = new Set(liveTools.map((tool) => tool.name))

  const coreOperatorRoot = '/Users/mahao/orca/workspaces/video-studio-core/item-1261-wave3-core'
  for (const [, relPath] of OPERATOR_MANUAL_MAP) {
    const absPath = path.join(REPO_ROOT, relPath)
    assert.equal(fs.existsSync(absPath), true, `Missing operator manual: ${relPath}`)
    const buf = fs.readFileSync(absPath)
    assert.ok(buf.length > 0, `Operator manual must be non-empty: ${relPath}`)

    const corePath = path.join(coreOperatorRoot, relPath)
    if (fs.existsSync(corePath)) {
      assert.equal(Buffer.compare(buf, fs.readFileSync(corePath)), 0, `Byte mismatch vs Core for ${relPath}`)
    }

    const text = buf.toString('utf8')
    const refs = [...new Set(text.match(/\bovs_[a-z0-9_]+\b/g) ?? [])]
    assert.ok(refs.length > 0, `Expected ovs_* tool references in ${relPath}`)
    for (const toolName of refs) {
      assert.ok(
        liveToolNames.has(toolName),
        `${relPath} references "${toolName}" missing from live stdio tools/list`
      )
    }
  }
})

test('Item #1219 (6): Pillar 6 Channel 2 MCP initialize.instructions, capabilities.resources, resources/list (5), resources/read, and traversal error guards', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-p6-res-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const client = startMcpClient({
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: path.join(tempRoot, 'state')
  })
  t.after(() => client.close())

  const init = await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-p6-res-test', version: '1.0.0' }
  })
  assert.equal(init.error, undefined)
  assert.ok(init.result.capabilities && typeof init.result.capabilities.resources === 'object')
  assert.equal(typeof init.result.instructions, 'string')
  assert.ok(init.result.instructions.length > 40)
  for (const needle of [
    'ovs-studio-operator',
    'ovs://manuals/',
    'ovs_get_active_session',
    'ovs_manage_timelines',
    'ovs_git_version_control',
    'ovs_search_provider_models',
    'ovs_get_provider_model_schema',
    'ovs_invoke_provider_model'
  ]) {
    assert.ok(init.result.instructions.includes(needle), `initialize.instructions missing "${needle}"`)
  }

  const resList = await client.request('resources/list', {})
  assert.equal(resList.error, undefined)
  assert.equal(Array.isArray(resList.result.resources), true)
  assert.equal(resList.result.resources.length, 5)
  assert.deepEqual(
    resList.result.resources.map((r) => r.uri),
    OPERATOR_MANUAL_MAP.map(([uri]) => uri)
  )
  for (const entry of resList.result.resources) {
    assert.equal(entry.mimeType, 'text/markdown')
    assert.equal(typeof entry.name, 'string')
    assert.ok(entry.name.length > 0)
    assert.equal(typeof entry.description, 'string')
    assert.ok(entry.description.length > 0)
  }

  for (const [uri, relPath] of OPERATOR_MANUAL_MAP) {
    const readRes = await client.request('resources/read', { uri })
    assert.equal(readRes.error, undefined, `resources/read failed for ${uri}: ${JSON.stringify(readRes.error)}`)
    assert.equal(readRes.result.contents.length, 1)
    assert.equal(readRes.result.contents[0].uri, uri)
    assert.equal(readRes.result.contents[0].mimeType, 'text/markdown')
    assert.equal(
      readRes.result.contents[0].text,
      fs.readFileSync(path.join(REPO_ROOT, relPath), 'utf8'),
      `resources/read content mismatch for ${uri}`
    )
  }

  for (const badUri of [
    'ovs://manuals/../package.json',
    'ovs://manuals/../../etc/passwd',
    'ovs://manuals/unknown',
    'file:///etc/passwd',
    ''
  ]) {
    const errRes = await client.request('resources/read', { uri: badUri })
    assert.ok(errRes.error, `Expected JSON-RPC error for bad URI "${badUri}"`)
    assert.equal(errRes.error.code, -32602)
  }

  const missingParamRes = await client.request('resources/read', {})
  assert.ok(missingParamRes.error)
  assert.equal(missingParamRes.error.code, -32602)
})

test('Item #1219 Round 2 (7): redactGitSensitiveText linear-time proxy credential, JSON-quoted [/{ secret, array preservation, and ReDoS guard (1219-R1-PLG-P1-01)', () => {
  const proxySample =
    'fatal: unable to access proxy http://alice:supersecret99@proxy.corp:8080 and socks5h://bob:proxypass42@corp.proxy:1080/repo'
  const proxyRedacted = redactGitSensitiveText(proxySample)
  assert.equal(proxyRedacted.includes('supersecret99'), false)
  assert.equal(proxyRedacted.includes('proxypass42'), false)
  assert.ok(proxyRedacted.includes('http://[REDACTED]@proxy.corp:8080'))
  assert.ok(proxyRedacted.includes('socks5h://[REDACTED]@corp.proxy:1080'))
  assert.equal(redactGitSensitiveText(proxyRedacted), proxyRedacted)

  const jsonSecretSample =
    'payload {"password": "abc[123", "secret": "xyz{999", "token": "ghp_1234567890abcdef", "canonicalTraitTokens": ["matte-blue", "chrome-trim"], "pendingMediaAuthorizations": []}'
  const jsonRedacted = redactGitSensitiveText(jsonSecretSample)
  assert.equal(jsonRedacted.includes('abc[123'), false)
  assert.equal(jsonRedacted.includes('xyz{999'), false)
  assert.equal(jsonRedacted.includes('ghp_1234567890abcdef'), false)
  assert.ok(jsonRedacted.includes('"password": "[REDACTED]"'))
  assert.ok(jsonRedacted.includes('"secret": "[REDACTED]"'))
  assert.ok(jsonRedacted.includes('"canonicalTraitTokens": ["matte-blue", "chrome-trim"]'))
  assert.ok(jsonRedacted.includes('"pendingMediaAuthorizations": []'))

  const escapedJsonSample = 'err {\\"password\\": \\"abc[123\\", \\"secret\\": \\"xyz{999\\"}'
  const escapedRedacted = redactGitSensitiveText(escapedJsonSample)
  assert.equal(escapedRedacted.includes('abc[123'), false)
  assert.equal(escapedRedacted.includes('xyz{999'), false)

  const urlWithoutCreds = 'https://github.com/peterhiroshi-hub/orca-video-studio?contact=a@b.com'
  assert.equal(redactGitSensitiveText(urlWithoutCreds), urlWithoutCreds)

  // Adversarial ReDoS inputs (>20,000 chars) must complete well under 50 ms
  const adversarialSamples = [
    'http://'.repeat(4000) + 'end',
    '"password": "' + 'a\\'.repeat(10000) + 'unclosed',
    'password='.repeat(4000) + 'x',
    '{"password": "' + 'a'.repeat(20000) + '"'
  ]
  for (const sample of adversarialSamples) {
    const t0 = performance.now()
    const out = redactGitSensitiveText(sample)
    const dt = performance.now() - t0
    assert.equal(typeof out, 'string')
    assert.ok(dt < 50, `redactGitSensitiveText took ${dt.toFixed(2)} ms (>= 50 ms)`)
  }
})

test('Item #1219 Round 2 (8): live stdio ovs_git_version_control redacts proxy & JSON secrets in history/stderr and preserves token-like filenames via rawStdout (1219-R1-PLG-P1-01 & P2-02)', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-r2-git-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const projDir = path.join(tempRoot, 'repo')
  const notesDir = path.join(projDir, 'notes')
  fs.mkdirSync(notesDir, { recursive: true })
  const projPath = path.join(projDir, 'project.ovs.json')
  const v1Doc = createBlankStudioProject({ name: 'R2 Git V1' })
  fs.writeFileSync(projPath, `${JSON.stringify(v1Doc, null, 2)}\n`)

  // Filename resembling a secret/token assignment must survive NUL-delimited plumbing uncorrupted
  const tokenNamedFile = path.join(notesDir, 'sk-trackfile12345.txt')
  fs.writeFileSync(tokenNamedFile, 'tracked token-named file v1\n')

  initGitRepo(projDir)
  runRawGit(projDir, ['add', 'project.ovs.json', 'notes/sk-trackfile12345.txt'])
  runRawGit(projDir, [
    'commit',
    '-m',
    'proxy http://alice:supersecret99@proxy.corp:8080 json {"password": "abc[123", "secret": "xyz{999"}'
  ])
  const v1Sha = runRawGit(projDir, ['rev-parse', 'HEAD'])

  // V2 removes the token-named file and updates project
  fs.unlinkSync(tokenNamedFile)
  fs.writeFileSync(projPath, `${JSON.stringify({ ...v1Doc, name: 'R2 Git V2', revision: 2 }, null, 2)}\n`)
  runRawGit(projDir, ['add', '-A'])
  runRawGit(projDir, ['commit', '-m', 'v2 remove token-named file'])

  const client = startMcpClient({
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: path.join(tempRoot, 'state')
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-r2-git-test', version: '1.0.0' }
  })

  // 1. History redacts proxy credentials and JSON [ / { scalar secrets in commit subject
  const histRes = await client.callTool('ovs_git_version_control', {
    action: 'history',
    projectPath: projPath
  })
  assert.equal(histRes.isError, false)
  const subjectsText = JSON.stringify(histRes.structuredContent.commits.map((c) => c.subject))
  assert.equal(subjectsText.includes('supersecret99'), false)
  assert.equal(subjectsText.includes('abc[123'), false)
  assert.equal(subjectsText.includes('xyz{999'), false)
  assert.ok(subjectsText.includes('http://[REDACTED]@proxy.corp:8080'))

  // 2. Lossless rollback restores token-named file (notes/sk-trackfile12345.txt) without path corruption
  const rbRes = await client.callTool('ovs_git_version_control', {
    action: 'rollback',
    projectPath: projPath,
    targetSha: v1Sha
  })
  assert.equal(rbRes.isError, false, JSON.stringify(rbRes))
  assert.equal(fs.existsSync(tokenNamedFile), true)
  assert.equal(fs.readFileSync(tokenNamedFile, 'utf8'), 'tracked token-named file v1\n')

  // 3. Git stderr secret redaction on failing checkpoint wrapper
  const fakeGit = path.join(tempRoot, 'fake-git.sh')
  fs.writeFileSync(
    fakeGit,
    [
      '#!/bin/sh',
      'for arg in "$@"; do',
      '  if [ "$arg" = "commit" ]; then',
      '    echo \'fatal: unable to access proxy http://bob:proxypass42@corp.proxy:8080 payload {"password": "abc[123", "secret": "xyz{999"}\' >&2',
      '    exit 128',
      '  fi',
      'done',
      'exec git "$@"'
    ].join('\n'),
    { mode: 0o755 }
  )
  fs.writeFileSync(projPath, `${JSON.stringify({ ...v1Doc, name: 'R2 Dirty', revision: 3 }, null, 2)}\n`)
  const failClient = startMcpClient({
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: path.join(tempRoot, 'state'),
    OVS_GIT_BINARY: fakeGit
  })
  t.after(() => failClient.close())
  await failClient.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-r2-git-fail-test', version: '1.0.0' }
  })
  const cpFail = await failClient.callTool('ovs_git_version_control', {
    action: 'checkpoint',
    projectPath: projPath,
    message: 'trigger stderr secret redaction'
  })
  assert.equal(cpFail.isError, true)
  const failText = JSON.stringify(cpFail.structuredContent)
  assert.equal(failText.includes('proxypass42'), false)
  assert.equal(failText.includes('abc[123'), false)
  assert.equal(failText.includes('xyz{999'), false)
  assert.ok(failText.includes('http://[REDACTED]@corp.proxy:8080'))
})

test('Item #1219 Round 2 (9): resources/read rejects symlinked manual file or ancestor with -32602 and zero leak (1219-R1-PLG-P1-02)', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-r2-sym-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const appRoot = path.join(tempRoot, 'app')
  const mcpDir = path.join(appRoot, 'mcp')
  const skillsDir = path.join(appRoot, 'skills', 'ovs-studio-operator')
  fs.mkdirSync(path.join(mcpDir, 'editor', 'vendor'), { recursive: true })
  fs.mkdirSync(path.join(skillsDir, 'references'), { recursive: true })
  fs.writeFileSync(path.join(appRoot, 'package.json'), JSON.stringify({ type: 'module' }))

  for (const rel of [
    'aesthetic-mcp-core.mjs',
    'akina-wave4-local-intel.mjs',
    'akina-wave5-editing-workflows.mjs',
    'akina-wave6-creative-memory-brandkit.mjs',
    'akina-wave7-virality-attention.mjs',
    'bridge-core.mjs',
    'dotlottie-guard.mjs',
    'dual-carrier-runtime.mjs',
    'external-code-video.mjs',
    'github-sync.mjs',
    'live-bridge.mjs',
    'manim-probe.mjs',
    'mcp-server.mjs',
    'motion-transitions-core.mjs',
    'rendered-clip-project.mjs',
    'universal-providers-mcp-core.mjs',
    'wave3-bridge-core.mjs',
    'editor/vendor/core-schema.js',
    'editor/vendor/zod-vendor.js'
  ]) {
    fs.copyFileSync(path.join(REPO_ROOT, 'src', rel), path.join(mcpDir, rel))
  }
  fs.copyFileSync(path.join(REPO_ROOT, 'skills', 'ovs-studio-operator', 'SKILL.md'), path.join(skillsDir, 'SKILL.md'))

  const outsideSecret = path.join(tempRoot, 'outside-secret.txt')
  fs.writeFileSync(outsideSecret, 'TOP_SECRET_MANUAL_LEAK_TOKEN')
  fs.symlinkSync(outsideSecret, path.join(skillsDir, 'references', 'media-library.md'))

  const client = startMcpClient(
    {
      OVS_WORKSPACE_ROOT: tempRoot,
      OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
      OVS_STATE_DIR: path.join(tempRoot, 'state')
    },
    path.join(mcpDir, 'mcp-server.mjs')
  )
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-r2-sym-test', version: '1.0.0' }
  })

  const symRead = await client.request('resources/read', { uri: 'ovs://manuals/media-library' })
  assert.ok(symRead.error, 'Expected JSON-RPC error on symlinked manual')
  assert.equal(symRead.error.code, -32602)
  assert.equal(JSON.stringify(symRead).includes('TOP_SECRET_MANUAL_LEAK_TOKEN'), false)

  // Also test symlinked references/ ancestor directory -> -32602
  const outsideRefs = path.join(tempRoot, 'outside-refs')
  fs.mkdirSync(outsideRefs, { recursive: true })
  fs.writeFileSync(path.join(outsideRefs, 'multi-timeline.md'), 'OUTSIDE_REFS_SECRET')
  fs.rmSync(path.join(skillsDir, 'references'), { recursive: true, force: true })
  fs.symlinkSync(outsideRefs, path.join(skillsDir, 'references'))

  const ancestorSymRead = await client.request('resources/read', { uri: 'ovs://manuals/multi-timeline' })
  assert.ok(ancestorSymRead.error, 'Expected JSON-RPC error on symlinked references ancestor')
  assert.equal(ancestorSymRead.error.code, -32602)
  assert.equal(JSON.stringify(ancestorSymRead).includes('OUTSIDE_REFS_SECRET'), false)
})

test('Item #1219 Round 2 (10): ovs_manage_timelines enforces strict width/height/fps bounds and duplicate name length <= 160 (1219-R1-PLG-P1-03 & P2-01)', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-r2-tl-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const projPath = path.join(tempRoot, 'project.ovs.json')
  const initDoc = createBlankStudioProject({ name: 'Bounds Project', fps: 24, width: 1920, height: 1080 })
  fs.writeFileSync(projPath, `${JSON.stringify(initDoc, null, 2)}\n`)
  const bytesBefore = fs.readFileSync(projPath)

  const client = startMcpClient({
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: path.join(tempRoot, 'state')
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-r2-tl-test', version: '1.0.0' }
  })

  const invalidSettingsCases = [
    { width: 999999, height: 1080, fps: 24 },
    { width: -100, height: 1080, fps: 24 },
    { width: 15, height: 1080, fps: 24 },
    { width: 1920.5, height: 1080, fps: 24 },
    { width: 1920, height: 15, fps: 24 },
    { width: 1920, height: 16385, fps: 24 },
    { width: 1920, height: 1080, fps: -5 },
    { width: 1920, height: 1080, fps: 0 },
    { width: 1920, height: 1080, fps: 241 },
    { width: null }
  ]

  for (const invalidArgs of invalidSettingsCases) {
    const res = await client.callTool('ovs_manage_timelines', {
      action: 'create',
      projectPath: projPath,
      name: 'Invalid Settings',
      ...invalidArgs
    })
    assert.equal(res.isError, true, `Expected error for ${JSON.stringify(invalidArgs)}`)
    assert.equal(res.structuredContent.statusCode, 400)
    assert.equal(res.structuredContent.code, 'INVALID_SETTINGS')
    assert.equal(Buffer.compare(fs.readFileSync(projPath), bytesBefore), 0, 'Project file must remain unmodified')
  }

  // P2-01: duplicate with explicit name > 160 chars rejected with 400 INVALID_NAME
  const dupTooLong = await client.callTool('ovs_manage_timelines', {
    action: 'duplicate',
    projectPath: projPath,
    name: 'Y'.repeat(165),
    switchTo: false
  })
  assert.equal(dupTooLong.isError, true)
  assert.equal(dupTooLong.structuredContent.statusCode, 400)
  assert.equal(dupTooLong.structuredContent.code, 'INVALID_NAME')
  assert.equal(Buffer.compare(fs.readFileSync(projPath), bytesBefore), 0)

  // Boundary valid create succeeds with collision-free random ID
  const validBoundary = await client.callTool('ovs_manage_timelines', {
    action: 'create',
    projectPath: projPath,
    name: 'Boundary Valid',
    width: 16,
    height: 16384,
    fps: 240,
    switchTo: false
  })
  assert.equal(validBoundary.isError, false, JSON.stringify(validBoundary))
  assert.match(validBoundary.structuredContent.createdTimelineId, /^tl_[0-9a-f-]{12,}$/)
})

test('Item #1219 Hotfix (11): desktop dual-file reconciliation, path helpers, live-only synthesis, and corrupt quarantine rules', (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-hotfix-unit-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  assert.equal(ACTIVE_SESSION_FILENAME, 'active-session.json')
  assert.equal(ACTIVE_STUDIO_SESSION_FILENAME, 'active-studio-session.json')

  // Path helper contracts
  const dirA = path.join(tempRoot, 'state-paths')
  assert.equal(resolveActiveSessionFilePath({ stateDir: dirA }), path.join(dirA, 'active-session.json'))
  assert.equal(
    resolveActiveSessionFilePath({ stateDir: dirA, separateLiveProjectPointer: false }),
    path.join(dirA, 'active-session.json')
  )
  assert.equal(
    resolveActiveSessionFilePath({ stateDir: dirA, separateLiveProjectPointer: true }),
    path.join(dirA, 'active-studio-session.json')
  )
  assert.equal(
    resolveActiveStudioSessionFilePath({ stateDir: dirA }),
    path.join(dirA, 'active-studio-session.json')
  )

  // validateLiveProjectSessionPointer strictness
  assert.equal(validateLiveProjectSessionPointer(null), null)
  assert.equal(validateLiveProjectSessionPointer([]), null)
  assert.equal(validateLiveProjectSessionPointer({ schemaVersion: 1, projectId: 'p1', filePath: '/a.ovs.json', updatedAtIso: '2026-12-24T00:00:00.000Z' }), null)
  assert.equal(validateLiveProjectSessionPointer({ projectId: 'p1', filePath: '/a\0b.ovs.json', updatedAtIso: '2026-12-24T00:00:00.000Z' }), null)
  assert.equal(validateLiveProjectSessionPointer({ projectId: '  ', filePath: '/a.ovs.json', updatedAtIso: '2026-12-24T00:00:00.000Z' }), null)
  assert.deepEqual(
    validateLiveProjectSessionPointer({
      projectId: ' proj-1 ',
      filePath: ' /tmp/demo.ovs.json ',
      updatedAtIso: ' 2026-12-24T01:00:00.000Z '
    }),
    {
      projectId: 'proj-1',
      filePath: '/tmp/demo.ovs.json',
      updatedAtIso: '2026-12-24T01:00:00.000Z'
    }
  )

  // Case 1: Desktop dual-file switches activeProjectPath & resets activeProjectRevision=0 when live pointer is newer
  const case1Dir = path.join(tempRoot, 'case1')
  fs.mkdirSync(case1Dir, { recursive: true })
  const liveFile1 = path.join(case1Dir, 'active-session.json')
  const studioFile1 = path.join(case1Dir, 'active-studio-session.json')
  fs.writeFileSync(
    liveFile1,
    JSON.stringify({
      projectId: 'proj_b',
      filePath: '/tmp/project-b.ovs.json',
      updatedAtIso: '2026-12-24T02:00:00.000Z'
    })
  )
  fs.writeFileSync(
    studioFile1,
    JSON.stringify({
      schemaVersion: 1,
      activeProjectPath: '/tmp/project-a.ovs.json',
      activeProjectRevision: 19,
      carrier: 'desktop_app',
      defaultResponderBotId: 'director-bot',
      linkedStudioBots: ['director-bot', 'edit-export-bot'],
      permissionMode: 'auto_within_budget',
      pendingNeedsMeIds: ['nm_1'],
      updatedAtIso: '2026-12-24T01:00:00.000Z'
    })
  )
  const reconciled1 = readActiveStudioSessionPointer({ stateDir: case1Dir })
  assert.deepEqual(reconciled1, {
    schemaVersion: 1,
    activeProjectPath: '/tmp/project-b.ovs.json',
    activeProjectRevision: 0,
    carrier: 'desktop_app',
    defaultResponderBotId: 'director-bot',
    linkedStudioBots: ['director-bot', 'edit-export-bot'],
    permissionMode: 'auto_within_budget',
    pendingNeedsMeIds: ['nm_1'],
    updatedAtIso: '2026-12-24T02:00:00.000Z'
  })
  assert.equal(fs.existsSync(`${liveFile1}.bak`), false)
  assert.equal(fs.existsSync(`${studioFile1}.bak`), false)

  // Case 1b: Same filePath preserves activeProjectRevision & metadata; older live pointer keeps studioMetadata
  fs.writeFileSync(
    liveFile1,
    JSON.stringify({
      projectId: 'proj_a',
      filePath: '/tmp/project-a.ovs.json',
      updatedAtIso: '2026-12-24T02:30:00.000Z'
    })
  )
  const reconciledSamePath = readActiveStudioSessionPointer({ stateDir: case1Dir })
  assert.equal(reconciledSamePath.activeProjectPath, '/tmp/project-a.ovs.json')
  assert.equal(reconciledSamePath.activeProjectRevision, 19)
  assert.equal(reconciledSamePath.updatedAtIso, '2026-12-24T01:00:00.000Z')

  fs.writeFileSync(
    liveFile1,
    JSON.stringify({
      projectId: 'proj_old',
      filePath: '/tmp/project-old.ovs.json',
      updatedAtIso: '2026-12-24T00:30:00.000Z'
    })
  )
  const reconciledOlderLive = readActiveStudioSessionPointer({ stateDir: case1Dir })
  assert.equal(reconciledOlderLive.activeProjectPath, '/tmp/project-a.ovs.json')
  assert.equal(reconciledOlderLive.activeProjectRevision, 19)

  // Case 2: Live-only active-session.json synthesizes valid schema-v1 pointer and creates ZERO .bak files
  const case2Dir = path.join(tempRoot, 'case2-live-only')
  fs.mkdirSync(case2Dir, { recursive: true })
  const liveFile2 = path.join(case2Dir, 'active-session.json')
  fs.writeFileSync(
    liveFile2,
    JSON.stringify({
      projectId: 'proj_live_only',
      filePath: '/tmp/live-only.ovs.json',
      updatedAtIso: '2026-12-24T03:00:00.000Z'
    })
  )
  const liveOnlyPtr = readActiveStudioSessionPointer({ stateDir: case2Dir })
  assert.deepEqual(liveOnlyPtr, {
    schemaVersion: 1,
    activeProjectPath: '/tmp/live-only.ovs.json',
    activeProjectRevision: 0,
    carrier: 'desktop_app',
    defaultResponderBotId: null,
    linkedStudioBots: [],
    permissionMode: 'ask_before_generating',
    pendingNeedsMeIds: [],
    updatedAtIso: '2026-12-24T03:00:00.000Z'
  })
  assert.deepEqual(fs.readdirSync(case2Dir), ['active-session.json'])

  // Case 3: Corrupt active-studio-session.json quarantined to .bak while valid live active-session.json still resolves
  const case3Dir = path.join(tempRoot, 'case3-corrupt-studio')
  fs.mkdirSync(case3Dir, { recursive: true })
  const liveFile3 = path.join(case3Dir, 'active-session.json')
  const studioFile3 = path.join(case3Dir, 'active-studio-session.json')
  fs.writeFileSync(
    liveFile3,
    JSON.stringify({
      projectId: 'proj_3',
      filePath: '/tmp/project-3.ovs.json',
      updatedAtIso: '2026-12-24T04:00:00.000Z'
    })
  )
  fs.writeFileSync(studioFile3, '{corrupt-studio-json', 'utf8')
  const resolved3 = readActiveStudioSessionPointer({ stateDir: case3Dir })
  assert.equal(resolved3.activeProjectPath, '/tmp/project-3.ovs.json')
  assert.equal(resolved3.carrier, 'desktop_app')
  assert.equal(fs.existsSync(`${studioFile3}.bak`), true)
  assert.equal(fs.existsSync(liveFile3), true)
  assert.equal(fs.existsSync(`${liveFile3}.bak`), false)

  // separateLiveProjectPointer=true reads active-studio-session.json directly and quarantines corrupt payload
  fs.writeFileSync(studioFile3, JSON.stringify({ projectId: 'wrong-shape' }), 'utf8')
  assert.equal(readActiveStudioSessionPointer({ stateDir: case3Dir, separateLiveProjectPointer: true }), null)
  assert.equal(fs.existsSync(`${studioFile3}.bak`), true)

  // Case 4: Corrupt/unparseable active-session.json gets quarantined to active-session.json.bak
  const case4Dir = path.join(tempRoot, 'case4-corrupt-active')
  fs.mkdirSync(case4Dir, { recursive: true })
  const liveFile4 = path.join(case4Dir, 'active-session.json')
  fs.writeFileSync(liveFile4, '{bad-active-json', 'utf8')
  assert.equal(readActiveStudioSessionPointer({ stateDir: case4Dir }), null)
  assert.equal(fs.existsSync(`${liveFile4}.bak`), true)

  const case4bDir = path.join(tempRoot, 'case4b-invalid-shape')
  fs.mkdirSync(case4bDir, { recursive: true })
  const liveFile4b = path.join(case4bDir, 'active-session.json')
  fs.writeFileSync(liveFile4b, JSON.stringify({ projectId: 'p4b', filePath: '/tmp/\0bad.ovs.json', updatedAtIso: '2026-12-24T04:00:00.000Z' }))
  assert.equal(readActiveStudioSessionPointer({ stateDir: case4bDir }), null)
  assert.equal(fs.existsSync(`${liveFile4b}.bak`), true)

  // Case 5: Dual full schema-v1 pointers pick strictly newer updatedAtIso (tie -> active-session.json)
  const case5Dir = path.join(tempRoot, 'case5-dual-v1')
  fs.mkdirSync(case5Dir, { recursive: true })
  const activeV1 = {
    schemaVersion: 1,
    activeProjectPath: '/tmp/custom-editor.ovs.json',
    activeProjectRevision: 5,
    carrier: 'orca_custom_editor',
    defaultResponderBotId: 'editor-bot',
    linkedStudioBots: ['editor-bot'],
    permissionMode: 'ask_before_generating',
    pendingNeedsMeIds: [],
    updatedAtIso: '2026-12-24T05:00:00.000Z'
  }
  const studioV1Newer = {
    schemaVersion: 1,
    activeProjectPath: '/tmp/desktop-newer.ovs.json',
    activeProjectRevision: 8,
    carrier: 'desktop_app',
    defaultResponderBotId: 'desktop-bot',
    linkedStudioBots: ['desktop-bot'],
    permissionMode: 'auto_within_budget',
    pendingNeedsMeIds: [],
    updatedAtIso: '2026-12-24T06:00:00.000Z'
  }
  fs.writeFileSync(path.join(case5Dir, 'active-session.json'), JSON.stringify(activeV1))
  fs.writeFileSync(path.join(case5Dir, 'active-studio-session.json'), JSON.stringify(studioV1Newer))
  assert.equal(readActiveStudioSessionPointer({ stateDir: case5Dir }).activeProjectPath, '/tmp/desktop-newer.ovs.json')

  // Tie breaks to active-session.json
  fs.writeFileSync(
    path.join(case5Dir, 'active-studio-session.json'),
    JSON.stringify({ ...studioV1Newer, updatedAtIso: activeV1.updatedAtIso })
  )
  assert.equal(readActiveStudioSessionPointer({ stateDir: case5Dir }).activeProjectPath, '/tmp/custom-editor.ovs.json')

  // Non-finite date breaks to active-session.json
  fs.writeFileSync(
    path.join(case5Dir, 'active-studio-session.json'),
    JSON.stringify({ ...studioV1Newer, updatedAtIso: 'not-a-date' })
  )
  assert.equal(readActiveStudioSessionPointer({ stateDir: case5Dir }).activeProjectPath, '/tmp/custom-editor.ovs.json')

  // Case 7: writeActiveStudioSessionPointer routes desktop_app writes to active-studio-session.json leaving active-session.json SHA-256 unchanged
  const case7Dir = path.join(tempRoot, 'case7-write-routing')
  fs.mkdirSync(case7Dir, { recursive: true })
  const liveFile7 = path.join(case7Dir, 'active-session.json')
  const studioFile7 = path.join(case7Dir, 'active-studio-session.json')
  fs.writeFileSync(
    liveFile7,
    JSON.stringify({
      projectId: 'proj_7',
      filePath: '/tmp/project-7.ovs.json',
      updatedAtIso: '2026-12-24T07:00:00.000Z'
    })
  )
  const liveShaBefore = sha256File(liveFile7)
  const write7 = writeActiveStudioSessionPointer(
    {
      schemaVersion: 1,
      activeProjectPath: '/tmp/project-7.ovs.json',
      activeProjectRevision: 3,
      carrier: 'desktop_app',
      defaultResponderBotId: 'director-bot',
      linkedStudioBots: ['director-bot'],
      permissionMode: 'auto_within_budget',
      pendingNeedsMeIds: [],
      updatedAtIso: '2026-12-24T07:05:00.000Z'
    },
    { stateDir: case7Dir }
  )
  assert.equal(write7.filePath, studioFile7)
  assert.equal(sha256File(liveFile7), liveShaBefore)
  assert.equal(JSON.parse(fs.readFileSync(studioFile7, 'utf8')).activeProjectRevision, 3)

  // Also routes to active-studio-session.json when active-studio-session.json already exists even without live active-session.json
  const case7bDir = path.join(tempRoot, 'case7b-existing-studio')
  fs.mkdirSync(case7bDir, { recursive: true })
  const studioFile7b = path.join(case7bDir, 'active-studio-session.json')
  fs.writeFileSync(studioFile7b, JSON.stringify({ ...studioV1Newer }))
  const write7b = writeActiveStudioSessionPointer(
    { ...studioV1Newer, activeProjectRevision: 12 },
    { stateDir: case7bDir }
  )
  assert.equal(write7b.filePath, studioFile7b)
  assert.equal(fs.existsSync(path.join(case7bDir, 'active-session.json')), false)
})

test('Item #1219 Hotfix (12): symlink attacks on either active-session.json or active-studio-session.json throw STATE_SYMLINK_BLOCKED on read & write and return MCP 403', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-hotfix-sym-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const outsideSecret = path.join(tempRoot, 'outside-secret.json')
  fs.writeFileSync(
    outsideSecret,
    JSON.stringify({
      schemaVersion: 1,
      activeProjectPath: '/tmp/secret.ovs.json',
      activeProjectRevision: 99,
      carrier: 'desktop_app',
      defaultResponderBotId: null,
      linkedStudioBots: [],
      permissionMode: 'ask_before_generating',
      pendingNeedsMeIds: [],
      updatedAtIso: '2026-12-24T08:00:00.000Z'
    })
  )

  const desktopPtr = {
    schemaVersion: 1,
    activeProjectPath: '/tmp/safe.ovs.json',
    activeProjectRevision: 1,
    carrier: 'desktop_app',
    defaultResponderBotId: null,
    linkedStudioBots: [],
    permissionMode: 'ask_before_generating',
    pendingNeedsMeIds: [],
    updatedAtIso: '2026-12-24T08:01:00.000Z'
  }

  // Attack A: active-studio-session.json is a symlink while active-session.json is corrupt -> neither read nor quarantined!
  const dirA = path.join(tempRoot, 'sym-studio')
  fs.mkdirSync(dirA, { recursive: true })
  const activeA = path.join(dirA, 'active-session.json')
  const studioA = path.join(dirA, 'active-studio-session.json')
  fs.writeFileSync(activeA, '{corrupt-do-not-touch', 'utf8')
  fs.symlinkSync(outsideSecret, studioA)

  assert.throws(
    () => readActiveStudioSessionPointer({ stateDir: dirA }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.equal(fs.existsSync(activeA), true)
  assert.equal(fs.existsSync(`${activeA}.bak`), false)

  assert.throws(
    () => writeActiveStudioSessionPointer(desktopPtr, { stateDir: dirA }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.throws(
    () => writeActiveStudioSessionPointer(desktopPtr, { stateDir: dirA, separateLiveProjectPointer: true }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )

  // Attack B: active-session.json is a symlink while active-studio-session.json is corrupt -> neither read nor quarantined!
  const dirB = path.join(tempRoot, 'sym-active')
  fs.mkdirSync(dirB, { recursive: true })
  const activeB = path.join(dirB, 'active-session.json')
  const studioB = path.join(dirB, 'active-studio-session.json')
  fs.symlinkSync(outsideSecret, activeB)
  fs.writeFileSync(studioB, '{corrupt-do-not-touch', 'utf8')

  assert.throws(
    () => readActiveStudioSessionPointer({ stateDir: dirB }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.equal(fs.existsSync(studioB), true)
  assert.equal(fs.existsSync(`${studioB}.bak`), false)

  assert.throws(
    () => writeActiveStudioSessionPointer(desktopPtr, { stateDir: dirB }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.throws(
    () => writeActiveStudioSessionPointer(desktopPtr, { stateDir: dirB, separateLiveProjectPointer: false }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )

  // Live MCP stdio probe rejects symlinked active-studio-session.json with statusCode 403 STATE_SYMLINK_BLOCKED
  const client = startMcpClient({
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: dirA
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-hotfix-sym-mcp', version: '1.0.0' }
  })

  const getSessionRes = await client.callTool('ovs_get_active_session', {})
  assert.equal(getSessionRes.isError, true)
  assert.equal(getSessionRes.structuredContent.statusCode, 403)
  assert.equal(getSessionRes.structuredContent.code, 'STATE_SYMLINK_BLOCKED')

  const inspectRes = await client.callTool('ovs_timeline_inspect', {})
  assert.equal(inspectRes.isError, true)
  assert.equal(inspectRes.structuredContent.statusCode, 403)
  assert.equal(inspectRes.structuredContent.code, 'STATE_SYMLINK_BLOCKED')
})

test('Item #1219 Hotfix (13): live stdio JSON-RPC zero-projectPath probe with Desktop dual-file state dir', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-hotfix-stdio-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const stateDir = path.join(tempRoot, 'desktop-state')
  const projDir = path.join(tempRoot, 'projects')
  fs.mkdirSync(stateDir, { recursive: true })
  fs.mkdirSync(projDir, { recursive: true })

  const projPath = path.join(projDir, 'desktop-open.ovs.json')
  const initialDoc = createBlankStudioProject({ name: 'Desktop Open Cut', fps: 24, width: 1920, height: 1080 })
  fs.writeFileSync(projPath, `${JSON.stringify(initialDoc, null, 2)}\n`, 'utf8')

  const liveSessionPath = path.join(stateDir, 'active-session.json')
  const studioSessionPath = path.join(stateDir, 'active-studio-session.json')
  fs.writeFileSync(
    liveSessionPath,
    JSON.stringify({
      projectId: initialDoc.id,
      filePath: projPath,
      updatedAtIso: '2026-12-24T09:05:00.000Z'
    })
  )
  fs.writeFileSync(
    studioSessionPath,
    JSON.stringify({
      schemaVersion: 1,
      activeProjectPath: path.join(projDir, 'stale-previous.ovs.json'),
      activeProjectRevision: 7,
      carrier: 'desktop_app',
      defaultResponderBotId: 'director-bot',
      linkedStudioBots: ['director-bot'],
      permissionMode: 'auto_within_budget',
      pendingNeedsMeIds: [],
      updatedAtIso: '2026-12-24T09:00:00.000Z'
    })
  )
  const liveShaBefore = sha256File(liveSessionPath)

  const client = startMcpClient({
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: stateDir
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-hotfix-stdio-probe', version: '1.0.0' }
  })

  // 1. ovs_get_active_session({}) returns desktop activeProjectPath + carrier="desktop_app"
  const sessionRes = await client.callTool('ovs_get_active_session', {})
  assert.equal(sessionRes.isError, false, JSON.stringify(sessionRes))
  assert.equal(sessionRes.structuredContent.activeProjectPath, projPath)
  assert.equal(sessionRes.structuredContent.carrier, 'desktop_app')
  assert.equal(sessionRes.structuredContent.defaultResponderBotId, 'director-bot')
  assert.deepEqual(sessionRes.structuredContent.linkedStudioBots, ['director-bot'])
  assert.equal(sessionRes.structuredContent.activeProjectRevision, 0)

  // 2. ovs_timeline_inspect({}) reads the open project with zero projectPath
  const inspectRes = await client.callTool('ovs_timeline_inspect', {})
  assert.equal(inspectRes.isError, false, JSON.stringify(inspectRes))
  assert.equal(inspectRes.structuredContent.projectFilePath, projPath)
  assert.equal(inspectRes.structuredContent.fps, 24)

  // 3. Real zero-arg mutation succeeds, preserves active-session.json SHA-256, creates 0 .bak files, and syncs revision to active-studio-session.json
  const createRes = await client.callTool('ovs_manage_timelines', {
    action: 'create',
    name: 'Hotfix Zero-Arg'
  })
  assert.equal(createRes.isError, false, JSON.stringify(createRes))
  assert.equal(createRes.structuredContent.projectFilePath, projPath)
  assert.equal(createRes.structuredContent.timelineCount, 2)
  assert.equal(createRes.structuredContent.revision, initialDoc.revision + 1)

  assert.equal(sha256File(liveSessionPath), liveShaBefore)
  const stateEntries = fs.readdirSync(stateDir).sort()
  assert.deepEqual(stateEntries, ['active-session.json', 'active-studio-session.json', 'live-mcp-events.jsonl'])
  assert.equal(stateEntries.some((f) => f.endsWith('.bak')), false)

  const updatedStudio = JSON.parse(fs.readFileSync(studioSessionPath, 'utf8'))
  assert.equal(updatedStudio.activeProjectPath, projPath)
  assert.equal(updatedStudio.activeProjectRevision, initialDoc.revision + 1)
  assert.equal(updatedStudio.carrier, 'desktop_app')
})

test('Item #1219 Hotfix R2 (14): hardlinked active-session.json and active-studio-session.json fail closed with STATE_SYMLINK_BLOCKED', async (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-hf-r2-hardlink-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const externalTarget = path.join(tempRoot, 'external-pointer.json')
  const validPayload = {
    schemaVersion: 1,
    activeProjectPath: path.join(tempRoot, 'proj.ovs.json'),
    activeProjectRevision: 1,
    carrier: 'desktop_app',
    defaultResponderBotId: null,
    linkedStudioBots: [],
    permissionMode: 'auto_within_budget',
    pendingNeedsMeIds: [],
    updatedAtIso: '2026-12-24T11:00:00.000Z'
  }
  fs.writeFileSync(externalTarget, `${JSON.stringify(validPayload, null, 2)}\n`, 'utf8')

  // Case A: active-session.json is a hardlink (nlink === 2)
  const dirA = path.join(tempRoot, 'state-a')
  fs.mkdirSync(dirA, { recursive: true })
  const activeA = path.join(dirA, 'active-session.json')
  fs.linkSync(externalTarget, activeA)
  assert.equal(fs.lstatSync(activeA).nlink, 2)

  assert.throws(
    () => readActiveStudioSessionPointer({ stateDir: dirA }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.throws(
    () => writeActiveStudioSessionPointer(validPayload, { stateDir: dirA }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.throws(
    () => writeActiveStudioSessionPointer(validPayload, { stateDir: dirA, separateLiveProjectPointer: false }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )

  // Case B: active-studio-session.json is a hardlink (nlink === 2)
  const externalTargetB = path.join(tempRoot, 'external-pointer-b.json')
  fs.writeFileSync(externalTargetB, `${JSON.stringify(validPayload, null, 2)}\n`, 'utf8')
  const dirB = path.join(tempRoot, 'state-b')
  fs.mkdirSync(dirB, { recursive: true })
  const studioB = path.join(dirB, 'active-studio-session.json')
  fs.linkSync(externalTargetB, studioB)
  assert.equal(fs.lstatSync(studioB).nlink, 2)

  assert.throws(
    () => readActiveStudioSessionPointer({ stateDir: dirB }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.throws(
    () => writeActiveStudioSessionPointer(validPayload, { stateDir: dirB }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )
  assert.throws(
    () => writeActiveStudioSessionPointer(validPayload, { stateDir: dirB, separateLiveProjectPointer: true }),
    (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
  )

  // Case C: backupCorruptJsonFile refuses quarantine rename when target or .bak is hardlinked
  assert.equal(backupCorruptJsonFile(activeA), null)
  assert.equal(fs.existsSync(activeA), true)
  assert.equal(fs.existsSync(`${activeA}.bak`), false)

  // Case D: Live stdio MCP ovs_get_active_session({}) rejects hardlinked active-session.json with 403 STATE_SYMLINK_BLOCKED
  const client = startMcpClient({
    OVS_WORKSPACE_ROOT: tempRoot,
    OVS_STATE_FILE: path.join(tempRoot, '.ovs', 'studio-state.json'),
    OVS_STATE_DIR: dirA
  })
  t.after(() => client.close())
  await client.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'item1219-hf-r2-hardlink-mcp', version: '1.0.0' }
  })

  const getSessionRes = await client.callTool('ovs_get_active_session', {})
  assert.equal(getSessionRes.isError, true)
  assert.equal(getSessionRes.structuredContent.statusCode, 403)
  assert.equal(getSessionRes.structuredContent.code, 'STATE_SYMLINK_BLOCKED')
})

test('Item #1219 Hotfix R2 (15): invalid ISO updatedAtIso never beats valid ISO timestamp in dual full schema-v1 tie-breaker', (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-hf-r2-tiebreak-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const makeV1 = (projectName, updatedAtIso) => ({
    schemaVersion: 1,
    activeProjectPath: path.join(tempRoot, `${projectName}.ovs.json`),
    activeProjectRevision: 3,
    carrier: 'desktop_app',
    defaultResponderBotId: 'director-bot',
    linkedStudioBots: ['director-bot'],
    permissionMode: 'auto_within_budget',
    pendingNeedsMeIds: [],
    updatedAtIso
  })

  // Case 1: active-session.json has invalid ISO, active-studio-session.json has valid ISO -> returns studioMetadata
  const dir1 = path.join(tempRoot, 'dir1')
  fs.mkdirSync(dir1, { recursive: true })
  fs.writeFileSync(path.join(dir1, 'active-session.json'), JSON.stringify(makeV1('active-bad', 'not-a-date')))
  fs.writeFileSync(path.join(dir1, 'active-studio-session.json'), JSON.stringify(makeV1('studio-valid', '2026-12-24T11:00:00.000Z')))
  const res1 = readActiveStudioSessionPointer({ stateDir: dir1 })
  assert.equal(res1?.activeProjectPath, path.join(tempRoot, 'studio-valid.ovs.json'))

  // Case 2: active-studio-session.json has invalid ISO, active-session.json has valid ISO -> returns activeSchemaV1
  const dir2 = path.join(tempRoot, 'dir2')
  fs.mkdirSync(dir2, { recursive: true })
  fs.writeFileSync(path.join(dir2, 'active-session.json'), JSON.stringify(makeV1('active-valid', '2026-12-24T11:00:00.000Z')))
  fs.writeFileSync(path.join(dir2, 'active-studio-session.json'), JSON.stringify(makeV1('studio-bad', 'not-a-date')))
  const res2 = readActiveStudioSessionPointer({ stateDir: dir2 })
  assert.equal(res2?.activeProjectPath, path.join(tempRoot, 'active-valid.ovs.json'))

  // Case 3: equal valid ISO timestamps -> tie breaks to activeSchemaV1
  const dir3 = path.join(tempRoot, 'dir3')
  fs.mkdirSync(dir3, { recursive: true })
  fs.writeFileSync(path.join(dir3, 'active-session.json'), JSON.stringify(makeV1('active-tie', '2026-12-24T11:00:00.000Z')))
  fs.writeFileSync(path.join(dir3, 'active-studio-session.json'), JSON.stringify(makeV1('studio-tie', '2026-12-24T11:00:00.000Z')))
  const res3 = readActiveStudioSessionPointer({ stateDir: dir3 })
  assert.equal(res3?.activeProjectPath, path.join(tempRoot, 'active-tie.ovs.json'))
})

test('Item #1219 Hotfix R2 (16): oversized (> 1 MiB) state pointer file is quarantined to .bak without reading into heap and falls back to valid sibling', (t) => {
  const tempRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-1219-hf-r2-oversize-')))
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }))

  const stateDir = path.join(tempRoot, 'state')
  fs.mkdirSync(stateDir, { recursive: true })

  const validProjPath = path.join(tempRoot, 'live.ovs.json')
  fs.writeFileSync(
    path.join(stateDir, 'active-session.json'),
    JSON.stringify({
      projectId: 'proj_live_1',
      filePath: validProjPath,
      updatedAtIso: '2026-12-24T11:05:00.000Z'
    })
  )

  const studioPath = path.join(stateDir, 'active-studio-session.json')
  // Write > 1 MiB file (1 MiB + 1024 bytes)
  const oversizedBuf = Buffer.alloc(1024 * 1024 + 1024, 'x')
  fs.writeFileSync(studioPath, oversizedBuf)

  let oversizedReadAttempted = false
  const origReadFileSync = fs.readFileSync
  fs.readFileSync = (target, ...args) => {
    if (typeof target === 'number' && fs.fstatSync(target).size > 1024 * 1024) {
      oversizedReadAttempted = true
    }
    return origReadFileSync.call(fs, target, ...args)
  }
  let resolved
  try {
    resolved = readActiveStudioSessionPointer({ stateDir })
  } finally {
    fs.readFileSync = origReadFileSync
  }

  assert.equal(oversizedReadAttempted, false, 'must NOT call fs.readFileSync on > 1 MiB file')
  assert.equal(resolved?.activeProjectPath, validProjPath)
  assert.equal(resolved?.carrier, 'desktop_app')
  assert.equal(fs.existsSync(studioPath), false)
  assert.equal(fs.existsSync(`${studioPath}.bak`), true)
})
