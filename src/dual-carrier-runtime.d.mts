export declare const ACTIVE_SESSION_FILENAME: string
export declare const STUDIO_BOTS_REGISTRY_FILENAME: string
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
