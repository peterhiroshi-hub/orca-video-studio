// Type declarations for `src/bridge-core.mjs` (`ovs.bridge.v1`).

export declare const OVS_BRIDGE_SCHEMA_VERSION: 'ovs.bridge.v1'
export declare const OVS_CORE_SCHEMA_VERSION: '1.0.0'
export declare const OVS_BRIDGE_PROTOCOL_VERSION: '1.0.0'
export declare const OVS_BRIDGE_PROTOCOL_VERSION_V1_1: '1.1.0'
export declare const OVS_BRIDGE_PROTOCOL_VERSION_V1_2: '1.2.0'
export declare const SUPPORTED_BRIDGE_PROTOCOL_VERSIONS: readonly ['1.0.0', '1.1.0', '1.2.0']
export declare const OVS_STORAGE_KEY: 'ovs.studioState.v1'
export declare const DEFAULT_WORKBENCH_URL: 'http://127.0.0.1:5178'
export declare const DEFAULT_FPS: 24

export declare const AI_MODEL_IDS: readonly ['veo', 'kling', 'runway', 'flux', 'comfyui']
export type AiModelId = (typeof AI_MODEL_IDS)[number]

export declare const PROVIDER_IDS: readonly ['veo', 'kling', 'runway', 'flux', 'comfyui', 'mock']
export type ProviderId = (typeof PROVIDER_IDS)[number]

export declare const ASSET_LOCK_KINDS: readonly ['character', 'product', 'scene', 'brand_style']
export type AssetLockKind = (typeof ASSET_LOCK_KINDS)[number]

export declare const CONNECTOR_TIERS: readonly ['builtin_baseline', 'external_enhanced']
export type ConnectorTier = (typeof CONNECTOR_TIERS)[number]

export declare const LIP_SYNC_MODES: readonly ['none', 'builtin_vad', 'external_phoneme']
export type LipSyncMode = (typeof LIP_SYNC_MODES)[number]

export declare const BOT_PATCH_MODES: readonly ['propose_only', 'human_confirmed_apply']
export type BotPatchMode = (typeof BOT_PATCH_MODES)[number]

export declare const BOT_TIMELINE_EDIT_ACTIONS: readonly [
  'replace_clip',
  'trim_clip',
  'snap_to_beats',
  'upsert_subtitle',
  'apply_ae_template'
]
export type BotTimelineEditAction = (typeof BOT_TIMELINE_EDIT_ACTIONS)[number]

export declare const GITHUB_BOT_ACTION_KINDS: readonly [
  'connect_repo',
  'init_backup',
  'commit_version',
  'create_variant_branch',
  'open_review_pr',
  'inspect_binding'
]
export type GitHubBotActionKind = (typeof GITHUB_BOT_ACTION_KINDS)[number]

export type ExternalConnectorSpec = {
  readonly connectorId: string
  readonly displayName: string
  readonly capability: string
  readonly tier: ConnectorTier
  readonly headlessOnly: true
  readonly fallbackConnectorId: string | null
}

export declare const EXTERNAL_CONNECTOR_CATALOG: readonly ExternalConnectorSpec[]

export declare const BRIDGE_ERROR_CODES: readonly [
  'REVISION_CONFLICT',
  'ANCHOR_KIND_MISMATCH',
  'UNAUTHORIZED_APPLY',
  'INVARIANT_VIOLATION',
  'UNSUPPORTED_PROTOCOL_VERSION',
  'UPSTREAM_ERROR',
  'SANDBOX_VIOLATION'
]
export type BridgeErrorCode = (typeof BRIDGE_ERROR_CODES)[number]

export declare const BRIDGE_ACTORS: readonly ['human-workbench', 'orca-plugin']
export type BridgeActor = (typeof BRIDGE_ACTORS)[number]
export declare const LOCKED_HOST_ACTOR: 'orca-plugin'

export declare const BRIDGE_APPLY_MODES: readonly ['propose_only', 'commit']
export type BridgeApplyMode = (typeof BRIDGE_APPLY_MODES)[number]

export declare const EXPORT_FORMATS: readonly ['otio', 'fcpxml', 'edl', 'mp4']
export type ExportFormat = (typeof EXPORT_FORMATS)[number]

export declare const AI_MODEL_CATALOG: Readonly<
  Record<
    AiModelId,
    {
      readonly id: AiModelId
      readonly label: string
      readonly provider: string
      readonly baseLatencyMs: number
      readonly baseScore: number
      readonly defaultDurationSec: number
      readonly styleHint: string
    }
  >
>

export declare const GRADE_PRESET_IDS: readonly ['rec709', 'teal_orange', 'kodak_2383', 'bw_contrast']
export type GradePresetId = (typeof GRADE_PRESET_IDS)[number]

export declare const GRADE_PRESET_CATALOG: Readonly<
  Record<
    GradePresetId,
    {
      readonly id: GradePresetId
      readonly label: string
      readonly lutName: string
      readonly defaultIntensity: number
      readonly description: string
    }
  >
>

export declare const TRACK_IDS: readonly ['V1', 'V2', 'A1', 'S1']
export type TrackId = (typeof TRACK_IDS)[number]
export type TrackKind = 'Video' | 'Audio' | 'Subtitle'
export type StudioBridgeMode = 'standalone' | 'core-linked'

export type RationalTime = {
  value: number
  rate: number
}

export type TimeRange = {
  startTime: RationalTime
  duration: RationalTime
}

export type SavedClipAnchor = {
  anchorKind: 'saved_clip'
  trackId: string
  clipId: string
  timelineRange: TimeRange
}

export type SavedRangeAnchor = {
  anchorKind: 'saved_range'
  trackId: string
  timelineRange: TimeRange
}

export type CandidateTakeAnchor = {
  anchorKind: 'candidate_take'
  batchId: string
  variantId: string
  takeId: string
  trackId?: string
  clipId?: string
}

export type OvsBridgeV1Anchor = SavedClipAnchor | SavedRangeAnchor | CandidateTakeAnchor

export type CandidateTake = {
  entityKind: 'candidate_take'
  batchId: string
  takeId: string
  variantId: string
  providerId: ProviderId
  model: AiModelId
  modelName?: string
  prompt: string
  status: 'ready' | 'promoted' | 'discarded'
  durationSec: number
  score: number
  latencyMs: number
  seed: number
  previewSummary: string
  promotedClipId: string | null
  assetUri?: string
}

export type GenerationBatch = {
  batchId: string
  prompt: string
  status: string
  mode: StudioBridgeMode
  createdAt: number
  models: AiModelId[]
  targetTrackId?: string
  targetClipId?: string
  providers: ProviderId[]
  takes: CandidateTake[]
}

export type SavedClip = {
  entityKind: 'saved_clip' | 'candidate_take'
  clipId: string
  trackId: string
  name: string
  startSec: number
  durationSec: number
  sourceBatchId: string | null
  sourceTakeId: string | null
  model: AiModelId | null
  modelName?: string | null
  gradePreset: GradePresetId
  lutIntensity: number
  startFrame?: number
  durationFrames?: number
  sourceInFrame?: number
  sourceOutFrame?: number
  mediaAssetId?: string
  mediaRef?: { uri: string; kind: string; mimeType?: string }
  text?: string
  subtitleStyle?: BridgeJsonObject
  subtitleSpeaker?: string
  transitionIn?: BridgeJsonObject
  transitionOut?: BridgeJsonObject
  motion3D?: BridgeJsonObject
  postprocessing?: BridgeJsonObject
  mathExplainer?: BridgeJsonObject
  metadata?: BridgeJsonObject
}

export type TimelineTrack = {
  id: string
  trackId: string
  coreTrackId: string
  name: string
  kind: TrackKind
  solo?: boolean
  muted?: boolean
  locked?: boolean
  lockedBy?: string
  lockState?: string
  metadata?: BridgeJsonObject
  clipIds: string[]
  clips: SavedClip[]
}

export type BridgeStatus = {
  mode: StudioBridgeMode
  workbenchUrl: string
  reachable: boolean
  lastCheckedAt: number
  note: string
}

export type AssetConsistencyLock = {
  entityKind: 'asset_lock'
  lockId: string
  assetId: string
  assetKind: AssetLockKind
  name: string
  referenceUris: string[]
  colorPalette?: string[]
  stylePrompt?: string
  negativePrompt?: string
  seed?: number
  strength: number
  status: 'proposed' | 'locked' | 'archived'
  updatedAt: number
}

export type VoiceProfile = {
  entityKind: 'voice_profile'
  profileId: string
  name: string
  provider: ConnectorTier
  voiceId: string
  language: string
  emotionStyle?: string
  speakingRate: number
  targetLufs: number
  duckingDb: number
  bgmStyle?: string
  status: 'proposed' | 'active'
  updatedAt: number
}

export type AvSyncAnchor = {
  entityKind: 'av_sync_anchor'
  syncAnchorId: string
  trackId: string
  clipId: string | null
  beatBpm: number
  beatOffsetSec: number
  snapToleranceMs: number
  cutPointsSec: number[]
  lipSyncMode: LipSyncMode
  targetLufs: number
  truePeakMaxDbtp: number
  status: 'proposed' | 'applied'
  updatedAt: number
}

export type ExternalConnectorStatus = {
  connectorId: string
  displayName: string
  capability: string
  tier: ConnectorTier
  configured: boolean
  reachable: boolean
  headlessOnly: true
  status: 'ready' | 'not_configured' | 'fallback_to_builtin'
  fallbackConnectorId: string | null
}

export type BridgeJsonValue =
  | string
  | number
  | boolean
  | null
  | BridgeJsonValue[]
  | { [key: string]: BridgeJsonValue }

export type BridgeJsonObject = { [key: string]: BridgeJsonValue }

export type StudioProjectState = {
  schemaVersion: 'ovs.bridge.v1'
  coreSchemaVersion: '1.0.0'
  projectId: string
  projectEpoch: string
  projectName: string
  fps: number
  revision: number
  activeGradePreset: GradePresetId
  bridge: BridgeStatus
  playhead: RationalTime
  selectionAnchor: OvsBridgeV1Anchor | null
  tracks: TimelineTrack[]
  nodeGraphs?: Array<BridgeJsonObject & { id: string }>
  luts?: Array<BridgeJsonObject & { id: string }>
  batches: GenerationBatch[]
  assetLocks: AssetConsistencyLock[]
  voiceProfiles: VoiceProfile[]
  syncAnchors: AvSyncAnchor[]
  activeTakes: Record<string, string | null>
  updatedAt: number
  activeProjectPath?: string | null
  botPresence?: BridgeJsonObject[]
  botActions?: BridgeJsonObject[]
  pendingBotPatches?: BridgeJsonObject[]
  pendingTimelineProposals?: BridgeJsonObject[]
  pendingMotionProposals?: BridgeJsonObject[]
  pendingNeedsMeCards?: BridgeJsonObject[]
  orcaConnection?: BridgeJsonObject
  githubBinding?: BridgeJsonObject
  permissionMode?: 'ask_before_generating' | 'auto_within_budget'
  budgetGuard?: {
    singleStepCapUsd?: number
    sessionCapUsd?: number
    cycleCapUsd?: number
    autoApproveThresholdUsd?: number
  }
  modelPoolConfig?: BridgeJsonObject
  costLedger?: BridgeJsonObject[]
  linkedBotIds?: string[]
  defaultResponderBotId?: string | null
  linkedGroupLabel?: string | null
  collaborationRoom?: BridgeJsonObject
  beatMarkers?: BridgeJsonObject[]
}

export type OvsBridgeV1State = StudioProjectState

export type SelectionSnapshot = {
  schemaVersion: 'ovs.bridge.v1'
  coreSchemaVersion: '1.0.0'
  projectId: string
  revision: number
  playhead: RationalTime
  selectionAnchor: OvsBridgeV1Anchor | null
}

export type ProposeGenerationInput = {
  schemaVersion?: string
  bridgeProtocolVersion?: string
  expectedRevision?: number
  expectedProjectId?: string
  actor?: BridgeActor
  applyMode?: BridgeApplyMode
  prompt: string
  models?: AiModelId[]
  durationSec?: number
  targetTrackId?: string
  targetClipId?: string
  reason?: string
}

export type DispatchBatchInput = ProposeGenerationInput

export type ProposeGenerationResult = {
  ok: true
  committed: boolean
  proposal?: Record<string, unknown>
  batch?: GenerationBatch
  state: StudioProjectState
}

export type PromoteTakeInput = {
  schemaVersion?: string
  bridgeProtocolVersion?: string
  batchId: string
  takeId: string
  variantId?: string
  targetTrackId?: string
  targetAnchor?: OvsBridgeV1Anchor
  expectedRevision: number
  expectedProjectId?: string
  clipName?: string
  actor?: BridgeActor
  applyMode?: BridgeApplyMode
  reason?: string
}

export type PromoteTakeResult = {
  ok: true
  committed: boolean
  proposal?: Record<string, unknown>
  clip?: SavedClip
  state: StudioProjectState
}

export type UpdateGradeInput = {
  schemaVersion?: string
  bridgeProtocolVersion?: string
  gradePreset: GradePresetId
  expectedRevision: number
  expectedProjectId?: string
  targetClipId?: string | null
  clipId?: string | null
  targetAnchor?: OvsBridgeV1Anchor
  lutIntensity?: number
  gradeParams?: Record<string, unknown>
  actor?: BridgeActor
  applyMode?: BridgeApplyMode
  reason?: string
}

export type SetGradePresetInput = UpdateGradeInput

export type UpdateGradeResult = {
  ok: true
  committed: boolean
  proposal?: Record<string, unknown>
  state: StudioProjectState
}

export type ExportPlanInput = {
  schemaVersion?: string
  bridgeProtocolVersion?: string
  format?: ExportFormat
  expectedRevision?: number
  actor?: BridgeActor
}

export type OtioExportSummary = {
  ok: true
  schemaVersion: 'ovs.bridge.v1'
  coreSchemaVersion: '1.0.0'
  format: ExportFormat
  otioVersion: '0.16.0'
  projectId: string
  projectName: string
  revision: number
  fps: number
  trackCount: number
  clipCount: number
  totalDurationSec: number
  otioJson: string
}

export type BridgeErrorPayload = {
  ok: false
  code: BridgeErrorCode
  committed?: boolean
  message: string
  currentRevision?: number
  expectedRevision?: number
  reason?: string
  existingClipId?: string
  upstreamStatus?: number
}

export declare class BridgeContractError extends Error {
  readonly code: BridgeErrorCode
  readonly committed?: boolean
  readonly currentRevision?: number
  readonly expectedRevision?: number
  readonly reason?: string
  readonly existingClipId?: string
  readonly upstreamStatus?: number
  constructor(
    code: BridgeErrorCode,
    message: string,
    details?: {
      committed?: boolean
      currentRevision?: number
      expectedRevision?: number
      reason?: string
      existingClipId?: string
      upstreamStatus?: number
    }
  )
  toPayload(): BridgeErrorPayload
}

export declare function generateUniqueEpoch(): string
export declare function isBridgeErrorCode(value: unknown): value is BridgeErrorCode
export declare function isSafeRevision(value: unknown): value is number
export declare function isNormalizedScore(value: unknown): value is number
export declare function isLoopbackWorkbenchUrl(rawUrl: string): boolean
export declare function assertSafeRevision(value: unknown, fieldName?: string): void
export declare function assertProtocolVersion(input: unknown): void
export declare function assertLockedHostActor(
  input: unknown,
  options?: {
    trustedHostActor?: 'human-workbench'
    surface?: string
  }
): BridgeActor
export declare function resolveActorAndApplyMode(
  input: { actor?: unknown; applyMode?: unknown } | undefined,
  options?: {
    trustedHostActor?: 'human-workbench'
    defaultApplyMode?: BridgeApplyMode
    applyMode?: BridgeApplyMode
    surface?: string
  }
): { actor: BridgeActor; applyMode: BridgeApplyMode }
export declare function isAiModelId(value: unknown): value is AiModelId
export declare function isProviderId(value: unknown): value is ProviderId
export declare function isGradePresetId(value: unknown): value is GradePresetId
export declare function parsePreferredModels(raw: unknown): AiModelId[]
export declare function validateRemoteTakes(
  rawTakes: unknown,
  batchId: string,
  projectId?: string
): CandidateTake[]

export declare function createDefaultTrialProject(options?: {
  fps?: number
  workbenchUrl?: string
  now?: number
  bridgeNote?: string
  projectId?: string
  projectEpoch?: string
}): StudioProjectState
export declare const createBlankTrialProject: typeof createDefaultTrialProject

export declare function normalizeStudioState(
  raw: unknown,
  fallbackOptions?: {
    fps?: number
    workbenchUrl?: string
    now?: number
    bridgeNote?: string
    projectId?: string
    projectEpoch?: string
  }
): StudioProjectState

export declare function getSelectionState(
  state: StudioProjectState,
  input?: { schemaVersion?: string; bridgeProtocolVersion?: string; actor?: BridgeActor },
  options?: {
    trustedHostActor?: 'human-workbench'
    surface?: string
  }
): SelectionSnapshot

export declare function proposeGenerationState(
  state: StudioProjectState,
  input: ProposeGenerationInput,
  options?: {
    now?: number
    mode?: StudioBridgeMode
    batchId?: string
    remoteTakes?: unknown
    trustedHostActor?: 'human-workbench'
    defaultApplyMode?: BridgeApplyMode
    surface?: string
  }
): ProposeGenerationResult

export declare const dispatchBatchState: typeof proposeGenerationState

export declare function promoteTakeState(
  state: StudioProjectState,
  input: PromoteTakeInput,
  options?: {
    now?: number
    trustedHostActor?: 'human-workbench'
    defaultApplyMode?: BridgeApplyMode
    surface?: string
  }
): PromoteTakeResult

export declare function updateGradeState(
  state: StudioProjectState,
  input: UpdateGradeInput,
  options?: {
    now?: number
    trustedHostActor?: 'human-workbench'
    defaultApplyMode?: BridgeApplyMode
    surface?: string
  }
): UpdateGradeResult

export declare const setGradePresetState: typeof updateGradeState

export type UpsertAssetLockInput = {
  schemaVersion?: string
  bridgeProtocolVersion?: string
  expectedRevision: number
  expectedProjectId?: string
  lockId?: string
  assetId: string
  assetKind?: AssetLockKind
  name: string
  referenceUris?: string[]
  colorPalette?: string[]
  stylePrompt?: string
  negativePrompt?: string
  seed?: number
  strength?: number
  actor?: BridgeActor
  applyMode?: BridgeApplyMode
  reason?: string
}

export type UpsertAssetLockResult = {
  ok: true
  committed: boolean
  proposal?: Record<string, unknown>
  assetLock: AssetConsistencyLock
  state: StudioProjectState
}

export type UpsertVoiceProfileInput = {
  schemaVersion?: string
  bridgeProtocolVersion?: string
  expectedRevision: number
  expectedProjectId?: string
  profileId?: string
  name: string
  provider?: ConnectorTier
  voiceId: string
  language?: string
  emotionStyle?: string
  speakingRate?: number
  targetLufs?: number
  duckingDb?: number
  bgmStyle?: string
  actor?: BridgeActor
  applyMode?: BridgeApplyMode
  reason?: string
}

export type UpsertVoiceProfileResult = {
  ok: true
  committed: boolean
  proposal?: Record<string, unknown>
  voiceProfile: VoiceProfile
  state: StudioProjectState
}

export type ProposeAvSyncInput = {
  schemaVersion?: string
  bridgeProtocolVersion?: string
  expectedRevision: number
  expectedProjectId?: string
  syncAnchorId?: string
  trackId?: string
  clipId?: string | null
  beatBpm?: number
  beatOffsetSec?: number
  snapToleranceMs?: number
  cutPointsSec?: number[]
  lipSyncMode?: LipSyncMode
  targetLufs?: number
  truePeakMaxDbtp?: number
  actor?: BridgeActor
  applyMode?: BridgeApplyMode
  reason?: string
}

export type ProposeAvSyncResult = {
  ok: true
  committed: boolean
  proposal?: Record<string, unknown>
  syncAnchor: AvSyncAnchor
  state: StudioProjectState
}

export type ListExternalConnectorsInput = {
  schemaVersion?: string
  bridgeProtocolVersion?: string
  capability?: string
  tier?: ConnectorTier
  actor?: BridgeActor
}

export type ListExternalConnectorsResult = {
  ok: true
  schemaVersion: 'ovs.bridge.v1'
  bridgeProtocolVersion: '1.1.0'
  coreSchemaVersion: '1.0.0'
  projectId: string
  revision: number
  engineMode: ConnectorTier
  zeroExternalMcpReady: true
  connectors: ExternalConnectorStatus[]
}

export type InvokeExternalConnectorInput = {
  schemaVersion?: string
  bridgeProtocolVersion?: string
  expectedRevision: number
  expectedProjectId?: string
  connectorId: string
  operation: string
  params?: Record<string, unknown>
  forbidMockForProductionOutput?: boolean
  headlessOnly?: boolean
  actor?: BridgeActor
  applyMode?: BridgeApplyMode
  reason?: string
}

export type ExternalConnectorExecution = {
  invocationId: string
  requestedConnectorId: string
  routedConnectorId: string
  requestedTier: ConnectorTier
  routedTier: ConnectorTier
  capability: string
  operation: string
  fallbackApplied: boolean
  fallbackReason?: string
  headlessOnly: true
  forbidMockForProductionOutput: true
  sanitizedParams: Record<string, unknown>
  status: 'proposed' | 'executed'
  createdAt: number
}

export type InvokeExternalConnectorResult = {
  ok: true
  committed: boolean
  proposal?: Record<string, unknown>
  execution: ExternalConnectorExecution
  state: StudioProjectState
}

export declare function isAssetLockKind(value: unknown): value is AssetLockKind
export declare function isConnectorTier(value: unknown): value is ConnectorTier
export declare function isLipSyncMode(value: unknown): value is LipSyncMode
export declare function redactSensitiveText(text: string): string
export declare function formatUntrustedValue(value: unknown): string
export declare function redactSensitiveValue<T>(value: T, depth?: number): T

export declare function upsertAssetLockState(
  state: StudioProjectState,
  input: UpsertAssetLockInput,
  options?: {
    now?: number
    trustedHostActor?: 'human-workbench'
    defaultApplyMode?: BridgeApplyMode
    surface?: string
  }
): UpsertAssetLockResult

export declare function upsertVoiceProfileState(
  state: StudioProjectState,
  input: UpsertVoiceProfileInput,
  options?: {
    now?: number
    trustedHostActor?: 'human-workbench'
    defaultApplyMode?: BridgeApplyMode
    surface?: string
  }
): UpsertVoiceProfileResult

export declare function proposeAvSyncState(
  state: StudioProjectState,
  input: ProposeAvSyncInput,
  options?: {
    now?: number
    trustedHostActor?: 'human-workbench'
    defaultApplyMode?: BridgeApplyMode
    surface?: string
  }
): ProposeAvSyncResult

export declare function listExternalConnectorsState(
  state: StudioProjectState,
  input?: ListExternalConnectorsInput,
  options?: {
    trustedHostActor?: 'human-workbench'
    configuredConnectorIds?: readonly string[]
    surface?: string
  }
): ListExternalConnectorsResult

export declare function invokeExternalConnectorState(
  state: StudioProjectState,
  input: InvokeExternalConnectorInput,
  options?: {
    now?: number
    trustedHostActor?: 'human-workbench'
    defaultApplyMode?: BridgeApplyMode
    configuredConnectorIds?: readonly string[]
    surface?: string
  }
): InvokeExternalConnectorResult

export declare function buildOtioSummary(state: StudioProjectState): OtioExportSummary
export declare function buildExportPlan(
  state: StudioProjectState,
  input?: ExportPlanInput,
  options?: {
    trustedHostActor?: 'human-workbench'
    surface?: string
  }
): OtioExportSummary

export type BotDrivenParameterPatch = {
  patchId: string
  authorBotId: string
  mode: BotPatchMode
  expectedRevision: number
  gradeParams?: Record<string, unknown>
  audioMixParams?: Record<string, unknown>
  timelineEdits?: Array<{
    action: BotTimelineEditAction
    trackId: string
    clipId?: string
    payload: Record<string, unknown>
  }>
  summaryZh?: string
  targetAnchor?: string
}

export type ApplyBotPatchInput = {
  schemaVersion?: string
  bridgeProtocolVersion?: string
  expectedRevision?: number
  expectedProjectId?: string
  patch?: BotDrivenParameterPatch
  patchId?: string
  authorBotId?: string
  mode?: BotPatchMode
  gradeParams?: Record<string, unknown>
  audioMixParams?: Record<string, unknown>
  timelineEdits?: BotDrivenParameterPatch['timelineEdits']
  summaryZh?: string
  targetAnchor?: string
  actor?: BridgeActor
  applyMode?: BridgeApplyMode
  reason?: string
}

export type ApplyBotPatchResult = {
  ok: true
  committed: boolean
  proposal?: Record<string, unknown>
  patch: BotDrivenParameterPatch
  state: StudioProjectState
}

export declare function applyBotPatchState(
  state: StudioProjectState,
  input: ApplyBotPatchInput,
  options?: {
    now?: number
    trustedHostActor?: 'human-workbench'
    defaultApplyMode?: BridgeApplyMode
    surface?: string
  }
): ApplyBotPatchResult

export declare const SAFE_BOT_ID_REGEX: RegExp
export declare const MAX_ROOM_MESSAGE_BYTES: number
export declare function isSafeBotId(rawId: unknown): boolean
export declare function utf8ByteLength(text: unknown): number
export declare function escapeHtmlText(text: unknown): string
export declare function sanitizeRoomMessageText(text: unknown): string
export declare function formatTargetAnchorZh(rawAnchor: unknown): string
export declare function formatProposalStatusZh(status: unknown, kind?: unknown): string
export declare function formatBotAuthorNameZh(rawBotIdOrName: unknown): string
export declare function formatPausedNodeLabelZh(rawNodeId: unknown, triggerKind?: unknown): string
