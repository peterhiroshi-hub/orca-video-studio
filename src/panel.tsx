// Orca Video Studio sidebar cockpit (`ui: "components"`, `Standard PRD v1.4` §4.8, TC-33, Item #682).
// Pure 「Config + Display Layer」:
// 1. Active Project Entry (current `.ovs.json` path + 1-click Open Multi-Track Editor / Create Project)
// 2. Orca Group, VideoStudio Bots (with host badge) & Policy Config (MCP Ready pill, Ask/Auto + 3-tier cost caps,
//    linked / capable / default-collapsed unrelated bots, authorize toggle, Default Lead selector,
//    minimalist 0-jargon Team Setup & honest single-bot handoff)
// 3. Recent Proposals from Orca Group (Display Only — 1-click Jump to Editor / Split Compare)
//
// Strictly ZERO legacy generation forms (`Hero Reveal`, `Select Models`, `Grade`, `Shot Prompt`),
// ZERO embedded Bot chat room (`<Textarea>`), ZERO direct host runtime globals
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
  OrcaBotServerInfo,
  OrcaGroupMemberSummary,
  OrcaGroupSummary,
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
  hostLabel?: string
  isRemoteHost?: boolean
  server?: OrcaBotServerInfo
}

export type SidebarProposalSummary = {
  proposalId: string
  titleZh: string
  authorBotName: string
  targetAnchor?: string
  status: 'pending' | 'applied' | 'rejected' | 'rolled_back'
  kind?:
    | 'timeline'
    | 'patch'
    | 'needs_me'
    | 'transition'
    | 'motion_graphic'
    | 'ae_template'
    | 'motion_3d'
    | 'programmatic_motion'
    | 'math_explainer'
    | 'rendered_clip'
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

const TEAM_HANDOFF_GUIDE_ZH =
  '已复制！请粘贴发送给左侧任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡'
const CLIPBOARD_COPY_FAILED_ZH = '自动复制失败，请展开下方指令手动复制'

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
  set(singleBotPromptText, null)
  set(showSingleBotPrompt, false)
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
        doesSummary: '默认负责人协调分工并汇总提案。<!-- ovs-capable -->',
        reportsSummary: '向创作者汇报分镜进度、预估费用与待确认事项。',
        requiredSkills: ['ovs-storyboard', 'ovs-pacing'],
        recommendedAgent: 'claude'
      },
      {
        roleKey: 'storyboard-visual',
        defaultName: '分镜与视觉生成师',
        isDefaultLead: false,
        purposeOneLine: '负责分镜脚本、多模型镜头选模与高一致性主画面视觉生成。',
        doesSummary: '执行镜头选模与参考帧锁定。<!-- ovs-capable -->',
        reportsSummary: '提交多候选画面与一致性锁定摘要。',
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
  tone: 'accent' | 'success' | 'danger' | 'warning' | 'neutral'
  title: string
  text: string
} | null>(null)

// Item #682 & Item #701 Minimalist Sidebar Section 2 Team Setup state
const wizardTab = atom<'closed' | 'import' | 'template'>('closed')
const wizardImportMode = atom<'orca-group' | 'custom-bots'>('orca-group')
const wizardHostFilter = atom<'all' | 'local'>('all')
const wizardTemplates = atom<readonly VideoTeamTemplate[]>(FALLBACK_TEAM_TEMPLATES)
const wizardGroups = atom<OrcaGroupSummary[]>([])
const wizardAvailableBots = atom<OrcaGroupMemberSummary[]>([])
const wizardGroupsLoaded = atom<boolean>(false)
const wizardSelectedGroupId = atom<string>('')
const wizardCheckedBotIds = atom<string[]>([])
const wizardSelectedLeadBotId = atom<string>('')
const wizardShowOtherGroups = atom<boolean>(false)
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
const showCustomMemberNames = atom<boolean>(false)
const showTeamPromptDisclosure = atom<boolean>(false)
const wizardTeamCopyFailed = atom<boolean>(false)
const wizardResult = atom<TeamProvisioningResult | null>(null)
const wizardBoundConfirmed = atom<boolean>(false)
const singleBotPromptText = atom<string | null>(null)
const showSingleBotPrompt = atom<boolean>(false)

function resetWizardState(): void {
  const firstTpl = FALLBACK_TEAM_TEMPLATES[0]
  set(wizardTab, 'closed')
  set(wizardImportMode, 'orca-group')
  set(wizardHostFilter, 'all')
  set(wizardTemplates, FALLBACK_TEAM_TEMPLATES)
  set(wizardGroups, [])
  set(wizardAvailableBots, [])
  set(wizardGroupsLoaded, false)
  set(wizardSelectedGroupId, '')
  set(wizardCheckedBotIds, [])
  set(wizardSelectedLeadBotId, '')
  set(wizardShowOtherGroups, false)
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
  set(showCustomMemberNames, false)
  set(showTeamPromptDisclosure, false)
  set(wizardTeamCopyFailed, false)
  set(wizardResult, null)
  set(wizardBoundConfirmed, false)
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof text !== 'string' || text.length === 0) {
    return false
  }
  try {
    const res = await activeHostAdapter.panelMessaging.request<
      { text: string },
      { ok?: boolean; error?: string } | null
    >('studio.clipboard.writeText', { text })
    if (res && typeof res === 'object' && 'ok' in res) {
      return Boolean(res.ok)
    }
  } catch {
    // Fall back to navigator.clipboard ONLY if the worker RPC is unavailable
  }
  try {
    if (
      typeof globalThis !== 'undefined' &&
      'navigator' in globalThis &&
      (globalThis as { navigator?: { clipboard?: { writeText?: (t: string) => Promise<void> } } })
        .navigator?.clipboard?.writeText
    ) {
      await (
        globalThis as { navigator: { clipboard: { writeText: (t: string) => Promise<void> } } }
      ).navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Ignore clipboard unavailability in sandboxed/headless environments
  }
  return false
}

function isMemberVideoStudioCapable(member: OrcaGroupMemberSummary): boolean {
  return (
    member.hasVideoStudioMcp ||
    (Array.isArray(member.installedOvsSkills) && member.installedOvsSkills.length > 0) ||
    Boolean(member.soulCapabilityTag) ||
    member.linkState === 'linked_ready' ||
    member.linkState === 'capable_unbound' ||
    member.linkState === 'needs_mcp_setup'
  )
}

function mapCockpitBotToMember(bot: StudioBotSignalRecord): OrcaGroupMemberSummary {
  return {
    botId: bot.botId,
    displayName: bot.displayName,
    agent: bot.agent,
    specialtySummary: bot.specialtySummary,
    hasVideoStudioMcp: Boolean(bot.signals?.hasVideoStudioMcp),
    installedOvsSkills: Array.isArray(bot.signals?.installedOvsSkills)
      ? [...bot.signals.installedOvsSkills]
      : [],
    soulCapabilityTag: Boolean(bot.signals?.soulCapabilityTag),
    paused: Boolean(bot.paused),
    linkState: bot.linkState,
    ...(bot.hostLabel !== undefined ? { hostLabel: bot.hostLabel } : {}),
    ...(bot.isRemoteHost !== undefined ? { isRemoteHost: bot.isRemoteHost } : {}),
    ...(bot.server !== undefined ? { server: bot.server } : {})
  }
}

function buildAvailableBotsPool(
  rpcAvailableBots: readonly OrcaGroupMemberSummary[],
  groups: readonly OrcaGroupSummary[],
  snap: PluginSidebarCockpitSnapshot | null
): OrcaGroupMemberSummary[] {
  const byId = new Map<string, OrcaGroupMemberSummary>()
  for (const bot of rpcAvailableBots) {
    if (bot?.botId && !byId.has(bot.botId)) {
      byId.set(bot.botId, bot)
    }
  }
  if (byId.size === 0 && snap && Array.isArray(snap.discoveredBots)) {
    for (const bot of snap.discoveredBots) {
      if (bot.origin === 'orca_real_bot' && !byId.has(bot.botId)) {
        byId.set(bot.botId, mapCockpitBotToMember(bot))
      }
    }
  }
  for (const grp of groups) {
    for (const member of grp.members) {
      if (member?.botId && !byId.has(member.botId)) {
        byId.set(member.botId, member)
      }
    }
  }
  return Array.from(byId.values())
}

function pickDefaultLeadForChecked(
  members: readonly OrcaGroupMemberSummary[],
  checkedIds: readonly string[],
  currentLead: string
): string {
  if (checkedIds.length === 0) return ''
  if (currentLead && checkedIds.includes(currentLead)) {
    return currentLead
  }
  const checkedSet = new Set(checkedIds)
  const checkedMembers = members.filter((m) => checkedSet.has(m.botId))
  return (
    checkedMembers.find((m) => m.hasVideoStudioMcp)?.botId ||
    checkedMembers[0]?.botId ||
    checkedIds[0] ||
    ''
  )
}

function getDefaultCustomCheckedIds(bots: readonly OrcaGroupMemberSummary[]): string[] {
  return bots
    .filter((b) => !b.isRemoteHost && isMemberVideoStudioCapable(b))
    .map((b) => b.botId)
}

function applySelectedRealGroup(group: OrcaGroupSummary): void {
  const checkedIds = group.members.map((m) => m.botId)
  set(wizardSelectedGroupId, group.groupId)
  set(wizardCheckedBotIds, checkedIds)
  set(wizardSelectedLeadBotId, pickDefaultLeadForChecked(group.members, checkedIds, ''))
}

function switchImportMode(
  nextMode: 'orca-group' | 'custom-bots',
  realGroups: readonly OrcaGroupSummary[],
  availableBots: readonly OrcaGroupMemberSummary[]
): void {
  set(wizardImportMode, nextMode)
  if (nextMode === 'orca-group') {
    const currentId = read(wizardSelectedGroupId)
    const chosen =
      realGroups.find((g) => g.groupId === currentId) ||
      realGroups.find((g) => g.isVideoStudioCapable !== false) ||
      realGroups[0] ||
      null
    if (chosen) {
      applySelectedRealGroup(chosen)
    } else {
      set(wizardSelectedGroupId, '')
      set(wizardCheckedBotIds, [])
      set(wizardSelectedLeadBotId, '')
    }
  } else {
    set(wizardHostFilter, 'all')
    const defaultChecked = getDefaultCustomCheckedIds(availableBots)
    set(wizardCheckedBotIds, defaultChecked)
    set(wizardSelectedLeadBotId, pickDefaultLeadForChecked(availableBots, defaultChecked, ''))
  }
}

function toggleImportMember(
  botId: string,
  nextChecked: boolean,
  membersPool: readonly OrcaGroupMemberSummary[]
): void {
  const prev = read(wizardCheckedBotIds)
  const next = nextChecked
    ? Array.from(new Set([...prev, botId]))
    : prev.filter((id) => id !== botId)
  set(wizardCheckedBotIds, next)
  const currentLead = read(wizardSelectedLeadBotId)
  if (!nextChecked && currentLead === botId) {
    set(wizardSelectedLeadBotId, pickDefaultLeadForChecked(membersPool, next, ''))
  } else if (nextChecked && !currentLead) {
    set(wizardSelectedLeadBotId, pickDefaultLeadForChecked(membersPool, next, ''))
  }
}

function selectImportDefaultLead(
  botId: string,
  membersPool: readonly OrcaGroupMemberSummary[]
): void {
  const prev = read(wizardCheckedBotIds)
  const next = prev.includes(botId) ? prev : [...prev, botId]
  set(wizardCheckedBotIds, next)
  set(wizardSelectedLeadBotId, pickDefaultLeadForChecked(membersPool, next, botId))
}

function resolveHostBadgeLabel(bot: {
  hostLabel?: string
  server?: OrcaBotServerInfo
}): string {
  const candidate = bot.hostLabel?.trim() || bot.server?.name?.trim() || bot.server?.on?.trim()
  return candidate || '本机'
}

function formatMemberStatusChipZh(state: BotOfferApprovalState): {
  label: string
  tone: 'neutral' | 'accent' | 'warning' | 'success'
} {
  switch (state) {
    case 'ready_linked':
      return { label: '已创建并绑定', tone: 'success' }
    case 'created_missing_mcp':
      return { label: '已创建·待连接工具', tone: 'accent' }
    case 'awaiting_bot_chat_handoff':
    case 'offered_pending_approval':
    case 'queued':
    default:
      return { label: '待在 Orca 中确认创建', tone: 'neutral' }
  }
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
  set(showCustomMemberNames, false)
  set(showTeamPromptDisclosure, false)
  set(wizardTeamCopyFailed, false)
  set(wizardResult, null)
  set(wizardBoundConfirmed, false)
}

async function loadTeamWizardData(targetTab: 'import' | 'template'): Promise<void> {
  set(wizardTab, targetTab)
  set(busyAction, `wizard-load:${targetTab}`)
  set(notice, null)
  try {
    const modeRes = await activeHostAdapter.panelMessaging
      .request<
        Record<string, unknown>,
        { templates?: readonly VideoTeamTemplate[] }
      >('studio.team.detectMode', { actor: LOCKED_HOST_ACTOR })
      .catch(() => null)
    if (Array.isArray(modeRes?.templates) && modeRes.templates.length > 0) {
      set(wizardTemplates, modeRes.templates)
    }

    if (targetTab === 'import') {
      const listRes = await activeHostAdapter.panelMessaging.request<
        Record<string, unknown>,
        { groups?: OrcaGroupSummary[]; availableBots?: OrcaGroupMemberSummary[] }
      >('studio.team.listGroups', { actor: LOCKED_HOST_ACTOR })
      const groups = Array.isArray(listRes?.groups) ? listRes.groups : []
      const rpcAvailableBots = Array.isArray(listRes?.availableBots) ? listRes.availableBots : []
      const availableBots = buildAvailableBotsPool(rpcAvailableBots, groups, read(cockpitState))
      set(wizardGroups, groups)
      set(wizardAvailableBots, availableBots)
      set(wizardGroupsLoaded, true)
      const realGroups = groups.filter((g) => g.groupKind !== 'custom_bots')
      if (realGroups.length > 0) {
        set(wizardImportMode, 'orca-group')
        const currentSelected = read(wizardSelectedGroupId)
        const chosen =
          realGroups.find((g) => g.groupId === currentSelected) ||
          realGroups.find((g) => g.isVideoStudioCapable !== false) ||
          realGroups[0]
        if (chosen) {
          applySelectedRealGroup(chosen)
        }
      } else {
        set(wizardImportMode, 'custom-bots')
        set(wizardHostFilter, 'all')
        set(wizardSelectedGroupId, '')
        const defaultChecked = getDefaultCustomCheckedIds(availableBots)
        set(wizardCheckedBotIds, defaultChecked)
        set(wizardSelectedLeadBotId, pickDefaultLeadForChecked(availableBots, defaultChecked, ''))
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
  const mode = read(wizardImportMode)
  const groups = read(wizardGroups)
  const realGroups = groups.filter((g) => g.groupKind !== 'custom_bots')
  const availableBots = buildAvailableBotsPool(read(wizardAvailableBots), groups, snap)
  const selectedGroupId = read(wizardSelectedGroupId)
  const group =
    mode === 'orca-group'
      ? realGroups.find((g) => g.groupId === selectedGroupId) || realGroups[0] || null
      : null

  if (mode === 'orca-group' && !group) {
    set(notice, {
      tone: 'warning',
      title: '尚未选择 Orca Group',
      text: '请先选择一个已有 Orca Group，或切换至「按 Bot 自选」/「从模板创建团队」。'
    })
    return
  }

  const activeMembersPool = mode === 'orca-group' && group ? group.members : availableBots
  const poolIdSet = new Set(activeMembersPool.map((m) => m.botId))
  const checkedBotIds = read(wizardCheckedBotIds).filter((id) => poolIdSet.has(id))

  if (checkedBotIds.length === 0) {
    set(notice, {
      tone: 'warning',
      title: '请至少勾选 1 位成员',
      text: '请先勾选至少 1 位要接入本工程的 Bot 成员后再提交。'
    })
    return
  }

  const leadBotId = pickDefaultLeadForChecked(
    activeMembersPool,
    checkedBotIds,
    read(wizardSelectedLeadBotId)
  )
  const attachMissingMcp = read(wizardAttachMissingMcp)
  const targetGroupId = mode === 'orca-group' && group ? group.groupId : 'custom-selected-bots'
  const targetGroupName =
    mode === 'orca-group' && group ? group.name : '自定义视频协作团队'

  set(busyAction, 'wizard-import')
  set(notice, null)
  try {
    const res = await activeHostAdapter.panelMessaging.request<
      Record<string, unknown>,
      TeamProvisioningResult
    >('studio.team.importGroup', {
      groupId: targetGroupId,
      groupName: targetGroupName,
      memberBotIds: checkedBotIds,
      defaultResponderBotId: leadBotId || null,
      attachMissingMcp,
      projectPath: snap?.activeProjectPath ?? null,
      actor: LOCKED_HOST_ACTOR
    })
    set(wizardResult, res)
    const bound = Array.isArray(res.linkedBotIds) && res.linkedBotIds.length > 0
    set(wizardBoundConfirmed, bound)
    set(notice, {
      tone: bound ? 'success' : 'accent',
      title: bound ? '团队已引入并绑定当前工程' : '团队配置已更新',
      text: res.messageZh || `已引入团队「${targetGroupName}」，可前往 Orca 原生 Group 开工。`
    })
    await refreshCockpit(true)
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleProvisionFromTemplate(): Promise<void> {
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
      text: '团队成员不能为空，请至少保留 1 位角色后再复制建队指令。'
    })
    return
  }

  set(busyAction, 'wizard-provision')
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
      projectPath: snap?.activeProjectPath ?? null,
      actor: LOCKED_HOST_ACTOR
    })
    set(wizardResult, res)

    const total = res.memberStatuses.length
    const readyCount = res.memberStatuses.filter((m) => m.state === 'ready_linked').length
    const allBound = total > 0 && readyCount === total
    set(wizardBoundConfirmed, allBound)

    let copied = false
    if (res.botPromptText && !allBound && res.ok !== false) {
      copied = await copyTextToClipboard(res.botPromptText)
    }

    if (res.ok === false) {
      set(showTeamPromptDisclosure, false)
      set(wizardTeamCopyFailed, false)
      set(notice, {
        tone: 'danger',
        title: '建队指令生成失败',
        text: res.messageZh || '未能生成建队指令，请检查成员名称后重试。'
      })
    } else if (allBound) {
      set(showTeamPromptDisclosure, false)
      set(wizardTeamCopyFailed, false)
      set(notice, {
        tone: 'success',
        title: '全部成员已创建并绑定',
        text: res.messageZh || `团队「${res.groupName}」全部 ${readyCount} 位成员已绑定当前工程。`
      })
    } else if (!copied) {
      set(showTeamPromptDisclosure, true)
      set(wizardTeamCopyFailed, true)
      set(notice, {
        tone: 'warning',
        title: '自动复制失败',
        text: CLIPBOARD_COPY_FAILED_ZH
      })
    } else {
      set(showTeamPromptDisclosure, false)
      set(wizardTeamCopyFailed, false)
      // Honest NON-GREEN info banner — confirmation card has NOT popped automatically!
      set(notice, {
        tone: 'accent',
        title: '建队指令已复制',
        text: res.targetHintZh || TEAM_HANDOFF_GUIDE_ZH
      })
    }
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
    const readyCount = res.memberStatuses.filter((s) => s.state === 'ready_linked').length
    const genuinelyBound = Array.isArray(res.linkedBotIds) && res.linkedBotIds.length > 0 && readyCount > 0
    set(wizardBoundConfirmed, genuinelyBound)
    set(notice, {
      tone: genuinelyBound ? 'success' : 'accent',
      title: genuinelyBound ? '已刷新并绑定新建成员' : '尚未检测到新建成员',
      text:
        res.messageZh ||
        (genuinelyBound
          ? `已就绪 ${readyCount} / ${res.memberStatuses.length}，成员已自动绑定当前工程。`
          : '请先在左侧 Orca Bot 对话中发送建队指令并点击确认卡，再点刷新。')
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
  const copied = await copyTextToClipboard(payload.starterPromptZh)
  if (!copied) {
    set(showTeamPromptDisclosure, true)
    set(notice, {
      tone: 'warning',
      title: '自动复制失败',
      text: CLIPBOARD_COPY_FAILED_ZH
    })
    return
  }
  set(notice, {
    tone: 'accent',
    title: '已复制建群启动指引',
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
  const defaultBotName = 'video-director'
  set(busyAction, 'propose-bot')
  set(notice, null)
  try {
    const res = await activeHostAdapter.panelMessaging.request<
      Record<string, unknown>,
      {
        ok?: boolean
        cardPoppedInOrca?: boolean
        botPromptText?: string
        targetHintZh?: string
        messageZh?: string
      }
    >('studio.propose_new_studio_bot', {
      name: defaultBotName,
      purpose: 'Orca Video Studio 多轨道视频分镜与精剪协同',
      actor: LOCKED_HOST_ACTOR
    })
    if (!res || res.ok === false) {
      set(singleBotPromptText, null)
      set(showSingleBotPrompt, false)
      set(notice, {
        tone: 'danger',
        title: '创建指令生成失败',
        text: res?.messageZh || '未能生成专属 Bot 创建指令，请稍后重试。'
      })
      return
    }
    let copied = false
    if (res.botPromptText) {
      set(singleBotPromptText, res.botPromptText)
      copied = await copyTextToClipboard(res.botPromptText)
    }
    if (!copied) {
      set(showSingleBotPrompt, true)
      set(notice, {
        tone: 'warning',
        title: '自动复制失败',
        text: CLIPBOARD_COPY_FAILED_ZH
      })
      return
    }
    set(showSingleBotPrompt, false)
    const hintText =
      res.targetHintZh ||
      `已复制！请粘贴发送给左侧任意 Orca Bot，Orca 将弹出「${defaultBotName}」原生创建确认卡；确认后点击刷新即可绑定`
    // Honest NON-GREEN info banner — never claim a native popup already opened!
    set(notice, {
      tone: 'accent',
      title: '已复制创建指令',
      text: hintText
    })
  } catch (err) {
    set(notice, formatError(err))
  } finally {
    set(busyAction, null)
  }
}

async function handleReviewMotionProposal(
  proposal: SidebarProposalSummary,
  decision: 'approve' | 'reject'
): Promise<void> {
  set(busyAction, `review:${decision}:${proposal.proposalId}`)
  set(notice, null)
  try {
    const res = await activeHostAdapter.panelMessaging.request<
      Record<string, unknown>,
      {
        ok?: boolean
        committed?: boolean
        decision?: 'approve' | 'reject'
        code?: string
        statusCode?: number
        messageZh?: string
        projectFileUpdated?: boolean
        writebackBlocked?: boolean
        writebackReason?: 'SYMLINK_BLOCKED' | 'OUTSIDE_WORKSPACE_SANDBOX'
        writebackWarningZh?: string
      }
    >('studio.review_motion_proposal', {
      proposalId: proposal.proposalId,
      decision,
      actor: LOCKED_HOST_ACTOR
    })
    if (res?.ok === true) {
      if (decision === 'approve' && res.writebackBlocked === true) {
        const warningText =
          (typeof res.writebackWarningZh === 'string' && res.writebackWarningZh.trim()) ||
          (res.writebackReason === 'SYMLINK_BLOCKED'
            ? '提案已在当前会话生效，但目标工程文件为符号链接，出于安全原因已跳过自动写入磁盘，请改用工作区内的常规工程文件保存。'
            : '提案已在当前会话生效，但目标工程文件位于当前工作区之外，出于安全原因已跳过自动写入磁盘，请将工程保存至当前工作区目录内。')
        set(notice, {
          tone: 'warning',
          title: '提案已应用（工程文件未自动写回）',
          text: warningText
        })
      } else {
        set(notice, {
          tone: decision === 'approve' ? 'success' : 'neutral',
          title: decision === 'approve' ? '提案已采纳并应用' : '提案已拒绝',
          text:
            res.messageZh ||
            (decision === 'approve'
              ? `已将「${proposal.titleZh}」应用至当前工程时间轴。`
              : `已拒绝并移除提案「${proposal.titleZh}」。`)
        })
      }
    } else {
      set(notice, {
        tone: res?.statusCode === 423 || res?.statusCode === 409 ? 'warning' : 'danger',
        title: decision === 'approve' ? '未能应用提案' : '未能拒绝提案',
        text: res?.messageZh || '提案审批失败，请刷新最新工程状态后重试。'
      })
    }
    await refreshCockpit(false)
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
  const importMode = read(wizardImportMode)
  const hostFilter = read(wizardHostFilter)
  const templates = read(wizardTemplates)
  const discoveredGroups = read(wizardGroups)
  const rpcAvailableBots = read(wizardAvailableBots)
  const groupsLoaded = read(wizardGroupsLoaded)
  const selectedGroupId = read(wizardSelectedGroupId)
  const checkedBotIds = read(wizardCheckedBotIds)
  const selectedLeadBotId = read(wizardSelectedLeadBotId)
  const otherGroupsExpanded = read(wizardShowOtherGroups)
  const attachMissingMcp = read(wizardAttachMissingMcp)
  const selectedTemplateId = read(wizardTemplateId)
  const currentWizardGroupName = read(wizardGroupName)
  const currentWizardWorktree = read(wizardWorktree)
  const selectedRoleKeys = read(wizardSelectedRoleKeys)
  const memberNamesMap = read(wizardMemberNames)
  const customNamesOpen = read(showCustomMemberNames)
  const teamPromptOpen = read(showTeamPromptDisclosure)
  const teamCopyFailed = read(wizardTeamCopyFailed)
  const currentWizardResult = read(wizardResult)
  const boundConfirmed = read(wizardBoundConfirmed)
  const lastSingleBotPrompt = read(singleBotPromptText)
  const singleBotPromptOpen = read(showSingleBotPrompt)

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
  const realOrcaGroups = discoveredGroups.filter((g) => g.groupKind !== 'custom_bots')
  const capableRealGroups = realOrcaGroups.filter((g) => g.isVideoStudioCapable !== false)
  const otherRealGroups = realOrcaGroups.filter((g) => g.isVideoStudioCapable === false)
  const availableBots = buildAvailableBotsPool(rpcAvailableBots, discoveredGroups, snap)
  const hasLocalBots = availableBots.some((b) => !b.isRemoteHost)
  const hasRemoteBots = availableBots.some((b) => Boolean(b.isRemoteHost))
  const hasMultiHostBots = hasLocalBots && hasRemoteBots
  const activeGroup =
    realOrcaGroups.find((g) => g.groupId === selectedGroupId) ||
    capableRealGroups[0] ||
    realOrcaGroups[0] ||
    null
  const activeImportPool: OrcaGroupMemberSummary[] =
    importMode === 'orca-group'
      ? activeGroup?.members ?? []
      : availableBots
  const visibleImportMembers: OrcaGroupMemberSummary[] =
    importMode === 'custom-bots' && hostFilter === 'local'
      ? activeImportPool.filter((m) => !m.isRemoteHost)
      : activeImportPool
  const activePoolIdSet = new Set(activeImportPool.map((m) => m.botId))
  const checkedInActive = checkedBotIds.filter((id) => activePoolIdSet.has(id))
  const checkedInActiveSet = new Set(checkedInActive)
  const visibleCheckedCount = visibleImportMembers.filter((m) =>
    checkedInActiveSet.has(m.botId)
  ).length
  const effectiveImportLeadId = pickDefaultLeadForChecked(
    activeImportPool,
    checkedInActive,
    selectedLeadBotId
  )
  const poolHasLocalMembers = activeImportPool.some((m) => !m.isRemoteHost)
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
        description="打开或新建 .ovs.json 工程，并自动同步当前工作区供 Orca Bots 联动。"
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

      {/* Section 2: Orca Group, VideoStudio Bots & Policy Config */}
      <Card
        title="Orca Group、可联动 Bots 与策略配置"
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

          {/* Minimalist Pure-Config Team Setup Triggers */}
          <Stack gap="xs">
            <Row justify="between" align="center" wrap>
              <Text size="xs" weight="semibold">
                视频创作团队配置
              </Text>
              {activeWizardTab !== 'closed' ? (
                <Button
                  key="btn-close-team-wizard"
                  variant="ghost"
                  size="xs"
                  icon="close"
                  onPress={() => set(wizardTab, 'closed')}
                >
                  收起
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
                {activeWizardTab === 'import' ? (
                  <Stack gap="xs">
                    <Row justify="between" align="center" wrap>
                      <Text size="xs" weight="semibold">
                        引入已有 Orca Group
                      </Text>
                      <Button
                        key="btn-refresh-wizard-groups"
                        variant="ghost"
                        size="xs"
                        icon="refresh"
                        disabled={busy !== null}
                        onPress={() => void loadTeamWizardData('import')}
                      >
                        刷新列表
                      </Button>
                    </Row>

                    {!groupsLoaded ? (
                      <Spinner label="正在读取可用协作团队..." />
                    ) : realOrcaGroups.length === 0 && availableBots.length === 0 ? (
                      <Box padding="sm" gap="xs" border={true} radius="sm" background="card">
                        <Text size="xs" muted>
                          暂未发现可引入的 Orca Group，建议直接从 3 套预设模板创建团队。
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
                        {/* Mode Toggle: 选择 Orca Group | 按 Bot 自选 */}
                        <Row gap="xs" wrap>
                          <Button
                            key="btn-import-mode-group"
                            variant={importMode === 'orca-group' ? 'solid' : 'outline'}
                            tone={importMode === 'orca-group' ? 'accent' : 'neutral'}
                            size="xs"
                            disabled={busy !== null}
                            onPress={() =>
                              switchImportMode('orca-group', realOrcaGroups, availableBots)
                            }
                          >
                            {`选择 Orca Group（${realOrcaGroups.length}）`}
                          </Button>
                          <Button
                            key="btn-import-mode-custom"
                            variant={importMode === 'custom-bots' ? 'solid' : 'outline'}
                            tone={importMode === 'custom-bots' ? 'accent' : 'neutral'}
                            size="xs"
                            disabled={busy !== null}
                            onPress={() =>
                              switchImportMode('custom-bots', realOrcaGroups, availableBots)
                            }
                          >
                            {`按 Bot 自选（${availableBots.length}）`}
                          </Button>
                        </Row>

                        {importMode === 'orca-group' ? (
                          realOrcaGroups.length === 0 ? (
                            <Box padding="sm" gap="xs" border={true} radius="sm" background="card">
                              <Text size="xs" muted>
                                暂未发现已建好的 Orca Group，可切换至「按 Bot 自选」直接勾选成员。
                              </Text>
                              <Button
                                key="btn-fallback-to-custom-bots"
                                variant="outline"
                                tone="accent"
                                size="xs"
                                onPress={() =>
                                  switchImportMode('custom-bots', realOrcaGroups, availableBots)
                                }
                              >
                                切换至「按 Bot 自选」
                              </Button>
                            </Box>
                          ) : (
                            <Stack gap="xs">
                              {capableRealGroups.map((grp) => {
                                const isSelected = grp.groupId === activeGroup?.groupId
                                return (
                                  <Box
                                    key={`real-group-card-${grp.groupId}`}
                                    padding="xs"
                                    gap="xs"
                                    border={isSelected ? 'accent' : true}
                                    radius="sm"
                                    background="card"
                                  >
                                    <Row justify="between" align="center" wrap>
                                      <Row gap="xs" align="center" wrap>
                                        <Text size="xs" weight="semibold">
                                          {grp.name}
                                        </Text>
                                        <Badge tone={grp.isRemoteHost ? 'accent' : 'neutral'}>
                                          {grp.hostLabel || (grp.isRemoteHost ? '远端主机' : '本机')}
                                        </Badge>
                                        <Badge tone="neutral">{`${grp.members.length} 位`}</Badge>
                                      </Row>
                                      <Button
                                        key={`btn-select-real-group-${grp.groupId}`}
                                        variant={isSelected ? 'solid' : 'outline'}
                                        tone={isSelected ? 'accent' : 'neutral'}
                                        size="xs"
                                        disabled={busy !== null}
                                        onPress={() => applySelectedRealGroup(grp)}
                                      >
                                        {isSelected ? '已选择' : '选择'}
                                      </Button>
                                    </Row>
                                  </Box>
                                )
                              })}

                              {otherRealGroups.length > 0 ? (
                                <Stack gap="xs">
                                  <Button
                                    key="btn-toggle-other-groups"
                                    variant="ghost"
                                    size="xs"
                                    onPress={() =>
                                      set(wizardShowOtherGroups, !otherGroupsExpanded)
                                    }
                                  >
                                    {otherGroupsExpanded
                                      ? `收起其他项目群组（${otherRealGroups.length}）▾`
                                      : `其他项目群组（${otherRealGroups.length}）▸`}
                                  </Button>
                                  {otherGroupsExpanded
                                    ? otherRealGroups.map((grp) => {
                                        const isSelected = grp.groupId === activeGroup?.groupId
                                        return (
                                          <Box
                                            key={`real-group-card-${grp.groupId}`}
                                            padding="xs"
                                            gap="xs"
                                            border={isSelected ? 'accent' : true}
                                            radius="sm"
                                            background="card"
                                          >
                                            <Row justify="between" align="center" wrap>
                                              <Row gap="xs" align="center" wrap>
                                                <Text size="xs" weight="medium">
                                                  {grp.name}
                                                </Text>
                                                <Badge tone={grp.isRemoteHost ? 'accent' : 'neutral'}>
                                                  {grp.hostLabel ||
                                                    (grp.isRemoteHost ? '远端主机' : '本机')}
                                                </Badge>
                                                <Badge tone="neutral">{`${grp.members.length} 位`}</Badge>
                                              </Row>
                                              <Button
                                                key={`btn-select-real-group-${grp.groupId}`}
                                                variant={isSelected ? 'solid' : 'outline'}
                                                tone={isSelected ? 'accent' : 'neutral'}
                                                size="xs"
                                                disabled={busy !== null}
                                                onPress={() => applySelectedRealGroup(grp)}
                                              >
                                                {isSelected ? '已选择' : '选择'}
                                              </Button>
                                            </Row>
                                          </Box>
                                        )
                                      })
                                    : null}
                                </Stack>
                              ) : null}
                            </Stack>
                          )
                        ) : hasMultiHostBots ? (
                          <Row gap="xs" align="center" wrap>
                            <Text size="xs" muted>
                              主机筛选：
                            </Text>
                            <Button
                              key="btn-host-filter-local"
                              variant={hostFilter === 'local' ? 'solid' : 'outline'}
                              tone={hostFilter === 'local' ? 'accent' : 'neutral'}
                              size="xs"
                              disabled={busy !== null}
                              onPress={() => set(wizardHostFilter, 'local')}
                            >
                              仅本机
                            </Button>
                            <Button
                              key="btn-host-filter-all"
                              variant={hostFilter === 'all' ? 'solid' : 'outline'}
                              tone={hostFilter === 'all' ? 'accent' : 'neutral'}
                              size="xs"
                              disabled={busy !== null}
                              onPress={() => set(wizardHostFilter, 'all')}
                            >
                              全部
                            </Button>
                          </Row>
                        ) : null}

                        {visibleImportMembers.length > 0 ? (
                          <Stack gap="xs">
                            <Row justify="between" align="center" wrap>
                              <Text size="xs" weight="semibold">
                                {`已选 ${visibleCheckedCount} / ${visibleImportMembers.length} 位`}
                              </Text>
                              <Row gap="xs" wrap>
                                <Button
                                  key="btn-select-all-members"
                                  variant="ghost"
                                  size="xs"
                                  disabled={busy !== null}
                                  onPress={() => {
                                    const next = Array.from(
                                      new Set([
                                        ...checkedInActive,
                                        ...visibleImportMembers.map((m) => m.botId)
                                      ])
                                    )
                                    set(wizardCheckedBotIds, next)
                                    set(
                                      wizardSelectedLeadBotId,
                                      pickDefaultLeadForChecked(
                                        activeImportPool,
                                        next,
                                        selectedLeadBotId
                                      )
                                    )
                                  }}
                                >
                                  全选
                                </Button>
                                <Button
                                  key="btn-clear-all-members"
                                  variant="ghost"
                                  size="xs"
                                  disabled={busy !== null}
                                  onPress={() => {
                                    set(wizardCheckedBotIds, [])
                                    set(wizardSelectedLeadBotId, '')
                                  }}
                                >
                                  清空
                                </Button>
                                {poolHasLocalMembers ? (
                                  <Button
                                    key="btn-select-local-members"
                                    variant="ghost"
                                    size="xs"
                                    disabled={busy !== null}
                                    onPress={() => {
                                      const localIds = activeImportPool
                                        .filter((m) => !m.isRemoteHost)
                                        .map((m) => m.botId)
                                      set(wizardCheckedBotIds, localIds)
                                      set(
                                        wizardSelectedLeadBotId,
                                        pickDefaultLeadForChecked(
                                          activeImportPool,
                                          localIds,
                                          selectedLeadBotId
                                        )
                                      )
                                    }}
                                  >
                                    仅选本机
                                  </Button>
                                ) : null}
                              </Row>
                            </Row>

                            {visibleImportMembers.map((member) => {
                              const isChecked = checkedInActiveSet.has(member.botId)
                              const isLead = isChecked && effectiveImportLeadId === member.botId
                              return (
                                <Box
                                  key={`wizard-member-${member.botId}`}
                                  padding="xs"
                                  gap="xs"
                                  border={isLead ? 'accent' : true}
                                  radius="sm"
                                  background="card"
                                >
                                  <Row justify="between" align="center" wrap>
                                    <Row gap="xs" align="center" wrap>
                                      <Checkbox
                                        key={`check-import-member-${member.botId}`}
                                        label={isChecked ? '已选' : '选择'}
                                        checked={isChecked}
                                        disabled={busy !== null}
                                        onChange={(nextChecked) =>
                                          toggleImportMember(
                                            member.botId,
                                            nextChecked,
                                            activeImportPool
                                          )
                                        }
                                      />
                                      <Text size="xs" weight="medium">
                                        {member.displayName}
                                      </Text>
                                      <Badge tone={member.isRemoteHost ? 'accent' : 'neutral'}>
                                        {resolveHostBadgeLabel(member)}
                                      </Badge>
                                    </Row>
                                    <Row gap="xs" align="center" wrap>
                                      <Badge tone={member.hasVideoStudioMcp ? 'success' : 'warning'}>
                                        {member.hasVideoStudioMcp ? '工具就绪' : '待连接工具'}
                                      </Badge>
                                      <Button
                                        key={`btn-import-lead-${member.botId}`}
                                        variant={isLead ? 'solid' : 'ghost'}
                                        tone={isLead ? 'accent' : 'neutral'}
                                        size="xs"
                                        icon="star"
                                        disabled={busy !== null}
                                        onPress={() =>
                                          selectImportDefaultLead(member.botId, activeImportPool)
                                        }
                                      >
                                        {isLead ? '★ 默认负责' : '★ 设为负责'}
                                      </Button>
                                    </Row>
                                  </Row>
                                  <Text size="xs" muted>
                                    {member.specialtySummary}
                                  </Text>
                                </Box>
                              )
                            })}

                            <Checkbox
                              key="checkbox-attach-mcp"
                              label="自动为成员开启视频工作台工具权限"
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
                              disabled={busy !== null || checkedInActive.length === 0}
                              onPress={() => void handleImportSelectedGroup()}
                            >
                              {checkedInActive.length > 0
                                ? `一键引入并绑定（已选 ${checkedInActive.length} 位）`
                                : '请至少勾选 1 位成员'}
                            </Button>
                          </Stack>
                        ) : null}
                      </Stack>
                    )}
                  </Stack>
                ) : (
                  <Stack gap="xs">
                    {/* 1. Compact Template Selector (3 preset cards + role capsules) */}
                    <Text size="xs" weight="semibold">
                      选择团队模板
                    </Text>
                    <Stack gap="xs">
                      {templates.map((tpl) => {
                        const isSelected = tpl.templateId === activeTemplate.templateId
                        return (
                          <Box
                            key={`tpl-card-${tpl.templateId}`}
                            padding="xs"
                            gap="xs"
                            border={isSelected ? 'accent' : true}
                            radius="sm"
                            background="card"
                          >
                            <Row justify="between" align="center" wrap>
                              <Text size="xs" weight="semibold">
                                {`${tpl.titleZh}（${tpl.members.length} 人）`}
                              </Text>
                              <Button
                                key={`btn-select-tpl-${tpl.templateId}`}
                                variant={isSelected ? 'solid' : 'outline'}
                                tone={isSelected ? 'accent' : 'neutral'}
                                size="xs"
                                disabled={busy !== null}
                                onPress={() => selectTemplateDefaults(tpl.templateId)}
                              >
                                {isSelected ? '已选择' : '选用'}
                              </Button>
                            </Row>
                            <Text size="xs" muted>
                              {tpl.summaryZh}
                            </Text>
                            {isSelected ? (
                              <Row gap="xs" wrap>
                                {tpl.members.map((member) => {
                                  const chosen = selectedRoleKeys.includes(member.roleKey)
                                  const display =
                                    memberNamesMap[member.roleKey]?.trim() || member.defaultName
                                  return (
                                    <Badge
                                      key={`capsule-${member.roleKey}`}
                                      tone={chosen ? (member.isDefaultLead ? 'accent' : 'neutral') : 'warning'}
                                    >
                                      {member.isDefaultLead ? `★ ${display}` : display}
                                    </Badge>
                                  )
                                })}
                              </Row>
                            ) : null}
                          </Box>
                        )
                      })}
                    </Stack>

                    {/* Default-collapsed custom member names disclosure */}
                    <Button
                      key="btn-toggle-custom-member-names"
                      variant="ghost"
                      size="xs"
                      onPress={() => set(showCustomMemberNames, !customNamesOpen)}
                    >
                      {customNamesOpen ? '自定义成员名称 ▾' : '自定义成员名称 ▸'}
                    </Button>

                    {customNamesOpen ? (
                      <Stack gap="xs">
                        <Input
                          key="input-wizard-group-name"
                          label="团队名称"
                          value={currentWizardGroupName}
                          placeholder="例如：新品广告 4 人成片组"
                          maxLength={128}
                          disabled={busy !== null}
                          onChange={(val) => set(wizardGroupName, val)}
                        />

                        <Input
                          key="input-wizard-worktree"
                          label="绑定工作区（可选）"
                          value={currentWizardWorktree}
                          placeholder="留空默认当前工作区"
                          maxLength={200}
                          disabled={busy !== null}
                          onChange={(val) => set(wizardWorktree, val)}
                        />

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
                                  label={`自定义名称（${member.defaultName}）`}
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
                    ) : null}

                    {/* 2. Primary Action: 1-click Copy Team Creation Prompt + 3. Follow-up Refresh & Bind */}
                    <Row gap="xs" wrap>
                      <Button
                        key="btn-provision-template"
                        variant="solid"
                        tone="accent"
                        size="sm"
                        icon="copy"
                        disabled={busy !== null}
                        onPress={() => void handleProvisionFromTemplate()}
                      >
                        一键复制建队指令
                      </Button>
                      <Button
                        key="btn-refresh-provisioning"
                        variant="outline"
                        size="sm"
                        icon="refresh"
                        disabled={busy !== null}
                        onPress={() => void handleRefreshTemplateProvisioning()}
                      >
                        已完成创建 · 刷新并绑定
                      </Button>
                    </Row>
                  </Stack>
                )}

                {currentWizardResult ? (
                  <Stack gap="xs">
                    <Separator />
                    {currentWizardResult.botPromptText ? (
                      <Stack gap="xs">
                        {!boundConfirmed ? (
                          <Callout
                            key="callout-team-handoff-guide"
                            tone={teamCopyFailed ? 'warning' : 'accent'}
                            title={
                              teamCopyFailed
                                ? '自动复制失败，请手动复制下方指令'
                                : '发送给任意 Orca Bot 弹出创建确认卡'
                            }
                          >
                            <Text size="xs">
                              {teamCopyFailed
                                ? CLIPBOARD_COPY_FAILED_ZH
                                : currentWizardResult.targetHintZh || TEAM_HANDOFF_GUIDE_ZH}
                            </Text>
                          </Callout>
                        ) : null}
                        <Button
                          key="btn-toggle-team-prompt"
                          variant="ghost"
                          size="xs"
                          onPress={() => set(showTeamPromptDisclosure, !teamPromptOpen)}
                        >
                          {teamPromptOpen ? '收起指令 ▾' : '展开指令 ▸'}
                        </Button>
                        {teamPromptOpen ? (
                          <Code block>{currentWizardResult.botPromptText}</Code>
                        ) : null}
                      </Stack>
                    ) : null}

                    {/* Compact honest status chips — ZERO red error cards */}
                    <Stack gap="xs">
                      {currentWizardResult.memberStatuses.map((status) => {
                        const chip = formatMemberStatusChipZh(status.state)
                        return (
                          <Row
                            key={`status-${status.roleKey}`}
                            justify="between"
                            align="center"
                            wrap
                          >
                            <Text size="xs" weight="medium">
                              {status.isDefaultLead ? `★ ${status.displayName}` : status.displayName}
                            </Text>
                            <Badge tone={chip.tone}>{chip.label}</Badge>
                          </Row>
                        )
                      })}
                    </Stack>

                    {currentWizardResult.guidedGroupSetupPayload && boundConfirmed ? (
                      <Box padding="xs" gap="xs" border={true} radius="sm" background="card">
                        <Row justify="between" align="center" wrap>
                          <Text size="xs" weight="semibold">
                            建群启动指引
                          </Text>
                          <Button
                            key="btn-copy-guided-setup"
                            variant="outline"
                            size="xs"
                            icon="copy"
                            onPress={() => void handleCopyGuidedSetup()}
                          >
                            复制启动指引
                          </Button>
                        </Row>
                        <Code block>
                          {currentWizardResult.guidedGroupSetupPayload.starterPromptZh}
                        </Code>
                      </Box>
                    ) : null}

                    {boundConfirmed ? (
                      <Callout
                        key="callout-go-orca-group"
                        tone="success"
                        title="前往 Orca 原生 Group 开工"
                      >
                        <Text size="xs">
                          {`团队「${currentWizardResult.groupName}」已绑定当前工程，请直接前往 Orca 原生 Group 向默认负责人下达创作指令。`}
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
                    <Row gap="xs" align="center" wrap>
                      <Badge tone={bot.paused ? 'warning' : 'success'}>
                        {bot.paused ? '已暂停' : '已联动'}
                      </Badge>
                      <Text size="xs" weight="semibold">
                        {bot.isDefaultLead ? `★ ${bot.displayName}` : bot.displayName}
                      </Text>
                      <Badge tone={bot.isRemoteHost ? 'accent' : 'neutral'}>
                        {resolveHostBadgeLabel(bot)}
                      </Badge>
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
                    <Row gap="xs" align="center" wrap>
                      <Badge tone="neutral">
                        {bot.linkState === 'needs_mcp_setup' ? '待接 MCP' : '可联动'}
                      </Badge>
                      <Text size="xs" weight="medium">
                        {bot.displayName}
                      </Text>
                      <Badge tone={bot.isRemoteHost ? 'accent' : 'neutral'}>
                        {resolveHostBadgeLabel(bot)}
                      </Badge>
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

          {/* Default-collapsed Unrelated Hidden Bots + Single-Bot Creation Handoff */}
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
              icon="copy"
              disabled={busy !== null}
              onPress={handleProposeNewBot}
            >
              一键复制创建指令
            </Button>
          </Row>

          {lastSingleBotPrompt ? (
            <Stack gap="xs">
              <Button
                key="btn-toggle-single-bot-prompt"
                variant="ghost"
                size="xs"
                onPress={() => set(showSingleBotPrompt, !singleBotPromptOpen)}
              >
                {singleBotPromptOpen ? '收起单 Bot 指令 ▾' : '展开单 Bot 指令 ▸'}
              </Button>
              {singleBotPromptOpen ? <Code block>{lastSingleBotPrompt}</Code> : null}
            </Stack>
          ) : null}

          {unrelatedExpanded && unrelatedBots.length > 0 ? (
            <Stack gap="xs">
              {unrelatedBots.map((bot) => (
                <Row key={`bot-unrelated-${bot.botId}`} justify="between" align="center" wrap>
                  <Row gap="xs" align="center" wrap>
                    <Text size="xs" muted>
                      {`${bot.displayName}（无视频工具信号）`}
                    </Text>
                    <Badge tone={bot.isRemoteHost ? 'accent' : 'neutral'}>
                      {resolveHostBadgeLabel(bot)}
                    </Badge>
                  </Row>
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

      {/* Section 3: Recent Proposals from Orca Group (Motion/Transition Approve/Reject + Editor Jump — Zero Chat Input) */}
      <Card
        title="来自 Orca Group 的最近提案摘要"
        description="查看待采纳的转场/动效/AE 提案与 Needs Me 确认项，可直接采纳应用、拒绝或跳转主多轨道编辑器分屏对比。"
      >
        {proposals.length === 0 ? (
          <EmptyState
            title="暂无待处理提案"
            description="在 Orca Group 向已联动 Bot 下达剪辑/调色/转场指令后，提案摘要将自动出现在此处。"
            icon="bell"
          />
        ) : (
          <Stack gap="xs">
            {proposals.map((item) => {
              const isReviewableMotion =
                item.status === 'pending' &&
                (item.kind === 'transition' ||
                  item.kind === 'motion_graphic' ||
                  item.kind === 'ae_template' ||
                  item.kind === 'motion_3d' ||
                  item.kind === 'programmatic_motion' ||
                  item.kind === 'math_explainer' ||
                  item.kind === 'rendered_clip')
              return (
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
                  <Row justify="end" gap="xs" wrap>
                    {isReviewableMotion ? (
                      <Button
                        key={`btn-reject-proposal-${item.proposalId}`}
                        variant="outline"
                        tone="neutral"
                        size="xs"
                        disabled={busy !== null}
                        onPress={() => void handleReviewMotionProposal(item, 'reject')}
                      >
                        拒绝
                      </Button>
                    ) : null}
                    {isReviewableMotion ? (
                      <Button
                        key={`btn-approve-proposal-${item.proposalId}`}
                        variant="solid"
                        tone="accent"
                        size="xs"
                        disabled={busy !== null}
                        onPress={() => void handleReviewMotionProposal(item, 'approve')}
                      >
                        采纳并应用
                      </Button>
                    ) : null}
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
              )
            })}
          </Stack>
        )}
      </Card>
    </Stack>
  )
}
