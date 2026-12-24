export declare const ACTIVE_SESSION_FILENAME: string
export declare const ACTIVE_STUDIO_SESSION_FILENAME: string
export declare const STUDIO_BOTS_REGISTRY_FILENAME: string
export declare const LIVE_MCP_EVENTS_FILENAME: string
export declare const MAX_LIVE_MCP_EVENT_LOG_BYTES: number
export declare const MAX_LIVE_MCP_EVENTS_RING: number
export declare const ORCA_PLUGIN_KEY: string
export declare const EDITOR_OPEN_CLI_TIMEOUT_MS: number
export declare const MAX_LOCAL_BOT_FILE_BYTES: number
export declare const MAX_DISCOVERY_BUDGET_MS: number
export declare const MAX_BOT_TOOLS_CONCURRENCY: number
export declare const PER_BOT_TOOLS_TIMEOUT_MS: number
export declare const BOT_DISCOVERY_CACHE_TTL_MS: number
export declare const MAX_NATIVE_GROUP_PROBE_TIMEOUT_MS: number
export declare const DEFAULT_TEAM_MODE_CACHE_TTL_MS: number
export declare const MAX_CLIPBOARD_TEXT_LENGTH: number
export declare const CLIPBOARD_WRITE_TIMEOUT_MS: number
export declare const MAX_BOT_CHATS_CONCURRENCY: number
export declare const PER_BOT_CHATS_TIMEOUT_MS: number
export declare const MAX_GROUP_DISCOVERY_BUDGET_MS: number
export declare const INVALID_CLI_BOT_REF_PATH_MSG_ZH: string
export declare const BANNED_TEAM_JARGON_TOKENS: readonly string[]
export declare const PLUGIN_TEAM_CREATION_HANDOFF_HINT_ZH: string

export declare class StateStoreSecurityError extends Error {
  readonly code: 'STATE_SYMLINK_BLOCKED' | 'SANDBOX_VIOLATION' | 'STATE_CREDENTIAL_BLOCKED' | 'STATE_OVERSIZED'
  readonly statusCode: 403
  constructor(
    code: 'STATE_SYMLINK_BLOCKED' | 'SANDBOX_VIOLATION' | 'STATE_CREDENTIAL_BLOCKED' | 'STATE_OVERSIZED',
    message: string
  )
}

export type TeamProvisioningMode = 'native_host_cli' | 'safe_bridge_guided'
export type BotHandoffMode = 'bot_chat_handoff' | 'native_host_card'
export type TeamProvisioningHandoffMode = 'bot_chat_handoff' | 'native_host_card' | 'direct_bind'
export type BotOfferApprovalState =
  | 'queued'
  | 'awaiting_bot_chat_handoff'
  | 'offered_pending_approval'
  | 'created_missing_mcp'
  | 'ready_linked'
  | 'declined_or_failed'
export type VideoTeamTemplateId =
  | 'ai-ad-4bot-crew'
  | 'short-form-2bot-duo'
  | 'brand-polish-3bot-trio'

export interface OrcaBotServerInfo {
  name?: string
  on?: string
}

export type OrcaGroupKind = 'orca_group' | 'custom_bots'

export interface OrcaGroupMemberSummary {
  botId: string
  displayName: string
  agent: string
  specialtySummary: string
  hasVideoStudioMcp: boolean
  installedOvsSkills: string[]
  soulCapabilityTag?: boolean
  paused?: boolean
  linkState?: string
  hostLabel?: string
  isRemoteHost?: boolean
  server?: OrcaBotServerInfo
  serverOn?: string
  groupMemberChatId?: string
  chatsCount?: number
  hasHomeChat?: boolean
}

export interface OrcaGroupSummary {
  groupId: string
  name: string
  groupKind?: OrcaGroupKind
  hostLabel?: string
  isRemoteHost?: boolean
  serverOn?: string
  nativeGroupId?: string
  ambiguityZh?: string
  sourceMode: TeamProvisioningMode
  replyMode?: string
  members: OrcaGroupMemberSummary[]
  isVideoStudioCapable?: boolean
}

export interface VideoTeamTemplateMember {
  roleKey: string
  defaultName: string
  isDefaultLead: boolean
  purposeOneLine: string
  doesSummary: string
  reportsSummary: string
  requiredSkills: readonly string[]
  recommendedAgent?: string
}

export interface VideoTeamTemplate {
  templateId: VideoTeamTemplateId
  titleZh: string
  summaryZh: string
  defaultGroupName: string
  recommendedBudgetCapUsd: {
    perTask: number
    project: number
  }
  members: readonly VideoTeamTemplateMember[]
}

export interface TeamProvisioningMemberStatus {
  roleKey: string
  requestedName: string
  displayName: string
  botId?: string
  state: BotOfferApprovalState
  isDefaultLead: boolean
  hasVideoStudioMcp: boolean
  offerCommandPreview?: string
  errorMessageZh?: string
  retryable?: boolean
}

export interface GuidedGroupSetupPayload {
  suggestedGroupName: string
  memberDisplayNames: string[]
  starterPromptZh: string
}

export interface BotMcpInstallStatus {
  readonly botId: string
  readonly displayName?: string
  readonly environmentId?: string
  readonly status: 'installed' | 'already_installed' | 'failed'
  readonly hasVideoStudioMcp: boolean
  readonly repaired?: boolean
  readonly reason?: string
}

export interface TeamProvisioningResult {
  ok?: boolean
  mode?: TeamProvisioningHandoffMode
  cardPoppedInOrca?: boolean
  botPromptText?: string
  targetHintZh?: string
  offerCommands?: string[]
  modeUsed: TeamProvisioningMode
  groupName: string
  linkedBotIds: string[]
  defaultResponderBotId: string | null
  memberStatuses: TeamProvisioningMemberStatus[]
  guidedGroupSetupPayload?: GuidedGroupSetupPayload
  messageZh: string
  readonly autoInstalledMcpBotIds?: readonly string[]
  readonly mcpInstallStatuses?: readonly BotMcpInstallStatus[]
}

export interface ImportExistingGroupInput {
  groupId?: string
  groupName?: string
  hostScope?: string
  memberBotIds?: string[]
  defaultResponderBotId?: string | null
  attachMissingMcp?: boolean
  projectPath?: string | null
}

export interface ProvisionTeamFromTemplateInput {
  templateId: VideoTeamTemplateId
  groupName?: string
  selectedRoleKeys?: string[]
  memberNameOverrides?: Record<string, string>
  defaultLeadRoleKey?: string
  worktreeSelector?: string
  attachMissingMcp?: boolean
  projectPath?: string | null
  retryRoleKeys?: string[]
}

export interface RefreshTemplateProvisioningInput {
  templateId: VideoTeamTemplateId
  groupName?: string
  memberRequests?: Array<{
    roleKey: string
    requestedName: string
    isDefaultLead?: boolean
  }>
  attachMissingMcp?: boolean
  projectPath?: string | null
}

export interface TeamProvisioningAdapter {
  detectProvisioningMode(): Promise<TeamProvisioningMode>
  listExistingGroups(): Promise<OrcaGroupSummary[]>
  listAvailableBots(): Promise<OrcaGroupMemberSummary[]>
  importGroupToProject(input: ImportExistingGroupInput): Promise<TeamProvisioningResult>
  provisionTeamFromTemplate(input: ProvisionTeamFromTemplateInput): Promise<TeamProvisioningResult>
  refreshTemplateProvisioningStatus(
    input: RefreshTemplateProvisioningInput
  ): Promise<TeamProvisioningResult>
  clearModeCache(): void
}

export declare class TeamProvisioningError extends Error {
  readonly statusCode: 400 | 404 | 409 | 500
  readonly code: string
  readonly messageZh: string
  readonly details?: string
  constructor(init?: {
    statusCode?: 400 | 404 | 409 | 500
    code?: string
    messageZh?: string
    details?: string
  })
}

export declare function sanitizeSafeCliBotRef(raw: unknown):
  | { readonly ok: true; readonly value: string }
  | {
      readonly ok: false
      readonly statusCode: 400
      readonly code: 'INVALID_CLI_BOT_REF'
      readonly messageZh: string
    }

export declare function assertSafeCliBotRef(raw: unknown): string
export declare function assertSafeWorktreeSelector(raw: unknown): string
export declare const PRESET_VIDEO_TEAM_TEMPLATES: readonly VideoTeamTemplate[]
export declare function getVideoTeamTemplateById(
  templateId: string
): VideoTeamTemplate | undefined
export declare function buildGuidedGroupSetupPayload(
  groupName: string,
  memberDisplayNames?: readonly string[],
  projectPath?: string | null
): GuidedGroupSetupPayload
export declare function readStudioBotsRegistrySafe(options?: {
  stateDir?: string
  homeDir?: string
  platform?: string
}): {
  schemaVersion: 1
  linkedBotIds: string[]
  projectBindings: Record<string, string[]>
  defaultResponderByProject: Record<string, string>
  groupLabelByProject: Record<string, string>
  displayNameByBotId: Record<string, string>
}
export declare function createTeamProvisioningAdapter(
  options?: Record<string, unknown>
): TeamProvisioningAdapter

export declare function assertSafeStateStorePaths(
  stateDir: string,
  targetFileName: string,
  options?: {
    createDir?: boolean
    checkParentOrcaDir?: boolean
    tempPath?: string
    backupPath?: string
    platform?: string
  }
): {
  stateDirExists: boolean
  canonicalStateDir: string | null
  targetPath: string
}

export declare function clearStudioBotsDiscoveryCache(): void
export declare function resolveVideoStudioStateDir(options?: {
  stateDir?: string
  homeDir?: string
}): string
export declare function resolveActiveSessionFilePath(options?: {
  stateDir?: string
  homeDir?: string
  separateLiveProjectPointer?: boolean
}): string
export declare function resolveActiveStudioSessionFilePath(options?: {
  stateDir?: string
  homeDir?: string
}): string
export declare function resolveStudioBotsRegistryPath(options?: {
  stateDir?: string
  homeDir?: string
}): string
export declare function backupCorruptJsonFile(targetPath: string): string | null
export declare function validateLiveProjectSessionPointer(raw: unknown): {
  projectId: string
  filePath: string
  updatedAtIso: string
} | null
export declare function validateActiveSessionPointer(raw: unknown): Record<string, unknown> | null
export declare function writeActiveStudioSessionPointer(
  rawPointer: Record<string, unknown>,
  options?: {
    stateDir?: string
    homeDir?: string
    platform?: string
    separateLiveProjectPointer?: boolean
  }
): {
  pointer: Record<string, unknown>
  filePath: string
  writeDurationMs: number
}
export declare function readActiveStudioSessionPointer(options?: {
  stateDir?: string
  homeDir?: string
  platform?: string
  separateLiveProjectPointer?: boolean
}): Record<string, unknown> | null
export declare function syncActiveSessionFromState(
  state: Record<string, unknown>,
  options?: Record<string, unknown>
): {
  pointer: Record<string, unknown>
  filePath: string
  writeDurationMs: number
}
export declare function discoverStudioCapableBots(
  options?: Record<string, unknown>
): Promise<Record<string, unknown>>
export declare function readGroupRoute(project: string): {
  binding: { groupTitle: string; groupId: string; serverOn?: string }
  members: string[]
} | null
export declare function createGroupChatRouter(): {
  send(project: string, cli: string, ids: string[], content: string): Promise<{
    dispatchedTargets: Record<string, unknown>[]
    failedTargets: { botId: string; error: string }[]
  }>
  poll(project: string, targets: unknown[]): Promise<Record<string, unknown>[]>
  history(project: string): Record<string, unknown>[]
}
export declare function authorizeStudioBot(
  input?: Record<string, unknown>,
  options?: {
    stateDir?: string
    homeDir?: string
    orcaBotsDir?: string
    knownBots?: ReadonlyArray<{ botId: string; displayName: string }>
    platform?: string
  }
): {
  ok: boolean
  botId: string
  displayName: string
  action: 'bind' | 'unbind'
  linkedBotIds: string[]
  mcpAttached: boolean
  messageZh: string
}
export declare function buildSingleBotCreationTargetHintZh(botName: string): string
export declare function buildSanitizedOfferCommand(input: {
  name: string
  purpose: string
  worktreeSelector?: string
}): string
export declare function buildSingleBotCreationPromptZh(input: {
  name: string
  purpose: string
  worktreeSelector?: string
}): string
export declare function buildTeamCreationBotPromptZh(input: {
  groupName: string
  members: readonly { name: string; purpose: string; isDefaultLead?: boolean }[]
  worktreeSelector?: string
}): string

export declare function proposeNewStudioBot(
  input?: Record<string, unknown>,
  options?: Record<string, unknown>
): Promise<{
  ok: boolean
  mode: BotHandoffMode
  cardPoppedInOrca: boolean
  invokedOfferCli: boolean
  botPromptText: string
  targetHintZh: string
  offerCommands: string[]
  offerCommandPreview: string
  messageZh: string
}>

export declare function parseBotListJson(stdout: string): Array<{
  botId: string
  name: string
  displayName: string
  agent: string
  paused: boolean
  specialtySummary: string
  rawSpecialty?: string
  rawPurpose?: string
  rawDescription?: string
  hostLabel: string
  isRemoteHost: boolean
  server?: OrcaBotServerInfo
  serverOn?: string
  chatsCount?: number
  hasHomeChat?: boolean
}>

export declare function parseOrcaBotChatsJson(
  stdout: string | null
): Array<{ chatId: string; title: string; nativeGroupId?: string }>

export declare function discoverRealOrcaGroups(options?: {
  cliPath?: string | null
  bots?: readonly Record<string, unknown>[]
  runCliCommand?: (cliPath: string, args: readonly string[], timeoutMs: number) => Promise<string | null>
  maxConcurrency?: number
  perCallTimeoutMs?: number
  totalBudgetMs?: number
}): Promise<OrcaGroupSummary[]>

export declare function writeClipboardTextSafe(
  text: string,
  options?: {
    platform?: string
    pbcopyBin?: string
    timeoutMs?: number
    spawnImpl?: (...args: unknown[]) => unknown
  }
): Promise<{ ok: boolean; error?: string }>

export declare function buildLocalBotDirectoryIndex(
  orcaBotsDir: string,
  options?: { platform?: string }
): {
  canonicalBotsDir: string | null
  byId: Map<string, string>
  byNameLower: Map<string, string>
  bySlugLower: Map<string, string>
  displayNameById: Map<string, string>
}

export declare function slugifyProjectFileName(projectName?: string, projectId?: string): string

export declare function buildOvsProjectDocument(
  state: Record<string, unknown>
): Record<string, unknown>

export declare function persistOvsProjectFileSafe(options: {
  rootDir: string
  relativeSegments: string[]
  document: Record<string, unknown>
  createRootIfMissing?: boolean
  checkParentOrcaDir?: boolean
  createUnique?: boolean
  dirMode?: number
  fileMode?: number
  platform?: string
}): {
  created: boolean
  filePath: string
  relativePath: string
  canonicalRoot: string
}

export declare function invokeOrcaPluginOpenEditor(
  absFilePath: string,
  options?: {
    allowedRoot?: string
    stateDir?: string
    homeDir?: string
    cliPath?: string
    pluginKey?: string
    timeoutMs?: number
    runOpenCliCommand?: (
      bin: string,
      args: string[],
      opts: { shell: false; timeoutMs: number }
    ) => Promise<{
      exitCode: number
      stdout: string
      stderr: string
      timedOut: boolean
      spawnErrorCode: string | null
    }>
    platform?: string
  }
): Promise<{
  ok: boolean
  filePath?: string
  cliOutput?: unknown
  errorCode?: string
  messageZh?: string
}>

export declare function launchProjectInNativeEditor(options: {
  state: Record<string, unknown>
  requestedPath?: string | null
  createUnique?: boolean
  workspaceBridge?: {
    readContext(): Promise<{ workspaceId?: string } | null>
    listWorkspaces(): Promise<{
      workspaces: Array<{
        id: string
        path: string
        hostId: string | null
      }>
      truncated: boolean
    }>
    openWorkspace(workspaceId: string): Promise<{ opened: boolean }>
    openEditor(workspaceId: string, relativePath: string): Promise<{ opened: boolean }>
  } | null
  stateDir?: string
  homeDir?: string
  cliPath?: string
  pluginKey?: string
  timeoutMs?: number
  runOpenCliCommand?: (
    bin: string,
    args: string[],
    opts: { shell: false; timeoutMs: number }
  ) => Promise<{
    exitCode: number
    stdout: string
    stderr: string
    timedOut: boolean
    spawnErrorCode: string | null
  }>
  platform?: string
}): Promise<{
  ok: boolean
  editorOpen: boolean
  activeProjectPath: string | null
  relativePath?: string
  workspaceId?: string
  launchPath?: 'workspace_editor_open' | 'cli_plugin_open_editor'
  created?: boolean
  errorCode?: string
  messageZh: string
}>

export declare function resolveActiveWorkspaceRoot(workspaceBridge?: {
  readContext(): Promise<{ workspaceId?: string } | null>
  listWorkspaces(): Promise<{
    workspaces: Array<{
      id: string
      path: string
      hostId?: string | null
    }>
  }>
} | null): Promise<string | null>
export declare function resolveConfiguredMcpStateFilePath(options?: {
  workspaceRoot?: string | null
  allowStateDirFallback?: boolean
  stateDir?: string
  homeDir?: string
  platform?: string
}): string | null
export declare function readActiveRenderedClipProject(
  projectPath: string,
  workspaceRoot?: string | null
): Record<string, unknown> | null
export declare function readSharedMcpStateFileSafe(options?: {
  workspaceRoot?: string | null
  allowStateDirFallback?: boolean
  stateDir?: string
  homeDir?: string
  platform?: string
}): {
  filePath: string
  mtimeMs: number
  sha256: string
  rawState: unknown
} | null
export declare function writeSharedMcpStateFileAtomicSafe(
  state: unknown,
  options?: {
    workspaceRoot?: string | null
    allowStateDirFallback?: boolean
    stateDir?: string
    homeDir?: string
    platform?: string
  }
): { filePath: string; mtimeMs: number; sha256: string } | null
export declare function applyApprovedMotionProposalToProjectFileAtomic(
  projectFilePath: string | null | undefined,
  proposal: unknown,
  options?: {
    workspaceRoot?: string | null
    extraWorkspaceRoots?: string[]
    stateDir?: string
    homeDir?: string
    platform?: string
    nextRevision?: number
  }
): {
  ok: boolean
  updated: boolean
  blocked?: boolean
  code?: string
  writebackReason?: 'SYMLINK_BLOCKED' | 'OUTSIDE_WORKSPACE_SANDBOX'
  filePath?: string
  clipId?: string
  revision?: number
  reason?: string
}

export interface LiveMcpIntermediateEvent {
  readonly eventId: string
  readonly projectPath?: string
  readonly projectId?: string
  readonly turnTag?: string
  readonly botId?: string
  readonly displayName?: string
  readonly toolName: string
  readonly phase: 'start' | 'progress' | 'media' | 'complete'
  readonly argsHint?: string
  readonly summary?: string
  readonly mediaPath?: string
  readonly mediaKind?: 'image' | 'video' | 'audio' | 'file'
  readonly caption?: string
  readonly timestampIso: string
}

export declare function readLiveMcpEvents(options?: {
  stateDir?: string
  homeDir?: string
  platform?: string
}): LiveMcpIntermediateEvent[]

export declare function emitLiveMcpEvent(
  rawEvent: {
    eventId?: string
    projectPath?: string
    projectId?: string
    turnTag?: string
    botId?: string
    displayName?: string
    toolName: string
    phase?: 'start' | 'progress' | 'media' | 'complete'
    argsHint?: unknown
    summary?: unknown
    mediaPath?: string
    mediaKind?: 'image' | 'video' | 'audio' | 'file'
    caption?: string
    timestampIso?: string
  },
  options?: {
    stateDir?: string
    homeDir?: string
    platform?: string
  }
): LiveMcpIntermediateEvent
