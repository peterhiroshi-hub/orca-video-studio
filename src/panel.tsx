// Orca Video Studio sidebar cockpit (`ui: "components"`, `Standard PRD v1.4` §4.8, TC-33).
// Pure 「Config + Display Layer」:
// 1. Active Project Entry (current `.ovs.json` path + 1-click Open Multi-Track Editor / Create Project)
// 2. Orca Group, 3-Signal Studio Bots & Policy Config (MCP Ready pill, Ask/Auto + 3-tier cost caps,
//    linked_ready / capable_unbound / default-collapsed unrelated_hidden bots, authorize toggle,
//    Default Lead crown selector, and `--offer`-only Propose New Dedicated Bot)
// 3. Recent Proposals from Orca Group (Display Only — 1-click Jump to Editor / Split Compare)
//
// Strictly ZERO legacy generation forms (`Hero Reveal`, `Select Models`, `Grade`, `Shot Prompt`),
// ZERO duplicate Bot chat inputs (`<Textarea>` / `<Input>`), ZERO direct host runtime globals
// (all host RPCs flow strictly through `AgentHostAdapter`), and ZERO external network calls.
import {
  atom,
  Badge,
  Box,
  Button,
  Callout,
  Card,
  Checkbox,
  Code,
  EmptyState,
  Heading,
  Input,
  KeyValue,
  plugin,
  read,
  Row,
  Select,
  Separator,
  set,
  Spinner,
  Stack,
  Text,
  type PanelContext
} from 'orca'
import type { AgentHostAdapter } from './adapters/host-bridge'
import { createOrcaPanelHostAdapter } from './adapters/orca-host-adapter'
import {
  formatBotAuthorNameZh,
  formatProposalStatusZh,
  formatTargetAnchorZh,
  LOCKED_HOST_ACTOR
} from './bridge-contract'
import type {
  BotOfferApprovalState,
  OrcaGroupSummary,
  TeamProvisioningMode,
  TeamProvisioningResult,
  VideoTeamTemplate,
  VideoTeamTemplateId
} from './dual-carrier-runtime.mjs'
import './protocol'

export type StudioBotSignalRecord = {
  botId: string
  displayName: string
  agent: string
  origin: 'orca_real_bot' | 'builtin_local_perspective'
  linkState:
    | 'linked_ready'
    | 'capable_unbound'
    | 'needs_mcp_setup'
    | 'unrelated_hidden'
    | 'offline_builtin'
  paused: boolean
  isDefaultLead: boolean
  specialtySummary: string
  signals: {
    hasVideoStudioMcp: boolean
    installedOvsSkills: string[]
    soulCapabilityTag: boolean
    explicitProjectBinding: boolean
  }
}

export type SidebarProposalSummary = {
  proposalId: string
  titleZh: string
  authorBotName: string
  targetAnchor?: string
  status: 'pending' | 'applied' | 'rejected' | 'rolled_back'
  kind?: 'timeline' | 'patch' | 'needs_me'
  createdAtIso: string
}

export type PluginSidebarCockpitSnapshot = {
  activeProjectPath: string | null
  projectName?: string
  projectId?: string
  revision?: number
  fps?: number
  editorOpen: boolean
  mcpServerStatus: 'running' | 'stopped' | 'error' | 'unknown'
  linkedGroupLabel: string | null
  defaultResponderBotId: string | null
  discoveredBots: StudioBotSignalRecord[]
  linkedCount?: number
  capableUnboundCount?: number
  unrelatedHiddenCount?: number
  defaultPermissionMode: 'ask_before_generating' | 'auto_within_budget'
  defaultCostCapUsd: number
  costCaps?: {
    singleStepCapUsd: number
    sessionCapUsd: number
    cycleCapUsd: number
  }
  recentProposals: SidebarProposalSummary[]
}

const COST_TIER_PRESETS: ReadonlyArray<{
  id: string
  label: string
  singleStepCapUsd: number
  sessionCapUsd: number
  cycleCapUsd: number
}> = [
  {
    id: 'conservative',
    label: '轻量保守（单步 $1 / 会话 $5 / 周期 $15）',
    singleStepCapUsd: 1.0,
    sessionCapUsd: 5.0,
    cycleCapUsd: 15.0
  },
  {
    id: 'standard',
    label: '标准商业（单步 $2 / 会话 $10 / 周期 $30）',
    singleStepCapUsd: 2.0,
    sessionCapUsd: 10.0,
    cycleCapUsd: 30.0
  },
  {
    id: 'pro',
    label: '高频成片（单步 $5 / 会话 $25 / 周期 $80）',
    singleStepCapUsd: 5.0,
    sessionCapUsd: 25.0,
    cycleCapUsd: 80.0
  }
]

let activeHostAdapter: AgentHostAdapter = createOrcaPanelHostAdapter({
  request: (name, input, opts) =>
    (plugin.request as (n: string, i?: unknown, o?: { timeoutMs?: number }) => Promise<unknown>)(
      name,
      input,
      opts
    )
})

/** Allows tests or alternate hosts to inject any `AgentHostAdapter` implementation. */
export function setPanelHostAdapter(adapter: AgentHostAdapter): void {
  activeHostAdapter = adapter
}

export function resetPanelHostAdapter(): void {
  activeHostAdapter = createOrcaPanelHostAdapter({
    request: (name, input, opts) =>
      (plugin.request as (n: string, i?: unknown, o?: { timeoutMs?: number }) => Promise<unknown>)(
        name,
        input,
        opts
      )
  })
  set(showUnrelatedBots, false)
  set(busyAction, null)
  set(notice, null)
  resetWizardState()
}

const FALLBACK_TEAM_TEMPLATES: readonly VideoTeamTemplate[] = [
  {
    templateId: 'ai-ad-4bot-crew',
    titleZh: 'AI 营销广告 4 人成片组',
    summaryZh: '制片统筹 + 分镜视觉 + 卡点剪辑 + 调色质检 4 人完整商业广告成片编队。',
    defaultGroupName: 'AI 营销广告 4 人成片组',
    recommendedBudgetCapUsd: { perTask: 1.5, project: 5.0 },
    members: [
      {
        roleKey: 'producer-director',
        defaultName: '制片导演',
        isDefaultLead: true,
        purposeOneLine: '统筹商业广告脚本拆解、分镜派单、预算控制与最终成片汇总。',
        doesSummary: '默认负责人协调分工并汇总 propose_only 提案。<!-- ovs-capable -->',
        reportsSummary: '向创作者汇报分镜进度、预估费用与 Needs Me 事项。',
        requiredSkills: ['ovs-storyboard', 'ovs-pacing'],
        recommendedAgent: 'claude'
      },
      {
        roleKey: 'storyboard-visual',
        defaultName: '分镜与视觉生成师',
        isDefaultLead: false,
        purposeOneLine: '负责分镜脚本、多模型镜头选模与高一致性主画面视觉生成。',
        doesSummary: '执行镜头选模与参考帧锁定。<!-- ovs-capable -->',
        reportsSummary: '提交多候选 Take 与一致性锁定摘要。',
        requiredSkills: ['ovs-visual-gen', 'ovs-shot-routing'],
        recommendedAgent: 'claude'
      },
      {
        roleKey: 'editor-rhythm',
        defaultName: '剪辑与节奏师',
        isDefaultLead: false,
        purposeOneLine: '负责多轨粗精剪、音乐重拍卡点对齐与字幕节奏编排。',
        doesSummary: '完成时间线切点微调与卡点对齐提案。<!-- ovs-capable -->',
        reportsSummary: '输出卡点对齐报告与可回滚时间线提案。',
        requiredSkills: ['ovs-timeline', 'ovs-beat-sync'],
        recommendedAgent: 'codex'
      },
      {
        roleKey: 'color-qa',
        defaultName: '调色与合成质检师',
        isDefaultLead: false,
        purposeOneLine: '负责电影感风格调色、人声压低混音及导出前声画同步质检。',
        doesSummary: '执行分屏对比调色提案与音画质检。<!-- ovs-capable -->',
        reportsSummary: '汇报调色对比与音画质检结果。',
        requiredSkills: ['ovs-color-grade', 'ovs-av-qc'],
        recommendedAgent: 'gemini'
      }
    ]
  },
  {
    templateId: 'short-form-2bot-duo',
    titleZh: '自媒体短片极速 2 人组',
    summaryZh: '轻量高性价比 2 人极速出片编队，适合口播、产品种草与高频短视频日更。',
    defaultGroupName: '自媒体短片极速 2 人组',
    recommendedBudgetCapUsd: { perTask: 0.8, project: 2.5 },
    members: [
      {
        roleKey: 'script-edit-lead',
        defaultName: '口播脚本剪辑主创',
        isDefaultLead: true,
        purposeOneLine: '担任口播/脚本剪辑主创，负责脚本拆解、口播精剪与导出统筹。',
        doesSummary: '主导短视频脚本结构、口播精剪与字幕精修。<!-- ovs-capable -->',
        reportsSummary: '向创作者汇报成片时长与字幕校对结果。',
        requiredSkills: ['ovs-script-edit', 'ovs-caption-export'],
        recommendedAgent: 'claude'
      },
      {
        roleKey: 'visual-pack-partner',
        defaultName: '视觉生成与包装搭档',
        isDefaultLead: false,
        purposeOneLine: '负责短视频 B-Roll 画面生成、本地零成本动态字卡与封面包装。',
        doesSummary: '优先本地零成本动态字卡与轻量云端主镜生成。<!-- ovs-capable -->',
        reportsSummary: '提交 B-Roll 候选画面与包装字卡提案。',
        requiredSkills: ['ovs-visual-gen', 'ovs-motion-title'],
        recommendedAgent: 'codex'
      }
    ]
  },
  {
    templateId: 'brand-polish-3bot-trio',
    titleZh: '品牌片精修 3 人组',
    summaryZh: '面向商业品牌片与新品发布会的 3 人精修编队，专攻动态图形包装与电影级精剪调色。',
    defaultGroupName: '品牌片精修 3 人组',
    recommendedBudgetCapUsd: { perTask: 1.2, project: 4.0 },
    members: [
      {
        roleKey: 'creative-director',
        defaultName: '创意总监',
        isDefaultLead: true,
        purposeOneLine: '把控品牌视觉识别、叙事节奏、资产一致性锁定与最终审片。',
        doesSummary: '维护品牌视觉规范并协调动效与精剪调色提案。<!-- ovs-capable -->',
        reportsSummary: '输出品牌一致性审片意见与终版确认。',
        requiredSkills: ['ovs-storyboard', 'ovs-brand-lock'],
        recommendedAgent: 'claude'
      },
      {
        roleKey: 'motion-ae-specialist',
        defaultName: 'Motion Graphic 与 AE 专家',
        isDefaultLead: false,
        purposeOneLine: '负责品牌片头片尾动态图形、排版字卡与本地零成本动效。',
        doesSummary: '制作高质感品牌动态标题与转场包装。<!-- ovs-capable -->',
        reportsSummary: '提交动态图形叠加层提案与预览对比。',
        requiredSkills: ['ovs-motion-title', 'ovs-ae-bridge'],
        recommendedAgent: 'codex'
      },
      {
        roleKey: 'davinci-lut-colorist',
        defaultName: '达芬奇精剪与 LUT 调色师',
        isDefaultLead: false,
        purposeOneLine: '负责达芬奇多轨精剪、电影级 LUT 色彩风格统一与母版级交付。',
        doesSummary: '打磨多轨时间线节奏并应用电影感 LUT 调色提案。<!-- ovs-capable -->',
        reportsSummary: '提交精剪时间线提案与达芬奇工程导出报告。',
        requiredSkills: ['ovs-timeline', 'ovs-color-grade'],
        recommendedAgent: 'gemini'
      }
    ]
  }
]

const cockpitState = atom<PluginSidebarCockpitSnapshot | null>(null)
const showUnrelatedBots = atom<boolean>(false)
const busyAction = atom<string | null>(null)
const notice = atom<{
  tone: 'success' | 'danger' | 'warning' | 'neutral'
  title: string
  text: string
} | null>(null)

// OVS-25 Sidebar Section 2 Pure Config + Display Team Wizard state
const wizardTab = atom<'closed' | 'import' | 'template'>('closed')
const wizardMode = atom<TeamProvisioningMode>('safe_bridge_guided')
const wizardTemplates = atom<readonly VideoTeamTemplate[]>(FALLBACK_TEAM_TEMPLATES)
const wizardGroups = atom<OrcaGroupSummary[]>([])
const wizardGroupsLoaded = atom<boolean>(false)
const wizardSelectedGroupId = atom<string>('')
const wizardSelectedLeadBotId = atom<string>('')
const wizardAttachMissingMcp = atom<boolean>(true)
const wizardTemplateId = atom<VideoTeamTemplateId>('ai-ad-4bot-crew')
const wizardGroupName = atom<string>(FALLBACK_TEAM_TEMPLATES[0].defaultGroupName)
const wizardWorktree = atom<string>('')
const wizardSelectedRoleKeys = atom<string[]>(
  FALLBACK_TEAM_TEMPLATES[0].members.map((m) => m.roleKey)
)
const wizardMemberNames = atom<Record<string, string>>(
  Object.fromEntries(FALLBACK_TEAM_TEMPLATES[0].members.map((m) => [m.roleKey, m.defaultName]))
)
const wizardResult = atom<TeamProvisioningResult | null>(null)
const wizardReadyToOpenOrcaGroup = atom<boolean>(false)

function resetWizardState(): void {
  const firstTpl = FALLBACK_TEAM_TEMPLATES[0]
  set(wizardTab, 'closed')
  set(wizardMode, 'safe_bridge_guided')
  set(wizardTemplates, FALLBACK_TEAM_TEMPLATES)
  set(wizardGroups, [])
  set(wizardGroupsLoaded, false)
  set(wizardSelectedGroupId, '')
  set(wizardSelectedLeadBotId, '')
  set(wizardAttachMissingMcp, true)
  set(wizardTemplateId, firstTpl.templateId)
  set(wizardGroupName, firstTpl.defaultGroupName)
  set(wizardWorktree, '')
  set(
    wizardSelectedRoleKeys,
    firstTpl.members.map((m) => m.roleKey)
  )
  set(
    wizardMemberNames,
    Object.fromEntries(firstTpl.members.map((m) => [m.roleKey, m.defaultName]))
  )
  set(wizardResult, null)
  set(wizardReadyToOpenOrcaGroup, false)
}

function formatOfferStateZh(state: BotOfferApprovalState): {
  label: string
  tone: 'neutral' | 'accent' | 'warning' | 'success' | 'danger'
} {
  switch (state) {
    case 'queued':
      return { label: '排队中', tone: 'neutral' }
    case 'offered_pending_approval':
      return { label: '待你在 Orca 点击同意', tone: 'warning' }
    case 'created_missing_mcp':
      return { label: '已创建·待挂 MCP', tone: 'accent' }
    case 'ready_linked':
      return { label: '已就绪并绑定', tone: 'success' }
    case 'declined_or_failed':
      return { label: '已拒绝·可重试', tone: 'danger' }
  }
}

function formatModeBadgeZh(mode: TeamProvisioningMode): string {
  return mode === 'native_host_cli'
    ? 'Mode A：原生直连'
    : 'Mode B：安全桥接（宿主开放后自动升级）'
}

function selectTemplateDefaults(templateId: VideoTeamTemplateId): void {
  const templates = read(wizardTemplates)
  const tpl =
    templates.find((t) => t.templateId === templateId) ||
    FALLBACK_TEAM_TEMPLATES.find((t) => t.templateId === templateId) ||
    FALLBACK_TEAM_TEMPLATES[0]
  set(wizardTemplateId, tpl.templateId)
  set(wizardGroupName, tpl.defaultGroupName)
  set(
    wizardSelectedRoleKeys,
    tpl.members.map((m) => m.roleKey)
  )
  set(
    wizardMemberNames,
    Object.fromEntries(tpl.members.map((m) => [m.roleKey, m.defaultName]))
  )
  set(wizardResult, null)
  set(wizardReadyToOpenOrcaGroup, false)
}

async function loadTeamWizardData(targetTab: 'import' | 'template'): Promise<void> {
  set(wizardTab, targetTab)
  set(busyAction, `wizard-load:${targetTab}`)
  set(notice, null)
  try {
    const modeRes = await activeHostAdapter.panelMessaging
      .request<
        Record<string, unknown>,
        { mode?: TeamProvisioningMode; templates?: readonly VideoTeamTemplate[] }
      >('studio.team.detectMode', { actor: LOCKED_HOST_ACTOR })
      .catch(() => null)
    if (modeRes?.mode) {
      set(wizardMode, modeRes.mode)
    }
    if (Array.isArray(modeRes?.templates) && modeRes.templates.length > 0) {
      set(wizardTemplates, modeRes.templates)
    }

    if (targetTab === 'import') {
      const listRes = await activeHostAdapter.panelMessaging.request<
        Record<string, unknown>,
        { mode?: TeamProvisioningMode; groups?: OrcaGroupSummary[] }
      >('studio.team.listGroups', { actor: LOCKED_HOST_ACTOR })
      if (listRes?.mode) {
        set(wizardMode, listRes.mode)
      }
      const groups = Array.isArray(listRes?.groups) ? listRes.groups : []
      set(wizardGroups, groups)
      set(wizardGroupsLoaded, true)
      const currentSelected = read(wizardSelectedGroupId)
      const chosen = groups.find((g) => g.groupId === currentSelected) || groups[0]
      if (chosen) {
        set(wizardSelectedGroupId, chosen.groupId)
        const defaultLead =
          chosen.members.find((m) => m.hasVideoStudioMcp)?.botId || chosen.members[0]?.botId || ''
        set(wizardSelectedLeadBotId, defaultLead)
      } else {
        set(wizardSelectedGroupId, '')
        set(wizardSelectedLeadBotId, '')
      }
    }
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleImportSelectedGroup(): Promise<void> {
  const snap = read(cockpitState)
  const groups = read(wizardGroups)
  const selectedGroupId = read(wizardSelectedGroupId)
  const group = groups.find((g) => g.groupId === selectedGroupId)
  if (!group) {
    set(notice, {
      tone: 'warning',
      title: '尚未选择 Orca Group',
      text: '请先选择一个已有 Orca Group，或切换至「从模板创建团队」。'
    })
    return
  }

  const leadBotId = read(wizardSelectedLeadBotId) || group.members[0]?.botId || null
  const attachMissingMcp = read(wizardAttachMissingMcp)
  set(busyAction, 'wizard-import')
  set(notice, null)
  try {
    const res = await activeHostAdapter.panelMessaging.request<
      Record<string, unknown>,
      TeamProvisioningResult
    >('studio.team.importGroup', {
      groupId: group.groupId,
      groupName: group.name,
      memberBotIds: group.members.map((m) => m.botId),
      defaultResponderBotId: leadBotId,
      attachMissingMcp,
      projectPath: snap?.activeProjectPath ?? null,
      actor: LOCKED_HOST_ACTOR
    })
    set(wizardResult, res)
    set(wizardReadyToOpenOrcaGroup, true)
    set(notice, {
      tone: 'success',
      title: '团队已引入并绑定当前工程',
      text: res.messageZh || `已引入团队「${group.name}」，可前往 Orca 原生 Group 开工。`
    })
    await refreshCockpit(true)
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleProvisionFromTemplate(retryRoleKeys?: string[]): Promise<void> {
  const snap = read(cockpitState)
  const templateId = read(wizardTemplateId)
  const groupName = read(wizardGroupName).trim()
  const selectedRoleKeys = read(wizardSelectedRoleKeys)
  const memberNameOverrides = read(wizardMemberNames)
  const worktreeSelector = read(wizardWorktree).trim()
  const attachMissingMcp = read(wizardAttachMissingMcp)

  if (selectedRoleKeys.length === 0) {
    set(notice, {
      tone: 'warning',
      title: '请至少勾选 1 位角色成员',
      text: '团队成员不能为空，请至少保留 1 位角色后再发起创建（--offer）。'
    })
    return
  }

  set(busyAction, retryRoleKeys ? `wizard-retry:${retryRoleKeys.join(',')}` : 'wizard-provision')
  set(notice, null)
  try {
    const res = await activeHostAdapter.panelMessaging.request<
      Record<string, unknown>,
      TeamProvisioningResult
    >('studio.team.provisionTemplate', {
      templateId,
      ...(groupName ? { groupName } : {}),
      selectedRoleKeys,
      memberNameOverrides,
      ...(worktreeSelector ? { worktreeSelector } : {}),
      attachMissingMcp,
      ...(retryRoleKeys && retryRoleKeys.length > 0 ? { retryRoleKeys } : {}),
      projectPath: snap?.activeProjectPath ?? null,
      actor: LOCKED_HOST_ACTOR
    })
    set(wizardResult, res)
    set(wizardReadyToOpenOrcaGroup, true)
    set(notice, {
      tone: 'success',
      title: '已通过官方 --offer 发起团队创建',
      text: res.messageZh || `团队「${res.groupName}」创建提议已发送，请在 Orca 审批卡片确认。`
    })
    await refreshCockpit(true)
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleRefreshTemplateProvisioning(): Promise<void> {
  const snap = read(cockpitState)
  const templateId = read(wizardTemplateId)
  const groupName = read(wizardGroupName).trim()
  const selectedRoleKeys = read(wizardSelectedRoleKeys)
  const memberNames = read(wizardMemberNames)
  const templates = read(wizardTemplates)
  const tpl = templates.find((t) => t.templateId === templateId) || FALLBACK_TEAM_TEMPLATES[0]
  const memberRequests = tpl.members
    .filter((m) => selectedRoleKeys.includes(m.roleKey))
    .map((m) => ({
      roleKey: m.roleKey,
      requestedName: (memberNames[m.roleKey] || m.defaultName).trim() || m.defaultName,
      isDefaultLead: m.isDefaultLead
    }))

  set(busyAction, 'wizard-refresh')
  set(notice, null)
  try {
    const res = await activeHostAdapter.panelMessaging.request<
      Record<string, unknown>,
      TeamProvisioningResult
    >('studio.team.refreshProvisioning', {
      templateId,
      ...(groupName ? { groupName } : {}),
      memberRequests,
      attachMissingMcp: read(wizardAttachMissingMcp),
      projectPath: snap?.activeProjectPath ?? null,
      actor: LOCKED_HOST_ACTOR
    })
    set(wizardResult, res)
    set(wizardReadyToOpenOrcaGroup, true)
    set(notice, {
      tone: 'success',
      title: '已刷新 Orca 审批与挂载状态',
      text: res.messageZh || `已刷新团队「${res.groupName}」成员状态。`
    })
    await refreshCockpit(true)
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleCopyGuidedSetup(): Promise<void> {
  const res = read(wizardResult)
  const payload = res?.guidedGroupSetupPayload
  if (!payload) return
  let copied = false
  try {
    if (
      typeof globalThis !== 'undefined' &&
      'navigator' in globalThis &&
      (globalThis as { navigator?: { clipboard?: { writeText?: (t: string) => Promise<void> } } })
        .navigator?.clipboard?.writeText
    ) {
      await (
        globalThis as { navigator: { clipboard: { writeText: (t: string) => Promise<void> } } }
      ).navigator.clipboard.writeText(payload.starterPromptZh)
      copied = true
    }
  } catch {
    copied = false
  }
  set(notice, {
    tone: 'success',
    title: copied ? '已复制 Mode B 建群引导' : 'Mode B 建群引导已就绪',
    text: `建议群名「${payload.suggestedGroupName}」，请在 Orca 原生 Group 中拉入成员并粘贴开场指令开工。`
  })
}

function formatError(err: unknown): { tone: 'danger' | 'warning'; title: string; text: string } {
  if (err && typeof err === 'object') {
    const code = 'code' in err ? String((err as { code?: unknown }).code ?? '') : ''
    const message =
      'message' in err && typeof (err as { message?: unknown }).message === 'string'
        ? (err as { message: string }).message
        : '操作失败'
    return {
      tone: code === 'REVISION_CONFLICT' ? 'warning' : 'danger',
      title: code ? `操作受阻 (${code})` : '操作失败',
      text: message
    }
  }
  return { tone: 'danger', title: '操作失败', text: String(err) }
}

async function refreshCockpit(forceRefreshBots = false): Promise<void> {
  try {
    const snap = await activeHostAdapter.panelMessaging.request<
      Record<string, unknown>,
      PluginSidebarCockpitSnapshot
    >('studio.get_cockpit_state', {
      forceRefreshBots,
      actor: LOCKED_HOST_ACTOR
    })
    set(cockpitState, snap)
  } catch (err) {
    set(notice, formatError(err))
  }
}

function buildEditorLaunchFailureNotice(
  defaultTitle: string,
  out: {
    errorCode?: string
    activeProjectPath?: string | null
    messageZh?: string
  } | null
): { tone: 'warning' | 'danger'; title: string; text: string } {
  const code = typeof out?.errorCode === 'string' && out.errorCode.trim() ? out.errorCode.trim() : ''
  const tone: 'warning' | 'danger' =
    code === 'capability_denied' ||
    code === 'consent_required' ||
    code === 'no_workspace' ||
    code === 'unavailable'
      ? 'warning'
      : 'danger'
  const baseMessage =
    typeof out?.messageZh === 'string' && out.messageZh.trim()
      ? out.messageZh.trim()
      : '未能自动打开主多轨道编辑器，请检查权限或工作区状态后重试。'
  const savedPath =
    typeof out?.activeProjectPath === 'string' && out.activeProjectPath.trim()
      ? out.activeProjectPath.trim()
      : ''
  const text =
    savedPath && !baseMessage.includes(savedPath)
      ? `${baseMessage}（工程文件：${savedPath}）`
      : baseMessage
  return {
    tone,
    title: code ? `${defaultTitle} (${code})` : defaultTitle,
    text
  }
}

async function handleOpenEditor(): Promise<void> {
  const snap = read(cockpitState)
  set(busyAction, 'open-editor')
  set(notice, null)
  try {
    const res = await activeHostAdapter.commandInvocation.invokeHostCommand('studio.open_editor', {
      projectPath: snap?.activeProjectPath ?? null,
      actor: LOCKED_HOST_ACTOR
    })
    const out = res as {
      ok?: boolean
      editorOpen?: boolean
      errorCode?: string
      activeProjectPath?: string | null
      messageZh?: string
    } | null
    if (out?.ok === true && out?.editorOpen === true) {
      set(notice, {
        tone: 'success',
        title: '已打开多轨道编辑器',
        text:
          out.messageZh ||
          `已在主多轨道编辑器聚焦 ${out.activeProjectPath || snap?.activeProjectPath || '当前工程'}。`
      })
    } else {
      set(notice, buildEditorLaunchFailureNotice('未能打开多轨道编辑器', out))
    }
    await refreshCockpit(false)
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleCreateProject(): Promise<void> {
  set(busyAction, 'create-project')
  set(notice, null)
  try {
    const res = await activeHostAdapter.panelMessaging.request<
      Record<string, unknown>,
      {
        ok?: boolean
        editorOpen?: boolean
        errorCode?: string
        activeProjectPath?: string | null
        messageZh?: string
      }
    >('studio.create_project', {
      actor: LOCKED_HOST_ACTOR
    })
    if (res?.ok === true && res?.editorOpen === true) {
      set(notice, {
        tone: 'success',
        title: '已新建工程',
        text: res.messageZh || `已创建 ${res.activeProjectPath || '新工程'} 并在主多轨道编辑器中打开。`
      })
    } else {
      set(notice, buildEditorLaunchFailureNotice('未能自动打开新建工程', res ?? null))
    }
    await refreshCockpit(false)
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handlePermissionModeChange(value: string): Promise<void> {
  if (value !== 'ask_before_generating' && value !== 'auto_within_budget') return
  set(busyAction, 'policy')
  set(notice, null)
  try {
    await activeHostAdapter.panelMessaging.request('studio.update_policy_config', {
      permissionMode: value,
      actor: LOCKED_HOST_ACTOR
    })
    set(notice, {
      tone: 'success',
      title: '权限模式已更新',
      text:
        value === 'auto_within_budget'
          ? '已切换为「额度内自动执行」（超出单步/会话/周期上限仍触发 Needs Me 审批）。'
          : '已切换为「每次生成前询问（Ask）」。'
    })
    await refreshCockpit(false)
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleCostTierChange(tierId: string): Promise<void> {
  const preset = COST_TIER_PRESETS.find((p) => p.id === tierId)
  if (!preset) return
  set(busyAction, 'cost-cap')
  set(notice, null)
  try {
    await activeHostAdapter.panelMessaging.request('studio.update_policy_config', {
      singleStepCapUsd: preset.singleStepCapUsd,
      sessionCapUsd: preset.sessionCapUsd,
      cycleCapUsd: preset.cycleCapUsd,
      actor: LOCKED_HOST_ACTOR
    })
    set(notice, {
      tone: 'success',
      title: '三层费用上限已更新',
      text: `单步 $${preset.singleStepCapUsd.toFixed(2)} · 会话 $${preset.sessionCapUsd.toFixed(2)} · 周期 $${preset.cycleCapUsd.toFixed(2)}。`
    })
    await refreshCockpit(false)
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleToggleAuthorizeBot(bot: StudioBotSignalRecord): Promise<void> {
  const snap = read(cockpitState)
  const isBound = bot.linkState === 'linked_ready' || bot.signals.explicitProjectBinding
  const action: 'bind' | 'unbind' = isBound ? 'unbind' : 'bind'
  set(busyAction, `auth:${bot.botId}`)
  set(notice, null)
  try {
    const res = await activeHostAdapter.panelMessaging.request<
      Record<string, unknown>,
      { messageZh?: string }
    >('studio.authorize_studio_bot', {
      botId: bot.botId,
      displayName: bot.displayName,
      projectPath: snap?.activeProjectPath ?? null,
      action,
      actor: LOCKED_HOST_ACTOR
    })
    set(notice, {
      tone: 'success',
      title: action === 'bind' ? 'Bot 已授权联动' : 'Bot 已解除联动',
      text: res?.messageZh || `已更新「${bot.displayName}」的工程联动状态。`
    })
    await refreshCockpit(true)
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleSetDefaultLead(bot: StudioBotSignalRecord): Promise<void> {
  set(busyAction, `lead:${bot.botId}`)
  set(notice, null)
  try {
    await activeHostAdapter.panelMessaging.request('studio.update_policy_config', {
      defaultResponderBotId: bot.botId,
      actor: LOCKED_HOST_ACTOR
    })
    set(notice, {
      tone: 'success',
      title: '默认负责人已更新',
      text: `已指定「${bot.displayName}」为当前工程默认负责人（★ Default Lead）。`
    })
    await refreshCockpit(true)
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleProposeNewBot(): Promise<void> {
  set(busyAction, 'propose-bot')
  set(notice, null)
  try {
    const res = await activeHostAdapter.panelMessaging.request<
      Record<string, unknown>,
      { offerCommandPreview?: string; messageZh?: string }
    >('studio.propose_new_studio_bot', {
      name: 'video-director',
      purpose: 'Orca Video Studio 多轨道视频分镜与精剪协同',
      actor: LOCKED_HOST_ACTOR
    })
    set(notice, {
      tone: 'neutral',
      title: '已发起专属 Bot 创建提案（--offer）',
      text:
        res?.messageZh ||
        `请在 Orca 审批弹窗中确认创建：${res?.offerCommandPreview || 'orca bot create --offer'}`
    })
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleJumpToProposal(proposal: SidebarProposalSummary): Promise<void> {
  set(busyAction, `focus:${proposal.proposalId}`)
  set(notice, null)
  try {
    const res = await activeHostAdapter.panelMessaging.request<
      Record<string, unknown>,
      {
        ok?: boolean
        editorOpen?: boolean
        openedSplitCompare?: boolean
        errorCode?: string
        activeProjectPath?: string | null
        messageZh?: string
      }
    >('studio.focus_editor_proposal', {
      proposalId: proposal.proposalId,
      targetAnchor: proposal.targetAnchor || 'zone:split_compare',
      actor: LOCKED_HOST_ACTOR
    })
    if (res?.ok === true && res?.openedSplitCompare === true && res?.editorOpen !== false) {
      set(notice, {
        tone: 'success',
        title: '已跳转至编辑器分屏对比',
        text: res.messageZh || `已在主多轨道编辑器中聚焦「${proposal.titleZh}」。`
      })
    } else {
      set(notice, buildEditorLaunchFailureNotice('未能跳转至多轨道编辑器', res ?? null))
    }
    await refreshCockpit(false)
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

function resolveCurrentCostTierId(snap: PluginSidebarCockpitSnapshot): string {
  const stepCap = snap.costCaps?.singleStepCapUsd ?? snap.defaultCostCapUsd
  if (stepCap <= 1.25) return 'conservative'
  if (stepCap >= 4.0) return 'pro'
  return 'standard'
}

export function setup(ctx: PanelContext): void {
  ctx.subscriptions.push(
    plugin.on('studio.stateChanged', () => {
      void refreshCockpit(false)
    })
  )
  void refreshCockpit(false)
}

export default function Panel() {
  const snap = read(cockpitState)
  const unrelatedExpanded = read(showUnrelatedBots)
  const busy = read(busyAction)
  const currentNotice = read(notice)
  const activeWizardTab = read(wizardTab)
  const currentWizardMode = read(wizardMode)
  const templates = read(wizardTemplates)
  const discoveredGroups = read(wizardGroups)
  const groupsLoaded = read(wizardGroupsLoaded)
  const selectedGroupId = read(wizardSelectedGroupId)
  const selectedLeadBotId = read(wizardSelectedLeadBotId)
  const attachMissingMcp = read(wizardAttachMissingMcp)
  const selectedTemplateId = read(wizardTemplateId)
  const currentWizardGroupName = read(wizardGroupName)
  const currentWizardWorktree = read(wizardWorktree)
  const selectedRoleKeys = read(wizardSelectedRoleKeys)
  const memberNamesMap = read(wizardMemberNames)
  const currentWizardResult = read(wizardResult)
  const readyToOpenOrcaGroup = read(wizardReadyToOpenOrcaGroup)

  if (!snap) {
    return (
      <Stack gap="md">
        <Heading level={2}>Orca Video Studio</Heading>
        <Spinner label="正在加载协同配置与工程状态..." />
      </Stack>
    )
  }

  const bots = Array.isArray(snap.discoveredBots) ? snap.discoveredBots : []
  const linkedBots = bots.filter((b) => b.linkState === 'linked_ready')
  const capableBots = bots.filter(
    (b) => b.linkState === 'capable_unbound' || b.linkState === 'needs_mcp_setup'
  )
  const offlineBuiltins = bots.filter((b) => b.linkState === 'offline_builtin')
  const unrelatedBots = bots.filter((b) => b.linkState === 'unrelated_hidden')
  const unrelatedCount =
    typeof snap.unrelatedHiddenCount === 'number' ? snap.unrelatedHiddenCount : unrelatedBots.length

  const mcpReady = snap.mcpServerStatus === 'running'
  const singleStepCap = snap.costCaps?.singleStepCapUsd ?? snap.defaultCostCapUsd
  const sessionCap = snap.costCaps?.sessionCapUsd ?? Math.round(singleStepCap * 5 * 100) / 100
  const cycleCap = snap.costCaps?.cycleCapUsd ?? Math.round(singleStepCap * 15 * 100) / 100
  const proposals = Array.isArray(snap.recentProposals) ? snap.recentProposals : []
  const activeGroup =
    discoveredGroups.find((g) => g.groupId === selectedGroupId) || discoveredGroups[0] || null
  const activeTemplate =
    templates.find((t) => t.templateId === selectedTemplateId) || FALLBACK_TEAM_TEMPLATES[0]

  return (
    <Stack gap="md">
      {/* Header */}
      <Stack gap="xs">
        <Row justify="between" align="center" wrap>
          <Heading level={2}>Orca Video Studio</Heading>
          <Badge key="badge-mcp-status" tone={mcpReady ? 'success' : 'warning'}>
            {mcpReady ? '● MCP Ready' : `MCP ${snap.mcpServerStatus}`}
          </Badge>
        </Row>
        <Text size="xs" muted>
          纯配置与状态看板 — 群聊指令请在 Orca Group 发送，精剪与分屏对比在主多轨道编辑器完成。
        </Text>
      </Stack>

      {currentNotice ? (
        <Callout key="cockpit-notice" tone={currentNotice.tone} title={currentNotice.title}>
          <Text size="xs">{currentNotice.text}</Text>
        </Callout>
      ) : null}

      {/* Section 1: Active Project Entry */}
      <Card
        title="活跃工程入口（Active Project）"
        description="打开或新建 .ovs.json 工程，并自动写入 active-session.json 供 Orca Bots 零复制联动。"
      >
        <Stack gap="sm">
          <KeyValue
            label="当前工程"
            items={[
              { label: '工程路径', value: snap.activeProjectPath || '尚未打开工程', code: true },
              { label: '修订版本', value: `rev ${snap.revision ?? 1}`, tone: 'accent' },
              {
                label: '编辑器状态',
                value: snap.editorOpen ? '主编辑器已打开' : '待打开',
                tone: snap.editorOpen ? 'success' : 'neutral'
              }
            ]}
          />
          <Row gap="xs" wrap>
            <Button
              key="btn-open-editor"
              variant="solid"
              tone="accent"
              size="sm"
              icon="layers"
              disabled={busy !== null}
              onPress={handleOpenEditor}
            >
              打开多轨道编辑器
            </Button>
            <Button
              key="btn-create-project"
              variant="outline"
              size="sm"
              icon="add"
              disabled={busy !== null}
              onPress={handleCreateProject}
            >
              新建工程
            </Button>
          </Row>
        </Stack>
      </Card>

      {/* Section 2: Orca Group, 3-Signal Studio Bots & Policy Config */}
      <Card
        title="Orca Group、3 信号可联动 Bots 与策略配置"
        description={snap.linkedGroupLabel || '仅展示具备视频能力的 Bots；权限与费用上限实时生效。'}
      >
        <Stack gap="sm">
          <Select
            key="select-permission-mode"
            label="执行权限模式（Ask / Auto）"
            value={snap.defaultPermissionMode}
            options={[
              { value: 'ask_before_generating', label: 'Ask — 每次生成前确认（推荐）' },
              { value: 'auto_within_budget', label: 'Auto — 额度内自动执行' }
            ]}
            disabled={busy !== null}
            onChange={(value) => void handlePermissionModeChange(value)}
          />

          <Select
            key="select-cost-tier"
            label="三层费用上限配置（单步 / 会话 / 周期）"
            value={resolveCurrentCostTierId(snap)}
            options={COST_TIER_PRESETS.map((p) => ({ value: p.id, label: p.label }))}
            disabled={busy !== null}
            onChange={(value) => void handleCostTierChange(value)}
          />

          <KeyValue
            label="当前费用护栏"
            items={[
              { label: '单步上限', value: `$${singleStepCap.toFixed(2)}` },
              { label: '会话上限', value: `$${sessionCap.toFixed(2)}` },
              { label: '周期上限', value: `$${cycleCap.toFixed(2)}` }
            ]}
          />

          <Separator />

          {/* OVS-25: Pure Config + Display Team Provisioning Wizard Triggers (strictly inside Section 2) */}
          <Stack gap="xs">
            <Row justify="between" align="center" wrap>
              <Text size="xs" weight="semibold">
                视频创作团队编排向导（纯配置）
              </Text>
              {activeWizardTab !== 'closed' ? (
                <Button
                  key="btn-close-team-wizard"
                  variant="ghost"
                  size="xs"
                  icon="close"
                  onPress={() => set(wizardTab, 'closed')}
                >
                  收起向导
                </Button>
              ) : null}
            </Row>
            <Row gap="xs" wrap>
              <Button
                key="btn-open-wizard-import"
                variant={activeWizardTab === 'import' ? 'solid' : 'outline'}
                tone="accent"
                size="xs"
                icon="link"
                disabled={busy !== null}
                onPress={() => void loadTeamWizardData('import')}
              >
                引入已有 Orca Group
              </Button>
              <Button
                key="btn-open-wizard-template"
                variant={activeWizardTab === 'template' ? 'solid' : 'outline'}
                tone="accent"
                size="xs"
                icon="bot"
                disabled={busy !== null}
                onPress={() => void loadTeamWizardData('template')}
              >
                从模板创建团队
              </Button>
            </Row>

            {activeWizardTab !== 'closed' ? (
              <Box padding="sm" gap="sm" border="accent" radius="md" background="muted">
                <Row justify="between" align="center" wrap>
                  <Badge
                    key="badge-wizard-mode"
                    tone={currentWizardMode === 'native_host_cli' ? 'success' : 'accent'}
                  >
                    {formatModeBadgeZh(currentWizardMode)}
                  </Badge>
                  <Text size="xs" muted>
                    纯配置向导 · 群聊请前往 Orca 原生 Group
                  </Text>
                </Row>

                {activeWizardTab === 'import' ? (
                  <Stack gap="xs">
                    <Row justify="between" align="center" wrap>
                      <Text size="xs" weight="semibold">
                        流程 1：引入已有 Orca Group
                      </Text>
                      <Button
                        key="btn-refresh-wizard-groups"
                        variant="ghost"
                        size="xs"
                        icon="refresh"
                        disabled={busy !== null}
                        onPress={() => void loadTeamWizardData('import')}
                      >
                        刷新群列表
                      </Button>
                    </Row>

                    {!groupsLoaded ? (
                      <Spinner label="正在读取 Orca 真实协作团队..." />
                    ) : discoveredGroups.length === 0 ? (
                      <Box padding="sm" gap="xs" border={true} radius="sm" background="card">
                        <Text size="xs" muted>
                          暂未发现可引入的 Orca Group 或真实 Bots，建议直接从 3 套标准模板一键组建团队。
                        </Text>
                        <Button
                          key="btn-switch-to-template-tab"
                          variant="outline"
                          tone="accent"
                          size="xs"
                          onPress={() => void loadTeamWizardData('template')}
                        >
                          改用「从模板创建团队」
                        </Button>
                      </Box>
                    ) : (
                      <Stack gap="xs">
                        <Select
                          key="select-wizard-group"
                          label="选择已有 Orca Group / 编队"
                          value={activeGroup?.groupId || ''}
                          options={discoveredGroups.map((g) => ({
                            value: g.groupId,
                            label: `${g.name}（${g.members.length} 位）`
                          }))}
                          disabled={busy !== null}
                          onChange={(value) => {
                            set(wizardSelectedGroupId, value)
                            const nextGrp = discoveredGroups.find((g) => g.groupId === value)
                            if (nextGrp) {
                              const lead =
                                nextGrp.members.find((m) => m.hasVideoStudioMcp)?.botId ||
                                nextGrp.members[0]?.botId ||
                                ''
                              set(wizardSelectedLeadBotId, lead)
                            }
                          }}
                        />

                        {activeGroup ? (
                          <Stack gap="xs">
                            <Text size="xs" weight="semibold">
                              {`成员 3 信号就绪预览（${activeGroup.members.length} 位）`}
                            </Text>
                            {activeGroup.members.map((member) => (
                              <Box
                                key={`wizard-member-${member.botId}`}
                                padding="xs"
                                gap="xs"
                                border={true}
                                radius="sm"
                                background="card"
                              >
                                <Row justify="between" align="center" wrap>
                                  <Text size="xs" weight="medium">
                                    {`${member.displayName} · ${member.agent}`}
                                  </Text>
                                  <Badge tone={member.hasVideoStudioMcp ? 'success' : 'warning'}>
                                    {member.hasVideoStudioMcp ? 'MCP 就绪' : '待挂 MCP'}
                                  </Badge>
                                </Row>
                                <Text size="xs" muted>
                                  {member.specialtySummary}
                                </Text>
                              </Box>
                            ))}

                            <Select
                              key="select-wizard-default-lead"
                              label="指定默认负责人（★ Default Lead）"
                              value={selectedLeadBotId || activeGroup.members[0]?.botId || ''}
                              options={activeGroup.members.map((m) => ({
                                value: m.botId,
                                label: m.displayName
                              }))}
                              disabled={busy !== null}
                              onChange={(value) => set(wizardSelectedLeadBotId, value)}
                            />

                            <Checkbox
                              key="checkbox-attach-mcp"
                              label="自动为缺失成员挂载 video-studio MCP"
                              description="仅通过官方 orca bot tools add 命令安全挂载"
                              checked={attachMissingMcp}
                              disabled={busy !== null}
                              onChange={(checked) => set(wizardAttachMissingMcp, checked)}
                            />

                            <Button
                              key="btn-confirm-import-group"
                              variant="solid"
                              tone="accent"
                              size="sm"
                              icon="check"
                              disabled={busy !== null}
                              onPress={() => void handleImportSelectedGroup()}
                            >
                              一键引入并绑定当前工程
                            </Button>
                          </Stack>
                        ) : null}
                      </Stack>
                    )}
                  </Stack>
                ) : (
                  <Stack gap="xs">
                    <Text size="xs" weight="semibold">
                      流程 2：从模板创建视频团队（官方 --offer 审批）
                    </Text>

                    <Select
                      key="select-wizard-template"
                      label="选择视频团队模板（3 套预设）"
                      value={activeTemplate.templateId}
                      options={templates.map((t) => ({
                        value: t.templateId,
                        label: `${t.titleZh}（${t.members.length} 人）`
                      }))}
                      disabled={busy !== null}
                      onChange={(value) =>
                        selectTemplateDefaults(value as VideoTeamTemplateId)
                      }
                    />

                    <Text size="xs" muted>
                      {`${activeTemplate.summaryZh} 推荐预算上限：单步 $${activeTemplate.recommendedBudgetCapUsd.perTask.toFixed(2)} / 工程 $${activeTemplate.recommendedBudgetCapUsd.project.toFixed(2)}。`}
                    </Text>

                    <Input
                      key="input-wizard-group-name"
                      label="团队 / 群名称（配置）"
                      value={currentWizardGroupName}
                      placeholder="例如：新品广告 4 人成片组"
                      maxLength={128}
                      disabled={busy !== null}
                      onChange={(val) => set(wizardGroupName, val)}
                    />

                    <Input
                      key="input-wizard-worktree"
                      label="绑定 Worktree（可选配置）"
                      value={currentWizardWorktree}
                      placeholder="留空默认当前工作区，如 feature-launch"
                      maxLength={200}
                      disabled={busy !== null}
                      onChange={(val) => set(wizardWorktree, val)}
                    />

                    <Stack gap="xs">
                      <Text size="xs" weight="semibold">
                        成员角色子集与名称配置
                      </Text>
                      {activeTemplate.members.map((member) => {
                        const checked = selectedRoleKeys.includes(member.roleKey)
                        const customName = memberNamesMap[member.roleKey] ?? member.defaultName
                        return (
                          <Box
                            key={`tpl-role-${member.roleKey}`}
                            padding="xs"
                            gap="xs"
                            border={member.isDefaultLead ? 'accent' : true}
                            radius="sm"
                            background="card"
                          >
                            <Checkbox
                              key={`check-role-${member.roleKey}`}
                              label={
                                member.isDefaultLead
                                  ? `★ ${member.defaultName}（默认负责人）`
                                  : member.defaultName
                              }
                              description={member.purposeOneLine}
                              checked={checked}
                              disabled={busy !== null}
                              onChange={(isChecked) => {
                                const prev = read(wizardSelectedRoleKeys)
                                const next = isChecked
                                  ? Array.from(new Set([...prev, member.roleKey]))
                                  : prev.filter((k) => k !== member.roleKey)
                                set(wizardSelectedRoleKeys, next)
                              }}
                            />
                            {checked ? (
                              <Input
                                key={`name-role-${member.roleKey}`}
                                label={`成员显示名（${member.defaultName}）`}
                                value={customName}
                                maxLength={128}
                                disabled={busy !== null}
                                onChange={(val) => {
                                  const prev = read(wizardMemberNames)
                                  set(wizardMemberNames, { ...prev, [member.roleKey]: val })
                                }}
                              />
                            ) : null}
                          </Box>
                        )
                      })}
                    </Stack>

                    <Row gap="xs" wrap>
                      <Button
                        key="btn-provision-template"
                        variant="solid"
                        tone="accent"
                        size="sm"
                        icon="rocket"
                        disabled={busy !== null}
                        onPress={() => void handleProvisionFromTemplate()}
                      >
                        开始在 Orca 发起创建（--offer）
                      </Button>
                      <Button
                        key="btn-refresh-provisioning"
                        variant="outline"
                        size="sm"
                        icon="refresh"
                        disabled={busy !== null}
                        onPress={() => void handleRefreshTemplateProvisioning()}
                      >
                        刷新审批状态
                      </Button>
                    </Row>
                  </Stack>
                )}

                {currentWizardResult ? (
                  <Stack gap="xs">
                    <Separator />
                    <Text size="xs" weight="semibold">
                      成员编排与审批状态
                    </Text>
                    {currentWizardResult.memberStatuses.map((status) => {
                      const badgeMeta = formatOfferStateZh(status.state)
                      return (
                        <Box
                          key={`status-${status.roleKey}`}
                          padding="xs"
                          gap="xs"
                          border={true}
                          radius="sm"
                          background="card"
                        >
                          <Row justify="between" align="center" wrap>
                            <Text size="xs" weight="medium">
                              {status.isDefaultLead ? `★ ${status.displayName}` : status.displayName}
                            </Text>
                            <Badge tone={badgeMeta.tone}>{badgeMeta.label}</Badge>
                          </Row>
                          {status.errorMessageZh ? (
                            <Text size="xs" tone="danger">
                              {status.errorMessageZh}
                            </Text>
                          ) : null}
                          {status.state === 'declined_or_failed' && status.retryable !== false ? (
                            <Button
                              key={`btn-retry-${status.roleKey}`}
                              variant="outline"
                              tone="warning"
                              size="xs"
                              icon="refresh"
                              disabled={busy !== null}
                              onPress={() => void handleProvisionFromTemplate([status.roleKey])}
                            >
                              重试该成员
                            </Button>
                          ) : null}
                        </Box>
                      )
                    })}

                    {currentWizardResult.guidedGroupSetupPayload ? (
                      <Box padding="xs" gap="xs" border={true} radius="sm" background="card">
                        <Row justify="between" align="center" wrap>
                          <Text size="xs" weight="semibold">
                            Mode B 建群引导（无 SQLite 直写）
                          </Text>
                          <Button
                            key="btn-copy-guided-setup"
                            variant="outline"
                            size="xs"
                            icon="copy"
                            onPress={() => void handleCopyGuidedSetup()}
                          >
                            复制建群引导
                          </Button>
                        </Row>
                        <Code block>
                          {currentWizardResult.guidedGroupSetupPayload.starterPromptZh}
                        </Code>
                      </Box>
                    ) : null}

                    {readyToOpenOrcaGroup ? (
                      <Callout
                        key="callout-go-orca-group"
                        tone="success"
                        title="前往 Orca 原生 Group 开工"
                      >
                        <Text size="xs">
                          {`团队「${currentWizardResult.groupName}」配置已同步至当前工程，请直接前往 Orca 原生 Group 向默认负责人下达创作指令。`}
                        </Text>
                      </Callout>
                    ) : null}
                  </Stack>
                ) : null}
              </Box>
            ) : null}
          </Stack>

          <Separator />

          {/* Linked Ready Bots */}
          <Stack gap="xs">
            <Row justify="between" align="center">
              <Text size="xs" weight="semibold">
                {`已联动就绪（${linkedBots.length}）`}
              </Text>
              <Button
                key="btn-refresh-bots"
                variant="ghost"
                size="xs"
                icon="refresh"
                disabled={busy !== null}
                onPress={() => void refreshCockpit(true)}
              >
                刷新发现
              </Button>
            </Row>

            {linkedBots.length === 0 ? (
              <Text size="xs" muted>
                {offlineBuiltins.length > 0
                  ? `离线模式：内置 ${offlineBuiltins.length} 个本地视角（0-MCP，无伪造在线绿点）。`
                  : '尚未绑定真实 Orca Bot，可在下方一键授权。'}
              </Text>
            ) : (
              linkedBots.map((bot) => (
                <Box
                  key={`bot-linked-${bot.botId}`}
                  padding="sm"
                  gap="xs"
                  border={bot.isDefaultLead ? 'accent' : true}
                  radius="md"
                  background="card"
                >
                  <Row justify="between" align="center" wrap>
                    <Row gap="xs" align="center">
                      <Badge tone={bot.paused ? 'warning' : 'success'}>
                        {bot.paused ? '已暂停' : '已联动'}
                      </Badge>
                      <Text size="xs" weight="semibold">
                        {bot.isDefaultLead ? `★ ${bot.displayName}` : bot.displayName}
                      </Text>
                    </Row>
                    <Row gap="xs">
                      <Button
                        key={`lead-${bot.botId}`}
                        variant={bot.isDefaultLead ? 'solid' : 'ghost'}
                        tone={bot.isDefaultLead ? 'accent' : 'neutral'}
                        size="xs"
                        icon="star"
                        disabled={busy !== null || bot.isDefaultLead}
                        onPress={() => void handleSetDefaultLead(bot)}
                      >
                        {bot.isDefaultLead ? '默认负责人' : '设为主负责'}
                      </Button>
                      <Button
                        key={`auth-${bot.botId}`}
                        variant="outline"
                        size="xs"
                        disabled={busy !== null}
                        onPress={() => void handleToggleAuthorizeBot(bot)}
                      >
                        解除绑定
                      </Button>
                    </Row>
                  </Row>
                  <Text size="xs" muted>
                    {bot.specialtySummary}
                  </Text>
                </Box>
              ))
            )}
          </Stack>

          {/* Capable Unbound / Needs MCP Setup Bots */}
          {capableBots.length > 0 ? (
            <Stack gap="xs">
              <Text size="xs" weight="semibold">
                {`可联动待授权（${capableBots.length}）`}
              </Text>
              {capableBots.map((bot) => (
                <Box
                  key={`bot-capable-${bot.botId}`}
                  padding="sm"
                  gap="xs"
                  border={true}
                  radius="sm"
                  background="muted"
                >
                  <Row justify="between" align="center" wrap>
                    <Row gap="xs" align="center">
                      <Badge tone="neutral">
                        {bot.linkState === 'needs_mcp_setup' ? '待接 MCP' : '可联动'}
                      </Badge>
                      <Text size="xs" weight="medium">
                        {bot.displayName}
                      </Text>
                    </Row>
                    <Button
                      key={`auth-${bot.botId}`}
                      variant="outline"
                      tone="accent"
                      size="xs"
                      disabled={busy !== null}
                      onPress={() => void handleToggleAuthorizeBot(bot)}
                    >
                      一键授权绑定
                    </Button>
                  </Row>
                  <Text size="xs" muted>
                    {bot.specialtySummary}
                  </Text>
                </Box>
              ))}
            </Stack>
          ) : null}

          {/* Default-collapsed Unrelated Hidden Bots */}
          <Row justify="between" align="center" wrap>
            <Button
              key="btn-toggle-unrelated"
              variant="ghost"
              size="xs"
              icon={unrelatedExpanded ? 'collapse' : 'expand'}
              onPress={() => set(showUnrelatedBots, !unrelatedExpanded)}
            >
              {`${unrelatedExpanded ? '收起' : '展开'}无关 Bots（已折叠 ${unrelatedCount}）`}
            </Button>
            <Button
              key="btn-propose-new-bot"
              variant="outline"
              size="xs"
              icon="bot"
              disabled={busy !== null}
              onPress={handleProposeNewBot}
            >
              提议新建专属 Bot
            </Button>
          </Row>

          {unrelatedExpanded && unrelatedBots.length > 0 ? (
            <Stack gap="xs">
              {unrelatedBots.map((bot) => (
                <Row key={`bot-unrelated-${bot.botId}`} justify="between" align="center" wrap>
                  <Text size="xs" muted>
                    {`${bot.displayName}（无视频工具信号）`}
                  </Text>
                  <Button
                    key={`auth-${bot.botId}`}
                    variant="ghost"
                    size="xs"
                    disabled={busy !== null}
                    onPress={() => void handleToggleAuthorizeBot(bot)}
                  >
                    仍要授权
                  </Button>
                </Row>
              ))}
            </Stack>
          ) : null}
        </Stack>
      </Card>

      {/* Section 3: Recent Proposals from Orca Group (Display Only — Zero Chat Input) */}
      <Card
        title="来自 Orca Group 的最近提案摘要"
        description="只读展示待采纳提案与 Needs Me 确认项，点击直接跳转主多轨道编辑器分屏对比。"
      >
        {proposals.length === 0 ? (
          <EmptyState
            title="暂无待处理提案"
            description="在 Orca Group 向已联动 Bot 下达剪辑/调色指令后，提案摘要将自动出现在此处。"
            icon="bell"
          />
        ) : (
          <Stack gap="xs">
            {proposals.map((item) => (
              <Box
                key={`proposal-${item.proposalId}`}
                padding="sm"
                gap="xs"
                border={item.kind === 'needs_me' ? 'warning' : true}
                radius="md"
                background="card"
              >
                <Row justify="between" align="center" wrap>
                  <Row gap="xs" align="center">
                    <Badge tone={item.kind === 'needs_me' ? 'warning' : 'accent'}>
                      {formatProposalStatusZh(item.status, item.kind)}
                    </Badge>
                    <Text size="xs" weight="semibold">
                      {formatBotAuthorNameZh(item.authorBotName)}
                    </Text>
                  </Row>
                  <Text size="xs" muted>
                    {formatTargetAnchorZh(item.targetAnchor || 'zone:split_compare')}
                  </Text>
                </Row>
                <Text size="xs">{item.titleZh}</Text>
                <Row justify="end">
                  <Button
                    key={`focus-${item.proposalId}`}
                    variant="outline"
                    tone="accent"
                    size="xs"
                    icon="next"
                    disabled={busy !== null}
                    onPress={() => void handleJumpToProposal(item)}
                  >
                    在编辑器中查看 / 分屏对比
                  </Button>
                </Row>
              </Box>
            ))}
          </Stack>
        )}
      </Card>
    </Stack>
  )
}
