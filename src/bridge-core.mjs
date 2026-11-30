// Shared zero-dependency pure reducer & validator core for `ovs.bridge.v1`.
// Used directly by BOTH `src/mcp-server.mjs` (Node ESM) and `src/bridge-contract.ts`
// (re-exported to `src/worker.ts` and `src/panel.tsx`) — zero duplicated domain logic.

export const OVS_BRIDGE_SCHEMA_VERSION = 'ovs.bridge.v1'
export const OVS_STORAGE_KEY = 'ovs.studioState.v1'
export const DEFAULT_WORKBENCH_URL = 'http://127.0.0.1:4173'
export const DEFAULT_FPS = 24

export const AI_MODEL_IDS = ['veo', 'kling', 'runway', 'flux', 'comfyui']

export const AI_MODEL_CATALOG = {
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

export const GRADE_PRESET_IDS = ['rec709', 'teal_orange', 'kodak_2383', 'bw_contrast']

export const GRADE_PRESET_CATALOG = {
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

export const TRACK_IDS = ['V1', 'V2', 'A1', 'S1']

const VALID_TAKE_STATUSES = new Set(['ready', 'promoted', 'discarded'])

let epochCounter = 0

export function generateUniqueEpoch() {
  epochCounter += 1
  let randomPart = ''
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    randomPart = globalThis.crypto.randomUUID().replace(/-/g, '').slice(0, 8)
  } else {
    randomPart = Math.floor(Math.random() * 0xffffffff)
      .toString(16)
      .padStart(8, '0')
  }
  return `ep${epochCounter}_${randomPart}`
}

export class BridgeContractError extends Error {
  constructor(code, message, details = {}) {
    super(message)
    this.name = 'BridgeContractError'
    this.code = code
    this.reason = details.reason
    this.expectedRevision = details.expectedRevision
    this.actualRevision = details.actualRevision
    this.existingClipId = details.existingClipId
  }
}

export function isAiModelId(value) {
  return typeof value === 'string' && AI_MODEL_IDS.includes(value)
}

export function isGradePresetId(value) {
  return typeof value === 'string' && GRADE_PRESET_IDS.includes(value)
}

export function parsePreferredModels(raw) {
  if (typeof raw !== 'string') {
    return ['veo', 'kling', 'runway']
  }
  const seen = new Set()
  const parsed = []
  for (const part of raw.split(',')) {
    const normalized = part.trim().toLowerCase()
    if (isAiModelId(normalized) && !seen.has(normalized)) {
      seen.add(normalized)
      parsed.push(normalized)
    }
  }
  return parsed.length > 0 ? parsed : ['veo', 'kling', 'runway']
}

function deterministicHash(seedText) {
  let hash = 2166136261
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function clampFps(fps) {
  if (typeof fps !== 'number' || !Number.isFinite(fps)) return DEFAULT_FPS
  const rounded = Math.round(fps)
  return Math.min(120, Math.max(12, rounded))
}

function clampIntensity(value, fallback) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback
  return Math.round(Math.min(1, Math.max(0, value)) * 100) / 100
}

/**
 * Strictly validates candidate takes returned by a live `video-studio-core` bridge response.
 * Throws `BridgeContractError('invalid_params', ...)` on any missing or malformed field.
 */
export function validateRemoteTakes(rawTakes, batchId) {
  if (!Array.isArray(rawTakes) || rawTakes.length === 0) {
    throw new BridgeContractError(
      'invalid_params',
      'Malformed live bridge response: takes must be a non-empty array.',
      { reason: 'malformed_bridge_takes' }
    )
  }

  const seenIds = new Set()
  return rawTakes.map((item, idx) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take at index ${idx}: expected object.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const takeId = typeof item.takeId === 'string' ? item.takeId.trim() : ''
    if (!takeId) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take at index ${idx}: takeId must be a non-empty string.`,
        { reason: 'malformed_bridge_takes' }
      )
    }
    if (seenIds.has(takeId)) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take at index ${idx}: duplicate takeId "${takeId}".`,
        { reason: 'malformed_bridge_takes' }
      )
    }
    seenIds.add(takeId)

    const model = typeof item.model === 'string' ? item.model.trim().toLowerCase() : ''
    if (!isAiModelId(model)) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take "${takeId}": invalid model "${String(item.model)}".`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const status = typeof item.status === 'string' ? item.status : ''
    if (!VALID_TAKE_STATUSES.has(status)) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take "${takeId}": invalid status "${String(item.status)}".`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const prompt = typeof item.prompt === 'string' ? item.prompt.trim() : ''
    if (!prompt) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take "${takeId}": prompt must be a non-empty string.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    if (
      typeof item.durationSec !== 'number' ||
      !Number.isFinite(item.durationSec) ||
      item.durationSec <= 0 ||
      item.durationSec > 30
    ) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take "${takeId}": durationSec must be a finite number in (0, 30].`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    if (
      typeof item.score !== 'number' ||
      !Number.isFinite(item.score) ||
      item.score < 0 ||
      item.score > 100
    ) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take "${takeId}": score must be a finite number in [0, 100].`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    if (
      typeof item.latencyMs !== 'number' ||
      !Number.isFinite(item.latencyMs) ||
      item.latencyMs < 0
    ) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take "${takeId}": latencyMs must be a non-negative finite number.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    if (typeof item.seed !== 'number' || !Number.isInteger(item.seed)) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take "${takeId}": seed must be an integer.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const previewSummary =
      typeof item.previewSummary === 'string' ? item.previewSummary.trim() : ''
    if (!previewSummary) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take "${takeId}": previewSummary must be a non-empty string.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    const promotedClipId =
      item.promotedClipId === undefined || item.promotedClipId === null
        ? null
        : typeof item.promotedClipId === 'string' && item.promotedClipId.trim()
          ? item.promotedClipId.trim()
          : null

    if (status === 'promoted' && !promotedClipId) {
      throw new BridgeContractError(
        'invalid_params',
        `Malformed live bridge take "${takeId}": promoted take must specify promotedClipId.`,
        { reason: 'malformed_bridge_takes' }
      )
    }

    return {
      entityKind: 'candidate_take',
      batchId,
      takeId,
      model,
      prompt,
      status,
      durationSec: Math.round(item.durationSec * 10) / 10,
      score: item.score,
      latencyMs: item.latencyMs,
      seed: item.seed,
      previewSummary,
      promotedClipId
    }
  })
}

export function createDefaultTrialProject(options = {}) {
  const now = options.now ?? Date.now()
  const fps = clampFps(options.fps)
  const workbenchUrl = options.workbenchUrl?.trim() || DEFAULT_WORKBENCH_URL
  const projectEpoch = options.projectEpoch?.trim() || generateUniqueEpoch()
  const projectId =
    options.projectId?.trim() || `proj_ai_product_launch_15s_${projectEpoch}`

  return {
    schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
    projectId,
    projectEpoch,
    projectName: 'AI Product Launch 15s',
    fps,
    revision: 1,
    activeGradePreset: 'rec709',
    bridge: {
      mode: 'standalone',
      workbenchUrl,
      reachable: false,
      lastCheckedAt: now,
      note: options.bridgeNote ?? 'Standalone trial mode (zero external server required)'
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

export function normalizeStudioState(raw, fallbackOptions = {}) {
  if (
    raw &&
    typeof raw === 'object' &&
    raw.schemaVersion === OVS_BRIDGE_SCHEMA_VERSION &&
    typeof raw.projectId === 'string' &&
    typeof raw.revision === 'number' &&
    Array.isArray(raw.tracks) &&
    Array.isArray(raw.batches)
  ) {
    if (typeof raw.projectEpoch === 'string' && raw.projectEpoch.trim()) {
      return raw
    }
    return { ...raw, projectEpoch: generateUniqueEpoch() }
  }
  return createDefaultTrialProject(fallbackOptions)
}

export function dispatchBatchState(state, input, options = {}) {
  const prompt = typeof input?.prompt === 'string' ? input.prompt.trim() : ''
  if (!prompt) {
    throw new BridgeContractError('invalid_params', 'Prompt must be a non-empty string.')
  }

  const rawModels = Array.isArray(input?.models) ? input.models : []
  const models = []
  const seen = new Set()
  for (const rawModel of rawModels) {
    const model = typeof rawModel === 'string' ? rawModel.trim().toLowerCase() : rawModel
    if (!isAiModelId(model)) {
      throw new BridgeContractError(
        'invalid_params',
        `Unsupported model "${String(rawModel)}". Allowed: ${AI_MODEL_IDS.join(', ')}.`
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

  const now = options.now ?? Date.now()
  const batchNumber = state.batches.length + 1
  const epochPrefix =
    typeof state.projectEpoch === 'string' && state.projectEpoch.trim()
      ? state.projectEpoch.trim()
      : generateUniqueEpoch()
  const batchId =
    options.batchId?.trim() ||
    `batch_${epochPrefix}_${String(batchNumber).padStart(3, '0')}`
  const mode = options.mode ?? state.bridge.mode

  let takes
  if (options.remoteTakes !== undefined) {
    takes = validateRemoteTakes(options.remoteTakes, batchId)
  } else {
    takes = models.map((modelId) => {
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
  }

  const batch = {
    batchId,
    prompt,
    models,
    createdAt: now,
    mode,
    takes
  }

  const nextState = {
    ...state,
    revision: state.revision + 1,
    batches: [batch, ...state.batches],
    updatedAt: now
  }

  return { state: nextState, batch }
}

export function promoteTakeState(state, input, options = {}) {
  if (
    typeof input?.expectedRevision !== 'number' ||
    !Number.isInteger(input.expectedRevision)
  ) {
    throw new BridgeContractError(
      'invalid_params',
      'expectedRevision must be an integer matching the current project revision.'
    )
  }
  if (
    typeof input?.expectedProjectId === 'string' &&
    input.expectedProjectId.trim() &&
    input.expectedProjectId.trim() !== state.projectId
  ) {
    throw new BridgeContractError(
      'conflict',
      `Project epoch mismatch: expected projectId "${input.expectedProjectId}", actual "${state.projectId}". Refresh project state before promoting.`,
      {
        reason: 'project_mismatch',
        expectedRevision: input.expectedRevision,
        actualRevision: state.revision
      }
    )
  }
  if (input.expectedRevision !== state.revision) {
    throw new BridgeContractError(
      'conflict',
      `Stale revision: expected ${input.expectedRevision}, actual ${state.revision}. Refresh project state before promoting.`,
      {
        reason: 'stale_revision',
        expectedRevision: input.expectedRevision,
        actualRevision: state.revision
      }
    )
  }

  const targetTrackId = input.targetTrackId ?? 'V1'
  if (targetTrackId !== 'V1' && targetTrackId !== 'V2') {
    throw new BridgeContractError(
      'invalid_params',
      `targetTrackId must be "V1" or "V2", received "${String(targetTrackId)}".`
    )
  }

  const batch = state.batches.find((b) => b.batchId === input.batchId)
  if (!batch) {
    throw new BridgeContractError(
      'invalid_params',
      `not_found: Batch "${String(input.batchId)}" not found.`,
      { reason: 'not_found' }
    )
  }
  const take = batch.takes.find((t) => t.takeId === input.takeId)
  if (!take) {
    throw new BridgeContractError(
      'invalid_params',
      `not_found: Candidate take "${String(input.takeId)}" not found in batch "${batch.batchId}".`,
      { reason: 'not_found' }
    )
  }

  // P1-3 guard: prevent duplicate promotion at a newer revision or overwriting provenance.
  if (take.status === 'promoted' || take.promotedClipId !== null) {
    throw new BridgeContractError(
      'conflict',
      `take_already_promoted: Candidate take "${take.takeId}" in batch "${batch.batchId}" was already promoted to clip "${take.promotedClipId ?? 'unknown'}".`,
      {
        reason: 'take_already_promoted',
        existingClipId: take.promotedClipId ?? undefined
      }
    )
  }

  const track = state.tracks.find((t) => t.trackId === targetTrackId)
  if (!track) {
    throw new BridgeContractError(
      'invalid_params',
      `not_found: Track "${targetTrackId}" not found.`,
      { reason: 'not_found' }
    )
  }

  const startSec = track.clips.reduce(
    (maxEnd, clip) =>
      Math.max(maxEnd, Math.round((clip.startSec + clip.durationSec) * 100) / 100),
    0
  )
  const existingCount = track.clips.length + 1
  const clipId = `clip_${targetTrackId.toLowerCase()}_${String(existingCount).padStart(2, '0')}_${take.model}`
  const modelLabel = AI_MODEL_CATALOG[take.model].label
  const shortPrompt =
    take.prompt.length > 36 ? `${take.prompt.slice(0, 33).trimEnd()}...` : take.prompt
  const clipName = input.clipName?.trim() || `${modelLabel}: ${shortPrompt}`
  const gradeSpec = GRADE_PRESET_CATALOG[state.activeGradePreset] ?? GRADE_PRESET_CATALOG.rec709

  const clip = {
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

  const now = options.now ?? Date.now()
  const nextTracks = state.tracks.map((t) =>
    t.trackId === targetTrackId ? { ...t, clips: [...t.clips, clip] } : t
  )
  const nextBatches = state.batches.map((b) =>
    b.batchId === batch.batchId
      ? {
          ...b,
          takes: b.takes.map((t) =>
            t.takeId === take.takeId
              ? { ...t, status: 'promoted', promotedClipId: clip.clipId }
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

export function setGradePresetState(state, input, options = {}) {
  if (
    typeof input?.expectedRevision !== 'number' ||
    !Number.isInteger(input.expectedRevision)
  ) {
    throw new BridgeContractError(
      'invalid_params',
      'expectedRevision must be an integer matching the current project revision.'
    )
  }
  if (
    typeof input?.expectedProjectId === 'string' &&
    input.expectedProjectId.trim() &&
    input.expectedProjectId.trim() !== state.projectId
  ) {
    throw new BridgeContractError(
      'conflict',
      `Project epoch mismatch: expected projectId "${input.expectedProjectId}", actual "${state.projectId}".`,
      {
        reason: 'project_mismatch',
        expectedRevision: input.expectedRevision,
        actualRevision: state.revision
      }
    )
  }
  if (input.expectedRevision !== state.revision) {
    throw new BridgeContractError(
      'conflict',
      `Stale revision: expected ${input.expectedRevision}, actual ${state.revision}. Refresh project state before applying grade.`,
      {
        reason: 'stale_revision',
        expectedRevision: input.expectedRevision,
        actualRevision: state.revision
      }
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
  const now = options.now ?? Date.now()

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
      throw new BridgeContractError(
        'invalid_params',
        `not_found: Saved clip "${targetClipId}" not found.`,
        { reason: 'not_found' }
      )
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

export function buildOtioSummary(state) {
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
      const gradeSpec = GRADE_PRESET_CATALOG[clip.gradePreset] ?? GRADE_PRESET_CATALOG.rec709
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

  const activeSpec =
    GRADE_PRESET_CATALOG[state.activeGradePreset] ?? GRADE_PRESET_CATALOG.rec709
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
        projectEpoch: state.projectEpoch,
        revision: state.revision,
        activeGradePreset: state.activeGradePreset,
        activeLutName: activeSpec.lutName,
        bridgeMode: state.bridge?.mode || 'standalone'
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
