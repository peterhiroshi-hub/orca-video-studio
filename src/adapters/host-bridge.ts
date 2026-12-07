// Platform-agnostic outer host adapter contract (`PRD-OVS-20 v2.1` §4.7.1, Oracle #20).
//
// Zero host-specific runtime globals and zero `node:*` imports.
// Every editor module (`src/editor/**`), bridge kernel (`src/bridge-core.mjs`),
// and MCP server (`src/mcp-server.mjs`) consumes only this contract so the
// plugin can run identically inside Orca Desktop, generic MCP platforms, or
// custom multi-Agent hosts.

export type BotRoleId =
  | 'director-bot'
  | 'visual-grade-bot'
  | 'audio-beat-bot'
  | 'edit-export-bot'

export type BotStaticTargetAnchor =
  | 'zone:preview'
  | 'zone:split_compare'
  | 'zone:pro_inspector'
  | 'track:V1'
  | 'track:T1'
  | 'track:A1'
  | 'track:S1'

export type BotClipTargetAnchor = `clip:${string}`
export type BotTargetAnchor = BotStaticTargetAnchor | BotClipTargetAnchor
export type BotPresenceStatus = 'working' | 'waiting_approval' | 'idle'

/**
 * Compatible with `@ovs/core-schema` `BotPresenceStateSchema`.
 */
export interface BotPresenceState {
  botId: string
  role: BotRoleId
  displayNameZh: string
  colorHex: string
  status: BotPresenceStatus
  targetAnchor: BotTargetAnchor
  relativeOffset?: { x: number; y: number }
  actionBubbleZh: string
  progressPct?: number
  updatedAtIso: string
  ttlMs: number
}

export interface HostBotDirectoryEntry {
  id: string
  name: string
  status: 'online' | 'offline'
}

export interface HostTheme {
  colorScheme: 'light' | 'dark'
}

export interface HostBridgeEnvelope<TPayload = unknown> {
  readonly hostId: string
  readonly method: string
  readonly payload: TPayload
  readonly timeoutMs?: number
  readonly timestampIso: string
}

export type StructuredSessionContent =
  | { kind: 'text'; text: string }
  | { kind: 'bytes'; bytes: ArrayBuffer }

export interface StructuredSessionOptions<T> {
  decode: (content: StructuredSessionContent) => T
  encode: (value: T) => StructuredSessionContent
  merge?: (base: T, outside: T, mine: T) => T
  debounceMs?: number
}

export interface StructuredSessionHandle<T> {
  readonly value: T
  readonly readOnly: boolean
  change(next: T): void
  flush(): Promise<void>
  onReplace(handler: (value: T) => void): () => void
  dispose(): void
}

export interface HostReadinessProbeResult {
  status: 'not_installed' | 'installed_not_running' | 'plugin_missing' | 'ready'
  orcaAppInstalled: boolean
  orcaCliPath: string | null
  runtimeReachable: boolean
  pluginInstalled: boolean
  recommendedActionZh: string
  installPluginCommand: string
  checkedAtIso: string
}

/**
 * Canonical 6-domain pluggable outer host adapter (`PRD-OVS-20 v2.1` §4.7.1).
 */
export interface AgentHostAdapter {
  readonly hostId: string
  readonly sessionStorage: {
    loadProject(ref?: string): Promise<{ text: string; path?: string }>
    saveProject(
      text: string,
      expectedRevision?: number
    ): Promise<{ ok: boolean; revision: number }>
    subscribeExternalChanges(cb: (nextText: string) => void): () => void
    openStructuredSession?<T>(
      options: StructuredSessionOptions<T>
    ): Promise<StructuredSessionHandle<T>>
  }
  readonly panelMessaging: {
    request<TReq, TRes>(method: string, input: TReq, timeoutMs?: number): Promise<TRes>
    handle<TReq, TRes>(method: string, fn: (input: TReq) => Promise<TRes>): () => void
    subscribeEvent?<TPayload = unknown>(event: string, cb: (payload: TPayload) => void): () => void
  }
  readonly botDirectory: {
    listAvailableBots(): Promise<Array<HostBotDirectoryEntry>>
  }
  readonly commandInvocation: {
    invokeHostCommand(commandId: string, args?: Record<string, unknown>): Promise<unknown>
  }
  readonly fileOpenSave: {
    openFileDialog(extensions: string[]): Promise<{ path: string; text: string } | null>
    saveAsDialog(
      suggestedName: string,
      mimeType: string,
      bytes: Uint8Array
    ): Promise<{ savedPath?: string; cancelled?: boolean }>
  }
  readonly presenceTransport: {
    publishBotPresence(presence: BotPresenceState[]): Promise<void>
    subscribeBotPresence(cb: (presence: BotPresenceState[]) => void): () => void
  }
  /** Optional host UI theme subscription (decouples editor frames from host event globals). */
  subscribeTheme?(cb: (theme: HostTheme) => void): () => void
  /** Optional host readiness probe for the `Orca Bots` popover. */
  probeHostReadiness?(): Promise<HostReadinessProbeResult>
}

/**
 * Canonical type alias for platform-agnostic host integration (`PRD-OVS-20 v2.1` §4.7.1).
 */
export type StudioHostBridge = AgentHostAdapter

export const DEFAULT_OVS_HOST_BOTS: ReadonlyArray<HostBotDirectoryEntry> = Object.freeze([
  Object.freeze({ id: 'director-bot', name: '🎬 分镜导演 Bot', status: 'online' }),
  Object.freeze({ id: 'visual-grade-bot', name: '🎨 视觉调色 Bot', status: 'online' }),
  Object.freeze({ id: 'audio-beat-bot', name: '🎵 音频节拍 Bot', status: 'online' }),
  Object.freeze({ id: 'edit-export-bot', name: '✂️ 字幕导出 Bot', status: 'online' })
])

export function createHostBridgeEnvelope<TPayload>(
  hostId: string,
  method: string,
  payload: TPayload,
  timeoutMs?: number
): HostBridgeEnvelope<TPayload> {
  return {
    hostId,
    method,
    payload,
    ...(timeoutMs !== undefined ? { timeoutMs } : {}),
    timestampIso: new Date().toISOString()
  }
}

export function extractDocumentRevision(text: string, fallback = 0): number {
  try {
    const parsed = JSON.parse(text) as { revision?: unknown }
    if (
      typeof parsed?.revision === 'number' &&
      Number.isSafeInteger(parsed.revision) &&
      parsed.revision >= 0
    ) {
      return parsed.revision
    }
  } catch {
    // Non-JSON or malformed text falls back cleanly
  }
  return fallback
}
