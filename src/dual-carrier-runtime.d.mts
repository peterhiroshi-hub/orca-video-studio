export declare const ACTIVE_SESSION_FILENAME: string
export declare const STUDIO_BOTS_REGISTRY_FILENAME: string
export declare const ORCA_PLUGIN_KEY: string
export declare const EDITOR_OPEN_CLI_TIMEOUT_MS: number
export declare const MAX_LOCAL_BOT_FILE_BYTES: number
export declare const MAX_DISCOVERY_BUDGET_MS: number
export declare const MAX_BOT_TOOLS_CONCURRENCY: number
export declare const PER_BOT_TOOLS_TIMEOUT_MS: number
export declare const BOT_DISCOVERY_CACHE_TTL_MS: number

export declare class StateStoreSecurityError extends Error {
  readonly code: 'STATE_SYMLINK_BLOCKED'
  readonly statusCode: 403
  constructor(code: 'STATE_SYMLINK_BLOCKED', message: string)
}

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
}): string
export declare function resolveStudioBotsRegistryPath(options?: {
  stateDir?: string
  homeDir?: string
}): string
export declare function backupCorruptJsonFile(targetPath: string): string | null
export declare function validateActiveSessionPointer(raw: unknown): Record<string, unknown> | null
export declare function writeActiveStudioSessionPointer(
  rawPointer: Record<string, unknown>,
  options?: { stateDir?: string; homeDir?: string }
): {
  pointer: Record<string, unknown>
  filePath: string
  writeDurationMs: number
}
export declare function readActiveStudioSessionPointer(options?: {
  stateDir?: string
  homeDir?: string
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
export declare function authorizeStudioBot(
  input?: Record<string, unknown>,
  options?: { stateDir?: string; homeDir?: string }
): {
  ok: boolean
  botId: string
  action: 'bind' | 'unbind'
  linkedBotIds: string[]
  mcpAttached: boolean
  messageZh: string
}
export declare function proposeNewStudioBot(
  input?: Record<string, unknown>,
  options?: Record<string, unknown>
): Promise<{
  ok: boolean
  invokedOfferCli: boolean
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
}>

export declare function buildLocalBotDirectoryIndex(
  orcaBotsDir: string,
  options?: { platform?: string }
): {
  canonicalBotsDir: string | null
  byId: Map<string, string>
  byNameLower: Map<string, string>
  bySlugLower: Map<string, string>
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
