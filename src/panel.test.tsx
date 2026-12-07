// Pure Config + Display Sidebar Cockpit tests for `src/panel.tsx` (`Standard PRD v1.4` §4.8, TC-33).
// Run via `orca plugin test . --json`.
import { afterEach, assert, mockHost, mount, test, type TestPanel } from 'orca/testing'
import { createGenericMcpHostAdapter } from './adapters/generic-mcp-host-adapter'
import * as panel from './panel'
import type { PluginSidebarCockpitSnapshot } from './panel'

let activePanel: TestPanel | undefined
afterEach(async () => {
  await activePanel?.unmount()
  activePanel = undefined
  panel.resetPanelHostAdapter()
})

function makeCockpitHarness() {
  let state: PluginSidebarCockpitSnapshot = {
    activeProjectPath: '/Users/demo/brand-launch.ovs.json',
    projectName: 'Brand Launch 15s',
    projectId: 'proj_launch_15s',
    revision: 3,
    fps: 24,
    editorOpen: false,
    mcpServerStatus: 'running',
    linkedGroupLabel: 'Orca Group (2 位联动就绪)',
    defaultResponderBotId: 'director-bot',
    discoveredBots: [
      {
        botId: 'director-bot',
        displayName: '分镜导演',
        agent: 'codex',
        origin: 'orca_real_bot',
        linkState: 'linked_ready',
        paused: false,
        isDefaultLead: true,
        specialtySummary: '拆解剧本分镜与开场钩子',
        hostLabel: "Peter's Mac mini",
        isRemoteHost: true,
        server: { name: "Peter's Mac mini" },
        signals: {
          hasVideoStudioMcp: true,
          installedOvsSkills: ['ovs-commercial-pipeline', 'ovs-timeline-edit'],
          soulCapabilityTag: true,
          explicitProjectBinding: true
        }
      },
      {
        botId: 'visual-grade-bot',
        displayName: '视觉调色',
        agent: 'claude',
        origin: 'orca_real_bot',
        linkState: 'linked_ready',
        paused: false,
        isDefaultLead: false,
        specialtySummary: '画面影调与主轨色彩一致性',
        signals: {
          hasVideoStudioMcp: true,
          installedOvsSkills: ['ovs-asset-consistency'],
          soulCapabilityTag: true,
          explicitProjectBinding: true
        }
      },
      {
        botId: 'audio-beat-bot',
        displayName: '音频节拍',
        agent: 'codex',
        origin: 'orca_real_bot',
        linkState: 'capable_unbound',
        paused: false,
        isDefaultLead: false,
        specialtySummary: '音乐重拍卡点与人声闪避',
        signals: {
          hasVideoStudioMcp: true,
          installedOvsSkills: ['ovs-av-sync-cut'],
          soulCapabilityTag: false,
          explicitProjectBinding: false
        }
      },
      {
        botId: 'calendar-helper-bot',
        displayName: '日程助手',
        agent: 'codex',
        origin: 'orca_real_bot',
        linkState: 'unrelated_hidden',
        paused: false,
        isDefaultLead: false,
        specialtySummary: '普通日历提醒，无视频工具',
        signals: {
          hasVideoStudioMcp: false,
          installedOvsSkills: [],
          soulCapabilityTag: false,
          explicitProjectBinding: false
        }
      }
    ],
    linkedCount: 2,
    capableUnboundCount: 1,
    unrelatedHiddenCount: 1,
    defaultPermissionMode: 'ask_before_generating',
    defaultCostCapUsd: 2.0,
    costCaps: {
      singleStepCapUsd: 2.0,
      sessionCapUsd: 10.0,
      cycleCapUsd: 30.0
    },
    recentProposals: [
      {
        proposalId: 'tlprop_abc123',
        titleZh: '已按 120 BPM 重拍收紧 V1 开场剪辑点并闭合空隙',
        authorBotName: '分镜导演',
        targetAnchor: 'track:V1',
        status: 'pending',
        kind: 'timeline',
        createdAtIso: '2026-12-02T12:00:00.000Z'
      },
      {
        proposalId: 'needsme_del_01',
        titleZh: '请求波纹删除冗余过渡镜头，是否确认执行？',
        authorBotName: 'Orca Group (Needs Me)',
        targetAnchor: 'clip:clip_hero',
        status: 'pending',
        kind: 'needs_me',
        createdAtIso: '2026-12-02T12:01:00.000Z'
      }
    ]
  }

  const calls: Array<{ method: string; input: unknown }> = []

  const requests = {
    'studio.clipboard.writeText': () => ({ ok: true }),
    'studio.get_cockpit_state': (input: unknown) => {
      calls.push({ method: 'studio.get_cockpit_state', input })
      return state
    },
    'studio.open_editor': (input: unknown) => {
      calls.push({ method: 'studio.open_editor', input })
      state = { ...state, editorOpen: true }
      return {
        ok: true as const,
        activeProjectPath: state.activeProjectPath!,
        editorOpen: true,
        messageZh: `已在多轨道编辑器中打开 ${state.activeProjectPath}。`
      }
    },
    'studio.create_project': (input: unknown) => {
      calls.push({ method: 'studio.create_project', input })
      state = {
        ...state,
        activeProjectPath: '/Users/demo/new-spot.ovs.json',
        revision: 1,
        editorOpen: true
      }
      return {
        ok: true as const,
        activeProjectPath: state.activeProjectPath!,
        editorOpen: true,
        state: {} as never,
        messageZh: '已新建工程 /Users/demo/new-spot.ovs.json。'
      }
    },
    'studio.update_policy_config': (input: Record<string, unknown>) => {
      calls.push({ method: 'studio.update_policy_config', input })
      const nextPermission =
        input.permissionMode === 'auto_within_budget' ||
        input.permissionMode === 'ask_before_generating'
          ? input.permissionMode
          : state.defaultPermissionMode
      const nextLead =
        input.defaultResponderBotId !== undefined
          ? (input.defaultResponderBotId as string | null)
          : state.defaultResponderBotId
      const nextStep =
        typeof input.singleStepCapUsd === 'number'
          ? input.singleStepCapUsd
          : state.costCaps!.singleStepCapUsd
      const nextSession =
        typeof input.sessionCapUsd === 'number'
          ? input.sessionCapUsd
          : state.costCaps!.sessionCapUsd
      const nextCycle =
        typeof input.cycleCapUsd === 'number'
          ? input.cycleCapUsd
          : state.costCaps!.cycleCapUsd
      state = {
        ...state,
        defaultPermissionMode: nextPermission,
        defaultResponderBotId: nextLead,
        defaultCostCapUsd: nextStep,
        costCaps: {
          singleStepCapUsd: nextStep,
          sessionCapUsd: nextSession,
          cycleCapUsd: nextCycle
        },
        discoveredBots: state.discoveredBots.map((b) => ({
          ...b,
          isDefaultLead: b.botId === nextLead
        }))
      }
      return { ok: true }
    },
    'studio.authorize_studio_bot': (input: {
      botId: string
      displayName?: string
      action?: 'bind' | 'unbind'
    }) => {
      calls.push({ method: 'studio.authorize_studio_bot', input })
      const binding = input.action !== 'unbind'
      const matched = state.discoveredBots.find((b) => b.botId === input.botId)
      const label = input.displayName || matched?.displayName || input.botId
      state = {
        ...state,
        discoveredBots: state.discoveredBots.map((b) =>
          b.botId === input.botId
            ? {
                ...b,
                linkState: binding ? 'linked_ready' : 'capable_unbound',
                signals: { ...b.signals, explicitProjectBinding: binding }
              }
            : b
        )
      }
      return {
        ok: true,
        botId: input.botId,
        displayName: label,
        action: binding ? ('bind' as const) : ('unbind' as const),
        linkedBotIds: state.discoveredBots
          .filter((b) => b.linkState === 'linked_ready')
          .map((b) => b.botId),
        mcpAttached: true,
        messageZh: binding ? `已授权「${label}」联动当前视频工程。` : `已解除「${label}」与当前视频工程的联动绑定。`
      }
    },
    'studio.propose_new_studio_bot': (input: { name?: string; purpose?: string }) => {
      calls.push({ method: 'studio.propose_new_studio_bot', input })
      const name = input?.name || 'video-director'
      const cmd = `orca bot create --offer --name ${JSON.stringify(name)} --purpose ${JSON.stringify(input?.purpose || 'Orca Video Studio 多轨道视频分镜与精剪协同')}`
      const targetHintZh = `已复制！请粘贴发送给左侧任意 Orca Bot，Orca 将弹出「${name}」原生创建确认卡；确认后点击刷新即可绑定`
      return {
        ok: true,
        mode: 'bot_chat_handoff' as const,
        cardPoppedInOrca: false,
        invokedOfferCli: false,
        botPromptText: `请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，提议新建专属 Bot：${name}`,
        targetHintZh,
        offerCommands: [cmd],
        offerCommandPreview: cmd,
        messageZh: targetHintZh
      }
    },
    'studio.focus_editor_proposal': (input: { proposalId: string; targetAnchor?: string }) => {
      calls.push({ method: 'studio.focus_editor_proposal', input })
      return {
        ok: true as const,
        proposalId: input.proposalId,
        targetAnchor: input.targetAnchor || 'track:V1',
        editorOpen: true,
        openedSplitCompare: true,
        messageZh: `已跳转至主多轨道编辑器聚焦 ${input.proposalId}（分屏对比）。`
      }
    }
  }

  return {
    getState: () => state,
    calls,
    requests,
    host: mockHost({ requests })
  }
}

test('TC-33: panel.tsx has 0 legacy generation forms (Hero Reveal/Select Models/Grade), 0 chat Textarea/Input, and renders pure 3-section Config + Display cockpit', async () => {
  const harness = makeCockpitHarness()
  activePanel = await mount(panel, { host: harness.host })

  // 1. ZERO legacy generation forms / prompt presets / grade buttons
  assert.equal(activePanel.find({ text: /Hero Reveal/i }), null)
  assert.equal(activePanel.find({ text: /Select Models/i }), null)
  assert.equal(activePanel.find({ text: /Shot Prompt/i }), null)
  assert.equal(activePanel.find({ text: /Generate Takes/i }), null)
  assert.equal(activePanel.find({ text: /LUT \/ Grade Preset/i }), null)
  assert.equal(activePanel.find({ text: /Grade Scope/i }), null)
  assert.equal(activePanel.find({ text: /OTIO Export Preview/i }), null)

  // 2. ZERO duplicate Bot chat Textarea / Input in sidebar panel
  assert.equal(activePanel.find({ type: 'Textarea' }), null)
  assert.equal(activePanel.find({ type: 'Input' }), null)

  // 3. Section 1: Active Project Entry
  assert.ok(activePanel.find({ text: /活跃工程入口/ }))
  assert.ok(activePanel.find({ text: /brand-launch\.ovs\.json/ }))
  assert.ok(activePanel.find({ testId: 'btn-open-editor' }))
  assert.ok(activePanel.find({ testId: 'btn-create-project' }))

  await activePanel.press({ testId: 'btn-open-editor' })
  assert.ok(activePanel.find({ text: /已打开多轨道编辑器/ }))

  // 4. Section 2: MCP Ready pill, Ask/Auto & 3-tier cost cap, 3-signal bots, Default Lead, --offer
  assert.ok(activePanel.find({ text: '● MCP Ready' }))
  assert.ok(activePanel.find({ text: /已联动就绪（2）/ }))
  assert.ok(activePanel.find({ text: /可联动待授权（1）/ }))
  // Unrelated bot hidden by default, collapsed count visible
  assert.equal(activePanel.find({ text: /日程助手/ }), null)
  assert.ok(activePanel.find({ text: /已折叠 1/ }))

  // Expand unrelated bots
  await activePanel.press({ testId: 'btn-toggle-unrelated' })
  assert.ok(activePanel.find({ text: /日程助手/ }))

  // 1-click authorize capable_unbound bot
  await activePanel.press({ testId: 'auth-audio-beat-bot' })
  assert.ok(activePanel.find({ text: /已联动就绪（3）/ }))

  // Switch Default Lead crown to visual-grade-bot
  await activePanel.press({ testId: 'lead-visual-grade-bot' })
  assert.equal(harness.getState().defaultResponderBotId, 'visual-grade-bot')
  assert.ok(activePanel.find({ text: /★ 视觉调色/ }))

  // Single-bot honest handoff button ("一键复制创建指令") -> honest non-green info banner, ZERO "--offer" or "已在 Orca 中弹出"
  assert.ok(activePanel.find({ text: "Peter's Mac mini" }))
  assert.ok(activePanel.find({ text: '本机' }))
  await activePanel.press({ testId: 'btn-propose-new-bot' })
  assert.ok(activePanel.find({ text: /已复制！请粘贴发送给左侧任意 Orca Bot/ }))
  assert.equal(activePanel.find({ text: /--offer/ }), null)
  assert.equal(activePanel.find({ text: /已在 Orca 中弹出/ }), null)

  // 5. Section 3: Recent Proposals Display & 1-click Jump to Editor / Split Compare
  assert.ok(activePanel.find({ text: /来自 Orca Group 的最近提案摘要/ }))
  assert.ok(activePanel.find({ text: /120 BPM/ }))
  assert.ok(activePanel.find({ text: /Needs Me/ }))

  await activePanel.press({ testId: 'focus-tlprop_abc123' })
  assert.ok(activePanel.find({ text: /已跳转至编辑器分屏对比/ }))

  // Verify every RPC used locked actor="orca-plugin"
  assert.ok(harness.calls.length >= 6)
  for (const c of harness.calls) {
    assert.equal((c.input as { actor?: string })?.actor, 'orca-plugin')
  }

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})

test('TC-33 + Oracle #20: panel.tsx operates cleanly over injected GenericMcpHostAdapter without direct host globals', async () => {
  const harness = makeCockpitHarness()
  const genericAdapter = createGenericMcpHostAdapter({
    hostId: 'generic-mcp-test',
    mcpRequest: async (method, input) => {
      const fn = (harness.requests as Record<string, (arg: never) => unknown>)[method]
      if (!fn) throw new Error(`Unexpected method: ${method}`)
      return fn(input as never)
    }
  })

  panel.setPanelHostAdapter(genericAdapter)
  activePanel = await mount(panel, { host: mockHost({}) })

  assert.ok(activePanel.find({ text: '● MCP Ready' }))
  assert.equal(activePanel.find({ type: 'Textarea' }), null)

  await activePanel.press({ testId: 'btn-create-project' })
  assert.ok(activePanel.find({ text: /new-spot\.ovs\.json/ }))
  assert.ok(harness.calls.some((c) => c.method === 'studio.create_project'))

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})

test('P1-P7-B1: panel.tsx maps ALL raw track:/clip:/zone: anchors, pending/needs_me/applied statuses, and bot IDs to natural Chinese with ZERO raw internal leaks', async () => {
  const rawLeakSnapshot: PluginSidebarCockpitSnapshot = {
    activeProjectPath: '/Users/demo/brand-launch.ovs.json',
    projectName: 'Brand Launch 15s',
    projectId: 'proj_launch_15s',
    revision: 5,
    fps: 24,
    editorOpen: true,
    mcpServerStatus: 'running',
    linkedGroupLabel: 'Orca Group (2 位联动就绪)',
    defaultResponderBotId: 'director-bot',
    discoveredBots: [],
    linkedCount: 0,
    capableUnboundCount: 0,
    unrelatedHiddenCount: 0,
    defaultPermissionMode: 'ask_before_generating',
    defaultCostCapUsd: 2.0,
    costCaps: { singleStepCapUsd: 2.0, sessionCapUsd: 10.0, cycleCapUsd: 30.0 },
    recentProposals: [
      {
        proposalId: 'tlprop_raw_01',
        titleZh: '已按 120 BPM 重拍收紧开场剪辑点',
        authorBotName: 'edit-export-bot',
        targetAnchor: 'track:V1',
        status: 'pending',
        kind: 'timeline',
        createdAtIso: '2026-12-02T12:00:00.000Z'
      },
      {
        proposalId: 'patch_raw_02',
        titleZh: '应用 Kodak 2383 暖色胶片调色参数',
        authorBotName: 'visual-grade-bot',
        targetAnchor: 'zone:preview',
        status: 'applied',
        kind: 'patch',
        createdAtIso: '2026-12-02T12:01:00.000Z'
      },
      {
        proposalId: 'tlprop_raw_03',
        titleZh: '背景音轨重拍卡点与人声闪避对齐',
        authorBotName: 'audio-beat-bot',
        targetAnchor: 'track:A1',
        status: 'pending',
        kind: 'timeline',
        createdAtIso: '2026-12-02T12:02:00.000Z'
      },
      {
        proposalId: 'tlprop_raw_04',
        titleZh: '中文字幕轨精修与候选镜头对比',
        authorBotName: 'director-bot',
        targetAnchor: 'track:S1',
        status: 'pending',
        kind: 'timeline',
        createdAtIso: '2026-12-02T12:03:00.000Z'
      },
      {
        proposalId: 'needsme_raw_05',
        titleZh: '请求波纹删除冗余镜头，是否确认执行？',
        authorBotName: 'director-bot',
        targetAnchor: 'clip:clip_hero',
        status: 'pending',
        kind: 'needs_me',
        createdAtIso: '2026-12-02T12:04:00.000Z'
      },
      {
        proposalId: 'tlprop_raw_06',
        titleZh: '候选轨多模型对比方案',
        authorBotName: 'visual-grade-bot',
        targetAnchor: 'track:T1',
        status: 'pending',
        kind: 'timeline',
        createdAtIso: '2026-12-02T12:05:00.000Z'
      },
      {
        proposalId: 'patch_raw_07',
        titleZh: '分屏对比预览参数更新',
        authorBotName: 'edit-export-bot',
        targetAnchor: 'zone:split_compare',
        status: 'pending',
        kind: 'patch',
        createdAtIso: '2026-12-02T12:06:00.000Z'
      }
    ]
  }

  const host = mockHost({
    requests: {
      'studio.get_cockpit_state': () => rawLeakSnapshot
    }
  })

  activePanel = await mount(panel, { host })

  // Assert ZERO raw internal tokens leak into rendered panel UI text!
  for (const forbidden of [
    /track:/i,
    /clip:/i,
    /zone:/i,
    /\bpending\b/i,
    /\bapplied\b/i,
    /\bneeds_me\b/i,
    /\bedit-export-bot\b/i,
    /\bvisual-grade-bot\b/i,
    /\baudio-beat-bot\b/i,
    /\bdirector-bot\b/i,
    /\btlprop_/i,
    /\bpatch_/i
  ]) {
    assert.equal(
      activePanel.find({ text: forbidden }),
      null,
      `Forbidden raw internal token matched ${String(forbidden)} in rendered panel`
    )
  }

  // Assert natural Chinese display names ARE rendered!
  assert.ok(activePanel.find({ text: '主画面轨 (V1)' }))
  assert.ok(activePanel.find({ text: '配音轨 (A1)' }))
  assert.ok(activePanel.find({ text: '字幕轨 (S1)' }))
  assert.ok(activePanel.find({ text: '候选轨 (T1)' }))
  assert.ok(activePanel.find({ text: '主画面镜头' }))
  assert.ok(activePanel.find({ text: '分屏对比预览' }))
  assert.ok(activePanel.find({ text: '画面预览' }))
  assert.ok(activePanel.find({ text: '待确认' }))
  assert.ok(activePanel.find({ text: '需你拍板' }))
  assert.ok(activePanel.find({ text: '已采纳' }))
  assert.ok(activePanel.find({ text: '字幕导出 Bot' }))
  assert.ok(activePanel.find({ text: '视觉调色 Bot' }))
  assert.ok(activePanel.find({ text: '音频节拍 Bot' }))
  assert.ok(activePanel.find({ text: '分镜导演 Bot' }))

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})

test('Hotfix #654 Fail-Honest UI: panel.tsx renders warning/danger Callout and NEVER shows "主编辑器已打开" or "已打开多轨道编辑器" when open_editor / create_project / focus_editor_proposal fails', async () => {
  const harness = makeCockpitHarness()
  const failHost = mockHost({
    requests: {
      ...harness.requests,
      'studio.open_editor': () => ({
        ok: false,
        editorOpen: false,
        errorCode: 'capability_denied',
        activeProjectPath: '/Users/demo/brand-launch.ovs.json',
        messageZh:
          '未能自动打开主多轨道编辑器（capability_denied）：插件已新增工作区读写权限，请在 Orca 插件管理中重新批准权限后再试。'
      }),
      'studio.create_project': () => ({
        ok: false,
        editorOpen: false,
        errorCode: 'no_workspace',
        activeProjectPath: '/Users/demo/.orca/video-studio/projects/new-spot.ovs.json',
        state: {} as never,
        messageZh: '未能自动打开主多轨道编辑器（no_workspace）：当前无可用桌面窗口。'
      }),
      'studio.focus_editor_proposal': (input: { proposalId: string; targetAnchor?: string }) => ({
        ok: false,
        proposalId: input.proposalId,
        targetAnchor: input.targetAnchor || 'track:V1',
        activeProjectPath: '/Users/demo/brand-launch.ovs.json',
        editorOpen: false,
        openedSplitCompare: false,
        errorCode: 'cli_open_failed',
        messageZh: '未能通过 Orca CLI 打开主多轨道编辑器（cli_open_failed）。'
      })
    }
  })

  activePanel = await mount(panel, { host: failHost })

  // 1. Failed studio.open_editor -> warning Callout with Chinese re-approval guidance, NEVER "主编辑器已打开" / "已打开多轨道编辑器"
  await activePanel.press({ testId: 'btn-open-editor' })
  assert.ok(activePanel.find({ text: /未能打开多轨道编辑器 \(capability_denied\)/ }))
  assert.ok(activePanel.find({ text: /重新批准权限/ }))
  assert.equal(activePanel.find({ text: /主编辑器已打开/ }), null)
  assert.equal(activePanel.find({ text: /已打开多轨道编辑器/ }), null)
  assert.ok(activePanel.find({ text: /待打开/ }))

  // 2. Failed studio.create_project -> warning Callout with saved path, NEVER "主编辑器已打开" / "已新建工程"
  await activePanel.press({ testId: 'btn-create-project' })
  assert.ok(activePanel.find({ text: /未能自动打开新建工程 \(no_workspace\)/ }))
  assert.ok(activePanel.find({ text: /new-spot\.ovs\.json/ }))
  assert.equal(activePanel.find({ text: /主编辑器已打开/ }), null)
  assert.equal(activePanel.find({ text: /已新建工程/ }), null)

  // 3. Failed studio.focus_editor_proposal -> danger Callout, NEVER "已跳转至编辑器分屏对比"
  await activePanel.press({ testId: 'focus-tlprop_abc123' })
  assert.ok(activePanel.find({ text: /未能跳转至多轨道编辑器 \(cli_open_failed\)/ }))
  assert.equal(activePanel.find({ text: /已跳转至编辑器分屏对比/ }), null)
  assert.equal(activePanel.find({ text: /主编辑器已打开/ }), null)

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})

test('OVS-25 TC-41 & Item #682: Minimalist zero-jargon Sidebar Section 2 (host badges, default-collapsed 自定义成员名称, 一键复制建队指令, 展开指令, 已完成创建 · 刷新并绑定, single-bot error tone, 0 banned jargon, 0 raw UUID leaks)', async () => {
  const UUID_DIR = 'f47ac10b-58cc-4372-a567-0e02b2c3d479'
  const UUID_COLOR = 'a1234567-89ab-4cde-8f01-23456789abcd'
  const UUID_PATTERN = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
  const BANNED_JARGON = [
    '--offer',
    'Mode A',
    'Mode B',
    '安全桥接',
    '无 SQLite 直写',
    'SQLite',
    '~/.orca/bots/',
    'safe_bridge_guided',
    'native_host_cli',
    '已在 Orca 中弹出',
    '已拒绝·可重试'
  ]

  const harness = makeCockpitHarness()
  let refreshedOnce = false
  const wizardCalls: Array<{ method: string; input: unknown }> = []

  const host = mockHost({
    requests: {
      ...harness.requests,
      'studio.clipboard.writeText': () => ({ ok: true }),
      'studio.team.detectMode': (input: unknown) => {
        wizardCalls.push({ method: 'studio.team.detectMode', input })
        return {
          mode: 'safe_bridge_guided' as const,
          templates: [
            {
              templateId: 'ai-ad-4bot-crew' as const,
              titleZh: 'AI 营销广告 4 人成片组',
              summaryZh: '4 人完整商业广告成片编队。',
              defaultGroupName: 'AI 营销广告 4 人成片组',
              recommendedBudgetCapUsd: { perTask: 1.5, project: 5.0 },
              members: [
                {
                  roleKey: 'producer-director',
                  defaultName: '制片导演',
                  isDefaultLead: true,
                  purposeOneLine: '统筹脚本分镜',
                  doesSummary: '统筹分工 <!-- ovs-capable -->',
                  reportsSummary: '汇报进度',
                  requiredSkills: ['ovs-storyboard']
                },
                {
                  roleKey: 'storyboard-visual',
                  defaultName: '分镜与视觉生成师',
                  isDefaultLead: false,
                  purposeOneLine: '主画面生成',
                  doesSummary: '镜头生成 <!-- ovs-capable -->',
                  reportsSummary: '提交候选',
                  requiredSkills: ['ovs-visual-gen']
                },
                {
                  roleKey: 'editor-rhythm',
                  defaultName: '剪辑与节奏师',
                  isDefaultLead: false,
                  purposeOneLine: '卡点精剪',
                  doesSummary: '卡点对齐 <!-- ovs-capable -->',
                  reportsSummary: '时间线提案',
                  requiredSkills: ['ovs-timeline']
                },
                {
                  roleKey: 'color-qa',
                  defaultName: '调色与合成质检师',
                  isDefaultLead: false,
                  purposeOneLine: '电影感调色质检',
                  doesSummary: '调色与质检 <!-- ovs-capable -->',
                  reportsSummary: '交付清单',
                  requiredSkills: ['ovs-color-grade']
                }
              ]
            },
            {
              templateId: 'short-form-2bot-duo' as const,
              titleZh: '自媒体短片极速 2 人组',
              summaryZh: '2 人极速出片编队。',
              defaultGroupName: '自媒体短片极速 2 人组',
              recommendedBudgetCapUsd: { perTask: 0.8, project: 2.5 },
              members: [
                {
                  roleKey: 'script-edit-lead',
                  defaultName: '口播脚本剪辑主创',
                  isDefaultLead: true,
                  purposeOneLine: '口播脚本与精剪',
                  doesSummary: '脚本精剪 <!-- ovs-capable -->',
                  reportsSummary: '成片汇报',
                  requiredSkills: ['ovs-script-edit']
                },
                {
                  roleKey: 'visual-pack-partner',
                  defaultName: '视觉生成与包装搭档',
                  isDefaultLead: false,
                  purposeOneLine: 'B-Roll 与字卡包装',
                  doesSummary: '字卡与画面 <!-- ovs-capable -->',
                  reportsSummary: '包装提案',
                  requiredSkills: ['ovs-motion-title']
                }
              ]
            },
            {
              templateId: 'brand-polish-3bot-trio' as const,
              titleZh: '品牌片精修 3 人组',
              summaryZh: '3 人商业品牌片精修编队。',
              defaultGroupName: '品牌片精修 3 人组',
              recommendedBudgetCapUsd: { perTask: 1.2, project: 4.0 },
              members: [
                {
                  roleKey: 'creative-director',
                  defaultName: '创意总监',
                  isDefaultLead: true,
                  purposeOneLine: '品牌视觉统筹',
                  doesSummary: '品牌审片 <!-- ovs-capable -->',
                  reportsSummary: '终版确认',
                  requiredSkills: ['ovs-brand-lock']
                },
                {
                  roleKey: 'motion-ae-specialist',
                  defaultName: 'Motion Graphic 与 AE 专家',
                  isDefaultLead: false,
                  purposeOneLine: '动态图形包装',
                  doesSummary: '本地动效 <!-- ovs-capable -->',
                  reportsSummary: '动效提案',
                  requiredSkills: ['ovs-ae-bridge']
                },
                {
                  roleKey: 'davinci-lut-colorist',
                  defaultName: '达芬奇精剪与 LUT 调色师',
                  isDefaultLead: false,
                  purposeOneLine: '达芬奇精剪与 LUT',
                  doesSummary: '电影级调色 <!-- ovs-capable -->',
                  reportsSummary: '母版报告',
                  requiredSkills: ['ovs-color-grade']
                }
              ]
            }
          ]
        }
      },
      'studio.team.listGroups': (input: unknown) => {
        wizardCalls.push({ method: 'studio.team.listGroups', input })
        return {
          mode: 'safe_bridge_guided' as const,
          groups: [
            {
              groupId: 'orca-studio-capable-bundle',
              name: '春季广告制作群',
              sourceMode: 'safe_bridge_guided' as const,
              replyMode: 'default_lead',
              isVideoStudioCapable: true,
              members: [
                {
                  botId: UUID_DIR,
                  displayName: 'VideoStudio 制片导演',
                  agent: 'claude',
                  specialtySummary: '分镜拆解与广告统筹',
                  hasVideoStudioMcp: true,
                  installedOvsSkills: ['ovs-storyboard'],
                  hostLabel: 'Mac mini',
                  isRemoteHost: true
                },
                {
                  botId: UUID_COLOR,
                  displayName: 'VideoStudio 调色质检师',
                  agent: 'gemini',
                  specialtySummary: '电影级调色与音画质检',
                  hasVideoStudioMcp: false,
                  installedOvsSkills: [],
                  hostLabel: '本机',
                  isRemoteHost: false
                }
              ]
            }
          ]
        }
      },
      'studio.team.importGroup': (input) => {
        wizardCalls.push({ method: 'studio.team.importGroup', input })
        return {
          ok: true,
          mode: 'direct_bind' as const,
          cardPoppedInOrca: false,
          modeUsed: 'safe_bridge_guided' as const,
          groupName: '春季广告制作群',
          linkedBotIds: [UUID_DIR, UUID_COLOR],
          defaultResponderBotId: UUID_DIR,
          memberStatuses: [
            {
              roleKey: 'group-member-1',
              requestedName: 'VideoStudio 制片导演',
              displayName: 'VideoStudio 制片导演',
              botId: UUID_DIR,
              state: 'ready_linked' as const,
              isDefaultLead: true,
              hasVideoStudioMcp: true
            },
            {
              roleKey: 'group-member-2',
              requestedName: 'VideoStudio 调色质检师',
              displayName: 'VideoStudio 调色质检师',
              botId: UUID_COLOR,
              state: 'ready_linked' as const,
              isDefaultLead: false,
              hasVideoStudioMcp: true
            }
          ],
          guidedGroupSetupPayload: {
            suggestedGroupName: '春季广告制作群',
            memberDisplayNames: ['VideoStudio 制片导演', 'VideoStudio 调色质检师'],
            starterPromptZh: '【Orca 建群与团队启动引导】\n建议群名称：春季广告制作群\n@VideoStudio 制片导演 开始开工'
          },
          messageZh:
            '已引入团队「春季广告制作群」（共 2 位成员：VideoStudio 制片导演、VideoStudio 调色质检师），默认负责人已设为「VideoStudio 制片导演」。'
        }
      },
      'studio.team.provisionTemplate': (input) => {
        wizardCalls.push({ method: 'studio.team.provisionTemplate', input })
        const hint =
          '已复制！请粘贴发送给左侧任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡'
        return {
          ok: true,
          mode: 'bot_chat_handoff' as const,
          cardPoppedInOrca: false,
          botPromptText:
            '请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，为视频团队「品牌片精修 3 人组」依次提议创建以下 3 位专属 Bot：1. 创意总监',
          targetHintZh: hint,
          offerCommands: ['orca bot create --offer --name "创意总监" --purpose "品牌视觉统筹"'],
          modeUsed: 'safe_bridge_guided' as const,
          groupName: String(input.groupName || '品牌片精修 3 人组'),
          linkedBotIds: [],
          defaultResponderBotId: null,
          memberStatuses: [
            {
              roleKey: 'creative-director',
              requestedName: '创意总监',
              displayName: '创意总监',
              state: 'awaiting_bot_chat_handoff' as const,
              isDefaultLead: true,
              hasVideoStudioMcp: false
            },
            {
              roleKey: 'motion-ae-specialist',
              requestedName: 'Motion Graphic 与 AE 专家',
              displayName: 'Motion Graphic 与 AE 专家',
              state: 'awaiting_bot_chat_handoff' as const,
              isDefaultLead: false,
              hasVideoStudioMcp: false
            }
          ],
          messageZh: hint
        }
      },
      'studio.team.refreshProvisioning': (input) => {
        wizardCalls.push({ method: 'studio.team.refreshProvisioning', input })
        refreshedOnce = true
        return {
          ok: true,
          mode: 'bot_chat_handoff' as const,
          cardPoppedInOrca: false,
          botPromptText: '全部成员已创建并绑定当前工程。',
          targetHintZh: '已就绪 2 / 2：全部成员已创建并绑定当前工程！',
          offerCommands: [],
          modeUsed: 'safe_bridge_guided' as const,
          groupName: String(input.groupName || '品牌片精修 3 人组'),
          linkedBotIds: [UUID_DIR, UUID_COLOR],
          defaultResponderBotId: UUID_DIR,
          memberStatuses: [
            {
              roleKey: 'creative-director',
              requestedName: '创意总监',
              displayName: '创意总监',
              botId: UUID_DIR,
              state: 'ready_linked' as const,
              isDefaultLead: true,
              hasVideoStudioMcp: true
            },
            {
              roleKey: 'motion-ae-specialist',
              requestedName: 'Motion Graphic 与 AE 专家',
              displayName: 'Motion Graphic 与 AE 专家',
              botId: UUID_COLOR,
              state: 'ready_linked' as const,
              isDefaultLead: false,
              hasVideoStudioMcp: true
            }
          ],
          guidedGroupSetupPayload: {
            suggestedGroupName: String(input.groupName || '品牌片精修 3 人组'),
            memberDisplayNames: ['创意总监', 'Motion Graphic 与 AE 专家'],
            starterPromptZh: '【Orca 建群与团队启动引导】\n建议群名称：品牌片精修 3 人组'
          },
          messageZh: '已就绪 2 / 2：全部成员已创建并绑定当前工程！'
        }
      }
    }
  })

  const assertZeroBannedJargon = () => {
    for (const token of BANNED_JARGON) {
      assert.equal(
        activePanel!.find({ text: token }),
        null,
        `Rendered panel leaked banned jargon token: ${token}`
      )
    }
  }

  activePanel = await mount(panel, { host })
  assertZeroBannedJargon()

  // Verify Section 2 triggers exist & wizard starts collapsed (0 Textarea, 0 Input)
  assert.ok(activePanel.find({ testId: 'btn-open-wizard-import' }))
  assert.ok(activePanel.find({ testId: 'btn-open-wizard-template' }))
  assert.equal(activePanel.find({ type: 'Textarea' }), null)
  assert.equal(activePanel.find({ type: 'Input' }), null)

  // Flow 1: Open "引入已有 Orca Group" inside Section 2
  await activePanel.press({ testId: 'btn-open-wizard-import' })
  assertZeroBannedJargon()
  assert.ok(activePanel.find({ text: /VideoStudio 制片导演/ }))
  assert.ok(activePanel.find({ text: /VideoStudio 调色质检师/ }))
  assert.ok(activePanel.find({ text: 'Mac mini' }))
  assert.ok(activePanel.find({ text: '工具就绪' }))
  assert.ok(activePanel.find({ text: '待连接工具' }))
  assert.equal(activePanel.find({ text: UUID_PATTERN }), null)
  assert.equal(activePanel.find({ type: 'Textarea' }), null)

  // Click 1-click import
  await activePanel.press({ testId: 'btn-confirm-import-group' })
  assertZeroBannedJargon()
  assert.ok(activePanel.find({ text: /前往 Orca 原生 Group 开工/ }))
  assert.ok(activePanel.find({ text: /春季广告制作群/ }))
  assert.equal(activePanel.find({ text: UUID_PATTERN }), null)

  // Flow 2: Switch to "从模板创建团队" inside Section 2
  await activePanel.press({ testId: 'btn-open-wizard-template' })
  assertZeroBannedJargon()
  // Default-collapsed `自定义成员名称 ▸` -> ZERO Input fields until expanded!
  assert.ok(activePanel.find({ testId: 'btn-toggle-custom-member-names' }))
  assert.equal(activePanel.find({ type: 'Input' }), null)
  assert.equal(activePanel.find({ type: 'Textarea' }), null)

  // Select 3rd preset card (`brand-polish-3bot-trio`) -> expand custom member names disclosure
  await activePanel.press({ testId: 'btn-select-tpl-brand-polish-3bot-trio' })
  assert.equal(activePanel.find({ type: 'Input' }), null)
  await activePanel.press({ testId: 'btn-toggle-custom-member-names' })
  assert.ok(activePanel.find({ testId: 'input-wizard-group-name' }))
  await activePanel.type({ testId: 'input-wizard-group-name' }, '品牌片精修 3 人组', { replace: true })
  await activePanel.type({ testId: 'input-wizard-worktree' }, 'feat/brand-spot', { replace: true })

  // Click primary button: `一键复制建队指令`
  await activePanel.press({ testId: 'btn-provision-template' })
  assertZeroBannedJargon()
  assert.ok(
    activePanel.find({
      text: /已复制！请粘贴发送给左侧任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡/
    })
  )
  assert.ok(activePanel.find({ text: '待在 Orca 中确认创建' }))
  // Prompt is collapsed by default inside `展开指令 ▸`
  assert.ok(activePanel.find({ testId: 'btn-toggle-team-prompt' }))
  assert.equal(activePanel.find({ text: /依次提议创建以下 3 位专属 Bot/ }), null)
  // Expand `展开指令` disclosure -> prompt visible
  await activePanel.press({ testId: 'btn-toggle-team-prompt' })
  assert.ok(activePanel.find({ text: /依次提议创建以下 3 位专属 Bot/ }))
  // Notice callout must NOT be green success before bots are genuinely bound!
  const noticeNode = activePanel.find({ testId: 'cockpit-notice' })
  assert.ok(noticeNode)
  assert.notEqual((noticeNode.props as { tone?: string }).tone, 'success')
  assert.equal(activePanel.find({ testId: 'callout-go-orca-group' }), null)

  // Click follow-up button: `已完成创建 · 刷新并绑定` -> genuinely bound -> green success!
  await activePanel.press({ testId: 'btn-refresh-provisioning' })
  assertZeroBannedJargon()
  assert.equal(refreshedOnce, true)
  assert.ok(activePanel.find({ text: '已创建并绑定' }))
  assert.ok(activePanel.find({ testId: 'callout-go-orca-group' }))
  const boundNotice = activePanel.find({ testId: 'cockpit-notice' })
  assert.equal((boundNotice?.props as { tone?: string }).tone, 'success')

  // Copy guided setup
  await activePanel.press({ testId: 'btn-copy-guided-setup' })
  assertZeroBannedJargon()
  assert.equal(activePanel.find({ text: UUID_PATTERN }), null)

  // Every wizard RPC used locked actor="orca-plugin"
  assert.ok(wizardCalls.length >= 5)
  for (const c of wizardCalls) {
    assert.equal((c.input as { actor?: string })?.actor, 'orca-plugin')
  }

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})

test('Item #682 Single-Bot Handoff Error Tone: panel.tsx renders danger Callout when studio.propose_new_studio_bot returns ok=false (NEVER green fake popup)', async () => {
  const harness = makeCockpitHarness()
  const errHost = mockHost({
    requests: {
      ...harness.requests,
      'studio.propose_new_studio_bot': () => ({
        ok: false,
        mode: 'bot_chat_handoff' as const,
        cardPoppedInOrca: false,
        invokedOfferCli: false,
        botPromptText: '',
        targetHintZh: '',
        offerCommands: [],
        offerCommandPreview: '',
        messageZh: 'Bot 名称校验失败，请修改后重试。'
      })
    }
  })

  activePanel = await mount(panel, { host: errHost })
  await activePanel.press({ testId: 'btn-propose-new-bot' })
  const errNotice = activePanel.find({ testId: 'cockpit-notice' })
  assert.ok(errNotice)
  assert.equal((errNotice.props as { tone?: string }).tone, 'danger')
  assert.ok(activePanel.find({ text: /创建指令生成失败/ }))
  assert.equal(activePanel.find({ text: /已在 Orca 中弹出/ }), null)

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})

test('Item #701 Honest Copy Feedback: copyTextToClipboard returning false NEVER claims "建队指令已复制", shows warning banner and auto-expands prompt on template, single-bot, and guided setup', async () => {
  const harness = makeCockpitHarness()
  const clipboardRequests: unknown[] = []
  const failCopyHost = mockHost({
    requests: {
      ...harness.requests,
      'studio.clipboard.writeText': (input: unknown) => {
        clipboardRequests.push(input)
        return { ok: false, error: 'PBCOPY_EXIT_1' }
      },
      'studio.team.detectMode': () => ({
        mode: 'safe_bridge_guided' as const,
        templates: []
      }),
      'studio.team.provisionTemplate': () => ({
        ok: true,
        mode: 'bot_chat_handoff' as const,
        cardPoppedInOrca: false,
        botPromptText: '请帮我在 Orca 中依次提议创建以下 2 位视频专属 Bot：口播主创、视觉搭档',
        targetHintZh: '已复制！请粘贴发送给左侧任意 Orca Bot',
        offerCommands: [],
        modeUsed: 'safe_bridge_guided' as const,
        groupName: '自媒体短片极速 2 人组',
        linkedBotIds: [],
        defaultResponderBotId: null,
        memberStatuses: [
          {
            roleKey: 'script-edit-lead',
            requestedName: '口播脚本剪辑主创',
            displayName: '口播脚本剪辑主创',
            state: 'awaiting_bot_chat_handoff' as const,
            isDefaultLead: true,
            hasVideoStudioMcp: false
          }
        ],
        guidedGroupSetupPayload: {
          suggestedGroupName: '自媒体短片极速 2 人组',
          memberDisplayNames: ['口播脚本剪辑主创'],
          starterPromptZh: '【Orca 建群与团队启动引导】\n建议群名称：自媒体短片极速 2 人组'
        },
        messageZh: '待发送建队指令'
      }),
      'studio.team.refreshProvisioning': () => ({
        ok: true,
        mode: 'bot_chat_handoff' as const,
        cardPoppedInOrca: false,
        modeUsed: 'safe_bridge_guided' as const,
        groupName: '自媒体短片极速 2 人组',
        linkedBotIds: ['bot-1'],
        defaultResponderBotId: 'bot-1',
        memberStatuses: [
          {
            roleKey: 'script-edit-lead',
            requestedName: '口播脚本剪辑主创',
            displayName: '口播脚本剪辑主创',
            botId: 'bot-1',
            state: 'ready_linked' as const,
            isDefaultLead: true,
            hasVideoStudioMcp: true
          }
        ],
        guidedGroupSetupPayload: {
          suggestedGroupName: '自媒体短片极速 2 人组',
          memberDisplayNames: ['口播脚本剪辑主创'],
          starterPromptZh: '【Orca 建群与团队启动引导】\n建议群名称：自媒体短片极速 2 人组'
        },
        messageZh: '已绑定'
      }),
      'studio.propose_new_studio_bot': () => ({
        ok: true,
        mode: 'bot_chat_handoff' as const,
        cardPoppedInOrca: false,
        invokedOfferCli: false,
        botPromptText: '请帮我在 Orca 中提议创建专属视频 Bot「video-director」',
        targetHintZh: '已复制！请粘贴发送给左侧任意 Orca Bot',
        offerCommands: [],
        offerCommandPreview: '',
        messageZh: '待发送'
      })
    }
  })

  activePanel = await mount(panel, { host: failCopyHost })

  // 1. Template handoff copy failure -> warning banner, NEVER "建队指令已复制", prompt auto-expanded!
  await activePanel.press({ testId: 'btn-open-wizard-template' })
  await activePanel.press({ testId: 'btn-provision-template' })
  assert.equal(clipboardRequests.length, 1)
  const tplNotice = activePanel.find({ testId: 'cockpit-notice' })
  assert.ok(tplNotice)
  assert.equal((tplNotice.props as { tone?: string }).tone, 'warning')
  assert.equal(activePanel.find({ text: /建队指令已复制/ }), null)
  assert.ok(activePanel.find({ text: /自动复制失败，请展开下方指令手动复制/ }))
  // Prompt is automatically expanded without clicking toggle!
  assert.ok(activePanel.find({ text: /请帮我在 Orca 中依次提议创建以下 2 位视频专属 Bot/ }))

  // 2. Guided setup copy failure -> warning banner, NEVER "已复制建群启动指引"
  await activePanel.press({ testId: 'btn-refresh-provisioning' })
  await activePanel.press({ testId: 'btn-copy-guided-setup' })
  const guidedNotice = activePanel.find({ testId: 'cockpit-notice' })
  assert.equal((guidedNotice?.props as { tone?: string }).tone, 'warning')
  assert.equal(activePanel.find({ text: /已复制建群启动指引/ }), null)
  assert.ok(activePanel.find({ text: /自动复制失败，请展开下方指令手动复制/ }))

  // 3. Single-bot handoff copy failure -> warning banner, NEVER "已复制创建指令", single-bot prompt auto-expanded!
  await activePanel.press({ testId: 'btn-propose-new-bot' })
  const singleNotice = activePanel.find({ testId: 'cockpit-notice' })
  assert.equal((singleNotice?.props as { tone?: string }).tone, 'warning')
  assert.equal(activePanel.find({ text: /已复制创建指令/ }), null)
  assert.ok(activePanel.find({ text: /自动复制失败，请展开下方指令手动复制/ }))
  assert.ok(activePanel.find({ text: /请帮我在 Orca 中提议创建专属视频 Bot「video-director」/ }))

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})

test('Item #701 Real Orca Groups & Per-Member Checkboxes: mode switch, real group cards, collapsible 其他项目群组, per-member checkboxes, Default Lead sync, 0-checked disable, host filter, and checked-only importGroup payload', async () => {
  const BANNED_JARGON = [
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
  const harness = makeCockpitHarness()
  const importPayloads: Array<Record<string, unknown>> = []

  const localDirector = {
    botId: 'local-director',
    displayName: '本地制片导演',
    agent: 'claude',
    specialtySummary: '本机分镜与广告统筹',
    hasVideoStudioMcp: true,
    installedOvsSkills: ['ovs-storyboard'],
    soulCapabilityTag: true,
    linkState: 'capable_unbound',
    hostLabel: '本机',
    isRemoteHost: false
  }
  const localEditor = {
    botId: 'local-editor',
    displayName: '本地剪辑师',
    agent: 'codex',
    specialtySummary: '本机多轨精剪与卡点',
    hasVideoStudioMcp: false,
    installedOvsSkills: ['ovs-timeline'],
    soulCapabilityTag: true,
    linkState: 'needs_mcp_setup',
    hostLabel: '本机',
    isRemoteHost: false
  }
  const remoteLeader = {
    botId: 'remote-leader',
    displayName: '远端 VideoStudio Leader',
    agent: 'claude',
    specialtySummary: '远端制片统筹',
    hasVideoStudioMcp: true,
    installedOvsSkills: [],
    soulCapabilityTag: true,
    linkState: 'capable_unbound',
    hostLabel: "Peter's Mac mini",
    isRemoteHost: true,
    serverOn: 'mac-mini-lan'
  }
  const remoteQa = {
    botId: 'remote-qa',
    displayName: '远端调色质检师',
    agent: 'gemini',
    specialtySummary: '远端调色与声画质检',
    hasVideoStudioMcp: true,
    installedOvsSkills: [],
    soulCapabilityTag: true,
    linkState: 'capable_unbound',
    hostLabel: "Peter's Mac mini",
    isRemoteHost: true,
    serverOn: 'mac-mini-lan'
  }
  const opsBot = {
    botId: 'ops-oncall',
    displayName: '运维值班 Bot',
    agent: 'codex',
    specialtySummary: '常规运维告警',
    hasVideoStudioMcp: false,
    installedOvsSkills: [],
    soulCapabilityTag: false,
    linkState: 'unrelated_hidden',
    hostLabel: '本机',
    isRemoteHost: false
  }

  const realGroupsHost = mockHost({
    requests: {
      ...harness.requests,
      'studio.clipboard.writeText': () => ({ ok: true }),
      'studio.team.detectMode': () => ({
        mode: 'safe_bridge_guided' as const,
        templates: []
      }),
      'studio.team.listGroups': () => ({
        mode: 'safe_bridge_guided' as const,
        groups: [
          {
            groupId: 'orca-group-local-1111111111',
            name: 'videostudio-group',
            groupKind: 'orca_group' as const,
            hostLabel: '本机',
            isRemoteHost: false,
            sourceMode: 'safe_bridge_guided' as const,
            replyMode: 'default_lead',
            isVideoStudioCapable: true,
            members: [localDirector, localEditor]
          },
          {
            groupId: 'orca-group-mac-mini-2222222222',
            name: 'VideoStudio Team',
            groupKind: 'orca_group' as const,
            hostLabel: "Peter's Mac mini",
            isRemoteHost: true,
            serverOn: 'mac-mini-lan',
            sourceMode: 'safe_bridge_guided' as const,
            replyMode: 'default_lead',
            isVideoStudioCapable: true,
            members: [remoteLeader, remoteQa]
          },
          {
            groupId: 'orca-group-local-3333333333',
            name: 'ops-daily',
            groupKind: 'orca_group' as const,
            hostLabel: '本机',
            isRemoteHost: false,
            sourceMode: 'safe_bridge_guided' as const,
            replyMode: 'mentions_only',
            isVideoStudioCapable: false,
            members: [opsBot]
          }
        ],
        availableBots: [localDirector, localEditor, remoteLeader, remoteQa, opsBot]
      }),
      'studio.team.importGroup': (input) => {
        importPayloads.push(input as unknown as Record<string, unknown>)
        const ids = Array.isArray(input.memberBotIds) ? input.memberBotIds : []
        return {
          ok: true,
          mode: 'direct_bind' as const,
          cardPoppedInOrca: false,
          modeUsed: 'safe_bridge_guided' as const,
          groupName: String(input.groupName || 'videostudio-group'),
          linkedBotIds: ids,
          defaultResponderBotId: (input.defaultResponderBotId as string | null) ?? ids[0] ?? null,
          memberStatuses: ids.map((botId, idx) => ({
            roleKey: `group-member-${idx + 1}`,
            requestedName: botId,
            displayName: botId === 'local-editor' ? '本地剪辑师' : '本地制片导演',
            botId,
            state: 'ready_linked' as const,
            isDefaultLead: botId === input.defaultResponderBotId,
            hasVideoStudioMcp: true
          })),
          messageZh: '已引入勾选成员'
        }
      }
    }
  })

  activePanel = await mount(panel, { host: realGroupsHost })
  await activePanel.press({ testId: 'btn-open-wizard-import' })

  // 1. Defaults to 选择 Orca Group mode, shows real groups, folds 其他项目群组
  assert.ok(activePanel.find({ text: /选择 Orca Group/ }))
  assert.ok(activePanel.find({ text: /按 Bot 自选/ }))
  assert.ok(activePanel.find({ text: 'videostudio-group' }))
  assert.ok(activePanel.find({ text: 'VideoStudio Team' }))
  assert.equal(activePanel.find({ text: 'ops-daily' }), null)
  assert.ok(activePanel.find({ text: /其他项目群组/ }))
  assert.ok(activePanel.find({ text: '已选 2 / 2 位' }))

  // Expand 其他项目群组 -> ops-daily visible
  await activePanel.press({ testId: 'btn-toggle-other-groups' })
  assert.ok(activePanel.find({ text: 'ops-daily' }))

  // 2. Uncheck current Default Lead (local-director) -> Lead shifts to local-editor, counter -> 1 / 2
  await activePanel.toggle({ testId: 'check-import-member-local-director' })
  assert.ok(activePanel.find({ text: '已选 1 / 2 位' }))
  const shiftedLeadBtn = activePanel.find({ testId: 'btn-import-lead-local-editor' })
  assert.ok(shiftedLeadBtn)
  assert.equal((shiftedLeadBtn.props as { variant?: string }).variant, 'solid')

  // 3. Clicking Default Lead (★) on unchecked local-director auto-checks it AND makes it Lead!
  await activePanel.press({ testId: 'btn-import-lead-local-director' })
  assert.ok(activePanel.find({ text: '已选 2 / 2 位' }))
  const restoredLeadBtn = activePanel.find({ testId: 'btn-import-lead-local-director' })
  assert.equal((restoredLeadBtn?.props as { variant?: string }).variant, 'solid')

  // 4. Click 清空 -> 0 / 2, submit button disabled!
  await activePanel.press({ testId: 'btn-clear-all-members' })
  assert.ok(activePanel.find({ text: '已选 0 / 2 位' }))
  const submitDisabled = activePanel.find({ testId: 'btn-confirm-import-group' })
  assert.equal((submitDisabled?.props as { disabled?: boolean }).disabled, true)

  // 5. Switch to 按 Bot 自选 -> defaults to ONLY local VideoStudio bots checked (2 / 5) + multi-host filter works
  await activePanel.press({ testId: 'btn-import-mode-custom' })
  assert.ok(activePanel.find({ testId: 'btn-host-filter-local' }))
  assert.ok(activePanel.find({ testId: 'btn-host-filter-all' }))
  assert.ok(activePanel.find({ text: '已选 2 / 5 位' }))
  // Filter to 仅本机 -> hides remote bots
  await activePanel.press({ testId: 'btn-host-filter-local' })
  assert.equal(activePanel.find({ text: '远端 VideoStudio Leader' }), null)
  assert.ok(activePanel.find({ text: '已选 2 / 3 位' }))
  await activePanel.press({ testId: 'btn-host-filter-all' })

  // 6. Switch back to 选择 Orca Group -> uncheck local-director, keep ONLY local-editor -> submit sends ONLY ['local-editor']!
  await activePanel.press({ testId: 'btn-import-mode-group' })
  await activePanel.toggle({ testId: 'check-import-member-local-director' })
  await activePanel.press({ testId: 'btn-confirm-import-group' })

  assert.equal(importPayloads.length, 1)
  assert.equal(importPayloads[0].groupId, 'orca-group-local-1111111111')
  assert.deepEqual(importPayloads[0].memberBotIds, ['local-editor'])
  assert.equal(importPayloads[0].defaultResponderBotId, 'local-editor')

  // 7. Zero banned jargon tokens
  for (const token of BANNED_JARGON) {
    assert.equal(
      activePanel.find({ text: token }),
      null,
      `Rendered panel leaked banned jargon token: ${token}`
    )
  }

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})

test('Item #809 R1 P1-P1: panel.tsx surfaces pending motion/transition/AE proposals visibly with Approve & Apply and Reject controls (zero raw token leaks)', async () => {
  const reviewCalls: Array<Record<string, unknown>> = []
  let snap: PluginSidebarCockpitSnapshot = {
    activeProjectPath: '/Users/demo/brand-launch.ovs.json',
    projectName: 'Brand Launch 15s',
    projectId: 'proj_launch_15s',
    revision: 4,
    fps: 24,
    editorOpen: true,
    mcpServerStatus: 'running',
    linkedGroupLabel: 'Orca Group (2 位联动就绪)',
    defaultResponderBotId: 'director-bot',
    discoveredBots: [],
    linkedCount: 2,
    capableUnboundCount: 0,
    unrelatedHiddenCount: 0,
    defaultPermissionMode: 'ask_before_generating',
    defaultCostCapUsd: 2.0,
    costCaps: { singleStepCapUsd: 2.0, sessionCapUsd: 10.0, cycleCapUsd: 30.0 },
    recentProposals: [
      {
        proposalId: 'trprop_demo_01',
        titleZh: '转场提案：应用「缩放穿镜」(0.55s)',
        authorBotName: 'visual-grade-bot',
        targetAnchor: 'clip:clip_v1_intro_01',
        status: 'pending',
        kind: 'transition',
        createdAtIso: '2026-12-07T16:00:00.000Z'
      },
      {
        proposalId: 'mgprop_demo_02',
        titleZh: '商业动效提案：应用「动态 KPI 计数进度条」($0.00 本地渲染)',
        authorBotName: 'visual-grade-bot',
        targetAnchor: 'clip:clip_v1_hero_02',
        status: 'pending',
        kind: 'motion_graphic',
        createdAtIso: '2026-12-07T16:01:00.000Z'
      }
    ]
  }

  const host = mockHost({
    requests: {
      'studio.get_cockpit_state': () => snap,
      'studio.review_motion_proposal': (input: Record<string, unknown>) => {
        reviewCalls.push(input)
        snap = {
          ...snap,
          revision: input.decision === 'approve' ? (snap.revision ?? 4) + 1 : snap.revision,
          recentProposals: snap.recentProposals.filter((p) => p.proposalId !== input.proposalId)
        }
        return {
          ok: true,
          committed: input.decision === 'approve',
          decision: input.decision,
          proposalId: input.proposalId,
          revision: snap.revision,
          messageZh: input.decision === 'approve' ? '已采纳并应用提案至当前时间轴。' : '已拒绝并移除该提案。'
        }
      }
    }
  })

  activePanel = await mount(panel, { host })

  // Both motion/transition proposals are visible with Approve & Reject controls and zero raw token leaks
  assert.ok(activePanel.find({ text: /转场提案：应用「缩放穿镜」/ }))
  assert.ok(activePanel.find({ text: /商业动效提案：应用「动态 KPI 计数进度条」/ }))
  assert.ok(activePanel.find({ testId: 'btn-approve-proposal-trprop_demo_01' }))
  assert.ok(activePanel.find({ testId: 'btn-reject-proposal-mgprop_demo_02' }))
  assert.equal(activePanel.find({ text: /trprop_|mgprop_|clip:|visual-grade-bot/i }), null)

  // Approve transition proposal
  await activePanel.press({ testId: 'btn-approve-proposal-trprop_demo_01' })
  assert.equal(reviewCalls.length, 1)
  assert.equal(reviewCalls[0].proposalId, 'trprop_demo_01')
  assert.equal(reviewCalls[0].decision, 'approve')
  assert.equal(reviewCalls[0].actor, 'orca-plugin')
  assert.equal(activePanel.find({ testId: 'btn-approve-proposal-trprop_demo_01' }), null)

  // Reject motion graphic proposal
  await activePanel.press({ testId: 'btn-reject-proposal-mgprop_demo_02' })
  assert.equal(reviewCalls.length, 2)
  assert.equal(reviewCalls[1].proposalId, 'mgprop_demo_02')
  assert.equal(reviewCalls[1].decision, 'reject')
  assert.equal(activePanel.find({ testId: 'btn-reject-proposal-mgprop_demo_02' }), null)

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})

test('Item #809 Phase B (AC-3 P2-R3-2 + AC-5): panel.tsx renders Phase B 3D/Motion Canvas proposals and surfaces a visible zero-jargon warning banner when symlink writeback is blocked', async () => {
  let snap: PluginSidebarCockpitSnapshot = {
    activeProjectPath: '/Users/demo/symlink-launch.ovs.json',
    projectName: 'Brand Launch Phase B',
    projectId: 'proj_pb_01',
    revision: 6,
    fps: 24,
    editorOpen: true,
    mcpServerStatus: 'running',
    linkedGroupLabel: 'Orca Group (2 位联动就绪)',
    defaultResponderBotId: 'director-bot',
    discoveredBots: [],
    linkedCount: 2,
    capableUnboundCount: 0,
    unrelatedHiddenCount: 0,
    defaultPermissionMode: 'ask_before_generating',
    defaultCostCapUsd: 2.0,
    costCaps: { singleStepCapUsd: 2.0, sessionCapUsd: 10.0, cycleCapUsd: 30.0 },
    recentProposals: [
      {
        proposalId: 'm3dprop_phaseb_01',
        titleZh: '3D 动效与后期提案：应用「3D 霓虹主标题 · 辉光」（$0.00 本地渲染）',
        authorBotName: '视觉调色 Bot',
        targetAnchor: '主轨镜头',
        status: 'pending',
        kind: 'motion_3d',
        createdAtIso: '2026-12-07T18:00:00.000Z'
      },
      {
        proposalId: 'mcprop_phaseb_02',
        titleZh: '程序化动效提案：应用「动态 KPI 柱状 / 折线图」（$0.00 本地渲染）',
        authorBotName: '视觉调色 Bot',
        targetAnchor: '主轨镜头',
        status: 'pending',
        kind: 'programmatic_motion',
        createdAtIso: '2026-12-07T18:01:00.000Z'
      }
    ]
  }

  const host = mockHost({
    requests: {
      'studio.get_cockpit_state': () => snap,
      'studio.review_motion_proposal': (input: Record<string, unknown>) => {
        snap = {
          ...snap,
          revision: (snap.revision ?? 6) + 1,
          recentProposals: snap.recentProposals.filter((p) => p.proposalId !== input.proposalId)
        }
        return {
          ok: true,
          committed: true,
          decision: input.decision,
          proposalId: input.proposalId,
          revision: snap.revision,
          projectFileUpdated: false,
          writebackBlocked: true,
          writebackReason: 'SYMLINK_BLOCKED',
          writebackWarningZh:
            '提案已在当前会话生效，但目标工程文件为符号链接，出于安全原因已跳过自动写入磁盘，请改用工作区内的常规工程文件保存。'
        }
      }
    }
  })

  activePanel = await mount(panel, { host })

  // Both Phase B proposals render visibly with Approve & Reject buttons
  assert.ok(activePanel.find({ text: /3D 动效与后期提案/ }))
  assert.ok(activePanel.find({ text: /程序化动效提案/ }))
  assert.ok(activePanel.find({ testId: 'btn-approve-proposal-m3dprop_phaseb_01' }))
  assert.ok(activePanel.find({ testId: 'btn-approve-proposal-mcprop_phaseb_02' }))

  // Approve -> Worker returns writebackBlocked: true (SYMLINK_BLOCKED) -> Panel renders clear warning Callout
  await activePanel.press({ testId: 'btn-approve-proposal-m3dprop_phaseb_01' })

  const warningCallout = activePanel.find({ text: /提案已应用（工程文件未自动写回）/ })
  assert.ok(warningCallout, 'Expected visible warning banner title when symlink writeback is blocked')
  assert.ok(
    activePanel.find({ text: /目标工程文件为符号链接，出于安全原因已跳过自动写入磁盘/ }),
    'Expected user-friendly symlink writeback warning text'
  )

  // Zero internal error codes / raw technical jargon leaked to UI
  assert.equal(
    activePanel.find({ text: /SYMLINK_BLOCKED|SANDBOX_VIOLATION|O_NOFOLLOW|m3dprop_|mcprop_/ }),
    null
  )

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})
