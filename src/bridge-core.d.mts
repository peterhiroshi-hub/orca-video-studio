// Type declarations for `src/bridge-core.mjs` (`ovs.bridge.v1`).

export declare const OVS_BRIDGE_SCHEMA_VERSION: 'ovs.bridge.v1'
export declare const OVS_STORAGE_KEY: 'ovs.studioState.v1'
export declare const DEFAULT_WORKBENCH_URL: 'http://127.0.0.1:4173'
export declare const DEFAULT_FPS: 24

export declare const AI_MODEL_IDS: readonly ['veo', 'kling', 'runway', 'flux', 'comfyui']
export type AiModelId = (typeof AI_MODEL_IDS)[number]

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

export type CandidateTake = {
  entityKind: 'candidate_take'
  batchId: string
  takeId: string
  model: AiModelId
  prompt: string
  status: 'ready' | 'promoted' | 'discarded'
  durationSec: number
  score: number
  latencyMs: number
  seed: number
  previewSummary: string
  promotedClipId: string | null
}

export type GenerationBatch = {
  batchId: string
  prompt: string
  models: AiModelId[]
  createdAt: number
  mode: StudioBridgeMode
  takes: CandidateTake[]
}

export type SavedClip = {
  entityKind: 'saved_clip'
  clipId: string
  trackId: TrackId
  name: string
  startSec: number
  durationSec: number
  sourceBatchId: string | null
  sourceTakeId: string | null
  model: AiModelId | null
  gradePreset: GradePresetId
  lutIntensity: number
}

export type TimelineTrack = {
  trackId: TrackId
  name: string
  kind: TrackKind
  clips: SavedClip[]
}

export type BridgeStatus = {
  mode: StudioBridgeMode
  workbenchUrl: string
  reachable: boolean
  lastCheckedAt: number
  note: string
}

export type StudioProjectState = {
  schemaVersion: 'ovs.bridge.v1'
  projectId: string
  projectEpoch: string
  projectName: string
  fps: number
  revision: number
  activeGradePreset: GradePresetId
  bridge: BridgeStatus
  tracks: TimelineTrack[]
  batches: GenerationBatch[]
  updatedAt: number
}

export type DispatchBatchInput = {
  prompt: string
  models: AiModelId[]
  durationSec?: number
}

export type PromoteTakeInput = {
  batchId: string
  takeId: string
  targetTrackId?: 'V1' | 'V2'
  expectedRevision: number
  expectedProjectId?: string
  clipName?: string
}

export type SetGradePresetInput = {
  gradePreset: GradePresetId
  expectedRevision: number
  expectedProjectId?: string
  clipId?: string | null
  lutIntensity?: number
}

export type OtioExportSummary = {
  schemaVersion: 'ovs.bridge.v1'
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

export type BridgeErrorCode = 'conflict' | 'invalid_params' | 'unavailable'

export declare class BridgeContractError extends Error {
  readonly code: BridgeErrorCode
  readonly reason?: string
  readonly expectedRevision?: number
  readonly actualRevision?: number
  readonly existingClipId?: string
  constructor(
    code: BridgeErrorCode,
    message: string,
    details?: {
      reason?: string
      expectedRevision?: number
      actualRevision?: number
      existingClipId?: string
    }
  )
}

export declare function generateUniqueEpoch(): string
export declare function isAiModelId(value: unknown): value is AiModelId
export declare function isGradePresetId(value: unknown): value is GradePresetId
export declare function parsePreferredModels(raw: unknown): AiModelId[]
export declare function validateRemoteTakes(rawTakes: unknown, batchId: string): CandidateTake[]

export declare function createDefaultTrialProject(options?: {
  fps?: number
  workbenchUrl?: string
  now?: number
  bridgeNote?: string
  projectId?: string
  projectEpoch?: string
}): StudioProjectState

export declare function normalizeStudioState(
  raw: unknown,
  fallbackOptions?: {
    fps?: number
    workbenchUrl?: string
    now?: number
    projectId?: string
    projectEpoch?: string
  }
): StudioProjectState

export declare function dispatchBatchState(
  state: StudioProjectState,
  input: DispatchBatchInput,
  options?: {
    now?: number
    mode?: StudioBridgeMode
    batchId?: string
    remoteTakes?: unknown
  }
): { state: StudioProjectState; batch: GenerationBatch }

export declare function promoteTakeState(
  state: StudioProjectState,
  input: PromoteTakeInput,
  options?: { now?: number }
): { state: StudioProjectState; clip: SavedClip }

export declare function setGradePresetState(
  state: StudioProjectState,
  input: SetGradePresetInput,
  options?: { now?: number }
): { state: StudioProjectState }

export declare function buildOtioSummary(state: StudioProjectState): OtioExportSummary
