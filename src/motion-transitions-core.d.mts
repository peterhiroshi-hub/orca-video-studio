export declare const ITEM809_LICENSE_POLICY: string
export declare const CLIP_TRANSITION_PRESET_IDS: readonly string[]
export declare const CLIP_TRANSITION_EASINGS: readonly string[]
export declare const CLIP_TRANSITION_EDGES: readonly string[]
export declare const MIT_GL_TRANSITION_MANIFEST: readonly Record<string, unknown>[]
export declare const COMMERCIAL_MOTION_TEMPLATE_IDS: readonly string[]
export declare const COMMERCIAL_MOTION_TEMPLATES: readonly Record<string, unknown>[]
export declare const DOTLOTTIE_SECURITY_LIMITS: Readonly<{
  maxArchiveBytes: number
  maxEntries: number
  maxTotalUncompressedBytes: number
  maxEntryBytes: number
  maxCompressionRatio: number
}>
export declare const MAX_INLINE_LOTTIE_PAYLOAD_BYTES: number
export declare const RESERVED_OBJECT_KEYS: ReadonlySet<string>

export declare function assertNoReservedKeysRecursive(
  value: unknown,
  fieldPath?: string,
  errorCode?: string,
  maxDepth?: number
): Record<string, unknown> | null

export declare function parseJsonRejectingReservedKeys(
  rawText: string,
  errorCode?: string,
  label?: string
): { ok: true; value: unknown } | { ok: false; statusCode: number; code: string; messageZh: string }

export declare function assertOfflineSafeLottieTree(
  root: unknown,
  rootLabel?: string,
  maxDepth?: number
): Record<string, unknown> | null

export declare function listMotionAndTransitionsState(
  rawInput?: Record<string, unknown>
): Record<string, unknown>

export declare function applyTransitionState(
  state: Record<string, unknown>,
  rawInput: Record<string, unknown>
): Record<string, unknown>

export declare function applyMotionGraphicState(
  state: Record<string, unknown>,
  rawInput: Record<string, unknown>
): Record<string, unknown>

export declare function validateLottieDocumentStrict(
  rawDoc: unknown,
  options?: { allowExternalSourceRef?: boolean }
): Record<string, unknown>

export declare function applyAeTemplateState(
  state: Record<string, unknown>,
  rawInput: Record<string, unknown>,
  parsedTemplate: Record<string, unknown> | (() => Record<string, unknown>)
): Record<string, unknown>

export declare function formatMotionProposalTitleZh(proposal: unknown): string

export declare function resolveMotionProposalState(
  state: Record<string, unknown>,
  rawInput: Record<string, unknown>
): Record<string, unknown>
