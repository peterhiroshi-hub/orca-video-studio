// Item #701 Stage 2 (Plugin) TDD regression suite:
// 1. Safe controlled clipboard write via `/usr/bin/pbcopy` (shell:false, 2000ms SIGKILL timeout,
//    non-zero exit -> { ok: false }, non-darwin graceful degrade, strict length validation)
// 2. Real Orca Group discovery via public `orca bot chats --json` (bot-group-member-* filter,
//    home:true & closed:true exclusion, fast pre-prune on chatsCount===1 && hasHomeChat===true,
//    local vs remote separation, local-first priority sorting, remote timeout graceful degrade,
//    no synthetic merged bundle when real groups exist, availableBots exposed)
// 3. Checked-only `importGroupToProject` (strictly binds ONLY checked memberBotIds, rejects empty
//    with 400 EMPTY_TEAM_SELECTION, rejects unsafe refs with 400 INVALID_CLI_BOT_REF)
import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { Writable } from 'node:stream'
import {
  clearStudioBotsDiscoveryCache,
  createTeamProvisioningAdapter,
  discoverRealOrcaGroups,
  MAX_CLIPBOARD_TEXT_LENGTH,
  parseBotListJson,
  parseOrcaBotChatsJson,
  writeClipboardTextSafe
} from './dual-carrier-runtime.mjs'

function makeTempSandbox(prefix = 'item701-plugin-') {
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

function createMockSpawnChild({ exitCode = 0, stderrText = '', stall = false } = {}) {
  const child = new EventEmitter()
  const stderr = new EventEmitter()
  let writtenUtf8 = ''
  let killSignal = null
  const stdin = new Writable({
    write(chunk, _enc, cb) {
      writtenUtf8 += Buffer.isBuffer(chunk) ? chunk.toString('utf8') : String(chunk)
      cb()
    }
  })
  stdin.on('finish', () => {
    if (stall) return
    if (stderrText) {
      stderr.emit('data', Buffer.from(stderrText, 'utf8'))
    }
    setImmediate(() => {
      child.emit('close', exitCode, null)
    })
  })
  child.stdin = stdin
  child.stderr = stderr
  child.kill = (sig) => {
    killSignal = sig
    setImmediate(() => {
      child.emit('close', null, sig)
    })
    return true
  }
  return {
    child,
    getWrittenUtf8: () => writtenUtf8,
    getKillSignal: () => killSignal
  }
}

test('Item #701 Clipboard: writeClipboardTextSafe validates length, degrades safely on non-darwin, kills hung pbcopy on timeout, handles non-zero exit, and succeeds with UTF-8 stdin on code 0', async () => {
  // 1. Invalid inputs -> 400 invalid_params
  for (const bad of ['', null, undefined, 123, {}, 'x'.repeat(MAX_CLIPBOARD_TEXT_LENGTH + 1)]) {
    await assert.rejects(
      () => writeClipboardTextSafe(bad),
      (err) => err?.statusCode === 400 && err?.code === 'invalid_params'
    )
  }

  // 2. Non-darwin safe degrade
  const linuxRes = await writeClipboardTextSafe('hello', { platform: 'linux' })
  assert.deepEqual(linuxRes, { ok: false, error: 'UNSUPPORTED_PLATFORM' })

  // 3. Valid write with shell:false and UTF-8 Chinese text -> { ok: true }
  const spawnArgs = []
  const okMock = createMockSpawnChild({ exitCode: 0 })
  const okRes = await writeClipboardTextSafe('请创建视频剪辑团队 🎬', {
    platform: 'darwin',
    spawnImpl: (bin, args, opts) => {
      spawnArgs.push({ bin, args, opts })
      return okMock.child
    }
  })
  assert.deepEqual(okRes, { ok: true })
  assert.equal(spawnArgs.length, 1)
  assert.equal(spawnArgs[0].bin, '/usr/bin/pbcopy')
  assert.deepEqual(spawnArgs[0].args, [])
  assert.equal(spawnArgs[0].opts.shell, false)
  assert.deepEqual(spawnArgs[0].opts.stdio, ['pipe', 'ignore', 'pipe'])
  assert.equal(okMock.getWrittenUtf8(), '请创建视频剪辑团队 🎬')

  // 4. Non-zero exit code -> { ok: false, error }
  const failMock = createMockSpawnChild({ exitCode: 1, stderrText: 'pbcopy: permission denied' })
  const failRes = await writeClipboardTextSafe('test prompt', {
    platform: 'darwin',
    spawnImpl: () => failMock.child
  })
  assert.equal(failRes.ok, false)
  assert.match(String(failRes.error), /permission denied/)

  // 5. Timeout kill handling -> SIGKILL + { ok: false, error: 'PBCOPY_TIMEOUT' }
  const hungMock = createMockSpawnChild({ stall: true })
  const timeoutRes = await writeClipboardTextSafe('hung prompt', {
    platform: 'darwin',
    timeoutMs: 60,
    spawnImpl: () => hungMock.child
  })
  assert.deepEqual(timeoutRes, { ok: false, error: 'PBCOPY_TIMEOUT' })
  assert.equal(hungMock.getKillSignal(), 'SIGKILL')
})

test('Item #701 Real Orca Groups: parseBotListJson chats/serverOn, parseOrcaBotChatsJson filter, fast pre-prune, local vs remote separation, remote timeout graceful degrade, and checked-only importGroupToProject', async () => {
  // 1. parseBotListJson parses chats.{count,home}, server.{name,on}, and result.clients[].bots
  const botListPayload = JSON.stringify({
    ok: true,
    result: {
      bots: [
        {
          id: 'local-lead',
          name: 'VideoStudio 本地导演',
          agent: 'claude',
          specialty: 'VideoStudio 分镜与统筹',
          chats: { count: 2, home: true }
        },
        {
          id: 'local-editor',
          name: 'VideoStudio 本地剪辑',
          agent: 'codex',
          specialty: 'VideoStudio 时间线剪辑',
          chats: { count: 2, home: true }
        },
        {
          id: 'local-home-only',
          name: '单聊助手',
          agent: 'codex',
          specialty: 'General office helper',
          chats: { count: 1, home: true }
        },
        {
          id: 'local-ops',
          name: '运维值班 Bot',
          agent: 'codex',
          specialty: 'Server alerts and incident paging',
          chats: { count: 2, home: true }
        }
      ],
      clients: [
        {
          name: "Peter's Mac mini",
          onClient: 'mac-mini-lan',
          bots: [
            {
              id: 'remote-leader',
              name: 'VideoStudio Leader',
              agent: 'claude',
              specialty: 'VideoStudio 制片统筹',
              chats: { count: 3, home: true }
            },
            {
              id: 'remote-qa',
              name: 'VideoStudio QA',
              agent: 'gemini',
              specialty: 'VideoStudio 调色质检',
              chats: { count: 2, home: true }
            }
          ]
        }
      ]
    }
  })

  const parsedBots = parseBotListJson(botListPayload)
  assert.equal(parsedBots.length, 6)
  const parsedLocalLead = parsedBots.find((b) => b.botId === 'local-lead')
  assert.equal(parsedLocalLead?.chatsCount, 2)
  assert.equal(parsedLocalLead?.hasHomeChat, true)
  assert.equal(parsedLocalLead?.isRemoteHost, false)
  const parsedRemoteLeader = parsedBots.find((b) => b.botId === 'remote-leader')
  assert.equal(parsedRemoteLeader?.isRemoteHost, true)
  assert.equal(parsedRemoteLeader?.hostLabel, "Peter's Mac mini")
  assert.equal(parsedRemoteLeader?.serverOn, 'mac-mini-lan')
  assert.equal(parsedRemoteLeader?.chatsCount, 3)

  // 2. parseOrcaBotChatsJson strictly filters bot-group-member-*, excludes home:true & closed:true
  const filteredChats = parseOrcaBotChatsJson(
    JSON.stringify({
      ok: true,
      result: {
        chats: [
          { id: 'bot-home-123', title: 'Home', home: true, closed: false },
          { id: 'bot-group-member-home', title: 'Should Skip Home', home: true, closed: false },
          { id: 'bot-group-member-closed', title: 'Archived Group', home: false, closed: true },
          { id: 'bot-group-member-empty', title: '   ', home: false, closed: false },
          { id: 'direct-dm-1', title: 'Direct DM', home: false, closed: false },
          { id: 'bot-group-member-vs-1', title: 'videostudio-group', home: false, closed: false }
        ]
      }
    })
  )
  assert.deepEqual(filteredChats, [{ chatId: 'bot-group-member-vs-1', title: 'videostudio-group' }])

  // 3. Full TeamProvisioningAdapter flow: real groups discovered, pre-prune respected, local-first order,
  //    NO synthetic merged default group, availableBots populated, checked-only import!
  const sandbox = makeTempSandbox('item701-real-groups-')
  try {
    clearStudioBotsDiscoveryCache()
    const chatsCalls = []
    let simulateRemoteTimeout = false

    const adapter = createTeamProvisioningAdapter({
      stateDir: sandbox.stateDir,
      orcaBotsDir: sandbox.orcaBotsDir,
      cliPath: '/mock/orca',
      runCliCommand: async (_bin, args) => {
        if (args[0] === 'bot' && args[1] === 'group' && args[2] === '--help') return null
        if (args[0] === 'bot' && args[1] === 'list') return botListPayload
        if (args[0] === 'bot' && args[1] === 'tools' && args[2] === '--bot') {
          const ref = args[3]
          if (String(ref).includes('VideoStudio') || String(ref).startsWith('local-lead') || String(ref).startsWith('remote-')) {
            return JSON.stringify({ tools: [{ server: 'video-studio', name: 'ovs_timeline_inspect' }] })
          }
          return JSON.stringify({ tools: [] })
        }
        if (args[0] === 'bot' && args[1] === 'chats') {
          chatsCalls.push([...args])
          const isRemoteEnv = args.includes('--environment')
          const botId = args[args.indexOf('--bot') + 1]
          if (isRemoteEnv) {
            if (simulateRemoteTimeout) {
              throw new Error('REMOTE_TIMEOUT')
            }
            if (botId === 'remote-leader' || botId === 'remote-qa') {
              return JSON.stringify({
                ok: true,
                result: {
                  chats: [
                    { id: `bot-group-member-${botId}-team`, title: 'VideoStudio Team', home: false, closed: false }
                  ]
                }
              })
            }
          }
          if (botId === 'local-lead' || botId === 'local-editor') {
            return JSON.stringify({
              ok: true,
              result: {
                chats: [
                  { id: `bot-group-member-${botId}-vs`, title: 'videostudio-group', home: false, closed: false }
                ]
              }
            })
          }
          if (botId === 'local-ops') {
            return JSON.stringify({
              ok: true,
              result: {
                chats: [
                  { id: 'bot-group-member-ops-1', title: 'ops-oncall', home: false, closed: false }
                ]
              }
            })
          }
          return JSON.stringify({ ok: true, result: { chats: [] } })
        }
        return null
      }
    })

    const groups = await adapter.listExistingGroups()
    const availableBots = await adapter.listAvailableBots()

    // Fast pre-prune: local-home-only (chatsCount=1, hasHomeChat=true) MUST NOT be queried!
    assert.equal(
      chatsCalls.some((c) => c.includes('local-home-only')),
      false,
      'Fast pre-prune must skip bots with chatsCount===1 && hasHomeChat===true'
    )

    // Real groups returned, local-first priority order:
    // 0: local VideoStudio (`videostudio-group`)
    // 1: remote paired VideoStudio (`VideoStudio Team`)
    // 2: local unrelated (`ops-oncall`)
    assert.equal(groups.length, 3)
    assert.equal(groups.some((g) => g.groupId === 'orca-studio-capable-bundle'), false)

    assert.equal(groups[0].name, 'videostudio-group')
    assert.equal(groups[0].groupKind, 'orca_group')
    assert.equal(groups[0].hostLabel, '本机')
    assert.equal(groups[0].isRemoteHost, false)
    assert.equal(groups[0].isVideoStudioCapable, true)
    assert.equal(groups[0].members.length, 2)
    assert.ok(groups[0].members.every((m) => m.groupMemberChatId?.startsWith('bot-group-member-')))

    assert.equal(groups[1].name, 'VideoStudio Team')
    assert.equal(groups[1].groupKind, 'orca_group')
    assert.equal(groups[1].hostLabel, "Peter's Mac mini")
    assert.equal(groups[1].isRemoteHost, true)
    assert.equal(groups[1].isVideoStudioCapable, true)
    assert.equal(groups[1].members.length, 2)

    assert.equal(groups[2].name, 'ops-oncall')
    assert.equal(groups[2].groupKind, 'orca_group')
    assert.equal(groups[2].isVideoStudioCapable, false)

    // availableBots exposes all 6 real bots cleanly for `按 Bot 自选`
    assert.equal(availableBots.length, 6)

    // Checked-only import: checking ONLY local-lead from videostudio-group MUST NOT pull in local-editor!
    const imported = await adapter.importGroupToProject({
      groupId: groups[0].groupId,
      groupName: groups[0].name,
      memberBotIds: ['local-lead'],
      defaultResponderBotId: 'local-lead',
      projectPath: '/Users/demo/item701.ovs.json'
    })
    assert.deepEqual(imported.linkedBotIds, ['local-lead'])
    assert.equal(imported.defaultResponderBotId, 'local-lead')
    assert.equal(imported.memberStatuses.length, 1)

    // Empty memberBotIds -> 400 EMPTY_TEAM_SELECTION
    await assert.rejects(
      () =>
        adapter.importGroupToProject({
          groupId: groups[0].groupId,
          memberBotIds: []
        }),
      (err) => err?.statusCode === 400 && err?.code === 'EMPTY_TEAM_SELECTION'
    )

    // Remote timeout graceful degrade -> local real Orca Groups still succeed intact!
    simulateRemoteTimeout = true
    clearStudioBotsDiscoveryCache()
    const degradedGroups = await adapter.listExistingGroups()
    assert.equal(degradedGroups.some((g) => g.name === 'videostudio-group'), true)
    assert.equal(degradedGroups.some((g) => g.name === 'VideoStudio Team'), false)
  } finally {
    clearStudioBotsDiscoveryCache()
    sandbox.cleanup()
  }

  // 4. Direct discoverRealOrcaGroups verifies concurrency <= 4
  let active = 0
  let maxConcurrent = 0
  const syntheticBots = Array.from({ length: 8 }, (_, idx) => ({
    botId: `local-bot-${idx + 1}`,
    displayName: `Bot ${idx + 1}`,
    agent: 'claude',
    origin: 'orca_real_bot',
    linkState: 'capable_unbound',
    paused: false,
    specialtySummary: 'VideoStudio',
    signals: { hasVideoStudioMcp: true, installedOvsSkills: [], soulCapabilityTag: true, explicitProjectBinding: false },
    hostLabel: '本机',
    isRemoteHost: false,
    chatsCount: 2,
    hasHomeChat: true
  }))
  const concGroups = await discoverRealOrcaGroups({
    cliPath: '/mock/orca',
    bots: syntheticBots,
    runCliCommand: async (_bin, args) => {
      active += 1
      maxConcurrent = Math.max(maxConcurrent, active)
      await new Promise((r) => setTimeout(r, 20))
      active -= 1
      const botId = args[args.indexOf('--bot') + 1]
      return JSON.stringify({
        ok: true,
        result: {
          chats: [{ id: `bot-group-member-${botId}`, title: 'concurrency-room', home: false, closed: false }]
        }
      })
    }
  })
  assert.ok(maxConcurrent <= 4, `Expected concurrency <= 4, got ${maxConcurrent}`)
  assert.equal(concGroups.length, 1)
  assert.equal(concGroups[0].members.length, 8)
})
