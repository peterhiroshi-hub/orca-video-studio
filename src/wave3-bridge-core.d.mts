export declare const TIMELINE_EDIT_OP_TYPES: readonly string[]
export declare const STUDIO_BOT_ROLES: readonly string[]
export declare const EXECUTION_PERMISSION_MODES: readonly string[]
export declare const SHOT_SEMANTIC_CLASSES: readonly string[]
export declare const BOT_ROLE_META: Readonly<Record<string, Record<string, unknown>>>
export declare const DEFAULT_FAL_MODEL_CATALOG: readonly Record<string, unknown>[]
export declare const DEFAULT_MODEL_POOL_CONFIG: Record<string, unknown>
export declare const BUILTIN_LOCAL_PERSPECTIVE_BOTS: readonly Record<string, unknown>[]

export declare function getMinClipDurationFrames(fps: number): number
export declare function classifyStudioBotLinkState(signals: Record<string, unknown>): string
export declare function createBuiltinLocalPerspectiveBots(
  defaultResponderBotId?: string | null
): Array<Record<string, unknown>>
export declare function createDefaultCollaborationRoomState(
  discoveredBots?: readonly Record<string, unknown>[],
  existingMessages?: readonly Record<string, unknown>[],
  preferredDefaultLeadId?: string | null
): Record<string, unknown>
export declare function inspectTimelineState(
  state: Record<string, unknown>,
  options?: { projectPath?: string | null }
): Record<string, unknown>
export declare function proposeTimelineEditState(
  state: Record<string, unknown>,
  rawInput: unknown,
  options?: { projectPath?: string | null; nowIso?: string }
): Record<string, unknown>
export declare function parseFileReferencePaths(content: string): string[]
export declare function parseLeadingSlashCommand(content: string): string | undefined
export declare function extractRawMentionHandles(content: string): string[]
export declare function routeRoomMessageState(
  roomState: Record<string, unknown>,
  discoveredBots: readonly Record<string, unknown>[],
  input: Record<string, unknown>
): Record<string, unknown>
export declare function sendRoomMessageState(
  state: Record<string, unknown>,
  discoveredBots: readonly Record<string, unknown>[],
  input: Record<string, unknown>
): Record<string, unknown>
export declare function postRoomMessageState(
  state: Record<string, unknown>,
  input: Record<string, unknown>
): Record<string, unknown>
export declare function buildActiveSessionPointerFromState(
  state: Record<string, unknown>,
  options?: Record<string, unknown>
): Record<string, unknown>
export declare function syncNeedsMeState(
  state: Record<string, unknown>,
  input?: Record<string, unknown>
): Record<string, unknown>
export declare function classifyShotSemanticClass(input?: Record<string, unknown>): string
export declare function selectModelForShotState(rawInput?: Record<string, unknown>): Record<string, unknown>
