// Item #682 Stage 2 (Plugin) TDD regression suite:
// 1. Honest bot-chat handoff in proposeNewStudioBot & provisionTeamFromTemplate (0 --offer CLI spawns,
//    cardPoppedInOrca === false, 0 false declined_or_failed, 0 "已在 Orca 中弹出" fake-success copy)
// 2. Fast M4 (< 400ms) selective discovery & paired-host recognition (server.name -> hostLabel,
//    enhanced Signal 3 role_declaration without local SOUL.md, bot tools called <= 4 times across 24 bots,
//    concurrency <= 3)
// 3. Minimalist zero-jargon Sidebar Section 2 static contract audit across src/panel.tsx and src/
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  clearStudioBotsDiscoveryCache,
  createTeamProvisioningAdapter,
  discoverStudioCapableBots,
  parseBotListJson,
  proposeNewStudioBot
} from './dual-carrier-runtime.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')

const BANNED_JARGON_TOKENS = [
  '--offer',
  'Mode A',
  'Mode B',
  '安全桥接',
  '无 SQLite 直写',
  'SQLite',
  '~/.orca/bots/',
  'safe_bridge_guided',
  'native_host_cli'
]

function makeTempSandbox(prefix = 'item682-plugin-') {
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

test('Item #682 Honest Handoff: proposeNewStudioBot NEVER spawns orca bot create --offer and returns structured bot_chat_handoff with cardPoppedInOrca=false', async () => {
  const cliCalls = []
  const res = await proposeNewStudioBot(
    {
      name: 'VideoStudio 分镜导演',
      purpose: '负责商业广告脚本拆解、分镜派单与节奏控制'
    },
    {
      cliPath: '/mock/orca',
      runCliCommand: async (_bin, args) => {
        cliCalls.push([...args])
        throw new Error('proposeNewStudioBot MUST NOT invoke CLI subprocesses')
      }
    }
  )

  assert.equal(cliCalls.length, 0, 'proposeNewStudioBot must NEVER spawn `orca bot create --offer`')
  assert.equal(res.ok, true)
  assert.equal(res.mode, 'bot_chat_handoff')
  assert.equal(res.cardPoppedInOrca, false)
  assert.equal(res.invokedOfferCli, false)
  assert.ok(typeof res.botPromptText === 'string' && res.botPromptText.length > 20)
  assert.match(res.botPromptText, /VideoStudio 分镜导演/)
  assert.match(res.botPromptText, /负责商业广告脚本拆解、分镜派单与节奏控制/)
  assert.equal(
    res.targetHintZh,
    '已复制！请粘贴发送给左侧任意 Orca Bot，Orca 将弹出「VideoStudio 分镜导演」原生创建确认卡；确认后点击刷新即可绑定'
  )
  assert.deepEqual(res.offerCommands, [
    'orca bot create --offer --name "VideoStudio 分镜导演" --purpose "负责商业广告脚本拆解、分镜派单与节奏控制"'
  ])
  assert.equal(res.offerCommandPreview, res.offerCommands[0])
  assert.doesNotMatch(res.messageZh, /已在 Orca 中弹出/)
  assert.doesNotMatch(res.targetHintZh, /已在 Orca 中弹出/)
  for (const token of BANNED_JARGON_TOKENS) {
    assert.equal(
      res.botPromptText.includes(token),
      false,
      `botPromptText must not leak engineering jargon token: ${token}`
    )
    assert.equal(
      res.targetHintZh.includes(token),
      false,
      `targetHintZh must not leak engineering jargon token: ${token}`
    )
  }
})

test('Item #682 Honest Handoff: provisionTeamFromTemplate NEVER spawns --offer, produces ZERO declined_or_failed, marks existing ready_linked and missing awaiting_bot_chat_handoff', async () => {
  const sandbox = makeTempSandbox('item682-team-handoff-')
  try {
    clearStudioBotsDiscoveryCache()
    const cliCalls = []
    let newBotsCreated = false

    const adapter = createTeamProvisioningAdapter({
      stateDir: sandbox.stateDir,
      orcaBotsDir: sandbox.orcaBotsDir,
      cliPath: '/mock/orca',
      runCliCommand: async (_bin, args) => {
        cliCalls.push([...args])
        if (args[0] === 'bot' && args[1] === 'create') {
          throw new Error('provisionTeamFromTemplate MUST NOT spawn `orca bot create --offer`')
        }
        if (args[0] === 'bot' && args[1] === 'group' && args[2] === '--help') {
          return null
        }
        if (args[0] === 'bot' && args[1] === 'list') {
          const bots = [
            {
              id: 'bot-lead-existing',
              name: '制片导演',
              agent: 'claude',
              specialty: 'VideoStudio 分镜统筹',
              server: { name: "Peter's Mac mini" }
            }
          ]
          if (newBotsCreated) {
            bots.push({
              id: 'bot-visual-new',
              name: '分镜与视觉生成师',
              agent: 'claude',
              specialty: 'VideoStudio 分镜与视觉生成'
            })
          }
          return JSON.stringify({ ok: true, result: { bots } })
        }
        if (args[0] === 'bot' && args[1] === 'tools' && args[2] === '--bot') {
          const ref = args[3]
          if (ref === '制片导演' || ref === 'bot-lead-existing') {
            return JSON.stringify({ tools: ['video-studio:ovs_timeline_inspect'] })
          }
          return JSON.stringify({ tools: [] })
        }
        if (args[0] === 'bot' && args[1] === 'tools' && args[2] === 'add') {
          return JSON.stringify({ ok: true })
        }
        return null
      }
    })

    const res = await adapter.provisionTeamFromTemplate({
      templateId: 'ai-ad-4bot-crew',
      selectedRoleKeys: ['producer-director', 'storyboard-visual'],
      worktreeSelector: 'feat/item-682',
      projectPath: '/Users/demo/launch.ovs.json'
    })

    const offerSpawns = cliCalls.filter((c) => c[0] === 'bot' && c[1] === 'create')
    assert.equal(offerSpawns.length, 0, 'Must NEVER spawn `orca bot create --offer`')
    assert.equal(res.ok, true)
    assert.equal(res.mode, 'bot_chat_handoff')
    assert.equal(res.cardPoppedInOrca, false)
    assert.equal(
      res.targetHintZh,
      '已复制！请粘贴发送给左侧任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡'
    )
    assert.doesNotMatch(res.messageZh, /已在 Orca 中弹出/)
    assert.ok(typeof res.botPromptText === 'string' && res.botPromptText.includes('分镜与视觉生成师'))
    assert.equal(res.offerCommands.length, 1)
    assert.match(res.offerCommands[0], /^orca bot create --offer --name "分镜与视觉生成师"/)
    assert.match(res.offerCommands[0], /--worktree "feat\/item-682"/)

    const byRole = new Map(res.memberStatuses.map((s) => [s.roleKey, s]))
    assert.equal(byRole.get('producer-director')?.state, 'ready_linked')
    assert.equal(byRole.get('storyboard-visual')?.state, 'awaiting_bot_chat_handoff')
    assert.equal(
      res.memberStatuses.some((s) => s.state === 'declined_or_failed'),
      false,
      'Must NEVER produce false declined_or_failed'
    )

    for (const token of BANNED_JARGON_TOKENS) {
      assert.equal(res.botPromptText.includes(token), false, `botPromptText leaked jargon: ${token}`)
      assert.equal(res.targetHintZh.includes(token), false, `targetHintZh leaked jargon: ${token}`)
    }

    // After user confirms creation in Orca bot chat -> refresh binds newly created bot
    newBotsCreated = true
    const refreshed = await adapter.refreshTemplateProvisioningStatus({
      templateId: 'ai-ad-4bot-crew',
      projectPath: '/Users/demo/launch.ovs.json'
    })
    assert.equal(refreshed.ok, true)
    assert.equal(refreshed.cardPoppedInOrca, false)
    assert.deepEqual(refreshed.linkedBotIds, ['bot-lead-existing', 'bot-visual-new'])
    assert.equal(
      refreshed.memberStatuses.every((s) => s.state === 'ready_linked' && s.hasVideoStudioMcp),
      true
    )
  } finally {
    clearStudioBotsDiscoveryCache()
    sandbox.cleanup()
  }
})

test("Item #682 M4 Fast Paired Discovery (< 400ms): 4 paired VideoStudio bots on Peter's Mac mini (no local SOUL.md) + 20 unrelated bots with 100ms tools latency", async () => {
  const sandbox = makeTempSandbox('item682-m4-paired-')
  try {
    clearStudioBotsDiscoveryCache()

    const pairedBots = [
      {
        id: 'm4-vs-leader',
        name: 'VideoStudio Leader',
        agent: 'claude',
        specialty: '视频工作台制片统筹',
        server: { name: "Peter's Mac mini", on: 'mac-mini-lan' }
      },
      {
        id: 'm4-vs-product',
        name: 'VideoStudio Product',
        agent: 'claude',
        specialty: '分镜脚本与镜头策划',
        server: { name: "Peter's Mac mini" }
      },
      {
        id: 'm4-vs-delivery',
        name: 'VideoStudio Delivery',
        agent: 'codex',
        specialty: '剪辑与成片交付',
        server: { name: "Peter's Mac mini" }
      },
      {
        id: 'm4-vs-qa',
        name: 'VideoStudio QA',
        agent: 'gemini',
        specialty: '调色与声画质检',
        server: { name: "Peter's Mac mini" }
      }
    ]

    const unrelatedBots = Array.from({ length: 20 }, (_, i) => ({
      id: `unrelated-helper-${String(i + 1).padStart(2, '0')}`,
      name: `General Helper ${String(i + 1).padStart(2, '0')}`,
      agent: 'codex',
      specialty: 'General office email and calendar tasks'
    }))

    const payload = JSON.stringify({
      ok: true,
      result: { bots: [...unrelatedBots, ...pairedBots] }
    })

    // Confirm parseBotListJson populates hostLabel & isRemoteHost
    const parsed = parseBotListJson(payload)
    assert.equal(parsed.length, 24)
    const parsedLeader = parsed.find((b) => b.botId === 'm4-vs-leader')
    assert.equal(parsedLeader?.hostLabel, "Peter's Mac mini")
    assert.equal(parsedLeader?.isRemoteHost, true)
    assert.deepEqual(parsedLeader?.server, { name: "Peter's Mac mini", on: 'mac-mini-lan' })
    const parsedLocal = parsed.find((b) => b.botId === 'unrelated-helper-01')
    assert.equal(parsedLocal?.hostLabel, '本机')
    assert.equal(parsedLocal?.isRemoteHost, false)

    let activeToolsCalls = 0
    let maxObservedConcurrency = 0
    const probedToolBotRefs = []

    const startedAt = Date.now()
    const discovery = await discoverStudioCapableBots({
      stateDir: sandbox.stateDir,
      orcaBotsDir: sandbox.orcaBotsDir, // EMPTY! Zero local SOUL.md on M4!
      cliPath: '/mock/orca',
      forceRefresh: true,
      runCliCommand: async (_bin, args) => {
        if (args[0] === 'bot' && args[1] === 'list') {
          return payload
        }
        if (args[0] === 'bot' && args[1] === 'tools') {
          probedToolBotRefs.push(args[3])
          activeToolsCalls += 1
          maxObservedConcurrency = Math.max(maxObservedConcurrency, activeToolsCalls)
          await new Promise((r) => setTimeout(r, 100))
          activeToolsCalls -= 1
          return JSON.stringify({
            ok: true,
            result: { tools: [{ server: 'video-studio', name: 'ovs_timeline_inspect' }] }
          })
        }
        return null
      }
    })
    const elapsedMs = Date.now() - startedAt

    assert.equal(discovery.status, 'ready')
    assert.equal(discovery.discoveredBots.length, 24)
    assert.ok(
      probedToolBotRefs.length <= 4,
      `Expected selective bot tools probing <= 4 calls, got ${probedToolBotRefs.length}: ${JSON.stringify(probedToolBotRefs)}`
    )
    assert.equal(probedToolBotRefs.length, 4)
    assert.ok(
      maxObservedConcurrency <= 3,
      `Expected bounded concurrency <= 3, got ${maxObservedConcurrency}`
    )
    assert.ok(
      elapsedMs < 400,
      `Expected total discovery < 400ms with 20 unrelated bots, took ${elapsedMs}ms`
    )
    assert.equal(discovery.capableUnboundCount, 4)
    assert.equal(discovery.unrelatedHiddenCount, 20)

    const byId = new Map(discovery.discoveredBots.map((b) => [b.botId, b]))
    for (const expected of pairedBots) {
      const bot = byId.get(expected.id)
      assert.ok(bot, `Missing paired bot ${expected.id}`)
      assert.equal(bot.linkState, 'capable_unbound')
      assert.equal(bot.hostLabel, "Peter's Mac mini")
      assert.equal(bot.isRemoteHost, true)
      assert.equal(bot.signals.soulCapabilityTag, true)
      assert.equal(bot.signals.hasVideoStudioMcp, true)
    }

    const helper01 = byId.get('unrelated-helper-01')
    assert.equal(helper01?.linkState, 'unrelated_hidden')
    assert.equal(helper01?.hostLabel, '本机')
    assert.equal(helper01?.isRemoteHost, false)
  } finally {
    clearStudioBotsDiscoveryCache()
    sandbox.cleanup()
  }
})

test('Item #682 Static Audit: src/panel.tsx contains ZERO banned jargon tokens, required minimalist UX strings, and ZERO fake "已在 Orca 中弹出" copy across all src/ files', () => {
  const panelSource = fs.readFileSync(path.join(REPO_ROOT, 'src', 'panel.tsx'), 'utf8')

  for (const token of BANNED_JARGON_TOKENS) {
    assert.equal(
      panelSource.includes(token),
      false,
      `src/panel.tsx must NOT contain banned jargon token: ${token}`
    )
  }

  for (const required of [
    '自定义成员名称',
    '一键复制建队指令',
    '展开指令',
    '已完成创建 · 刷新并绑定',
    '一键复制创建指令',
    '待在 Orca 中确认创建',
    '已创建并绑定'
  ]) {
    assert.equal(
      panelSource.includes(required),
      true,
      `src/panel.tsx missing required minimalist UX copy: ${required}`
    )
  }

  assert.equal(
    panelSource.includes('已拒绝·可重试'),
    false,
    'src/panel.tsx must NOT render red "已拒绝·可重试" error cards'
  )

  // Audit ALL non-test source files in src/ (excluding vendor): ZERO "已在 Orca 中弹出" fake-success copy
  const srcFiles = []
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name)
      if (ent.isDirectory()) {
        if (ent.name !== 'vendor') walk(full)
      } else if (
        ent.isFile() &&
        /\.(ts|tsx|mjs|js)$/.test(ent.name) &&
        !ent.name.includes('.test.')
      ) {
        srcFiles.push(full)
      }
    }
  }
  walk(path.join(REPO_ROOT, 'src'))
  assert.ok(srcFiles.length >= 10)
  for (const file of srcFiles) {
    const content = fs.readFileSync(file, 'utf8')
    assert.equal(
      content.includes('已在 Orca 中弹出'),
      false,
      `${path.relative(REPO_ROOT, file)} must NEVER contain fake-success copy "已在 Orca 中弹出"`
    )
  }
})
