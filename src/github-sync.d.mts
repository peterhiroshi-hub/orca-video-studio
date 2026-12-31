export type GitHubBindingStatus =
  | 'not_connected'
  | 'auth_required'
  | 'bound_clean'
  | 'dirty_changes'
  | 'syncing'
  | 'error'

export interface GitHubBindingState {
  status: GitHubBindingStatus
  repoFullName?: string
  branch?: string
  lastCommitSha?: string
  lastCommitSummary?: string
  pendingChangeSummary?: string[]
  openPrUrl?: string
  authGuidanceText?: string
  managedByBot: boolean
  lastSyncedAtIso?: string
  aheadCount?: number
  behindCount?: number
  diverged?: boolean
  remoteHeadSha?: string
}

export type GitHubBotActionKind =
  | 'connect_repo'
  | 'init_backup'
  | 'commit_version'
  | 'create_variant_branch'
  | 'open_review_pr'
  | 'pull_remote'
  | 'sync_smart'
  | 'inspect_binding'

export interface GitHubSyncActionInput {
  schemaVersion?: string
  bridgeProtocolVersion?: string
  expectedRevision?: number
  expectedProjectId?: string
  action: GitHubBotActionKind
  projectFilePath: string
  repoFullName?: string
  visibility?: 'private' | 'public'
  branchName?: string
  commitMessage?: string
  prTitle?: string
  prBody?: string
  includeExports?: boolean
  conflictPreference?: 'prefer_local' | 'prefer_remote'
  keepConflictCopyTimeline?: boolean
  fetchRemote?: boolean
  actor?: string
  applyMode?: string
  reason?: string
}

export interface GitHubSyncActionResult {
  ok: boolean
  action: GitHubBotActionKind
  binding: GitHubBindingState
  code?: string
  message: string
  commitSha?: string
  branch?: string
  openPrUrl?: string
  repoUrl?: string
  createdRepo?: boolean
  mergedProject?: Record<string, unknown>
  smartMergeSummary?: string
  blockedFiles?: Array<{ path: string; sizeBytes: number }>
}

export interface ExecuteGitHubSyncActionOptions {
  allowedRoots: readonly string[]
  gitBinary?: string
  ghBinary?: string
  env?: Readonly<Record<string, string | undefined>>
  allowNetworkPush?: boolean
  timeoutMs?: number
}

export declare const OVS_GITHUB_MAX_MEDIA_FILE_BYTES: number
export declare const GITHUB_AUTH_REQUIRED_GUIDANCE: string
export declare const OVS_GITHUB_DEFAULT_GITIGNORE_ENTRIES: readonly string[]
export declare const MANDATORY_GIT_CONFIG_OVERRIDES: readonly string[]

export declare function buildSafeVcsEnv(
  customEnv?: Readonly<Record<string, string | undefined>>
): Record<string, string | undefined>

export declare function isAllowedLocalGitConfigKey(rawKey: string): boolean
export declare function isAllowedGitHubHttpsRemoteUrl(rawUrl: string): boolean
export declare function isValidGitBranchName(branchName: string): boolean
export declare function isValidGitHubRepoSlug(repoFullName: string): boolean
export declare function isValidGitCommitMessage(message: string): boolean
export declare function buildMergedGitignoreContent(existingContent?: string): string
export declare function parseGitHubRepoSlugFromRemoteUrl(remoteUrl: string): string | undefined
export declare function extractGitHubPrUrl(stdout: string): string | undefined
export declare function resolvePathFollowingSymlinksStrict(targetPath: string, label?: string): string
export declare function resolveSandboxPathStrict(
  candidatePath: string,
  allowedRoots: readonly string[],
  label?: string
): string

export declare function inspectGitHubBinding(options: {
  projectFilePath: string
  allowedRoots: readonly string[]
  gitBinary?: string
  ghBinary?: string
  env?: Readonly<Record<string, string | undefined>>
  requireGitHubAuth?: boolean
  fetchRemote?: boolean
  timeoutMs?: number
}): Promise<GitHubBindingState>

export declare function executeGitHubSyncAction(
  rawRequest: GitHubSyncActionInput,
  options: ExecuteGitHubSyncActionOptions
): Promise<GitHubSyncActionResult>

export interface GitVersionCommitSummary {
  sha: string
  shortSha: string
  committedAtIso: string
  authorName: string
  subject: string
  isHead: boolean
  isAutoCheckpoint: boolean
  isRollback: boolean
}

export interface GitVersionHistoryResult {
  ok: boolean
  isGitRepo: boolean
  branch?: string
  headSha?: string
  commits: GitVersionCommitSummary[]
}

export interface CreateLocalGitCheckpointResult {
  ok: boolean
  skipped?: boolean
  noChanges?: boolean
  commitSha?: string
  code?: string
  blockedFiles?: Array<{ path: string; sizeBytes: number }>
  binding?: GitHubBindingState
  message: string
}

export interface RollbackGitVersionResult {
  ok: boolean
  code?: string
  message: string
  commitSha?: string
  rolledBackToSha?: string
  restoredProject?: Record<string, unknown>
  binding?: GitHubBindingState
}

export declare function listGitVersionHistory(options: {
  projectFilePath: string
  allowedRoots: readonly string[]
  limit?: number
  gitBinary?: string
  env?: Readonly<Record<string, string | undefined>>
  timeoutMs?: number
}): Promise<GitVersionHistoryResult>

export declare function createLocalGitCheckpoint(options: {
  projectFilePath: string
  allowedRoots: readonly string[]
  message?: string
  includeExports?: boolean
  gitBinary?: string
  ghBinary?: string
  env?: Readonly<Record<string, string | undefined>>
  timeoutMs?: number
}): Promise<CreateLocalGitCheckpointResult>

export declare function rollbackGitVersion(options: {
  projectFilePath: string
  allowedRoots: readonly string[]
  targetSha: string
  reason?: string
  includeExports?: boolean
  gitBinary?: string
  ghBinary?: string
  env?: Readonly<Record<string, string | undefined>>
  timeoutMs?: number
}): Promise<RollbackGitVersionResult>

export declare function executeGitHubSyncActionFromEnv(
  rawRequest: GitHubSyncActionInput,
  fallbackRoots?: readonly string[]
): Promise<GitHubSyncActionResult>
