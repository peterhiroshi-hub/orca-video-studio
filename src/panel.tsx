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
  EmptyState,
  Heading,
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
}

const cockpitState = atom<PluginSidebarCockpitSnapshot | null>(null)
const showUnrelatedBots = atom<boolean>(false)
const busyAction = atom<string | null>(null)
const notice = atom<{
  tone: 'success' | 'danger' | 'warning' | 'neutral'
  title: string
  text: string
} | null>(null)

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
      projectPath: snap?.activeProjectPath ?? null,
      action,
      actor: LOCKED_HOST_ACTOR
    })
    set(notice, {
      tone: 'success',
      title: action === 'bind' ? 'Bot 已授权联动' : 'Bot 已解除联动',
      text: res?.messageZh || `${bot.displayName} 状态已更新。`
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
