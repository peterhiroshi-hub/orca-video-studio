// Frozen cross-repo bridge contract (`ovs.bridge.v1`) shared by the Orca sidebar panel,
// trusted worker, and aligned with `src/mcp-server.mjs` and `IcestoneTech/video-studio-core`.
// Pure TypeScript with zero Node/DOM dependencies so both worker and sandboxed panel can import it.

export const OVS_BRIDGE_SCHEMA_VERSION = 'ovs.bridge.v1' as const
export const OVS_STORAGE_KEY = 'ovs.studioState.v1' as const
export const DEFAULT_WORKBENCH_URL = 'http://127.0.0.1:4173' as const
export const DEFAULT_FPS = 24 as const

export const AI_MODEL_IDS = ['veo', 'kling', 'runway', 'flux', 'comfyui'] as const
export type AiModelId = (typeof AI_MODEL_IDS)[number]

export const AI_MODEL_CATALOG: Readonly<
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
> = {
  veo: {
    id: 'veo',
    label: 'Veo',
    provider: 'Google DeepMind',
    baseLatencyMs: 3100,
    baseScore: 94,
    defaultDurationSec: 4,
    styleHint: 'cinematic dolly-in, high specular fidelity'
  },
  kling: {
    id: 'kling',
    label: 'Kling',
    provider: 'Kuaishou',
    baseLatencyMs: 2720,
    baseScore: 91,
    defaultDurationSec: 4,
    styleHint: 'dynamic camera orbit, crisp rim lighting'
  },
  runway: {
    id: 'runway',
    label: 'Runway',
    provider: 'Runway Gen',
    baseLatencyMs: 2480,
    baseScore: 89,
    defaultDurationSec: 4,
    styleHint: 'clean editorial motion, balanced contrast'
  },
  flux: {
    id: 'flux',
    label: 'Flux',
    provider: 'Black Forest Labs',
    baseLatencyMs: 1450,
    baseScore: 90,
    defaultDurationSec: 3,
    styleHint: 'high-detail keyframe still / subtle Ken Burns'
  },
  comfyui: {
    id: 'comfyui',
    label: 'ComfyUI',
    provider: 'Local Workflow',
    baseLatencyMs: 3650,
    baseScore: 88,
    defaultDurationSec: 4,
    styleHint: 'custom node graph pass, reproducible seed'
  }
}

export const GRADE_PRESET_IDS = ['rec709', 'teal_orange', 'kodak_2383', 'bw_contrast'] as const
export type GradePresetId = (typeof GRADE_PRESET_IDS)[number]

export const GRADE_PRESET_CATALOG: Readonly<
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
> = {
  rec709: {
    id: 'rec709',
    label: 'Rec.709',
    lutName: 'Neutral_Rec709_v1.cube',
    defaultIntensity: 1.0,
    description: 'Broadcast neutral baseline'
  },
  teal_orange: {
    id: 'teal_orange',
    label: 'Teal & Orange',
    lutName: 'Cinema_TealOrange_33.cube',
    defaultIntensity: 0.8,
    description: 'Commercial warm skin / cool shadow split'
  },
  kodak_2383: {
    id: 'kodak_2383',
    label: 'Film Kodak 2383',
    lutName: 'Kodak_2383_D65_Print.cube',
    defaultIntensity: 0.85,
    description: 'Rich print-film rolloff and deep blacks'
  },
  bw_contrast: {
    id: 'bw_contrast',
    label: 'B&W Contrast',
    lutName: 'Monochrome_HighContrast.cube',
    defaultIntensity: 0.95,
    description: 'Crisp editorial monochrome'
  }
}

export const TRACK_IDS = ['V1', 'V2', 'A1', 'S1'] as const
export type TrackId = (typeof TRACK_IDS)[number]
export type TrackKind = 'Video' | 'Audio' | 'Subtitle'
export type StudioBridgeMode = 'standalone' | 'core-linked'

/** Unadopted AI generation output inside a batch. Cannot be exported as timeline media until promoted. */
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

/** Committed timeline clip inside a track, optionally linked to its originating candidate_take. */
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
  schemaVersion: typeof OVS_BRIDGE_SCHEMA_VERSION
  projectId: string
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
  clipName?: string
}

export type SetGradePresetInput = {
  gradePreset: GradePresetId
  expectedRevision: number
  clipId?: string | null
  lutIntensity?: number
}

export type OtioExportSummary = {
  schemaVersion: typeof OVS_BRIDGE_SCHEMA_VERSION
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

export type BridgeErrorCode = 'conflict' | 'invalid_params'

export class BridgeContractError extends Error {
  readonly code: BridgeErrorCode
  readonly expectedRevision?: number
  readonly actualRevision?: number

  constructor(
    code: BridgeErrorCode,
    message: string,
    details?: { expectedRevision?: number; actualRevision?: number }
  ) {
    super(message)
    this.name = 'BridgeContractError'
    this.code = code
    this.expectedRevision = details?.expectedRevision
    this.actualRevision = details?.actualRevision
  }
}

export function isAiModelId(value: unknown): value is AiModelId {
  return typeof value === 'string' && (AI_MODEL_IDS as readonly string[]).includes(value)
}

export function isGradePresetId(value: unknown): value is GradePresetId {
  return typeof value === 'string' && (GRADE_PRESET_IDS as readonly string[]).includes(value)
}

export function parsePreferredModels(raw: unknown): AiModelId[] {
  if (typeof raw !== 'string') {
    return ['veo', 'kling', 'runway']
  }
  const seen = new Set<AiModelId>()
  const parsed: AiModelId[] = []
  for (const part of raw.split(',')) {
    const normalized = part.trim().toLowerCase()
    if (isAiModelId(normalized) && !seen.has(normalized)) {
      seen.add(normalized)
      parsed.push(normalized)
    }
  }
  return parsed.length > 0 ? parsed : ['veo', 'kling', 'runway']
}

function deterministicHash(seedText: string): number {
  let hash = 2166136261
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function clampFps(fps: number | undefined): number {
  if (typeof fps !== 'number' || !Number.isFinite(fps)) return DEFAULT_FPS
  const rounded = Math.round(fps)
  return Math.min(120, Math.max(12, rounded))
}

function clampIntensity(value: number | undefined, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback
  return Math.round(Math.min(1, Math.max(0, value)) * 100) / 100
}

export function createDefaultTrialProject(options?: {
  fps?: number
  workbenchUrl?: string
  now?: number
  bridgeNote?: string
}): StudioProjectState {
  const now = options?.now ?? Date.now()
  const fps = clampFps(options?.fps)
  const workbenchUrl = options?.workbenchUrl?.trim() || DEFAULT_WORKBENCH_URL
  return {
    schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
    projectId: 'proj_ai_product_launch_15s',
    projectName: 'AI Product Launch 15s',
    fps,
    revision: 1,
    activeGradePreset: 'rec709',
    bridge: {
      mode: 'standalone',
      workbenchUrl,
      reachable: false,
      lastCheckedAt: now,
      note: options?.bridgeNote ?? 'Standalone trial mode (zero external server required)'
    },
    tracks: [
      {
        trackId: 'V1',
        name: 'V1 Main',
        kind: 'Video',
        clips: [
          {
            entityKind: 'saved_clip',
            clipId: 'clip_v1_intro_01',
            trackId: 'V1',
            name: 'Opening Product Silhouette',
            startSec: 0,
            durationSec: 5,
            sourceBatchId: null,
            sourceTakeId: null,
            model: null,
            gradePreset: 'rec709',
            lutIntensity: 1.0
          },
          {
            entityKind: 'saved_clip',
            clipId: 'clip_v1_hero_02',
            trackId: 'V1',
            name: 'Hero Feature Macro',
            startSec: 5,
            durationSec: 6,
            sourceBatchId: null,
            sourceTakeId: null,
            model: null,
            gradePreset: 'rec709',
            lutIntensity: 1.0
          },
          {
            entityKind: 'saved_clip',
            clipId: 'clip_v1_packshot_03',
            trackId: 'V1',
            name: 'End Card Packshot',
            startSec: 11,
            durationSec: 4,
            sourceBatchId: null,
            sourceTakeId: null,
            model: null,
            gradePreset: 'rec709',
            lutIntensity: 1.0
          }
        ]
      },
      {
        trackId: 'V2',
        name: 'V2 Candidates',
        kind: 'Video',
        clips: []
      },
      {
        trackId: 'A1',
        name: 'A1 Audio',
        kind: 'Audio',
        clips: [
          {
            entityKind: 'saved_clip',
            clipId: 'clip_a1_bed_01',
            trackId: 'A1',
            name: 'Synth Pulse Score (15s)',
            startSec: 0,
            durationSec: 15,
            sourceBatchId: null,
            sourceTakeId: null,
            model: null,
            gradePreset: 'rec709',
            lutIntensity: 1.0
          }
        ]
      },
      {
        trackId: 'S1',
        name: 'S1 Subtitles',
        kind: 'Subtitle',
        clips: [
          {
            entityKind: 'saved_clip',
            clipId: 'clip_s1_hook_01',
            trackId: 'S1',
            name: 'Hook: Cut faster with AI',
            startSec: 1,
            durationSec: 4,
            sourceBatchId: null,
            sourceTakeId: null,
            model: null,
            gradePreset: 'rec709',
            lutIntensity: 1.0
          },
          {
            entityKind: 'saved_clip',
            clipId: 'clip_s1_cta_02',
            trackId: 'S1',
            name: 'CTA: Built in Orca Video Studio',
            startSec: 11,
            durationSec: 4,
            sourceBatchId: null,
            sourceTakeId: null,
            model: null,
            gradePreset: 'rec709',
            lutIntensity: 1.0
          }
        ]
      }
    ],
    batches: [],
    updatedAt: now
  }
}

export function normalizeStudioState(
  raw: unknown,
  fallbackOptions?: { fps?: number; workbenchUrl?: string; now?: number }
): StudioProjectState {
  if (
    raw &&
    typeof raw === 'object' &&
    (raw as Record<string, unknown>).schemaVersion === OVS_BRIDGE_SCHEMA_VERSION &&
    typeof (raw as Record<string, unknown>).projectId === 'string' &&
    typeof (raw as Record<string, unknown>).revision === 'number' &&
    Array.isArray((raw as Record<string, unknown>).tracks) &&
    Array.isArray((raw as Record<string, unknown>).batches)
  ) {
    return raw as StudioProjectState
  }
  return createDefaultTrialProject(fallbackOptions)
}

export function dispatchBatchState(
  state: StudioProjectState,
  input: DispatchBatchInput,
  options?: { now?: number; mode?: StudioBridgeMode; remoteTakes?: CandidateTake[] }
): { state: StudioProjectState; batch: GenerationBatch } {
  const prompt = typeof input.prompt === 'string' ? input.prompt.trim() : ''
  if (!prompt) {
    throw new BridgeContractError('invalid_params', 'Prompt must be a non-empty string.')
  }

  const models: AiModelId[] = []
  const seen = new Set<AiModelId>()
  for (const model of Array.isArray(input.models) ? input.models : []) {
    if (!isAiModelId(model)) {
      throw new BridgeContractError(
        'invalid_params',
        `Unsupported model "${String(model)}". Allowed: ${AI_MODEL_IDS.join(', ')}.`
      )
    }
    if (!seen.has(model)) {
      seen.add(model)
      models.push(model)
    }
  }
  if (models.length === 0) {
    throw new BridgeContractError('invalid_params', 'Select at least one AI model.')
  }

  const now = options?.now ?? Date.now()
  const batchNumber = state.batches.length + 1
  const batchId = `batch_${String(batchNumber).padStart(3, '0')}`
  const mode = options?.mode ?? state.bridge.mode

  const takes: CandidateTake[] =
    options?.remoteTakes && options.remoteTakes.length > 0
      ? options.remoteTakes.map((take) => ({
          ...take,
          entityKind: 'candidate_take',
          batchId,
          promotedClipId: take.promotedClipId ?? null
        }))
      : models.map((modelId) => {
          const spec = AI_MODEL_CATALOG[modelId]
          const hash = deterministicHash(`${batchId}:${modelId}:${prompt}`)
          const scoreOffset = (hash % 7) - 3
          const latencyJitter = ((hash >>> 4) % 420) - 180
          const seed = 10000 + (hash % 89999)
          const durationSec =
            typeof input.durationSec === 'number' &&
            Number.isFinite(input.durationSec) &&
            input.durationSec > 0
              ? Math.min(30, Math.round(input.durationSec * 10) / 10)
              : spec.defaultDurationSec
          return {
            entityKind: 'candidate_take',
            batchId,
            takeId: `take_${batchId}_${modelId}`,
            model: modelId,
            prompt,
            status: 'ready',
            durationSec,
            score: Math.min(99, Math.max(72, spec.baseScore + scoreOffset)),
            latencyMs: Math.max(600, spec.baseLatencyMs + latencyJitter),
            seed,
            previewSummary: `${spec.label} (${spec.provider}): ${spec.styleHint}`,
            promotedClipId: null
          }
        })

  const batch: GenerationBatch = {
    batchId,
    prompt,
    models,
    createdAt: now,
    mode,
    takes
  }

  const nextState: StudioProjectState = {
    ...state,
    revision: state.revision + 1,
    batches: [batch, ...state.batches],
    updatedAt: now
  }

  return { state: nextState, batch }
}

export function promoteTakeState(
  state: StudioProjectState,
  input: PromoteTakeInput,
  options?: { now?: number }
): { state: StudioProjectState; clip: SavedClip } {
  if (typeof input.expectedRevision !== 'number' || !Number.isInteger(input.expectedRevision)) {
    throw new BridgeContractError(
      'invalid_params',
      'expectedRevision must be an integer matching the current project revision.'
    )
  }
  if (input.expectedRevision !== state.revision) {
    throw new BridgeContractError(
      'conflict',
      `Stale revision: expected ${input.expectedRevision}, actual ${state.revision}. Refresh project state before promoting.`,
      { expectedRevision: input.expectedRevision, actualRevision: state.revision }
    )
  }

  const targetTrackId: 'V1' | 'V2' = input.targetTrackId ?? 'V1'
  if (targetTrackId !== 'V1' && targetTrackId !== 'V2') {
    throw new BridgeContractError(
      'invalid_params',
      `targetTrackId must be "V1" or "V2", received "${String(targetTrackId)}".`
    )
  }

  const batch = state.batches.find((b) => b.batchId === input.batchId)
  if (!batch) {
    throw new BridgeContractError('invalid_params', `Batch "${input.batchId}" not found.`)
  }
  const take = batch.takes.find((t) => t.takeId === input.takeId)
  if (!take) {
    throw new BridgeContractError(
      'invalid_params',
      `Candidate take "${input.takeId}" not found in batch "${input.batchId}".`
    )
  }

  const track = state.tracks.find((t) => t.trackId === targetTrackId)
  if (!track) {
    throw new BridgeContractError('invalid_params', `Track "${targetTrackId}" not found.`)
  }

  const startSec = track.clips.reduce(
    (maxEnd, clip) => Math.max(maxEnd, Math.round((clip.startSec + clip.durationSec) * 100) / 100),
    0
  )
  const existingCount = track.clips.length + 1
  const clipId = `clip_${targetTrackId.toLowerCase()}_${String(existingCount).padStart(2, '0')}_${take.model}`
  const modelLabel = AI_MODEL_CATALOG[take.model].label
  const shortPrompt =
    take.prompt.length > 36 ? `${take.prompt.slice(0, 33).trimEnd()}...` : take.prompt
  const clipName = input.clipName?.trim() || `${modelLabel}: ${shortPrompt}`
  const gradeSpec = GRADE_PRESET_CATALOG[state.activeGradePreset]

  const clip: SavedClip = {
    entityKind: 'saved_clip',
    clipId,
    trackId: targetTrackId,
    name: clipName,
    startSec,
    durationSec: take.durationSec,
    sourceBatchId: batch.batchId,
    sourceTakeId: take.takeId,
    model: take.model,
    gradePreset: state.activeGradePreset,
    lutIntensity: gradeSpec.defaultIntensity
  }

  const now = options?.now ?? Date.now()
  const nextTracks = state.tracks.map((t) =>
    t.trackId === targetTrackId ? { ...t, clips: [...t.clips, clip] } : t
  )
  const nextBatches = state.batches.map((b) =>
    b.batchId === batch.batchId
      ? {
          ...b,
          takes: b.takes.map((t) =>
            t.takeId === take.takeId
              ? { ...t, status: 'promoted' as const, promotedClipId: clip.clipId }
              : t
          )
        }
      : b
  )

  return {
    state: {
      ...state,
      revision: state.revision + 1,
      tracks: nextTracks,
      batches: nextBatches,
      updatedAt: now
    },
    clip
  }
}

export function setGradePresetState(
  state: StudioProjectState,
  input: SetGradePresetInput,
  options?: { now?: number }
): { state: StudioProjectState } {
  if (typeof input.expectedRevision !== 'number' || !Number.isInteger(input.expectedRevision)) {
    throw new BridgeContractError(
      'invalid_params',
      'expectedRevision must be an integer matching the current project revision.'
    )
  }
  if (input.expectedRevision !== state.revision) {
    throw new BridgeContractError(
      'conflict',
      `Stale revision: expected ${input.expectedRevision}, actual ${state.revision}. Refresh project state before applying grade.`,
      { expectedRevision: input.expectedRevision, actualRevision: state.revision }
    )
  }
  if (!isGradePresetId(input.gradePreset)) {
    throw new BridgeContractError(
      'invalid_params',
      `Unsupported gradePreset "${String(input.gradePreset)}". Allowed: ${GRADE_PRESET_IDS.join(', ')}.`
    )
  }

  const presetSpec = GRADE_PRESET_CATALOG[input.gradePreset]
  const intensity = clampIntensity(input.lutIntensity, presetSpec.defaultIntensity)
  const targetClipId = input.clipId?.trim() || null
  const now = options?.now ?? Date.now()

  if (targetClipId) {
    let found = false
    const nextTracks = state.tracks.map((track) => ({
      ...track,
      clips: track.clips.map((clip) => {
        if (clip.clipId === targetClipId) {
          found = true
          return { ...clip, gradePreset: input.gradePreset, lutIntensity: intensity }
        }
        return clip
      })
    }))
    if (!found) {
      throw new BridgeContractError('invalid_params', `Saved clip "${targetClipId}" not found.`)
    }
    return {
      state: {
        ...state,
        revision: state.revision + 1,
        tracks: nextTracks,
        updatedAt: now
      }
    }
  }

  const nextTracks = state.tracks.map((track) =>
    track.kind === 'Video'
      ? {
          ...track,
          clips: track.clips.map((clip) => ({
            ...clip,
            gradePreset: input.gradePreset,
            lutIntensity: intensity
          }))
        }
      : track
  )

  return {
    state: {
      ...state,
      revision: state.revision + 1,
      activeGradePreset: input.gradePreset,
      tracks: nextTracks,
      updatedAt: now
    }
  }
}

export function buildOtioSummary(state: StudioProjectState): OtioExportSummary {
  const fps = state.fps
  let clipCount = 0
  let totalDurationSec = 0

  const otioTracks = state.tracks.map((track) => {
    const trackKind = track.kind === 'Audio' ? 'Audio' : 'Video'
    const children = track.clips.map((clip) => {
      clipCount += 1
      const endSec = Math.round((clip.startSec + clip.durationSec) * 100) / 100
      if (endSec > totalDurationSec) {
        totalDurationSec = endSec
      }
      const gradeSpec = GRADE_PRESET_CATALOG[clip.gradePreset]
      return {
        OTIO_SCHEMA: 'Clip.2',
        name: clip.name,
        source_range: {
          OTIO_SCHEMA: 'TimeRange.1',
          start_time: {
            OTIO_SCHEMA: 'RationalTime.1',
            rate: fps,
            value: Math.round(clip.startSec * fps)
          },
          duration: {
            OTIO_SCHEMA: 'RationalTime.1',
            rate: fps,
            value: Math.round(clip.durationSec * fps)
          }
        },
        media_reference: {
          OTIO_SCHEMA: 'ExternalReference.1',
          target_url: clip.sourceTakeId
            ? `ovs://projects/${state.projectId}/takes/${clip.sourceTakeId}.mp4`
            : `ovs://projects/${state.projectId}/media/${clip.clipId}.mov`
        },
        metadata: {
          ovs: {
            entityKind: clip.entityKind,
            clipId: clip.clipId,
            trackId: clip.trackId,
            sourceBatchId: clip.sourceBatchId,
            sourceTakeId: clip.sourceTakeId,
            model: clip.model,
            gradePreset: clip.gradePreset,
            lutName: gradeSpec.lutName,
            lutIntensity: clip.lutIntensity
          }
        }
      }
    })

    return {
      OTIO_SCHEMA: 'Track.1',
      name: track.name,
      kind: trackKind,
      metadata: {
        ovs: {
          trackId: track.trackId,
          logicalKind: track.kind
        }
      },
      children
    }
  })

  const otioDocument = {
    OTIO_SCHEMA: 'Timeline.1',
    name: state.projectName,
    global_start_time: {
      OTIO_SCHEMA: 'RationalTime.1',
      rate: fps,
      value: 0
    },
    metadata: {
      ovs: {
        schemaVersion: state.schemaVersion,
        otioVersion: '0.16.0',
        projectId: state.projectId,
        revision: state.revision,
        activeGradePreset: state.activeGradePreset,
        activeLutName: GRADE_PRESET_CATALOG[state.activeGradePreset].lutName,
        bridgeMode: state.bridge.mode
      }
    },
    tracks: {
      OTIO_SCHEMA: 'Stack.1',
      name: 'tracks',
      children: otioTracks
    }
  }

  return {
    schemaVersion: state.schemaVersion,
    otioVersion: '0.16.0',
    projectId: state.projectId,
    projectName: state.projectName,
    revision: state.revision,
    fps,
    trackCount: state.tracks.length,
    clipCount,
    totalDurationSec,
    otioJson: JSON.stringify(otioDocument, null, 2)
  }
}
