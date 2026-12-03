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
    'studio.propose_new_studio_bot': (input: unknown) => {
      calls.push({ method: 'studio.propose_new_studio_bot', input })
      return {
        ok: true,
        invokedOfferCli: true,
        offerCommandPreview: 'orca bot create --offer --name video-director --purpose "..."',
        messageZh: '已通过 orca bot create --offer 发起新建专属 Bot 提案。'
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

  // Propose new dedicated bot (--offer ONLY)
  await activePanel.press({ testId: 'btn-propose-new-bot' })
  assert.ok(activePanel.find({ text: /--offer/ }))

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

test('OVS-25 TC-41: Sidebar Section 2 dual pure Config + Display wizard (Flow 1 Import Group & Flow 2 3-Template --offer) with 0 embedded chat, 0 legacy forms, and 0 raw UUID leaks', async () => {
  const UUID_DIR = 'f47ac10b-58cc-4372-a567-0e02b2c3d479'
  const UUID_COLOR = 'a1234567-89ab-4cde-8f01-23456789abcd'
  const UUID_PATTERN = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i

  const harness = makeCockpitHarness()
  let refreshedOnce = false
  const wizardCalls: Array<{ method: string; input: unknown }> = []

  const host = mockHost({
    requests: {
      ...harness.requests,
      'studio.team.detectMode': (input: unknown) => {
        wizardCalls.push({ method: 'studio.team.detectMode', input })
        return {
          mode: 'safe_bridge_guided',
          templates: [
            {
              templateId: 'ai-ad-4bot-crew',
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
              templateId: 'short-form-2bot-duo',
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
              templateId: 'brand-polish-3bot-trio',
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
          mode: 'safe_bridge_guided',
          groups: [
            {
              groupId: 'orca-studio-capable-bundle',
              name: '春季广告制作群',
              sourceMode: 'safe_bridge_guided',
              replyMode: 'default_lead',
              isVideoStudioCapable: true,
              members: [
                {
                  botId: UUID_DIR,
                  displayName: 'VideoStudio 制片导演',
                  agent: 'claude',
                  specialtySummary: '分镜拆解与广告统筹',
                  hasVideoStudioMcp: true,
                  installedOvsSkills: ['ovs-storyboard']
                },
                {
                  botId: UUID_COLOR,
                  displayName: 'VideoStudio 调色质检师',
                  agent: 'gemini',
                  specialtySummary: '电影级调色与音画质检',
                  hasVideoStudioMcp: false,
                  installedOvsSkills: []
                }
              ]
            }
          ]
        }
      },
      'studio.team.importGroup': (input) => {
        wizardCalls.push({ method: 'studio.team.importGroup', input })
        return {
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
        const isRetry = Array.isArray(input.retryRoleKeys) && input.retryRoleKeys.length > 0
        return {
          modeUsed: 'safe_bridge_guided' as const,
          groupName: String(input.groupName || '品牌片精修 3 人组'),
          linkedBotIds: [],
          defaultResponderBotId: null,
          memberStatuses: [
            {
              roleKey: 'creative-director',
              requestedName: '创意总监',
              displayName: '创意总监',
              state: 'offered_pending_approval' as const,
              isDefaultLead: true,
              hasVideoStudioMcp: false
            },
            {
              roleKey: 'motion-ae-specialist',
              requestedName: 'Motion Graphic 与 AE 专家',
              displayName: 'Motion Graphic 与 AE 专家',
              state: isRetry ? ('offered_pending_approval' as const) : ('declined_or_failed' as const),
              isDefaultLead: false,
              hasVideoStudioMcp: false,
              ...(isRetry
                ? {}
                : {
                    errorMessageZh: '「Motion Graphic 与 AE 专家」的创建提议已被拒绝，可单独重试。',
                    retryable: true
                  })
            }
          ],
          guidedGroupSetupPayload: {
            suggestedGroupName: String(input.groupName || '品牌片精修 3 人组'),
            memberDisplayNames: ['创意总监', 'Motion Graphic 与 AE 专家'],
            starterPromptZh: '【Orca 建群与团队启动引导】\n建议群名称：品牌片精修 3 人组'
          },
          messageZh: '团队「品牌片精修 3 人组」编排已更新（绝不静默写入 ~/.orca/bots/）。'
        }
      },
      'studio.team.refreshProvisioning': (input) => {
        wizardCalls.push({ method: 'studio.team.refreshProvisioning', input })
        refreshedOnce = true
        return {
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
          messageZh: '已刷新「品牌片精修 3 人组」审批状态：创意总监、Motion Graphic 与 AE 专家 已就绪并绑定当前工程。'
        }
      }
    }
  })

  activePanel = await mount(panel, { host })

  // Verify Section 2 triggers exist & wizard starts collapsed (0 Textarea, 0 Input)
  assert.ok(activePanel.find({ testId: 'btn-open-wizard-import' }))
  assert.ok(activePanel.find({ testId: 'btn-open-wizard-template' }))
  assert.equal(activePanel.find({ type: 'Textarea' }), null)
  assert.equal(activePanel.find({ type: 'Input' }), null)

  // Flow 1: Open "引入已有 Orca Group" inside Section 2
  await activePanel.press({ testId: 'btn-open-wizard-import' })
  assert.ok(activePanel.find({ text: /Mode B：安全桥接/ }))
  assert.ok(activePanel.find({ text: /VideoStudio 制片导演/ }))
  assert.ok(activePanel.find({ text: /VideoStudio 调色质检师/ }))
  assert.ok(activePanel.find({ text: 'MCP 就绪' }))
  assert.ok(activePanel.find({ text: '待挂 MCP' }))
  assert.equal(activePanel.find({ text: UUID_PATTERN }), null)
  assert.equal(activePanel.find({ type: 'Textarea' }), null)

  // Click 1-click import
  await activePanel.press({ testId: 'btn-confirm-import-group' })
  assert.ok(activePanel.find({ text: /前往 Orca 原生 Group 开工/ }))
  assert.ok(activePanel.find({ text: /春季广告制作群/ }))
  assert.equal(activePanel.find({ text: UUID_PATTERN }), null)

  // Flow 2: Switch to "从模板创建团队" inside Section 2
  await activePanel.press({ testId: 'btn-open-wizard-template' })
  assert.ok(activePanel.find({ text: /从模板创建视频团队/ }))
  assert.equal(activePanel.find({ type: 'Textarea' }), null)
  assert.equal(activePanel.find({ text: /Hero Reveal/i }), null)
  assert.equal(activePanel.find({ text: /Shot Prompt/i }), null)

  // Switch template to brand-polish-3bot-trio, edit group name & worktree, and trigger --offer
  await activePanel.select({ testId: 'select-wizard-template' }, 'brand-polish-3bot-trio')
  await activePanel.type({ testId: 'input-wizard-group-name' }, '品牌片精修 3 人组', { replace: true })
  await activePanel.type({ testId: 'input-wizard-worktree' }, 'feat/brand-spot', { replace: true })
  await activePanel.press({ testId: 'btn-provision-template' })
  assert.ok(activePanel.find({ text: '待你在 Orca 点击同意' }))
  assert.ok(activePanel.find({ text: '已拒绝·可重试' }))
  assert.ok(activePanel.find({ testId: 'btn-retry-motion-ae-specialist' }))

  // Retry declined member & refresh status
  await activePanel.press({ testId: 'btn-retry-motion-ae-specialist' })
  await activePanel.press({ testId: 'btn-refresh-provisioning' })
  assert.equal(refreshedOnce, true)
  assert.ok(activePanel.find({ text: '已就绪并绑定' }))

  // Copy Mode B guided setup
  await activePanel.press({ testId: 'btn-copy-guided-setup' })
  assert.ok(activePanel.find({ text: /前往 Orca 原生 Group 开工/ }))
  assert.equal(activePanel.find({ text: UUID_PATTERN }), null)

  // Every wizard RPC used locked actor="orca-plugin"
  assert.ok(wizardCalls.length >= 6)
  for (const c of wizardCalls) {
    assert.equal((c.input as { actor?: string })?.actor, 'orca-plugin')
  }

  assert.deepEqual(activePanel.errors, [])
  assert.deepEqual(activePanel.warnings, [])
  assert.deepEqual(activePanel.refusals, [])
})
