// Conflict-free document sync for Orca `1.4.283` custom editors (`.ovs.json`, `.ovs`, `.otio`).
// Implements `orca.document.session({ decode, encode, merge })` with 3-way entity-ID merge
// across `trackId`, `clipId`, `batchId`, `takeId`, `lockId`/`assetId`, `profileId`, and `syncAnchorId`
// so external Bot `propose_only` writes merge cleanly without clobbering human timeline edits.
import type { EditorContent, EditorSession, OrcaFrameApi } from 'orca/frame'
import {
  buildOtioSummary,
  createDefaultTrialProject,
  GRADE_PRESET_CATALOG,
  isAiModelId,
  isGradePresetId,
  normalizeStudioState,
  type AssetConsistencyLock,
  type AvSyncAnchor,
  type CandidateTake,
  type GenerationBatch,
  type GradePresetId,
  type SavedClip,
  type StudioProjectState,
  type TimelineTrack,
  type TrackKind,
  type VoiceProfile
} from '../bridge-contract'

export type OvsEditorFormat = 'ovs' | 'otio'

export type EditorGradeControls = {
  lutIntensity: number
  exposure: number
  contrast: number
  saturation: number
  temperature: number
  vignette: number
}

export type EditorProposalEntry = {
  proposalId: string
  operation: string
  actor: string
  summary: string
  status: 'pending' | 'approved' | 'dismissed'
  createdAt: number
  batchId?: string
  takeId?: string
  payload?: Record<string, unknown>
}

export type OvsEditorDocument = {
  format: OvsEditorFormat
  state: StudioProjectState
  stage: 1 | 2 | 3
  brief: string
  assetPackPreset: string
  voicePreset: string
  bgmPreset: string
  beatSnapEnabled: boolean
  gradeControls: EditorGradeControls
  pendingProposals: EditorProposalEntry[]
}

export const DEFAULT_GRADE_CONTROLS: EditorGradeControls = {
  lutIntensity: 0.85,
  exposure: 0,
  contrast: 0,
  saturation: 1,
  temperature: 0,
  vignette: 0.1
}

function stableJson(value: unknown): string {
  return JSON.stringify(value)
}

function clampNum(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback
  return Math.round(Math.min(max, Math.max(min, value)) * 100) / 100
}

function normalizeGradeControls(raw: unknown): EditorGradeControls {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_GRADE_CONTROLS }
  const obj = raw as Record<string, unknown>
  return {
    lutIntensity: clampNum(obj.lutIntensity, 0, 1, DEFAULT_GRADE_CONTROLS.lutIntensity),
    exposure: clampNum(obj.exposure, -2, 2, DEFAULT_GRADE_CONTROLS.exposure),
    contrast: clampNum(obj.contrast, -1, 1, DEFAULT_GRADE_CONTROLS.contrast),
    saturation: clampNum(obj.saturation, 0, 2, DEFAULT_GRADE_CONTROLS.saturation),
    temperature: clampNum(obj.temperature, -1, 1, DEFAULT_GRADE_CONTROLS.temperature),
    vignette: clampNum(obj.vignette, 0, 1, DEFAULT_GRADE_CONTROLS.vignette)
  }
}

function normalizeProposals(raw: unknown): EditorProposalEntry[] {
  if (!Array.isArray(raw)) return []
  const seen = new Set<string>()
  const result: EditorProposalEntry[] = []
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue
    const rec = item as Record<string, unknown>
    const proposalId =
      typeof rec.proposalId === 'string' && rec.proposalId.trim() ? rec.proposalId.trim() : ''
    if (!proposalId || seen.has(proposalId)) continue
    seen.add(proposalId)
    const status =
      rec.status === 'approved' || rec.status === 'dismissed' || rec.status === 'pending'
        ? rec.status
        : 'pending'
    result.push({
      proposalId,
      operation: typeof rec.operation === 'string' ? rec.operation : 'propose_generation',
      actor: typeof rec.actor === 'string' ? rec.actor : 'orca-plugin',
      summary: typeof rec.summary === 'string' ? rec.summary : 'Bot proposal',
      status,
      createdAt:
        typeof rec.createdAt === 'number' && Number.isFinite(rec.createdAt) ? rec.createdAt : 0,
      ...(typeof rec.batchId === 'string' ? { batchId: rec.batchId } : {}),
      ...(typeof rec.takeId === 'string' ? { takeId: rec.takeId } : {}),
      ...(rec.payload && typeof rec.payload === 'object'
        ? { payload: rec.payload as Record<string, unknown> }
        : {})
    })
  }
  return result
}

function decodeOtioTimeline(raw: Record<string, unknown>): StudioProjectState {
  const ovsMeta =
    raw.metadata && typeof raw.metadata === 'object'
      ? ((raw.metadata as Record<string, unknown>).ovs as Record<string, unknown> | undefined)
      : undefined
  const globalRate =
    raw.global_start_time &&
    typeof raw.global_start_time === 'object' &&
    typeof (raw.global_start_time as Record<string, unknown>).rate === 'number'
      ? ((raw.global_start_time as Record<string, unknown>).rate as number)
      : 24
  const fps = Math.min(120, Math.max(12, Math.round(globalRate || 24)))
  const base = createDefaultTrialProject({
    fps,
    now: 0,
    projectId:
      typeof ovsMeta?.projectId === 'string' && ovsMeta.projectId.trim()
        ? ovsMeta.projectId.trim()
        : 'proj_otio_imported_01',
    projectEpoch:
      typeof ovsMeta?.projectEpoch === 'string' && ovsMeta.projectEpoch.trim()
        ? ovsMeta.projectEpoch.trim()
        : 'ep_otio'
  })

  const activeGradePreset: GradePresetId = isGradePresetId(ovsMeta?.activeGradePreset)
    ? ovsMeta.activeGradePreset
    : 'rec709'

  const otioTracksContainer =
    raw.tracks && typeof raw.tracks === 'object'
      ? ((raw.tracks as Record<string, unknown>).children as unknown[])
      : []

  const tracks: TimelineTrack[] = []
  if (Array.isArray(otioTracksContainer)) {
    otioTracksContainer.forEach((rawTrack, tIdx) => {
      if (!rawTrack || typeof rawTrack !== 'object') return
      const tr = rawTrack as Record<string, unknown>
      const trMeta =
        tr.metadata && typeof tr.metadata === 'object'
          ? ((tr.metadata as Record<string, unknown>).ovs as Record<string, unknown> | undefined)
          : undefined
      const trackId =
        typeof trMeta?.trackId === 'string' && trMeta.trackId.trim()
          ? trMeta.trackId.trim()
          : tr.kind === 'Audio'
            ? `A${tIdx + 1}`
            : `V${tIdx + 1}`
      const logicalKind: TrackKind =
        trMeta?.logicalKind === 'Audio' ||
        trMeta?.logicalKind === 'Subtitle' ||
        trMeta?.logicalKind === 'Video'
          ? trMeta.logicalKind
          : tr.kind === 'Audio'
            ? 'Audio'
            : 'Video'
      const rawChildren = Array.isArray(tr.children) ? tr.children : []
      const clips: SavedClip[] = []
      let cursorSec = 0
      rawChildren.forEach((rawClip, cIdx) => {
        if (!rawClip || typeof rawClip !== 'object') return
        const cl = rawClip as Record<string, unknown>
        const clMeta =
          cl.metadata && typeof cl.metadata === 'object'
            ? ((cl.metadata as Record<string, unknown>).ovs as Record<string, unknown> | undefined)
            : undefined
        const sr =
          cl.source_range && typeof cl.source_range === 'object'
            ? (cl.source_range as Record<string, unknown>)
            : undefined
        const st =
          sr?.start_time && typeof sr.start_time === 'object'
            ? (sr.start_time as Record<string, unknown>)
            : undefined
        const dur =
          sr?.duration && typeof sr.duration === 'object'
            ? (sr.duration as Record<string, unknown>)
            : undefined
        const stRate = typeof st?.rate === 'number' && st.rate > 0 ? st.rate : fps
        const durRate = typeof dur?.rate === 'number' && dur.rate > 0 ? dur.rate : fps
        const startSec =
          typeof st?.value === 'number' && Number.isFinite(st.value)
            ? Math.max(0, Math.round((st.value / stRate) * 100) / 100)
            : cursorSec
        const durationSec =
          typeof dur?.value === 'number' && Number.isFinite(dur.value) && dur.value > 0
            ? Math.round((dur.value / durRate) * 100) / 100
            : 4
        cursorSec = Math.round((startSec + durationSec) * 100) / 100
        const gradePreset: GradePresetId = isGradePresetId(clMeta?.gradePreset)
          ? clMeta.gradePreset
          : activeGradePreset
        const clipId =
          typeof clMeta?.clipId === 'string' && clMeta.clipId.trim()
            ? clMeta.clipId.trim()
            : `clip_${trackId.toLowerCase()}_${String(cIdx + 1).padStart(2, '0')}`
        clips.push({
          entityKind: 'saved_clip',
          clipId,
          trackId,
          name: typeof cl.name === 'string' && cl.name.trim() ? cl.name.trim() : clipId,
          startSec,
          durationSec,
          sourceBatchId: typeof clMeta?.sourceBatchId === 'string' ? clMeta.sourceBatchId : null,
          sourceTakeId: typeof clMeta?.sourceTakeId === 'string' ? clMeta.sourceTakeId : null,
          model: isAiModelId(clMeta?.model) ? clMeta.model : null,
          modelName: typeof clMeta?.modelName === 'string' ? clMeta.modelName : null,
          gradePreset,
          lutIntensity: clampNum(
            clMeta?.lutIntensity,
            0,
            1,
            GRADE_PRESET_CATALOG[gradePreset].defaultIntensity
          )
        })
      })
      tracks.push({
        id: typeof trMeta?.id === 'string' ? trMeta.id : trackId,
        trackId,
        coreTrackId:
          typeof trMeta?.coreTrackId === 'string'
            ? trMeta.coreTrackId
            : `track-${trackId.toLowerCase()}`,
        name: typeof tr.name === 'string' && tr.name.trim() ? tr.name.trim() : trackId,
        kind: logicalKind,
        clipIds: clips.map((c) => c.clipId),
        clips
      })
    })
  }

  return normalizeStudioState({
    ...base,
    projectName:
      typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : base.projectName,
    revision:
      typeof ovsMeta?.revision === 'number' && Number.isSafeInteger(ovsMeta.revision)
        ? ovsMeta.revision
        : 1,
    activeGradePreset,
    tracks: tracks.length > 0 ? tracks : base.tracks,
    batches: Array.isArray(ovsMeta?.batches) ? ovsMeta.batches : [],
    assetLocks: Array.isArray(ovsMeta?.assetLocks) ? ovsMeta.assetLocks : [],
    voiceProfiles: Array.isArray(ovsMeta?.voiceProfiles) ? ovsMeta.voiceProfiles : [],
    syncAnchors: Array.isArray(ovsMeta?.syncAnchors) ? ovsMeta.syncAnchors : []
  })
}

export function decodeEditorContent(content: EditorContent): OvsEditorDocument {
  const rawText = content.kind === 'text' ? content.text.trim() : ''
  let format: OvsEditorFormat = 'ovs'
  let state: StudioProjectState
  let editorMeta: Record<string, unknown> = {}

  if (!rawText) {
    state = createDefaultTrialProject({ now: 0 })
  } else {
    try {
      const parsed = JSON.parse(rawText) as Record<string, unknown>
      if (parsed && typeof parsed === 'object' && parsed.OTIO_SCHEMA === 'Timeline.1') {
        format = 'otio'
        state = decodeOtioTimeline(parsed)
        const ovsMeta = (parsed.metadata as Record<string, unknown> | undefined)?.ovs as
          | Record<string, unknown>
          | undefined
        if (ovsMeta?.editorMeta && typeof ovsMeta.editorMeta === 'object') {
          editorMeta = ovsMeta.editorMeta as Record<string, unknown>
        }
      } else {
        format = 'ovs'
        state = normalizeStudioState(parsed, { now: 0 })
        if (parsed.editorMeta && typeof parsed.editorMeta === 'object') {
          editorMeta = parsed.editorMeta as Record<string, unknown>
        }
      }
    } catch {
      state = createDefaultTrialProject({ now: 0 })
    }
  }

  const stageVal = editorMeta.stage
  const stage: 1 | 2 | 3 = stageVal === 2 || stageVal === 3 ? stageVal : 1
  return {
    format,
    state,
    stage,
    brief:
      typeof editorMeta.brief === 'string'
        ? editorMeta.brief
        : '15s matte-titanium AI wearable launch spot with macro reveal and punchy beat cuts',
    assetPackPreset:
      typeof editorMeta.assetPackPreset === 'string'
        ? editorMeta.assetPackPreset
        : 'brand_titanium_pack',
    voicePreset:
      typeof editorMeta.voicePreset === 'string'
        ? editorMeta.voicePreset
        : 'builtin_warm_narrator',
    bgmPreset:
      typeof editorMeta.bgmPreset === 'string' ? editorMeta.bgmPreset : 'synth_pulse_120bpm',
    beatSnapEnabled: editorMeta.beatSnapEnabled !== false,
    gradeControls: normalizeGradeControls(editorMeta.gradeControls),
    pendingProposals: normalizeProposals(editorMeta.pendingProposals)
  }
}

export function encodeEditorDocument(doc: OvsEditorDocument): EditorContent {
  const editorMeta = {
    stage: doc.stage,
    brief: doc.brief,
    assetPackPreset: doc.assetPackPreset,
    voicePreset: doc.voicePreset,
    bgmPreset: doc.bgmPreset,
    beatSnapEnabled: doc.beatSnapEnabled,
    gradeControls: doc.gradeControls,
    pendingProposals: doc.pendingProposals
  }

  if (doc.format === 'otio') {
    const summary = buildOtioSummary(doc.state)
    const parsedOtio = JSON.parse(summary.otioJson) as Record<string, unknown>
    const metadata =
      parsedOtio.metadata && typeof parsedOtio.metadata === 'object'
        ? (parsedOtio.metadata as Record<string, unknown>)
        : {}
    const ovs =
      metadata.ovs && typeof metadata.ovs === 'object'
        ? (metadata.ovs as Record<string, unknown>)
        : {}
    parsedOtio.metadata = {
      ...metadata,
      ovs: {
        ...ovs,
        batches: doc.state.batches,
        assetLocks: doc.state.assetLocks,
        voiceProfiles: doc.state.voiceProfiles,
        syncAnchors: doc.state.syncAnchors,
        editorMeta
      }
    }
    return { kind: 'text', text: `${JSON.stringify(parsedOtio, null, 2)}\n` }
  }

  const serialized = {
    ...doc.state,
    editorMeta
  }
  return { kind: 'text', text: `${JSON.stringify(serialized, null, 2)}\n` }
}

/** 3-way merge of an entity array keyed by a stable ID (never by array position). */
function mergeById<T>(
  baseList: readonly T[],
  outsideList: readonly T[],
  mineList: readonly T[],
  getId: (item: T) => string,
  mergeItem?: (base: T | undefined, outside: T, mine: T) => T
): T[] {
  const baseMap = new Map<string, T>()
  const outsideMap = new Map<string, T>()
  const mineMap = new Map<string, T>()
  for (const item of baseList) baseMap.set(getId(item), item)
  for (const item of outsideList) outsideMap.set(getId(item), item)
  for (const item of mineList) mineMap.set(getId(item), item)

  const orderedIds: string[] = []
  const seen = new Set<string>()
  const addId = (id: string) => {
    if (!seen.has(id)) {
      seen.add(id)
      orderedIds.push(id)
    }
  }
  for (const item of outsideList) addId(getId(item))
  for (const item of mineList) addId(getId(item))

  const merged: T[] = []
  for (const id of orderedIds) {
    const b = baseMap.get(id)
    const o = outsideMap.get(id)
    const m = mineMap.get(id)

    if (o && m) {
      if (stableJson(o) === stableJson(m)) {
        merged.push(m)
      } else if (b && stableJson(m) === stableJson(b)) {
        merged.push(o)
      } else if (b && stableJson(o) === stableJson(b)) {
        merged.push(m)
      } else if (mergeItem) {
        merged.push(mergeItem(b, o, m))
      } else {
        merged.push(m)
      }
    } else if (o && !m) {
      // If `m` explicitly deleted an entity that was in `base` and `o` didn't modify it, respect deletion;
      // otherwise keep outside addition/modification (e.g., new bot proposal or take).
      if (!(b && stableJson(o) === stableJson(b))) {
        merged.push(o)
      }
    } else if (m && !o) {
      // If `o` explicitly deleted an entity that was in `base` and `m` didn't modify it, respect deletion;
      // otherwise keep local human addition/modification.
      if (!(b && stableJson(m) === stableJson(b))) {
        merged.push(m)
      }
    }
  }
  return merged
}

function mergeClip(base: SavedClip | undefined, outside: SavedClip, mine: SavedClip): SavedClip {
  const b = base ?? outside
  return {
    ...outside,
    ...mine,
    name: mergeScalar(b.name, outside.name, mine.name),
    startSec: mergeScalar(b.startSec, outside.startSec, mine.startSec),
    durationSec: mergeScalar(b.durationSec, outside.durationSec, mine.durationSec),
    sourceBatchId: mergeScalar(b.sourceBatchId, outside.sourceBatchId, mine.sourceBatchId),
    sourceTakeId: mergeScalar(b.sourceTakeId, outside.sourceTakeId, mine.sourceTakeId),
    model: mergeScalar(b.model, outside.model, mine.model),
    ...(b.modelName !== undefined || outside.modelName !== undefined || mine.modelName !== undefined
      ? { modelName: mergeScalar(b.modelName ?? null, outside.modelName ?? null, mine.modelName ?? null) }
      : {}),
    gradePreset: mergeScalar(b.gradePreset, outside.gradePreset, mine.gradePreset),
    lutIntensity: mergeScalar(b.lutIntensity, outside.lutIntensity, mine.lutIntensity)
  }
}

function mergeTracks(
  baseTracks: readonly TimelineTrack[],
  outsideTracks: readonly TimelineTrack[],
  mineTracks: readonly TimelineTrack[]
): TimelineTrack[] {
  return mergeById(
    baseTracks,
    outsideTracks,
    mineTracks,
    (t) => t.trackId,
    (bTrack, oTrack, mTrack) => {
      const clips = mergeById(
        bTrack?.clips ?? [],
        oTrack.clips,
        mTrack.clips,
        (c) => c.clipId,
        mergeClip
      )
      return {
        ...oTrack,
        ...mTrack,
        name: bTrack && mTrack.name === bTrack.name ? oTrack.name : mTrack.name,
        clips,
        clipIds: clips.map((c) => c.clipId)
      }
    }
  )
}

function mergeBatches(
  baseBatches: readonly GenerationBatch[],
  outsideBatches: readonly GenerationBatch[],
  mineBatches: readonly GenerationBatch[]
): GenerationBatch[] {
  return mergeById(
    baseBatches,
    outsideBatches,
    mineBatches,
    (b) => b.batchId,
    (bBatch, oBatch, mBatch) => {
      const takes = mergeById<CandidateTake>(
        bBatch?.takes ?? [],
        oBatch.takes,
        mBatch.takes,
        (t) => t.takeId,
        (bTake, oTake, mTake) => {
          // Promoted status always wins over ready so human approvals are never reverted.
          if (mTake.status === 'promoted' && oTake.status !== 'promoted') return mTake
          if (oTake.status === 'promoted' && mTake.status !== 'promoted') return oTake
          if (bTake && stableJson(mTake) === stableJson(bTake)) return oTake
          return mTake
        }
      )
      return {
        ...oBatch,
        ...mBatch,
        takes
      }
    }
  )
}

function mergeScalar<T>(base: T, outside: T, mine: T): T {
  if (stableJson(mine) === stableJson(base)) return outside
  return mine
}

export function mergeEditorDocuments(
  base: OvsEditorDocument,
  outside: OvsEditorDocument,
  mine: OvsEditorDocument
): OvsEditorDocument {
  if (stableJson(mine) === stableJson(base)) return outside
  if (stableJson(outside) === stableJson(base)) return mine

  const tracks = mergeTracks(base.state.tracks, outside.state.tracks, mine.state.tracks)
  const batches = mergeBatches(base.state.batches, outside.state.batches, mine.state.batches)
  const assetLocks = mergeById<AssetConsistencyLock>(
    base.state.assetLocks ?? [],
    outside.state.assetLocks ?? [],
    mine.state.assetLocks ?? [],
    (l) => l.lockId || l.assetId
  )
  const voiceProfiles = mergeById<VoiceProfile>(
    base.state.voiceProfiles ?? [],
    outside.state.voiceProfiles ?? [],
    mine.state.voiceProfiles ?? [],
    (p) => p.profileId
  )
  const syncAnchors = mergeById<AvSyncAnchor>(
    base.state.syncAnchors ?? [],
    outside.state.syncAnchors ?? [],
    mine.state.syncAnchors ?? [],
    (a) => a.syncAnchorId
  )
  const pendingProposals = mergeById<EditorProposalEntry>(
    base.pendingProposals,
    outside.pendingProposals,
    mine.pendingProposals,
    (p) => p.proposalId
  )

  const activeTakes: Record<string, string | null> = {}
  for (const track of tracks) {
    for (const clip of track.clips) {
      activeTakes[clip.clipId] = clip.sourceTakeId ?? null
    }
  }

  const mergedState: StudioProjectState = {
    ...outside.state,
    ...mine.state,
    projectName: mergeScalar(base.state.projectName, outside.state.projectName, mine.state.projectName),
    fps: mergeScalar(base.state.fps, outside.state.fps, mine.state.fps),
    playhead: mergeScalar(base.state.playhead, outside.state.playhead, mine.state.playhead),
    selectionAnchor: mergeScalar(
      base.state.selectionAnchor,
      outside.state.selectionAnchor,
      mine.state.selectionAnchor
    ),
    bridge: mergeScalar(base.state.bridge, outside.state.bridge, mine.state.bridge),
    activeGradePreset: mergeScalar(
      base.state.activeGradePreset,
      outside.state.activeGradePreset,
      mine.state.activeGradePreset
    ),
    revision: Math.max(base.state.revision, outside.state.revision, mine.state.revision),
    updatedAt: Math.max(base.state.updatedAt, outside.state.updatedAt, mine.state.updatedAt),
    tracks,
    batches,
    assetLocks,
    voiceProfiles,
    syncAnchors,
    activeTakes
  }

  return {
    format: mine.format,
    state: mergedState,
    stage: mergeScalar(base.stage, outside.stage, mine.stage),
    brief: mergeScalar(base.brief, outside.brief, mine.brief),
    assetPackPreset: mergeScalar(base.assetPackPreset, outside.assetPackPreset, mine.assetPackPreset),
    voicePreset: mergeScalar(base.voicePreset, outside.voicePreset, mine.voicePreset),
    bgmPreset: mergeScalar(base.bgmPreset, outside.bgmPreset, mine.bgmPreset),
    beatSnapEnabled: mergeScalar(base.beatSnapEnabled, outside.beatSnapEnabled, mine.beatSnapEnabled),
    gradeControls: mergeScalar(base.gradeControls, outside.gradeControls, mine.gradeControls),
    pendingProposals
  }
}

export function startEditorSession(options?: {
  frameApi?: OrcaFrameApi
  debounceMs?: number
}): Promise<EditorSession<OvsEditorDocument>> {
  const api = options?.frameApi ?? (typeof orca !== 'undefined' ? orca : undefined)
  const documentApi = api?.document
  if (!documentApi) {
    throw new Error('Orca custom editor document API (orca.document) is unavailable in this surface.')
  }
  return documentApi.session<OvsEditorDocument>({
    decode: decodeEditorContent,
    encode: encodeEditorDocument,
    merge: mergeEditorDocuments,
    debounceMs: options?.debounceMs ?? 180
  })
}
