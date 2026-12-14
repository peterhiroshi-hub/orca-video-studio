// OVS-25 Stage 2 (Plugin) comprehensive tests: TC-38, TC-39, TC-40 (Mode A/B + 0 SQLite + 0 ~/.orca/bots/ write),
// and TC-41 / #654 P2 (displayName in authorizeStudioBot & 400 INVALID_CLI_BOT_REF on /, \, ..).
import assert from 'node:assert/strict'
import { setTimeout as delay } from 'node:timers/promises'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createBuiltinLocalPerspectiveBots, routeRoomMessageState } from './wave3-bridge-core.mjs'
import {
  assertSafeCliBotRef,
  assertSafeWorktreeSelector,
  authorizeStudioBot,
  buildGuidedGroupSetupPayload,
  clearStudioBotsDiscoveryCache,
  createTeamProvisioningAdapter,
  discoverStudioCapableBots,
  PRESET_VIDEO_TEAM_TEMPLATES,
  readActiveStudioSessionPointer,
  readStudioBotsRegistrySafe,
  resolveStudioBotsRegistryPath,
  sanitizeSafeCliBotRef,
  StateStoreSecurityError,
  TeamProvisioningError,
  writeActiveStudioSessionPointer
} from './dual-carrier-runtime.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const UUID_REGEX = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i

function makeTempSandbox(prefix = 'ovs25-plugin-') {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), prefix))
  const stateDir = path.join(root, 'video-studio-state')
  const orcaBotsDir = path.join(root, 'orca-bots')
  fs.mkdirSync(stateDir, { recursive: true })
  fs.mkdirSync(orcaBotsDir, { recursive: true })
  return {
    root,
    stateDir,
    orcaBotsDir,
    cleanup: () => fs.rmSync(root, { recursive: true, force: true })
  }
}

function writeLocalBot(root, slug, id, name = id) {
  const dir = path.join(root, slug)
  fs.mkdirSync(dir)
  fs.writeFileSync(path.join(dir, 'bot.json'), JSON.stringify({ id, name }))
  fs.writeFileSync(path.join(dir, 'SOUL.md'), '# Role\n\n<!-- internal -->\nVideo Studio collaborator.\nSecond line.\n\nNot a specialty.')
  return dir
}

test('Item #1019 AC-5: a stalled all-host list still discovers and imports the local group', async (t) => {
  const sandbox = makeTempSandbox()
  t.after(sandbox.cleanup)
  const botIds = ['local-director', 'local-editor', 'local-colorist']
  const projectPath = '/qa/item-1019.ovs'
  const chats = new Map(botIds.map((id, i) => [id, `bot-group-member-a${i}111111-1111-4111-8111-111111111111`]))
  for (const id of botIds) writeLocalBot(sandbox.orcaBotsDir, id, id, `本地 ${id}`)
  const registryPath = resolveStudioBotsRegistryPath({ stateDir: sandbox.stateDir })
  fs.writeFileSync(registryPath, JSON.stringify({
    schemaVersion: 1, linkedBotIds: botIds, futureMetadata: { keep: true }
  }))
  let listTimeout
  const options = {
    ...sandbox,
    homeDir: sandbox.root,
    cliPath: 'fixture-orca',
    runCliCommand: async (_bin, args, timeoutMs) => {
      if (args[1] === 'list') {
        listTimeout = timeoutMs
        return new Promise(() => {})
      }
      if (args[1] === 'tools') return 'video-studio'
      if (args[1] !== 'chats') return null
      const id = args.at(-2)
      assert.ok(chats.has(id), `unexpected chat probe for ${id}`)
      return JSON.stringify([{ id: chats.get(id), title: 'videostudio-creator', groupId: 'native-creator' }])
    }
  }
  const start = performance.now()
  const adapter = createTeamProvisioningAdapter(options)
  const groups = await adapter.listExistingGroups()
  const discovery = await discoverStudioCapableBots(options)
  assert.ok(performance.now() - start < 1500)
  assert.ok(listTimeout > 0 && listTimeout <= 700)
  assert.equal(discovery.roomMode, 'orca_linked_group')
  assert.deepEqual(discovery.discoveredBots.map((bot) => bot.botId).sort(), botIds.toSorted())
  for (const bot of discovery.discoveredBots) {
    assert.equal(bot.origin, 'orca_real_bot')
    assert.equal(bot.isRemoteHost, false)
    assert.equal(bot.hostLabel, '本机')
    assert.equal(bot.specialtySummary, 'Video Studio collaborator. Second line.')
    assert.equal(bot.signals.soulCapabilityTag, true)
  }
  assert.equal(groups.length, 1)
  const [group] = groups
  assert.equal(group.name, 'videostudio-creator')
  assert.equal(group.nativeGroupId, 'native-creator')
  assert.deepEqual(Object.fromEntries(group.members.map((member) => [member.botId, member.groupMemberChatId])), Object.fromEntries(chats))
  await adapter.importGroupToProject({ groupId: group.groupId, projectPath })
  const saved = JSON.parse(fs.readFileSync(registryPath, 'utf8'))
  assert.equal(saved.groupBindingByProject[projectPath].nativeGroupId, 'native-creator')
  assert.deepEqual(saved.groupBindingByProject[projectPath].memberChatIdByBotId, Object.fromEntries(chats))
  assert.deepEqual(saved.futureMetadata, { keep: true })
})

test('1019-P1-P1: room routing waits for a healthy paired lead despite an unrelated local bot', async (t) => {
  const sandbox = makeTempSandbox()
  t.after(sandbox.cleanup)
  const local = writeLocalBot(sandbox.orcaBotsDir, 'local-unrelated', 'local-unrelated')
  fs.unlinkSync(path.join(local, 'SOUL.md'))
  const lead = 'paired-editor'
  const room = { roomMode: 'orca_linked_group', defaultResponderBotId: lead, linkedBotIds: [lead] }
  let listTimeout
  const options = {
    ...sandbox,
    homeDir: sandbox.root,
    cliPath: 'fixture-orca',
    forRoomRouting: true,
    cacheTtlMs: 0,
    projectLinkedBotIds: room.linkedBotIds,
    projectDefaultResponderBotId: lead
  }
  const result = await discoverStudioCapableBots({
    ...options,
    runCliCommand: async (_bin, args, timeoutMs) => {
      if (args[1] === 'tools') return 'video-studio'
      assert.deepEqual(args, ['bot', 'list', '--json'])
      listTimeout = timeoutMs
      await delay(900)
      return JSON.stringify([{ id: lead, name: 'Paired Editor', hostLabel: 'Paired Mac', isRemoteHost: true }])
    }
  })
  const routing = routeRoomMessageState(room, result.discoveredBots, { content: 'Review the opening shot' })
  assert.equal(routing.ok, true, JSON.stringify(routing))
  assert.ok(result.discoveredBots.some((bot) => bot.botId === lead))
  assert.deepEqual(routing.routedToBotIds, [lead])
  assert.equal(listTimeout, 3000)
})

test('1019-P1-P1: room routing falls back to local bots when the all-host list stalls', async (t) => {
  const sandbox = makeTempSandbox()
  t.after(sandbox.cleanup)
  const lead = 'local-editor'
  writeLocalBot(sandbox.orcaBotsDir, lead, lead)
  let listTimeout
  const result = await discoverStudioCapableBots({
    ...sandbox,
    homeDir: sandbox.root,
    cliPath: 'fixture-orca',
    forRoomRouting: true,
    projectLinkedBotIds: [lead],
    projectDefaultResponderBotId: lead,
    runCliCommand: async (_bin, args, timeoutMs) => {
      if (args[1] === 'list') {
        listTimeout = timeoutMs
        return new Promise(() => {})
      }
      return 'video-studio'
    }
  })
  assert.equal(listTimeout, 3000)
  assert.deepEqual(result.discoveredBots.map((bot) => bot.botId), [lead])
  assert.equal(result.discoveredBots[0].isRemoteHost, false)
  assert.equal(result.discoveredBots[0].linkState, 'linked_ready')
})

test('1019-P2-P1: local roster rejects hidden directory names and leading-dot bot IDs', async (t) => {
  const sandbox = makeTempSandbox()
  t.after(sandbox.cleanup)
  writeLocalBot(sandbox.orcaBotsDir, '.qa-hidden', 'hidden-directory-bot')
  writeLocalBot(sandbox.orcaBotsDir, 'visible-directory', '.qa-hidden')
  writeLocalBot(sandbox.orcaBotsDir, 'valid', 'qa.valid')
  const result = await discoverStudioCapableBots({
    ...sandbox,
    homeDir: sandbox.root,
    cliPath: 'fixture-orca',
    runCliCommand: async () => null
  })
  assert.deepEqual(result.discoveredBots.map((bot) => bot.botId), ['qa.valid'])
})

test('Item #1019 AC-5: local roster rejects unsafe metadata and supplements CLI by ID', async (t) => {
  const sandbox = makeTempSandbox()
  t.after(sandbox.cleanup)
  const root = sandbox.orcaBotsDir
  const outside = writeLocalBot(sandbox.root, 'outside', 'escaped-bot')
  const safe = writeLocalBot(root, 'safe', 'local-safe')
  fs.unlinkSync(path.join(safe, 'SOUL.md'))
  fs.symlinkSync(path.join(outside, 'SOUL.md'), path.join(safe, 'SOUL.md'))
  fs.symlinkSync(outside, path.join(root, 'symlink-child'))
  fs.mkdirSync(path.join(root, 'symlink-file'))
  fs.symlinkSync(path.join(outside, 'bot.json'), path.join(root, 'symlink-file', 'bot.json'))
  for (const [i, id] of ['../escape', '--flag', 'name;command', 'with space'].entries()) {
    writeLocalBot(root, `invalid-${i}`, id)
  }
  const malformed = writeLocalBot(root, 'malformed', 'malformed')
  fs.writeFileSync(path.join(malformed, 'bot.json'), '{')
  const oversized = writeLocalBot(root, 'oversized', 'oversized')
  fs.appendFileSync(path.join(oversized, 'bot.json'), ' '.repeat(64 * 1024))
  writeLocalBot(root, 'duplicate', 'cli-bot', 'Local duplicate')
  const options = { ...sandbox, homeDir: sandbox.root, cliPath: 'fixture-orca', cacheTtlMs: 0 }
  for (const list of [null, '[]', '[{"id":"cli-bot","name":"CLI name"}]']) {
    const result = await discoverStudioCapableBots({
      ...options, runCliCommand: async (_bin, args) => args[1] === 'list' ? list : null
    })
    const byId = Object.fromEntries(result.discoveredBots.map((bot) => [bot.botId, bot]))
    assert.equal(result.discoveredBots.length, 2)
    assert.deepEqual(Object.keys(byId).sort(), ['cli-bot', 'local-safe'])
    assert.equal(byId['local-safe'].specialtySummary, 'Orca 智能体成员')
    assert.equal(byId['cli-bot'].displayName, list?.includes('CLI name') ? 'CLI name' : 'Local duplicate')
  }
})

test('Item #1019 AC-5: stalled CLI and empty or missing local directory retain exact offline perspectives', async (t) => {
  const sandbox = makeTempSandbox()
  t.after(sandbox.cleanup)
  for (const orcaBotsDir of [sandbox.orcaBotsDir, path.join(sandbox.root, 'missing')]) {
    const result = await discoverStudioCapableBots({
      ...sandbox, homeDir: sandbox.root, orcaBotsDir, cliPath: 'fixture-orca', totalBudgetMs: 100,
      runCliCommand: async () => new Promise(() => {})
    })
    assert.equal(result.status, 'installed_not_running')
    assert.equal(result.runtimeReachable, false)
    assert.equal(result.roomMode, 'local_builtin_studio')
    assert.deepEqual(result.discoveredBots, createBuiltinLocalPerspectiveBots(null))
    assert.deepEqual(result.bots, result.discoveredBots)
  }
})

function snapshotDirEntries(dir) {
  const entries = []
  const walk = (curr) => {
    for (const ent of fs.readdirSync(curr, { withFileTypes: true })) {
      const full = path.join(curr, ent.name)
      const rel = path.relative(dir, full)
      if (ent.isDirectory()) {
        entries.push(`D:${rel}`)
        walk(full)
      } else {
        const stat = fs.lstatSync(full)
        entries.push(`F:${rel}:${stat.size}`)
      }
    }
  }
  if (fs.existsSync(dir)) walk(dir)
  return entries.sort()
}

test('993-P1-P1: Plugin registry writers preserve unrelated Core bindings and future metadata', async (t) => {
  const auditBinding = {
    groupId: 'orca-group-audit',
    groupTitle: 'Audit Group',
    nativeGroupId: 'native-audit',
    hostScope: 'paired-review',
    serverOn: 'paired-review',
    memberChatIdByBotId: { 'audit-bot': 'bot-group-member-a1111111-1111-4111-8111-111111111111' }
  }
  const futureDesktopMeta = { v: 1 }
  const teamPath = '/qa/other-team.ovs'
  const teamId = 'other-team-project-id'
  const teamBot = 'qa-bot'
  const teamChat = 'bot-group-member-b2222222-2222-4222-8222-222222222222'
  const seed = {
    schemaVersion: 1,
    linkedBotIds: ['audit-bot'],
    projectBindings: { 'audit-project': ['audit-bot'], [teamId]: ['audit-bot'] },
    groupBindingByProject: { 'audit-project': auditBinding, [teamId]: auditBinding },
    futureDesktopMeta
  }
  const canonical = `${JSON.stringify(seed, null, 2)}\n`
  // Compare the actual serialized field bytes, using the same indentation as Core's writer.
  const preservedBytes = [
    canonical.match(/^    "audit-project": \{[\s\S]*?^    \}/m)[0],
    canonical.match(/^  "futureDesktopMeta": \{[\s\S]*?^  \}/m)[0]
  ]
  const verifyWrite = async (write) => {
    const sandbox = makeTempSandbox('item-993-shared-registry-')
    try {
      const corePath = path.join(sandbox.root, '.orca', 'video-studio', 'studio-bots.json')
      fs.mkdirSync(path.dirname(corePath), { recursive: true })
      fs.writeFileSync(corePath, canonical)
      const options = { homeDir: sandbox.root }
      assert.equal(fs.realpathSync(resolveStudioBotsRegistryPath(options)), fs.realpathSync(corePath))
      const checkTarget = await write(options)
      const onDisk = fs.readFileSync(corePath, 'utf8')
      const registry = JSON.parse(onDisk)
      assert.deepEqual({
        binding: registry.groupBindingByProject?.['audit-project'],
        meta: registry.futureDesktopMeta
      }, { binding: auditBinding, meta: futureDesktopMeta })
      for (const bytes of preservedBytes) assert.ok(onDisk.includes(bytes))
      checkTarget(registry)
    } finally {
      sandbox.cleanup()
    }
  }

  const teamAdapter = (options, activeProjectPath = teamPath, projectId = teamId) => createTeamProvisioningAdapter({
    ...options,
    cliPath: 'orca',
    runCliCommand: async (_bin, args) => args[1] === 'chats'
      ? JSON.stringify([{ id: teamChat, title: 'Imported Group', roomId: ' native-imported ' }])
      : null,
    discoverStudioBotsImpl: async () => ({
      discoveredBots: [{
        botId: teamBot,
        displayName: 'QA Bot',
        origin: 'orca_real_bot',
        linkState: 'capable_unbound',
        signals: { hasVideoStudioMcp: true }
      }]
    }),
    getActiveProjectContext: () => ({
      activeProjectPath,
      state: { projectId, revision: 1 }
    })
  })

  await t.test('authorizeStudioBot on /qa/other.ovs', () => verifyWrite(async (options) => {
    const projectPath = '/qa/other.ovs'
    authorizeStudioBot({ botId: teamBot, displayName: 'QA Bot', projectPath }, options)
    return (registry) => {
      assert.deepEqual(registry.projectBindings[projectPath], [teamBot])
      assert.deepEqual(registry.groupBindingByProject[teamId], auditBinding)
    }
  }))

  for (const active of [true, false]) {
    const context = active ? 'target project active' : 'audit project active'
    await t.test(`team import on /qa/other-team.ovs with ${context}`, () => verifyWrite(async (options) => {
      const adapter = active ? teamAdapter(options) : teamAdapter(options, '/qa/audit.ovs', 'audit-project')
      const [group] = await adapter.listExistingGroups()
      assert.equal(group.groupKind, 'orca_group')
      const result = await adapter.importGroupToProject({
        groupId: group.groupId, groupName: 'Custom team label', projectPath: teamPath
      })
      assert.equal(result.ok, true)
      return (registry) => {
        const bindingKey = active ? teamId : teamPath
        assert.deepEqual(registry.projectBindings[teamPath], [teamBot])
        assert.deepEqual(registry.projectBindings[bindingKey], [teamBot])
        assert.deepEqual(registry.projectBindings['audit-project'], ['audit-bot'])
        assert.equal(registry.groupLabelByProject[teamPath], 'Custom team label')
        assert.deepEqual(registry.groupBindingByProject[bindingKey], {
          groupId: group.groupId,
          groupTitle: 'Imported Group',
          nativeGroupId: 'native-imported',
          hostScope: 'local',
          memberChatIdByBotId: { [teamBot]: teamChat }
        })
      }
    }))
  }

  await t.test('non-group template clears only the active project binding', () => verifyWrite(async (options) => {
    const adapter = teamAdapter(options)
    const result = await adapter.provisionTeamFromTemplate({
      templateId: 'short-form-2bot-duo', projectPath: teamPath
    })
    assert.equal(result.ok, true)
    return (registry) => {
      assert.deepEqual(registry.projectBindings[teamPath], [])
      assert.equal(Object.hasOwn(registry.groupBindingByProject, teamId), false)
      assert.equal(Object.hasOwn(registry.projectBindings, teamId), false)
    }
  }))
})

test('993-P1-P3-R2: import and persist same-title native Orca groups by their own membership', async (t) => {
  const roomA = { id: 'bot-group-member-a1111111-1111-4111-8111-111111111111', title: 'Same Title', groupId: ' native-room-a ' }
  const roomB = { id: 'bot-group-member-b2222222-2222-4222-8222-222222222222', title: 'Same Title', groupId: ' ', roomId: ' native-room-b ' }
  const roomBOnly = { ...roomB, id: 'bot-group-member-c3333333-3333-4333-8333-333333333333' }
  const { adapter, registryPath } = setupGroupImport(t, {
    'shared-bot': [roomA, roomB],
    'room-b-only': [roomBOnly]
  })
  const groups = await adapter.listExistingGroups()
  assert.equal(groups.length, 2)
  for (const [nativeGroupId, memberChatIdByBotId] of [
    ['native-room-a', { 'shared-bot': roomA.id }],
    ['native-room-b', { 'shared-bot': roomB.id, 'room-b-only': roomBOnly.id }]
  ]) {
    const group = groups.find((candidate) => candidate.nativeGroupId === nativeGroupId)
    const hash = createHash('sha256').update(JSON.stringify(['local', nativeGroupId, null])).digest('hex').slice(0, 10)
    assert.equal(group?.groupId, `orca-group-local-${hash}`)
    assert.equal(group.ambiguityZh, undefined)
    const result = await adapter.importGroupToProject({
      groupId: group.groupId,
      groupName: 'Same Title',
      projectPath: `/qa/${nativeGroupId}.ovs`,
      memberBotIds: ['shared-bot', 'room-b-only']
    })
    assert.deepEqual(result.linkedBotIds.sort(), Object.keys(memberChatIdByBotId).sort())
  }
  const { groupBindingByProject } = JSON.parse(fs.readFileSync(registryPath, 'utf8'))
  assert.deepEqual(groupBindingByProject, Object.fromEntries(groups.map((group) => [
    `/qa/${group.nativeGroupId}.ovs`,
    {
      groupId: group.groupId,
      groupTitle: 'Same Title',
      nativeGroupId: group.nativeGroupId,
      hostScope: 'local',
      memberChatIdByBotId: group.nativeGroupId === 'native-room-a'
        ? { 'shared-bot': roomA.id }
        : { 'shared-bot': roomB.id, 'room-b-only': roomBOnly.id }
    }
  ])))
})

test('993-P1-P3-R2: ambiguous imports return 409 without writing the shared registry', async (t) => {
  const first = { id: 'bot-group-member-a1111111-1111-4111-8111-111111111111', title: 'Same Title' }
  const second = { ...first, id: 'bot-group-member-b2222222-2222-4222-8222-222222222222' }
  for (const fixture of [
    { name: 'missing native ID collides with a native group', chats: [first, { ...second, groupId: 'native-room-b' }], groups: 2 },
    { name: 'one bot has multiple active chats with no native ID', chats: [first, second], groups: 1, duplicate: true },
    { name: 'one bot has multiple active chats with one native ID', chats: [{ ...first, groupId: 'native-room-a' }, { ...second, groupId: 'native-room-a' }], groups: 1, duplicate: true },
    { name: 'title-only lookup matches multiple native groups', chats: [{ ...first, groupId: 'native-room-a' }, { ...second, groupId: 'native-room-b' }], groups: 2, titleOnly: true }
  ]) {
    await t.test(fixture.name, async (subtest) => {
      const { adapter, registryPath } = setupGroupImport(subtest, { 'shared-bot': fixture.chats })
      const original = Buffer.from(`${JSON.stringify({
        schemaVersion: 1,
        linkedBotIds: ['existing-bot'],
        groupBindingByProject: {
          '/qa/existing.ovs': {
            groupId: 'orca-group-existing',
            groupTitle: 'Existing Team',
            nativeGroupId: 'existing-native-room',
            hostScope: 'local',
            memberChatIdByBotId: { 'existing-bot': first.id }
          }
        },
        futureDesktopMeta: { v: 1 }
      }, null, 2)}\n`)
      fs.writeFileSync(registryPath, original)
      const groups = await adapter.listExistingGroups()
      const ambiguous = groups.find((group) => group.ambiguityZh)
      const input = fixture.titleOnly ? { groupName: ' Same Title ' } : { groupId: ambiguous?.groupId ?? groups[0].groupId }
      await assert.rejects(
        adapter.importGroupToProject({ ...input, projectPath: '/qa/existing.ovs', memberBotIds: ['shared-bot'], attachMissingMcp: true }),
        { statusCode: 409, code: 'ORCA_GROUP_AMBIGUOUS' }
      )
      assert.deepEqual(fs.readFileSync(registryPath), original)
      assert.equal(groups.length, fixture.groups)
      if (fixture.duplicate) {
        assert.equal(ambiguous.members[0].groupMemberChatId, undefined)
      }
    })
  }
})

test('993-P1-P3-R2: same title across host scopes permits unambiguous title lookup per host', async (t) => {
  const localChat = { id: 'bot-group-member-a1111111-1111-4111-8111-111111111111', title: 'Same Title' }
  const remoteChat = { id: 'bot-group-member-b2222222-2222-4222-8222-222222222222', title: 'Same Title', groupId: 'remote-native-room' }
  const { adapter } = setupGroupImport(t, {
    'local-bot': [localChat],
    'remote-bot': [remoteChat]
  }, { 'remote-bot': 'paired-mac' })
  const groups = await adapter.listExistingGroups()
  assert.equal(groups.length, 2)
  assert.ok(groups.every((group) => group.ambiguityZh === undefined))
  const localHash = createHash('sha256').update(JSON.stringify(['local', null, 'Same Title'])).digest('hex').slice(0, 10)
  assert.equal(groups.find((group) => !group.isRemoteHost).groupId, `orca-group-local-${localHash}`)
  const local = await adapter.importGroupToProject({ groupName: 'Same Title', projectPath: '/qa/local.ovs' })
  const remote = await adapter.importGroupToProject({ groupName: 'Same Title', hostScope: 'paired-mac', projectPath: '/qa/remote.ovs' })
  assert.deepEqual(local.linkedBotIds, ['local-bot'])
  assert.deepEqual(remote.linkedBotIds, ['remote-bot'])
})

function setupGroupImport(t, chatsByBotId, serverOnByBotId = {}) {
  const sandbox = makeTempSandbox('item-993-group-identity-')
  t.after(sandbox.cleanup)
  const options = { homeDir: sandbox.root }
  const registryPath = resolveStudioBotsRegistryPath(options)
  fs.mkdirSync(path.dirname(registryPath), { recursive: true })
  const adapter = createTeamProvisioningAdapter({
    ...options,
    cliPath: 'orca',
    runCliCommand: async (_bin, args) => {
      assert.notEqual(args[1], 'tools', 'ambiguous import must not attach tools')
      return args[1] === 'chats' ? JSON.stringify(chatsByBotId[args.at(-2)]) : null
    },
    discoverStudioBotsImpl: async () => ({
      discoveredBots: Object.keys(chatsByBotId).map((botId) => ({
        botId,
        displayName: botId,
        origin: 'orca_real_bot',
        linkState: 'capable_unbound',
        ...(serverOnByBotId[botId] ? { isRemoteHost: true, serverOn: serverOnByBotId[botId] } : {}),
        signals: { hasVideoStudioMcp: false }
      }))
    })
  })
  return { adapter, registryPath }
}

test('TC-41 & #654 P2: sanitizeSafeCliBotRef strictly rejects /, \\, .., leading -, control chars, and shell metachars with 400 INVALID_CLI_BOT_REF; authorizeStudioBot always uses human-readable displayName', () => {
  const sandbox = makeTempSandbox('ovs25-p2-')
  try {
    clearStudioBotsDiscoveryCache()
    const badRefs = [
      '',
      '   ',
      'a/b',
      'a\\b',
      '../escape',
      'bot..name',
      '-leading-flag',
      '--mcp',
      'bot;rm -rf /',
      'bot|cat',
      'bot$(whoami)',
      'bot`id`',
      'bot\ninjected',
      'bot\0null',
      'bot"quote'
    ]

    for (const bad of badRefs) {
      const res = sanitizeSafeCliBotRef(bad)
      assert.equal(res.ok, false, `Expected sanitizeSafeCliBotRef(${JSON.stringify(bad)}) to fail`)
      assert.equal(res.statusCode, 400)
      assert.equal(res.code, 'INVALID_CLI_BOT_REF')
      assert.throws(
        () => assertSafeCliBotRef(bad),
        (err) => err instanceof TeamProvisioningError && err.statusCode === 400 && err.code === 'INVALID_CLI_BOT_REF'
      )
      assert.throws(
        () => authorizeStudioBot({ botId: bad, action: 'bind' }, { stateDir: sandbox.stateDir }),
        (err) => err instanceof TeamProvisioningError && err.statusCode === 400 && err.code === 'INVALID_CLI_BOT_REF'
      )
    }

    // Valid Unicode Chinese & slug refs pass cleanly
    assert.deepEqual(sanitizeSafeCliBotRef('制片导演'), { ok: true, value: '制片导演' })
    assert.deepEqual(sanitizeSafeCliBotRef('video-director_01'), { ok: true, value: 'video-director_01' })

    // Create read-only local bot.json with UUID id & human-readable displayName
    const rawUuid = 'f47ac10b-58cc-4372-a567-0e02b2c3d479'
    const slugDir = path.join(sandbox.orcaBotsDir, 'vs-director')
    fs.mkdirSync(slugDir, { recursive: true })
    fs.writeFileSync(
      path.join(slugDir, 'bot.json'),
      JSON.stringify({ id: rawUuid, name: 'VideoStudio 分镜导演' }),
      'utf8'
    )

    // Case 1: authorizeStudioBot resolves displayName from read-only bot.json (no explicit displayName passed)
    const bindRes = authorizeStudioBot(
      {
        botId: rawUuid,
        action: 'bind',
        projectPath: '/Users/demo/spot.ovs.json',
        setDefaultLead: true
      },
      { stateDir: sandbox.stateDir, orcaBotsDir: sandbox.orcaBotsDir }
    )
    assert.equal(bindRes.ok, true)
    assert.equal(bindRes.displayName, 'VideoStudio 分镜导演')
    assert.match(bindRes.messageZh, /VideoStudio 分镜导演/)
    assert.doesNotMatch(bindRes.messageZh, UUID_REGEX, 'messageZh must NEVER leak raw UUID botId')

    // Case 2: unbind resolves displayName from persisted studio-bots.json displayNameByBotId
    const unbindRes = authorizeStudioBot(
      {
        botId: rawUuid,
        action: 'unbind',
        projectPath: '/Users/demo/spot.ovs.json'
      },
      { stateDir: sandbox.stateDir, orcaBotsDir: path.join(sandbox.root, 'empty-bots') }
    )
    assert.equal(unbindRes.ok, true)
    assert.equal(unbindRes.displayName, 'VideoStudio 分镜导演')
    assert.match(unbindRes.messageZh, /VideoStudio 分镜导演/)
    assert.doesNotMatch(unbindRes.messageZh, UUID_REGEX)

    // Case 3: explicit input.displayName takes priority
    const explicitUuid = '11111111-2222-4333-8444-555555555555'
    const explicitRes = authorizeStudioBot(
      {
        botId: explicitUuid,
        displayName: '达芬奇调色师',
        action: 'bind'
      },
      { stateDir: sandbox.stateDir, orcaBotsDir: sandbox.orcaBotsDir }
    )
    assert.equal(explicitRes.displayName, '达芬奇调色师')
    assert.match(explicitRes.messageZh, /达芬奇调色师/)
    assert.doesNotMatch(explicitRes.messageZh, UUID_REGEX)
  } finally {
    sandbox.cleanup()
  }
})

test('TC-38: Flow 1 importGroupToProject validates refs (400 INVALID_CLI_BOT_REF), attaches missing video-studio MCP, updates studio-bots.json & active-session.json with symlink & credential guards, and returns displayName-only messageZh', async () => {
  const sandbox = makeTempSandbox('ovs25-tc38-')
  try {
    clearStudioBotsDiscoveryCache()
    const uuidDirector = 'a1111111-1111-4111-8111-111111111111'
    const uuidColorist = 'b2222222-2222-4222-8222-222222222222'
    const uuidCalendar = 'c3333333-3333-4333-8333-333333333333'

    const dirDirector = path.join(sandbox.orcaBotsDir, 'vs-director')
    const dirColorist = path.join(sandbox.orcaBotsDir, 'vs-colorist')
    fs.mkdirSync(dirDirector, { recursive: true })
    fs.mkdirSync(dirColorist, { recursive: true })
    fs.writeFileSync(path.join(dirDirector, 'bot.json'), JSON.stringify({ id: uuidDirector, name: '制片导演' }))
    fs.writeFileSync(path.join(dirDirector, 'SOUL.md'), '<!-- ovs-capable --> VideoStudio Lead')
    fs.writeFileSync(path.join(dirColorist, 'bot.json'), JSON.stringify({ id: uuidColorist, name: '调色质检师' }))
    fs.writeFileSync(path.join(dirColorist, 'SOUL.md'), '<!-- ovs-capable --> Color QA')

    const cliInvocations = []
    const adapter = createTeamProvisioningAdapter({
      stateDir: sandbox.stateDir,
      orcaBotsDir: sandbox.orcaBotsDir,
      cliPath: 'orca',
      runCliCommand: async (_bin, args) => {
        cliInvocations.push([...args])
        if (args[0] === 'bot' && args[1] === 'group' && args[2] === '--help') {
          return null // Mode B
        }
        if (args[0] === 'bot' && args[1] === 'list') {
          return JSON.stringify({
            ok: true,
            result: {
              bots: [
                { id: uuidDirector, name: '制片导演', agent: 'claude', purpose: 'VideoStudio 广告统筹' },
                { id: uuidColorist, name: '调色质检师', agent: 'gemini', purpose: 'VideoStudio 调色质检' },
                { id: uuidCalendar, name: '日程助手', agent: 'codex', purpose: '日常日历提醒' }
              ]
            }
          })
        }
        if (args[0] === 'bot' && args[1] === 'tools' && args[2] === '--bot') {
          const botRef = args[3]
          if (botRef === '制片导演' || botRef === uuidDirector) {
            return JSON.stringify({ tools: ['video-studio:ovs_timeline_inspect'] })
          }
          return JSON.stringify({ tools: [] }) // colorist missing MCP initially
        }
        if (args[0] === 'bot' && args[1] === 'tools' && args[2] === 'add') {
          return JSON.stringify({ ok: true })
        }
        return null
      }
    })

    const mode = await adapter.detectProvisioningMode()
    assert.equal(mode, 'safe_bridge_guided')

    const groups = await adapter.listExistingGroups()
    assert.equal(groups.length, 2)
    assert.equal(groups[0].groupId, 'orca-studio-capable-bundle')
    assert.equal(groups[0].members.length, 2)
    assert.equal(groups[0].members.find((m) => m.botId === uuidDirector)?.hasVideoStudioMcp, true)
    assert.equal(groups[0].members.find((m) => m.botId === uuidColorist)?.hasVideoStudioMcp, false)
    assert.equal(groups[1].groupId, 'orca-other-bots-bundle')

    // Reject malicious refs BEFORE any CLI tools add call
    const beforeRejectCalls = cliInvocations.length
    for (const bad of ['../etc/passwd', 'bad/ref', 'bad\\ref']) {
      await assert.rejects(
        () => adapter.importGroupToProject({ groupId: 'orca-studio-capable-bundle', memberBotIds: [bad] }),
        (err) => err instanceof TeamProvisioningError && err.statusCode === 400 && err.code === 'INVALID_CLI_BOT_REF'
      )
    }
    assert.equal(cliInvocations.length, beforeRejectCalls, 'Rejected refs must not trigger CLI calls')

    // Perform Flow 1 import with attachMissingMcp: true
    const projectPath = '/Users/demo/commercial-launch.ovs.json'
    const result = await adapter.importGroupToProject({
      groupId: 'orca-studio-capable-bundle',
      groupName: '春季广告成片组',
      memberBotIds: [uuidDirector, uuidColorist],
      defaultResponderBotId: uuidDirector,
      attachMissingMcp: true,
      projectPath
    })

    assert.equal(result.modeUsed, 'safe_bridge_guided')
    assert.equal(result.groupName, '春季广告成片组')
    assert.deepEqual(result.linkedBotIds, [uuidDirector, uuidColorist])
    assert.equal(result.defaultResponderBotId, uuidDirector)
    assert.equal(result.memberStatuses.every((m) => m.state === 'ready_linked' && m.hasVideoStudioMcp), true)
    assert.match(result.messageZh, /制片导演/)
    assert.match(result.messageZh, /调色质检师/)
    assert.doesNotMatch(result.messageZh, UUID_REGEX, 'Flow 1 messageZh must never leak raw UUIDs')
    assert.ok(result.guidedGroupSetupPayload?.starterPromptZh.includes('春季广告成片组'))

    // Verify `orca bot tools add` was invoked ONLY for the member missing MCP (colorist)
    const addCalls = cliInvocations.filter((c) => c[0] === 'bot' && c[1] === 'tools' && c[2] === 'add')
    assert.equal(addCalls.length, 1)
    assert.deepEqual(addCalls[0], ['bot', 'tools', 'add', '--bot', uuidColorist, '--mcp', 'video-studio'])

    // Verify studio-bots.json & active-session.json updated atomically
    const reg = readStudioBotsRegistrySafe({ stateDir: sandbox.stateDir })
    assert.deepEqual(reg.projectBindings[projectPath], [uuidDirector, uuidColorist])
    assert.equal(reg.defaultResponderByProject[projectPath], uuidDirector)
    assert.equal(reg.groupLabelByProject[projectPath], '春季广告成片组')
    assert.equal(reg.displayNameByBotId[uuidDirector], '制片导演')

    const activeSession = readActiveStudioSessionPointer({ stateDir: sandbox.stateDir })
    assert.equal(activeSession?.activeProjectPath, projectPath)
    assert.equal(activeSession?.defaultResponderBotId, uuidDirector)
    assert.deepEqual(activeSession?.linkedStudioBots, [uuidDirector, uuidColorist])

    // Verify credential guard rejects credential-like payload in state store
    assert.throws(
      () =>
        writeActiveStudioSessionPointer(
          {
            schemaVersion: 1,
            activeProjectPath: '/Users/demo/spot.ovs.json',
            activeProjectRevision: 1,
            carrier: 'orca_custom_editor',
            defaultResponderBotId: 'Bearer sk-1234567890abcdef123456',
            linkedStudioBots: [],
            permissionMode: 'ask_before_generating',
            pendingNeedsMeIds: [],
            updatedAtIso: new Date().toISOString()
          },
          { stateDir: sandbox.stateDir }
        ),
      (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_CREDENTIAL_BLOCKED'
    )

    // Verify symlink guard blocks symlinked studio-bots.json
    const outsideTarget = path.join(sandbox.root, 'outside.json')
    fs.writeFileSync(outsideTarget, '{}', 'utf8')
    const symlinkStateDir = path.join(sandbox.root, 'symlink-state')
    fs.mkdirSync(symlinkStateDir, { recursive: true })
    fs.symlinkSync(outsideTarget, path.join(symlinkStateDir, 'studio-bots.json'))
    assert.throws(
      () =>
        authorizeStudioBot(
          { botId: 'director-bot', displayName: '导演', action: 'bind' },
          { stateDir: symlinkStateDir }
        ),
      (err) => err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED'
    )
  } finally {
    sandbox.cleanup()
  }
})

test('TC-39 (Item #682): Flow 2 provisionTeamFromTemplate & refreshTemplateProvisioningStatus — 3 preset templates, honest bot_chat_handoff (0 --offer CLI spawns, 0 false declined_or_failed), MCP attach on refresh, and ZERO ~/.orca/bots/ writes', async () => {
  const sandbox = makeTempSandbox('ovs25-tc39-')
  try {
    clearStudioBotsDiscoveryCache()

    // Verify exact 3 PRD v1.5 templates
    assert.deepEqual(
      PRESET_VIDEO_TEAM_TEMPLATES.map((t) => t.templateId),
      ['ai-ad-4bot-crew', 'short-form-2bot-duo', 'brand-polish-3bot-trio']
    )
    assert.deepEqual(
      PRESET_VIDEO_TEAM_TEMPLATES.map((t) => t.members.length),
      [4, 2, 3]
    )
    for (const tpl of PRESET_VIDEO_TEAM_TEMPLATES) {
      for (const m of tpl.members) {
        assert.match(m.doesSummary, /<!--\s*ovs-capable\s*-->/)
      }
    }

    // Snapshot ~/.orca/bots directory BEFORE provisioning (must remain 100% untouched!)
    const botsSnapshotBefore = snapshotDirEntries(sandbox.orcaBotsDir)

    const cliCalls = []
    let partnerCreatedInOrca = false
    let leadCreatedInOrca = false

    const adapter = createTeamProvisioningAdapter({
      stateDir: sandbox.stateDir,
      orcaBotsDir: sandbox.orcaBotsDir,
      cliPath: 'orca',
      runCliCommand: async (_bin, args) => {
        cliCalls.push([...args])
        if (args[0] === 'bot' && args[1] === 'group' && args[2] === '--help') {
          return null
        }
        if (args[0] === 'bot' && args[1] === 'list') {
          const bots = []
          if (leadCreatedInOrca) {
            bots.push({ id: 'bot-script-lead-uuid', name: '口播主创A', agent: 'claude', purpose: 'VideoStudio 口播脚本剪辑' })
          }
          if (partnerCreatedInOrca) {
            bots.push({ id: 'bot-visual-pack-uuid', name: '视觉包装搭档', agent: 'codex', purpose: 'VideoStudio 视觉包装' })
          }
          return JSON.stringify({ ok: true, result: { bots } })
        }
        if (args[0] === 'bot' && args[1] === 'create' && args[2] === '--offer') {
          throw new Error('provisionTeamFromTemplate must NEVER spawn `orca bot create --offer`')
        }
        if (args[0] === 'bot' && args[1] === 'tools' && args[2] === '--bot') {
          return JSON.stringify({ tools: [] }) // missing MCP until `tools add`
        }
        if (args[0] === 'bot' && args[1] === 'tools' && args[2] === 'add') {
          return JSON.stringify({ ok: true })
        }
        return null
      }
    })

    // Reject unsafe worktree selector & unsafe member name override BEFORE CLI call
    assert.throws(
      () => assertSafeWorktreeSelector('../escape'),
      (err) => err instanceof TeamProvisioningError && err.statusCode === 400 && err.code === 'INVALID_WORKTREE_SELECTOR'
    )
    await assert.rejects(
      () =>
        adapter.provisionTeamFromTemplate({
          templateId: 'short-form-2bot-duo',
          memberNameOverrides: { 'script-edit-lead': '../bad-name' }
        }),
      (err) => err instanceof TeamProvisioningError && err.statusCode === 400 && err.code === 'INVALID_CLI_BOT_REF'
    )
    assert.equal(cliCalls.length, 0)

    // Pass 1: honest bot_chat_handoff (0 --offer CLI spawns, 0 false declined_or_failed!)
    const first = await adapter.provisionTeamFromTemplate({
      templateId: 'short-form-2bot-duo',
      groupName: '极速口播 2 人组',
      memberNameOverrides: {
        'script-edit-lead': '口播主创A',
        'visual-pack-partner': '视觉包装搭档'
      },
      worktreeSelector: 'feat/short-form',
      projectPath: '/Users/demo/short.ovs.json'
    })

    assert.equal(first.ok, true)
    assert.equal(first.mode, 'bot_chat_handoff')
    assert.equal(first.cardPoppedInOrca, false)
    assert.equal(first.modeUsed, 'safe_bridge_guided')
    assert.equal(first.memberStatuses.length, 2)
    assert.equal(first.memberStatuses[0].state, 'awaiting_bot_chat_handoff')
    assert.equal(first.memberStatuses[1].state, 'awaiting_bot_chat_handoff')
    assert.equal(first.memberStatuses.some((s) => s.state === 'declined_or_failed'), false)
    assert.ok(first.botPromptText?.includes('口播主创A'))
    assert.ok(first.botPromptText?.includes('视觉包装搭档'))
    assert.equal(first.offerCommands?.length, 2)
    assert.ok(first.offerCommands?.[0].includes('--worktree "feat/short-form"'))
    assert.ok(first.guidedGroupSetupPayload?.starterPromptZh.includes('极速口播 2 人组'))

    const offerCallsAfterFirst = cliCalls.filter((c) => c[1] === 'create' && c[2] === '--offer')
    assert.equal(offerCallsAfterFirst.length, 0)

    // Pass 2 (idempotent re-click): still 0 --offer CLI spawns
    const second = await adapter.provisionTeamFromTemplate({
      templateId: 'short-form-2bot-duo',
      groupName: '极速口播 2 人组',
      memberNameOverrides: {
        'script-edit-lead': '口播主创A',
        'visual-pack-partner': '视觉包装搭档'
      },
      projectPath: '/Users/demo/short.ovs.json'
    })
    const offerCallsAfterSecond = cliCalls.filter((c) => c[1] === 'create' && c[2] === '--offer')
    assert.equal(offerCallsAfterSecond.length, 0)
    assert.equal(second.memberStatuses[0].state, 'awaiting_bot_chat_handoff')
    assert.equal(second.memberStatuses[1].state, 'awaiting_bot_chat_handoff')

    // Pass 3: User approves both in Orca -> refresh transitions to ready_linked + attaches MCP
    leadCreatedInOrca = true
    partnerCreatedInOrca = true
    const refreshed = await adapter.refreshTemplateProvisioningStatus({
      templateId: 'short-form-2bot-duo',
      groupName: '极速口播 2 人组',
      attachMissingMcp: true,
      projectPath: '/Users/demo/short.ovs.json'
    })
    assert.equal(refreshed.memberStatuses.every((m) => m.state === 'ready_linked' && m.hasVideoStudioMcp), true)
    assert.deepEqual(refreshed.linkedBotIds, ['bot-script-lead-uuid', 'bot-visual-pack-uuid'])
    assert.equal(refreshed.defaultResponderBotId, 'bot-script-lead-uuid')
    assert.match(refreshed.messageZh, /已就绪 2 \/ 2/)
    assert.doesNotMatch(refreshed.messageZh, UUID_REGEX)

    // Verify ZERO writes to ~/.orca/bots/
    const botsSnapshotAfter = snapshotDirEntries(sandbox.orcaBotsDir)
    assert.deepEqual(botsSnapshotAfter, botsSnapshotBefore, '~/.orca/bots/ must NEVER be written by plugin')
  } finally {
    sandbox.cleanup()
  }
})

test('TC-40: Dual-Mode auto-detection (Mode A native_host_cli vs Mode B safe_bridge_guided) + static ZERO SQLite & ZERO ~/.orca/bots/ write audit', async () => {
  const sandbox = makeTempSandbox('ovs25-tc40-')
  try {
    clearStudioBotsDiscoveryCache()
    const modeACliCalls = []
    const modeAAdapter = createTeamProvisioningAdapter({
      stateDir: sandbox.stateDir,
      orcaBotsDir: sandbox.orcaBotsDir,
      cliPath: 'orca',
      modeCacheTtlMs: 0,
      runCliCommand: async (_bin, args) => {
        modeACliCalls.push([...args])
        if (args[0] === 'bot' && args[1] === 'group' && args[2] === '--help') {
          return 'Usage: orca bot group <list|create> [options]'
        }
        if (args[0] === 'bot' && args[1] === 'group' && args[2] === 'list') {
          return JSON.stringify({
            ok: true,
            result: {
              groups: [
                {
                  groupId: 'grp-brand-01',
                  name: '品牌精修原生群',
                  replyMode: 'default_lead',
                  memberBotIds: ['creative-director-01', 'colorist-01']
                }
              ]
            }
          })
        }
        if (args[0] === 'bot' && args[1] === 'group' && args[2] === 'create') {
          return JSON.stringify({ ok: true, groupId: 'grp-created-01' })
        }
        if (args[0] === 'bot' && args[1] === 'list') {
          return JSON.stringify({
            ok: true,
            result: {
              bots: [
                { id: 'creative-director-01', name: '创意总监', agent: 'claude', purpose: 'VideoStudio 品牌统筹' },
                { id: 'colorist-01', name: '达芬奇精剪与 LUT 调色师', agent: 'gemini', purpose: 'VideoStudio 调色' }
              ]
            }
          })
        }
        if (args[0] === 'bot' && args[1] === 'tools' && args[2] === '--bot') {
          return JSON.stringify({ tools: ['video-studio:ovs_timeline_inspect'] })
        }
        return null
      }
    })

    // Mode A detected automatically via `orca bot group --help`
    assert.equal(await modeAAdapter.detectProvisioningMode(), 'native_host_cli')
    const nativeGroups = await modeAAdapter.listExistingGroups()
    assert.equal(nativeGroups.length, 1)
    assert.equal(nativeGroups[0].sourceMode, 'native_host_cli')
    assert.equal(nativeGroups[0].name, '品牌精修原生群')
    assert.equal(nativeGroups[0].members[0].displayName, '创意总监')

    // Mode A template provisioning finalizes via native `orca bot group create` (no guided payload needed)
    const provisioned = await modeAAdapter.provisionTeamFromTemplate({
      templateId: 'brand-polish-3bot-trio',
      groupName: '品牌片精修原生团队',
      selectedRoleKeys: ['creative-director', 'davinci-lut-colorist'],
      projectPath: '/Users/demo/brand.ovs.json'
    })
    assert.equal(provisioned.modeUsed, 'native_host_cli')
    assert.equal(provisioned.guidedGroupSetupPayload, undefined)
    const createGroupCall = modeACliCalls.find(
      (c) => c[0] === 'bot' && c[1] === 'group' && c[2] === 'create'
    )
    assert.ok(createGroupCall, 'Mode A must call native `orca bot group create`')

    // Mode B guided payload sanity check
    const payload = buildGuidedGroupSetupPayload('测试成片群', ['制片导演', '调色师'], '/demo/spot.ovs.json')
    assert.equal(payload.suggestedGroupName, '测试成片群')
    assert.deepEqual(payload.memberDisplayNames, ['制片导演', '调色师'])
    assert.match(payload.starterPromptZh, /@制片导演/)

    // Static audit across all non-test source files in src/: ZERO SQLite access, ZERO silent ~/.orca/bots/ writes
    const srcFiles = []
    const walkSrc = (dir) => {
      for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, ent.name)
        if (ent.isDirectory()) {
          if (ent.name !== 'vendor') walkSrc(full)
        } else if (
          ent.isFile() &&
          /\.(ts|tsx|mjs|js)$/.test(ent.name) &&
          !ent.name.includes('.test.')
        ) {
          srcFiles.push(full)
        }
      }
    }
    walkSrc(path.join(REPO_ROOT, 'src'))
    assert.ok(srcFiles.length >= 10)
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8')
      assert.doesNotMatch(
        content,
        /better-sqlite3|node:sqlite|\bsqlite3\b|orca\.db\b/i,
        `${path.relative(REPO_ROOT, file)} must NEVER access Orca private SQLite`
      )
      assert.doesNotMatch(
        content,
        /writeFileSync\([^)]*orcaBotsDir|mkdirSync\([^)]*orcaBotsDir/i,
        `${path.relative(REPO_ROOT, file)} must NEVER write into ~/.orca/bots/`
      )
    }
  } finally {
    sandbox.cleanup()
  }
})

test('P1-P9-1 runtime defense-in-depth: dual-carrier-runtime enforces groupName <= 128 and rejects prototype-polluting nested overrides/memberRequests with 400 invalid_params', async () => {
  const sandbox = makeTempSandbox('ovs25-p1-p9-1-runtime-')
  try {
    clearStudioBotsDiscoveryCache()
    const cliCalls = []
    const adapter = createTeamProvisioningAdapter({
      stateDir: sandbox.stateDir,
      orcaBotsDir: sandbox.orcaBotsDir,
      cliPath: 'orca',
      runCliCommand: async (_bin, args) => {
        cliCalls.push([...args])
        if (args[0] === 'bot' && args[1] === 'group' && args[2] === '--help') return null
        if (args[0] === 'bot' && args[1] === 'list') {
          return JSON.stringify({
            ok: true,
            result: {
              bots: [
                {
                  id: 'lead-bot-01',
                  name: 'VideoStudio 导演',
                  agent: 'claude',
                  purpose: 'VideoStudio 统筹'
                }
              ]
            }
          })
        }
        if (args[0] === 'bot' && args[1] === 'tools' && args[2] === '--bot') {
          return JSON.stringify({ tools: ['video-studio:ovs_timeline_inspect'] })
        }
        if (args[0] === 'bot' && args[1] === 'create' && args[2] === '--offer') {
          return JSON.stringify({ ok: true, status: 'offered' })
        }
        return null
      }
    })

    const isInvalidParams400 = (err) =>
      err instanceof TeamProvisioningError && err.statusCode === 400 && err.code === 'invalid_params'

    const tooLong129 = 'x'.repeat(129)
    await assert.rejects(
      () => adapter.importGroupToProject({ groupId: 'orca-studio-capable-bundle', groupName: tooLong129 }),
      isInvalidParams400
    )
    await assert.rejects(
      () => adapter.provisionTeamFromTemplate({ templateId: 'short-form-2bot-duo', groupName: tooLong129 }),
      isInvalidParams400
    )
    await assert.rejects(
      () => adapter.refreshTemplateProvisioningStatus({ templateId: 'short-form-2bot-duo', groupName: tooLong129 }),
      isInvalidParams400
    )
    await assert.rejects(
      () =>
        adapter.provisionTeamFromTemplate({
          templateId: 'short-form-2bot-duo',
          memberNameOverrides: JSON.parse('{"__proto__":{"polluted":true}}')
        }),
      isInvalidParams400
    )
    await assert.rejects(
      () =>
        adapter.refreshTemplateProvisioningStatus({
          templateId: 'short-form-2bot-duo',
          memberRequests: [
            Object.assign(JSON.parse('{"__proto__":{}}'), {
              roleKey: 'script-edit-lead',
              requestedName: '主创'
            })
          ]
        }),
      isInvalidParams400
    )
    assert.equal(cliCalls.length, 0, 'Rejected runtime calls must not invoke CLI')

    const valid128 = 'y'.repeat(128)
    const imported = await adapter.importGroupToProject({
      groupId: 'orca-studio-capable-bundle',
      groupName: valid128
    })
    assert.equal(imported.groupName, valid128)
  } finally {
    sandbox.cleanup()
  }
})
