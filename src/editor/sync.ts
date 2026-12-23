// Conflict-free document sync for custom editors (`.ovs.json`, `.ovs`, `.otio`)
// via platform-agnostic `AgentHostAdapter.sessionStorage` with 3-way entity-ID merge
// across BOTH:
// 1. Full `video-studio-core` `ProjectDocument` `.ovs.json` (`schemaVersion: "1.0.0"`,
//    100% lossless bidirectional interop including `botPresence`, `botActions`,
//    `pendingBotPatches`, `orcaConnection`, and `githubBinding`);
// 2. `ovs.bridge.v1` `.ovs.json`/`.ovs` templates & `.otio` Timeline.1 files.
import type {
  AgentHostAdapter,
  StructuredSessionContent,
  StructuredSessionHandle
} from '../adapters/host-bridge'
import { createOrcaHostAdapter, type OrcaFrameApi } from '../adapters/orca-host-adapter'
import { buildRenderedCoreClip } from '../rendered-clip-project.mjs'
import {
  buildOtioSummary,
  createBlankTrialProject,
  formatPausedNodeLabelZh,
  GRADE_PRESET_CATALOG,
  isAiModelId,
  isGradePresetId,
  normalizeStudioState,
  sanitizeRoomMessageText,
  type AssetConsistencyLock,
  type AvSyncAnchor,
  type BridgeJsonObject,
  type CandidateTake,
  type GenerationBatch,
  type GradePresetId,
  type SavedClip,
  type StudioProjectState,
  type TimelineTrack,
  type TrackKind,
  type VoiceProfile
} from '../bridge-contract'
import {
  ClipTransitionSchema,
  CollaborationRoomStateSchema,
  createRationalTime,
  createTimeRange,
  MathExplainerSceneSchema,
  Motion3DSceneSchema,
  OVS_CORE_SCHEMA_VERSION,
  PostprocessingStackSchema,
  ProjectDocumentSchema,
  validateProjectInvariants,
  type CoreClip,
  type CoreProjectDocument,
  type CoreTakeCandidate,
  type CoreTrack,
  type Motion3DScene,
  type PostprocessingStack,
  type TimelineSequence,
  type WorkbenchStage
} from './vendor/workbench-ui.js'
import { createBlankStudioProject, orcaHistoryFingerprint } from './vendor/core-schema.js'

export type OvsEditorFormat = 'ovs' | 'core-project' | 'otio'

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
  /** Present when the underlying `.ovs.json` is a full `video-studio-core` `ProjectDocument` (`schemaVersion: "1.0.0"`). */
  coreProject?: CoreProjectDocument
  /** Any extra top-level keys on a `core-project` file preserved losslessly across round-trips. */
  coreExtras?: Record<string, unknown>
  /** Non-fatal diagnostic recorded when decoding malformed JSON or an invalid `schemaVersion: "1.0.0"` document. */
  parseError?: string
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

const KNOWN_CORE_PROJECT_KEYS = new Set([
  'schemaVersion',
  'id',
  'name',
  'revision',
  'settings',
  'tracks',
  'timelines',
  'activeTimelineId',
  'nodeGraphs',
  'luts',
  'generationBatches',
  'exportManifests',
  'playhead',
  'selectedClipId',
  'createdAt',
  'updatedAt',
  'assetReferences',
  'consistencyLocks',
  'voiceProfiles',
  'audioMixSpec',
  'avSyncAnchors',
  'referenceBreakdown',
  'brandReplicationBrief',
  'botPresence',
  'botActions',
  'pendingBotPatches',
  'orcaConnection',
  'githubBinding',
  'autoApprovePolicy',
  'conflictSessions',
  'conflictAuditLog',
  'conflictSnapshots',
  'rolledBackAuditIds',
  'permissionMode',
  'budgetGuard',
  'costLedger',
  'stepFingerprintCache',
  'pendingNeedsMeCards',
  'pendingTimelineProposals',
  'pendingMotionProposals',
  'modelPoolConfig',
  'cycleSpentUsd',
  'linkedBotIds',
  'defaultResponderBotId',
  'collaborationRoom'
])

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

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false
  }
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

function safeArray<T>(list: readonly T[] | undefined | null): readonly T[] {
  return Array.isArray(list) ? list : []
}

function extractEntityId<T>(item: unknown, getId: (item: T) => unknown): string | null {
  if (!isPlainObject(item)) return null
  let rawId: unknown
  try {
    rawId = getId(item as T)
  } catch {
    return null
  }
  return typeof rawId === 'string' && rawId.trim().length > 0 ? rawId : null
}

function safeRevision(value: unknown): number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : 0
}

function formatCoreProjectParseError(error: unknown): string {
  const issues =
    error && typeof error === 'object' && Array.isArray((error as { issues?: unknown[] }).issues)
      ? ((error as { issues: Array<{ path?: unknown[]; message?: unknown }> }).issues)
      : []
  const summary = issues
    .slice(0, 3)
    .map((issue) => {
      const pathStr =
        Array.isArray(issue?.path) && issue.path.length > 0 ? issue.path.join('.') : '<root>'
      const msg = typeof issue?.message === 'string' ? issue.message : 'invalid value'
      return `${pathStr}: ${msg}`
    })
    .join('; ')
  return summary
    ? `Invalid core project document (schemaVersion ${OVS_CORE_SCHEMA_VERSION}): ${summary}`
    : `Invalid core project document (schemaVersion ${OVS_CORE_SCHEMA_VERSION})`
}

function isCoreProjectDocumentPayload(raw: Record<string, unknown>): boolean {
  return (
    raw.schemaVersion === OVS_CORE_SCHEMA_VERSION &&
    typeof raw.id === 'string' &&
    typeof raw.name === 'string' &&
    isPlainObject(raw.settings) &&
    Array.isArray(raw.tracks)
  )
}

function extractCoreExtras(raw: Record<string, unknown>): Record<string, unknown> | undefined {
  const extras: Record<string, unknown> = {}
  let hasAny = false
  for (const [k, v] of Object.entries(raw)) {
    if (!KNOWN_CORE_PROJECT_KEYS.has(k)) {
      extras[k] = v
      hasAny = true
    }
  }
  return hasAny ? extras : undefined
}

function rationalToSec(rt: { value: number; rate: number } | undefined, fallbackFps: number): number {
  if (!rt || typeof rt.value !== 'number' || typeof rt.rate !== 'number' || rt.rate <= 0) {
    return 0
  }
  return Math.max(0, Math.round((rt.value / rt.rate) * 100) / 100)
}

function clonePlainOptional<T>(value: T | undefined): T | undefined {
  if (value === undefined) return undefined
  return JSON.parse(JSON.stringify(value)) as T
}

function extractTrackLockMeta(rawTrack: Record<string, unknown>): {
  lockedBy?: string
  lockState?: string
} {
  const meta = isPlainObject(rawTrack.metadata) ? rawTrack.metadata : undefined
  const rawLockedBy =
    typeof rawTrack.lockedBy === 'string' && rawTrack.lockedBy.trim()
      ? rawTrack.lockedBy.trim()
      : typeof meta?.lockedBy === 'string' && meta.lockedBy.trim()
        ? meta.lockedBy.trim()
        : undefined
  const rawLockState =
    typeof rawTrack.lockState === 'string' && rawTrack.lockState.trim()
      ? rawTrack.lockState.trim()
      : typeof meta?.lockState === 'string' && meta.lockState.trim()
        ? meta.lockState.trim()
        : undefined
  return {
    ...(rawLockedBy ? { lockedBy: rawLockedBy } : {}),
    ...(rawLockState ? { lockState: rawLockState } : {})
  }
}

function buildCoreTrackMetadata(track: TimelineTrack): Record<string, unknown> | undefined {
  const baseMeta = isPlainObject(track.metadata) ? clonePlainOptional(track.metadata) ?? {} : {}
  const nextMeta: Record<string, unknown> = { ...baseMeta }
  if (typeof track.lockedBy === 'string' && track.lockedBy.trim()) {
    nextMeta.lockedBy = track.lockedBy.trim()
  }
  if (typeof track.lockState === 'string' && track.lockState.trim()) {
    nextMeta.lockState = track.lockState.trim()
  }
  return Object.keys(nextMeta).length > 0 ? nextMeta : undefined
}

function parseOptionalClipTransition(raw: unknown): Record<string, unknown> | undefined {
  if (!isPlainObject(raw)) return undefined
  const checked = ClipTransitionSchema.safeParse(raw)
  return checked.success ? (clonePlainOptional(checked.data) as Record<string, unknown>) : undefined
}

function parseOptionalMotion3D(raw: unknown): Motion3DScene | undefined {
  if (!isPlainObject(raw)) return undefined
  const checked = Motion3DSceneSchema.safeParse(raw)
  return checked.success ? clonePlainOptional(checked.data) : undefined
}

function parseOptionalPostprocessing(raw: unknown): PostprocessingStack | undefined {
  if (!isPlainObject(raw)) return undefined
  const checked = PostprocessingStackSchema.safeParse(raw)
  return checked.success ? clonePlainOptional(checked.data) : undefined
}

function parseOptionalMathExplainer(raw: unknown) {
  if (raw === undefined) return undefined
  const parsed = MathExplainerSceneSchema.safeParse(raw)
  return parsed.success ? parsed.data : undefined
}

function cloneBridgeObject(value: unknown): BridgeJsonObject | undefined {
  if (!isPlainObject(value)) return undefined
  return JSON.parse(JSON.stringify(value)) as BridgeJsonObject
}

function readRenderedMediaRef(clip: CoreClip): SavedClip['mediaRef'] {
  return isPlainObject(clip.metadata) && typeof clip.metadata.externalEngineId === 'string'
    ? clip.mediaRef
    : undefined
}

function readTimelineMediaRef(clip: CoreClip): SavedClip['mediaRef'] {
  return isPlainObject(clip.metadata) && clip.metadata.storyboard === true
    ? clip.mediaRef
    : readRenderedMediaRef(clip)
}

function readRenderedCandidateTrack(
  project: CoreProjectDocument, fps: number, existing?: TimelineTrack
): TimelineTrack | undefined {
  const track = project.tracks.find((entry) => entry.kind === 'take-candidates')
  if (!track) return undefined
  const lock = extractTrackLockMeta(track)
  const metadata = cloneBridgeObject(track.metadata)
  const rendered = new Map<string, SavedClip>()
  for (const clip of track.clips) {
    const mediaRef = readRenderedMediaRef(clip)
    if (!mediaRef) continue
    const previous = existing?.clips.find((entry) => entry.clipId === clip.id)
    rendered.set(clip.id, {
      sourceBatchId: null, sourceTakeId: null, model: null, modelName: null,
      gradePreset: 'rec709', lutIntensity: 0.85,
      ...previous,
      entityKind: 'candidate_take', clipId: clip.id, trackId: 'T1', name: clip.name,
      startSec: rationalToSec(clip.timelineStart, fps),
      durationSec: rationalToSec(clip.sourceRange.duration, fps),
      mediaRef, metadata: cloneBridgeObject(clip.metadata)
    })
  }
  const clips = (existing?.clips ?? []).flatMap((clip) => {
    const updated = rendered.get(clip.clipId)
    if (updated) {
      rendered.delete(clip.clipId)
      return [updated]
    }
    // Ordinary candidate takes are owned by bridge v1, not the rendered-media projection.
    return clip.mediaRef && typeof clip.metadata?.externalEngineId === 'string' ? [] : [clip]
  })
  clips.push(...rendered.values())
  if (!existing && clips.length === 0 && !track.locked && !track.muted && !track.solo && !metadata &&
      !lock.lockedBy && !lock.lockState) return undefined
  return {
    ...existing, id: existing?.id ?? 'T1', trackId: 'T1', coreTrackId: track.id, name: track.name, kind: 'Video',
    muted: track.muted, solo: track.solo, locked: track.locked,
    lockedBy: lock.lockedBy, lockState: lock.lockState, metadata,
    clips, clipIds: clips.map((clip) => clip.clipId)
  }
}

function projectCoreDocumentToBridgeState(project: CoreProjectDocument): StudioProjectState {
  const rawFps =
    isPlainObject(project.settings) && typeof project.settings.fps === 'number'
      ? project.settings.fps
      : 24
  const fps = Math.min(120, Math.max(12, Math.round(rawFps || 24)))
  const updatedMs = typeof project.updatedAt === 'string' ? Date.parse(project.updatedAt) || 0 : 0
  const projectId =
    typeof project.id === 'string' && project.id.trim() ? project.id : 'proj_core_fallback'
  const base = createBlankTrialProject({
    fps,
    now: updatedMs,
    projectId,
    projectEpoch: 'ep_core'
  })

  const validTracks = safeArray(project.tracks).filter(
    (t): t is CoreTrack =>
      isPlainObject(t) &&
      typeof t.id === 'string' &&
      t.id.trim().length > 0 &&
      t.kind !== 'take-candidates'
  )

  let videoOrdinal = 0
  const tracks: TimelineTrack[] = validTracks.map((t, idx) => {
    const logicalKind: TrackKind =
      t.kind === 'audio' ? 'Audio' : t.kind === 'subtitle' ? 'Subtitle' : 'Video'
    const trackId =
      t.kind === 'audio' ? `A${idx + 1}` : t.kind === 'subtitle' ? `S${idx + 1}` : `V${++videoOrdinal}`
    const clips: SavedClip[] = safeArray(t.clips)
      .filter((c): c is CoreClip => isPlainObject(c) && typeof c.id === 'string' && c.id.trim().length > 0)
      .map((c) => {
        const cRec = c as Record<string, unknown>
        const sourceDuration = isPlainObject(c.sourceRange)
          ? (c.sourceRange.duration as { value: number; rate: number } | undefined)
          : undefined
        const clipMetadata = cloneBridgeObject(cRec.metadata)
        const trIn = cloneBridgeObject(cRec.transitionIn)
        const trOut = cloneBridgeObject(cRec.transitionOut)
        const motion3D = cloneBridgeObject(cRec.motion3D)
        const postprocessing = cloneBridgeObject(cRec.postprocessing)
        const mediaRef = readTimelineMediaRef(c)
        return {
          entityKind: 'saved_clip',
          clipId: c.id,
          trackId,
          name: typeof c.name === 'string' && c.name.trim() ? c.name : c.id,
          startSec: rationalToSec(c.timelineStart, fps),
          durationSec: Math.max(0.1, rationalToSec(sourceDuration, fps)),
          sourceBatchId: null,
          sourceTakeId: typeof c.activeTakeId === 'string' ? c.activeTakeId : null,
          model: null,
          modelName: null,
          gradePreset: 'rec709',
          lutIntensity: 0.85,
          ...(mediaRef ? { mediaRef } : {}),
          ...(trIn ? { transitionIn: trIn } : {}),
          ...(trOut ? { transitionOut: trOut } : {}),
          ...(motion3D ? { motion3D } : {}),
          ...(postprocessing ? { postprocessing } : {}),
          ...(c.mathExplainer ? { mathExplainer: cloneBridgeObject(c.mathExplainer) } : {}),
          ...(clipMetadata ? { metadata: clipMetadata } : {})
        }
      })
    const tRec = t as Record<string, unknown>
    const lockMeta = extractTrackLockMeta(tRec)
    const trackMeta = cloneBridgeObject(tRec.metadata)
    return {
      id: trackId,
      trackId,
      coreTrackId: t.id,
      name: typeof t.name === 'string' && t.name.trim() ? t.name : trackId,
      kind: logicalKind,
      ...(typeof t.solo === 'boolean' ? { solo: t.solo } : {}),
      ...(typeof t.muted === 'boolean' ? { muted: t.muted } : {}),
      ...(typeof t.locked === 'boolean' ? { locked: t.locked } : {}),
      ...lockMeta,
      ...(trackMeta ? { metadata: trackMeta } : {}),
      clipIds: clips.map((c) => c.clipId),
      clips
    }
  })
  const candidateTrack = readRenderedCandidateTrack(project, fps)
  if (candidateTrack) tracks.push(candidateTrack)

  return normalizeStudioState({
    ...base,
    projectId,
    projectName: typeof project.name === 'string' && project.name.trim() ? project.name : base.projectName,
    fps,
    revision: safeRevision(project.revision) || base.revision,
    playhead: isPlainObject(project.playhead) ? project.playhead : base.playhead,
    tracks: tracks.length > 0 ? tracks : base.tracks,
    ...(project.collaborationRoom ? { collaborationRoom: project.collaborationRoom } : {}),
    ...(Array.isArray(project.pendingMotionProposals)
      ? { pendingMotionProposals: clonePlainOptional(project.pendingMotionProposals) }
      : {}),
    updatedAt: updatedMs
  })
}

export function stageNumberToWorkbenchStage(stage: 1 | 2 | 3): WorkbenchStage {
  if (stage === 2) return 'rough_cut'
  if (stage === 3) return 'finishing'
  return 'one_click'
}

export function workbenchStageToNumber(stage: WorkbenchStage): 1 | 2 | 3 {
  if (stage === 'rough_cut') return 2
  if (stage === 'finishing') return 3
  return 1
}

/**
 * Converts any `OvsEditorDocument` (`core-project`, `ovs` bridge v1, or `otio`) into an
 * invariant-valid `@ovs/core-schema` `ProjectDocument` for mounting `<WorkbenchApp />`.
 * For `format === 'core-project'`, returns the exact `coreProject` with zero loss.
 */
function sanitizeCoreProjectForPresentation(project: CoreProjectDocument): CoreProjectDocument {
  let changed = false
  let nextNeedsMe = project.pendingNeedsMeCards
  if (Array.isArray(project.pendingNeedsMeCards) && project.pendingNeedsMeCards.length > 0) {
    const mapped = project.pendingNeedsMeCards.map((card) => {
      if (!card || typeof card !== 'object') return card
      const friendly = formatPausedNodeLabelZh(card.pausedNodeId, card.triggerKind)
      if (friendly !== card.pausedNodeId) {
        changed = true
        return { ...card, pausedNodeId: friendly }
      }
      return card
    })
    if (changed) nextNeedsMe = mapped
  }

  let nextRoom = project.collaborationRoom
  if (
    project.collaborationRoom &&
    typeof project.collaborationRoom === 'object' &&
    Array.isArray(project.collaborationRoom.messages)
  ) {
    let roomChanged = false
    const safeMessages = project.collaborationRoom.messages.map((msg) => {
      if (!msg || typeof msg !== 'object') return msg
      const rawContent = typeof msg.content === 'string' ? msg.content : ''
      const rawSender = typeof msg.senderName === 'string' ? msg.senderName : ''
      const needsContentEscape = /[<>]|[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(rawContent)
      const needsSenderEscape = /[<>]|[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(rawSender)
      if (!needsContentEscape && !needsSenderEscape) return msg
      roomChanged = true
      return {
        ...msg,
        ...(needsContentEscape ? { content: sanitizeRoomMessageText(rawContent) } : {}),
        ...(needsSenderEscape ? { senderName: sanitizeRoomMessageText(rawSender) } : {})
      }
    })
    if (roomChanged) {
      changed = true
      nextRoom = { ...project.collaborationRoom, messages: safeMessages }
    }
  }

  if (!changed) return project
  return {
    ...project,
    ...(nextNeedsMe !== project.pendingNeedsMeCards ? { pendingNeedsMeCards: nextNeedsMe } : {}),
    ...(nextRoom !== project.collaborationRoom ? { collaborationRoom: nextRoom } : {})
  }
}

export function editorDocumentToCoreProject(doc: OvsEditorDocument): CoreProjectDocument {
  if (
    doc.format === 'core-project' &&
    isPlainObject(doc.coreProject) &&
    ProjectDocumentSchema.safeParse(doc.coreProject).success
  ) {
    return sanitizeCoreProjectForPresentation(doc.coreProject)
  }

  const fps = Math.min(120, Math.max(12, Math.round(doc.state.fps || 24)))
  const updatedIso =
    doc.state.updatedAt > 0
      ? new Date(doc.state.updatedAt).toISOString()
      : '2026-11-30T00:00:00.000Z'

  const starter = {
    ...createBlankStudioProject({ name: doc.state.projectName, fps }),
    createdAt: updatedIso,
    updatedAt: updatedIso
  }

  const savedGrade = ProjectDocumentSchema.safeParse({
    ...starter,
    nodeGraphs: doc.state.nodeGraphs ?? starter.nodeGraphs,
    luts: doc.state.luts ?? starter.luts
  })
  const { nodeGraphs, luts } = savedGrade.success ? savedGrade.data : starter
  const defaultGraphId = nodeGraphs[0]?.id ?? null
  const v1Bridge =
    doc.state.tracks.find((t) => t.trackId === 'V1') ??
    doc.state.tracks.find((t) => t.kind === 'Video' && t.clips.length > 0) ??
    doc.state.tracks.find((t) => t.kind === 'Video')
  const a1Bridge =
    doc.state.tracks.find((t) => t.trackId === 'A1') ??
    doc.state.tracks.find((t) => t.kind === 'Audio' && t.clips.length > 0) ??
    doc.state.tracks.find((t) => t.kind === 'Audio')
  const s1Bridge =
    doc.state.tracks.find((t) => t.trackId === 'S1') ??
    doc.state.tracks.find((t) => t.kind === 'Subtitle' && t.clips.length > 0) ??
    doc.state.tracks.find((t) => t.kind === 'Subtitle')
  const t1Bridge = doc.state.tracks.find((t) => t.trackId === 'T1')

  const trackTemplates = [...starter.tracks]
  if (t1Bridge) {
    trackTemplates.push({
      id: t1Bridge.coreTrackId || 'trk_takes', name: t1Bridge.name, kind: 'take-candidates',
      locked: false, muted: false, solo: false, markers: [], clips: []
    })
  }
  const mappedTracks: CoreTrack[] = trackTemplates.map((track) => {
    if (track.kind === 'take-candidates' && t1Bridge) {
      const clips = t1Bridge.clips.filter((clip) => clip.mediaRef && typeof clip.metadata?.externalEngineId === 'string' &&
        typeof clip.metadata?.durationSeconds === 'number' && clip.metadata.durationSeconds > 0).map((clip) =>
        buildRenderedCoreClip({
          trackId: 'T1', clipId: clip.clipId, label: clip.name, mediaRef: clip.mediaRef,
          metadata: clip.metadata, createdAtIso: updatedIso
        }, fps, clip.startSec))
      return {
        ...track,
        name: t1Bridge.name,
        muted: Boolean(t1Bridge.muted),
        solo: Boolean(t1Bridge.solo),
        locked: Boolean(t1Bridge.locked),
        metadata: buildCoreTrackMetadata(t1Bridge),
        clips: [...track.clips, ...clips]
      }
    }
    if (track.kind === 'video' && v1Bridge) {
      const trackMeta = buildCoreTrackMetadata(v1Bridge)
      if (v1Bridge.clips.length === 0) {
        return {
          ...track,
          name: v1Bridge.name,
          muted: Boolean(v1Bridge.muted),
          solo: Boolean(v1Bridge.solo),
          locked: Boolean(v1Bridge.locked),
          ...(trackMeta ? { metadata: trackMeta } : {})
        }
      }
      let cursorFrames = 0
      const sortedClips = [...v1Bridge.clips].sort((a, b) => a.startSec - b.startSec)
      const clips: CoreClip[] = sortedClips.map((c) => {
        const startFrames = Math.max(cursorFrames, Math.round(c.startSec * fps))
        const durFrames = Math.max(1, Math.round(Math.max(0.25, c.durationSec) * fps))
        cursorFrames = startFrames + durFrames
        const takes: CoreTakeCandidate[] = []
        if (c.sourceTakeId) {
          takes.push({
            id: c.sourceTakeId,
            clipId: c.clipId,
            batchId: c.sourceBatchId ?? 'batch_bridge_01',
            variantId: `var_${c.sourceTakeId}`,
            providerId: c.model ?? 'veo',
            label: `${c.name} (${c.model ?? 'veo'})`,
            status: 'active',
            mediaRef: {
              uri: `ovs://media/${c.clipId}.mov`,
              kind: 'generated',
              mimeType: 'video/quicktime'
            },
            createdAt: updatedIso
          })
        }
        const parsedTrIn = parseOptionalClipTransition(c.transitionIn)
        const parsedTrOut = parseOptionalClipTransition(c.transitionOut)
        const parsedMotion3D = parseOptionalMotion3D(c.motion3D)
        const parsedPostprocessing = parseOptionalPostprocessing(c.postprocessing)
        const mathExplainer = parseOptionalMathExplainer(c.mathExplainer)
        const clipMeta = isPlainObject(c.metadata)
          ? (clonePlainOptional(c.metadata) as Record<string, unknown>)
          : undefined
        return {
          id: c.clipId,
          name: c.name,
          sourceRange: createTimeRange(
            createRationalTime(0, fps),
            createRationalTime(durFrames, fps)
          ),
          timelineStart: createRationalTime(startFrames, fps),
          mediaRef: c.mediaRef ?? {
            uri: `ovs://media/${c.clipId}.mov`,
            kind: 'generated',
            mimeType: 'video/quicktime'
          },
          activeTakeId: c.sourceTakeId ?? null,
          takes,
          nodeGraphId: defaultGraphId,
          markers: [],
          subtitleCues: [],
          beatMarkers: [],
          ...(parsedTrIn ? { transitionIn: parsedTrIn } : {}),
          ...(parsedTrOut ? { transitionOut: parsedTrOut } : {}),
          ...(parsedMotion3D ? { motion3D: parsedMotion3D } : {}),
          ...(parsedPostprocessing ? { postprocessing: parsedPostprocessing } : {}),
          ...(mathExplainer ? { mathExplainer } : {}),
          ...(clipMeta ? { metadata: clipMeta } : {}),
          enabled: true
        }
      })
      return {
        ...track,
        name: v1Bridge.name,
        muted: Boolean(v1Bridge.muted),
        solo: Boolean(v1Bridge.solo),
        locked: Boolean(v1Bridge.locked),
        ...(trackMeta ? { metadata: trackMeta } : {}),
        clips
      }
    }

    if (track.kind === 'audio' && a1Bridge) {
      const trackMeta = buildCoreTrackMetadata(a1Bridge)
      if (a1Bridge.clips.length === 0) {
        return {
          ...track,
          name: a1Bridge.name,
          muted: Boolean(a1Bridge.muted),
          solo: Boolean(a1Bridge.solo),
          locked: Boolean(a1Bridge.locked),
          ...(trackMeta ? { metadata: trackMeta } : {})
        }
      }
      let cursorFrames = 0
      const sortedClips = [...a1Bridge.clips].sort((a, b) => a.startSec - b.startSec)
      const clips: CoreClip[] = sortedClips.map((c) => {
        const startFrames = Math.max(cursorFrames, Math.round(c.startSec * fps))
        const durFrames = Math.max(1, Math.round(Math.max(0.25, c.durationSec) * fps))
        cursorFrames = startFrames + durFrames
        const parsedTrIn = parseOptionalClipTransition(c.transitionIn)
        const parsedTrOut = parseOptionalClipTransition(c.transitionOut)
        const parsedMotion3D = parseOptionalMotion3D(c.motion3D)
        const parsedPostprocessing = parseOptionalPostprocessing(c.postprocessing)
        const mathExplainer = parseOptionalMathExplainer(c.mathExplainer)
        const clipMeta = isPlainObject(c.metadata)
          ? (clonePlainOptional(c.metadata) as Record<string, unknown>)
          : undefined
        return {
          id: c.clipId,
          name: c.name,
          sourceRange: createTimeRange(
            createRationalTime(0, fps),
            createRationalTime(durFrames, fps)
          ),
          timelineStart: createRationalTime(startFrames, fps),
          mediaRef: c.mediaRef ?? {
            uri: `ovs://media/${c.clipId}.wav`,
            kind: 'audio',
            mimeType: 'audio/wav'
          },
          activeTakeId: null,
          takes: [],
          nodeGraphId: null,
          markers: [],
          subtitleCues: [],
          beatMarkers: [],
          ...(parsedTrIn ? { transitionIn: parsedTrIn } : {}),
          ...(parsedTrOut ? { transitionOut: parsedTrOut } : {}),
          ...(parsedMotion3D ? { motion3D: parsedMotion3D } : {}),
          ...(parsedPostprocessing ? { postprocessing: parsedPostprocessing } : {}),
          ...(mathExplainer ? { mathExplainer } : {}),
          ...(clipMeta ? { metadata: clipMeta } : {}),
          enabled: true
        }
      })
      return {
        ...track,
        name: a1Bridge.name,
        muted: Boolean(a1Bridge.muted),
        solo: Boolean(a1Bridge.solo),
        locked: Boolean(a1Bridge.locked),
        ...(trackMeta ? { metadata: trackMeta } : {}),
        clips
      }
    }

    if (track.kind === 'subtitle' && s1Bridge) {
      const trackMeta = buildCoreTrackMetadata(s1Bridge)
      if (s1Bridge.clips.length === 0) {
        return {
          ...track,
          name: s1Bridge.name,
          muted: Boolean(s1Bridge.muted),
          solo: Boolean(s1Bridge.solo),
          locked: Boolean(s1Bridge.locked),
          ...(trackMeta ? { metadata: trackMeta } : {})
        }
      }
      const cues = s1Bridge.clips.map((c, idx) => ({
        id: c.clipId || `cue_${idx + 1}`,
        range: createTimeRange(
          createRationalTime(Math.max(0, Math.round(c.startSec * fps)), fps),
          createRationalTime(Math.max(1, Math.round(Math.max(0.25, c.durationSec) * fps)), fps)
        ),
        text: c.name,
        ...(c.subtitleStyle ? { style: c.subtitleStyle } : {}),
        ...(c.subtitleSpeaker ? { speaker: c.subtitleSpeaker } : {})
      }))
      const totalDurFrames = Math.max(
        fps,
        ...s1Bridge.clips.map((c) => Math.round((c.startSec + Math.max(0.25, c.durationSec)) * fps))
      )
      return {
        ...track,
        name: s1Bridge.name,
        muted: Boolean(s1Bridge.muted),
        solo: Boolean(s1Bridge.solo),
        locked: Boolean(s1Bridge.locked),
        ...(trackMeta ? { metadata: trackMeta } : {}),
        clips: [
          {
            id: 'clip_sub_bridge_01',
            name: s1Bridge.name,
            sourceRange: createTimeRange(
              createRationalTime(0, fps),
              createRationalTime(totalDurFrames, fps)
            ),
            timelineStart: createRationalTime(0, fps),
            mediaRef: { uri: 'ovs://subtitles/bridge.srt', kind: 'missing' },
            activeTakeId: null,
            takes: [],
            nodeGraphId: null,
            markers: [],
            beatMarkers: [],
            subtitleCues: cues,
            enabled: true
          }
        ]
      }
    }

    return track
  })

  const firstVideoClipId =
    mappedTracks.find((t) => t.kind === 'video')?.clips[0]?.id ?? starter.selectedClipId ?? null

  const room = doc.state.collaborationRoom
  const checkedRoom = room && CollaborationRoomStateSchema.safeParse({
    roomMode: room.roomMode,
    defaultResponderBotId: room.defaultResponderBotId,
    linkedBotIds: room.linkedBotIds,
    executedActionBatchKeys: room.executedActionBatchKeys,
    messages: safeArray(Array.isArray(room.messages) ? room.messages : undefined).map((message) => {
      if (!isPlainObject(message)) return message
      const { extractedFilePaths: _bridgePaths, ...coreMessage } = message
      return coreMessage
    })
  })
  const candidate: CoreProjectDocument = {
    ...starter,
    id: doc.state.projectId || starter.id,
    name: doc.state.projectName || starter.name,
    revision:
      Number.isSafeInteger(doc.state.revision) &&
      doc.state.revision >= 0 &&
      doc.state.revision < Number.MAX_SAFE_INTEGER
        ? doc.state.revision
        : 1,
    tracks: mappedTracks,
    nodeGraphs,
    luts,
    ...(checkedRoom?.success ? { collaborationRoom: checkedRoom.data } : {}),
    selectedClipId: firstVideoClipId,
    playhead:
      doc.state.playhead &&
      typeof doc.state.playhead.value === 'number' &&
      typeof doc.state.playhead.rate === 'number' &&
      doc.state.playhead.rate > 0
        ? createRationalTime(Math.max(0, doc.state.playhead.value), doc.state.playhead.rate)
        : starter.playhead
  }

  const parsed = ProjectDocumentSchema.safeParse(candidate)
  if (parsed.success && validateProjectInvariants(parsed.data).valid) {
    return sanitizeCoreProjectForPresentation(parsed.data)
  }
  return {
    ...starter,
    id: doc.state.projectId || starter.id,
    name: doc.state.projectName || starter.name,
    revision:
      Number.isSafeInteger(doc.state.revision) &&
      doc.state.revision >= 0 &&
      doc.state.revision < Number.MAX_SAFE_INTEGER
        ? doc.state.revision
        : 1
  }
}

/**
 * Applies a mutated `@ovs/core-schema` `ProjectDocument` from `<WorkbenchApp />` back onto
 * the active `OvsEditorDocument` while preserving its disk serialization format (`core-project`,
 * `ovs`, or `otio`).
 */
export function applyCoreProjectToEditorDocument(
  prev: OvsEditorDocument,
  nextCore: CoreProjectDocument,
  activeStage: WorkbenchStage
): OvsEditorDocument {
  const { parseError: _clearedParseError, ...restPrev } = prev
  const stageNum = workbenchStageToNumber(activeStage)
  if (restPrev.format === 'core-project') {
    return {
      ...restPrev,
      stage: stageNum,
      coreProject: nextCore,
      state: projectCoreDocumentToBridgeState(nextCore)
    }
  }

  const fps = Math.min(120, Math.max(12, Math.round(nextCore.settings.fps || prev.state.fps || 24)))
  const coreVideoTrack = nextCore.tracks.find((t) => t.kind === 'video')
  const coreAudioTrack = nextCore.tracks.find((t) => t.kind === 'audio')
  const coreSubTrack = nextCore.tracks.find((t) => t.kind === 'subtitle')

  const nextTracks: TimelineTrack[] = prev.state.tracks.map((tr) => {
    if (tr.trackId === 'V1' && coreVideoTrack) {
      const coreTrRec = coreVideoTrack as Record<string, unknown>
      const lockMeta = extractTrackLockMeta(coreTrRec)
      const clips: SavedClip[] = coreVideoTrack.clips.map((c) => {
        const cRec = c as Record<string, unknown>
        const existing = tr.clips.find((x) => x.clipId === c.id)
        const trIn = cloneBridgeObject(cRec.transitionIn)
        const trOut = cloneBridgeObject(cRec.transitionOut)
        const motion3D = cloneBridgeObject(cRec.motion3D)
        const postprocessing = cloneBridgeObject(cRec.postprocessing)
        const clipMeta = cloneBridgeObject(cRec.metadata)
        const mediaRef = readTimelineMediaRef(c)
        const nextClip: SavedClip = {
          entityKind: 'saved_clip',
          clipId: c.id,
          trackId: tr.trackId,
          name: c.name,
          startSec: rationalToSec(c.timelineStart, fps),
          durationSec: Math.max(0.1, rationalToSec(c.sourceRange.duration, fps)),
          sourceBatchId: existing?.sourceBatchId ?? null,
          sourceTakeId: c.activeTakeId ?? existing?.sourceTakeId ?? null,
          model: existing?.model ?? null,
          modelName: existing?.modelName ?? null,
          gradePreset: existing?.gradePreset ?? prev.state.activeGradePreset,
          lutIntensity: existing?.lutIntensity ?? prev.gradeControls.lutIntensity,
          ...(mediaRef ? { mediaRef } : {}),
          ...(trIn ? { transitionIn: trIn } : {}),
          ...(trOut ? { transitionOut: trOut } : {}),
          ...(motion3D ? { motion3D } : {}),
          ...(postprocessing ? { postprocessing } : {}),
          ...(c.mathExplainer ? { mathExplainer: cloneBridgeObject(c.mathExplainer) } : {}),
          ...(clipMeta ? { metadata: clipMeta } : {})
        }
        return nextClip
      })
      const coreTrackMeta = cloneBridgeObject(coreTrRec.metadata)
      const nextTrack: TimelineTrack = {
        ...tr,
        name: coreVideoTrack.name,
        muted: coreVideoTrack.muted,
        solo: coreVideoTrack.solo,
        locked: coreVideoTrack.locked,
        ...(coreTrackMeta ? { metadata: coreTrackMeta } : {}),
        clipIds: clips.map((c) => c.clipId),
        clips
      }
      if (lockMeta.lockedBy !== undefined) nextTrack.lockedBy = lockMeta.lockedBy
      else delete nextTrack.lockedBy
      if (lockMeta.lockState !== undefined) nextTrack.lockState = lockMeta.lockState
      else delete nextTrack.lockState
      if (!coreTrackMeta) delete nextTrack.metadata
      return nextTrack
    }
    if (tr.trackId === 'A1' && coreAudioTrack) {
      const coreTrRec = coreAudioTrack as Record<string, unknown>
      const lockMeta = extractTrackLockMeta(coreTrRec)
      const clips: SavedClip[] = coreAudioTrack.clips.map((c) => {
        const cRec = c as Record<string, unknown>
        const trIn = cloneBridgeObject(cRec.transitionIn)
        const trOut = cloneBridgeObject(cRec.transitionOut)
        const motion3D = cloneBridgeObject(cRec.motion3D)
        const postprocessing = cloneBridgeObject(cRec.postprocessing)
        const clipMeta = cloneBridgeObject(cRec.metadata)
        const mediaRef = readTimelineMediaRef(c)
        return {
          entityKind: 'saved_clip',
          clipId: c.id,
          trackId: tr.trackId,
          name: c.name,
          startSec: rationalToSec(c.timelineStart, fps),
          durationSec: Math.max(0.1, rationalToSec(c.sourceRange.duration, fps)),
          sourceBatchId: null,
          sourceTakeId: null,
          model: null,
          modelName: null,
          gradePreset: 'rec709',
          lutIntensity: 1,
          ...(mediaRef ? { mediaRef } : {}),
          ...(trIn ? { transitionIn: trIn } : {}),
          ...(trOut ? { transitionOut: trOut } : {}),
          ...(motion3D ? { motion3D } : {}),
          ...(postprocessing ? { postprocessing } : {}),
          ...(c.mathExplainer ? { mathExplainer: cloneBridgeObject(c.mathExplainer) } : {}),
          ...(clipMeta ? { metadata: clipMeta } : {})
        }
      })
      const coreTrackMeta = cloneBridgeObject(coreTrRec.metadata)
      const nextTrack: TimelineTrack = {
        ...tr,
        name: coreAudioTrack.name,
        muted: coreAudioTrack.muted,
        solo: coreAudioTrack.solo,
        locked: coreAudioTrack.locked,
        ...(coreTrackMeta ? { metadata: coreTrackMeta } : {}),
        clipIds: clips.map((c) => c.clipId),
        clips
      }
      if (lockMeta.lockedBy !== undefined) nextTrack.lockedBy = lockMeta.lockedBy
      else delete nextTrack.lockedBy
      if (lockMeta.lockState !== undefined) nextTrack.lockState = lockMeta.lockState
      else delete nextTrack.lockState
      if (!coreTrackMeta) delete nextTrack.metadata
      return nextTrack
    }
    if (tr.trackId === 'S1' && coreSubTrack) {
      const coreTrRec = coreSubTrack as Record<string, unknown>
      const lockMeta = extractTrackLockMeta(coreTrRec)
      const coreTrackMeta = cloneBridgeObject(coreTrRec.metadata)
      const cues = coreSubTrack.clips.flatMap((c) => c.subtitleCues)
      const clips: SavedClip[] = cues.map((cue, idx) => {
        const range = cue.range as CoreClip['sourceRange'] | undefined
        const text = typeof cue.text === 'string' ? cue.text : `Cue ${idx + 1}`
        const style = cloneBridgeObject(cue.style)
        return {
          entityKind: 'saved_clip',
          clipId: cue.id,
          trackId: tr.trackId,
          name: text,
          startSec: rationalToSec(range?.startTime, fps),
          durationSec: Math.max(0.1, rationalToSec(range?.duration, fps)),
          sourceBatchId: null,
          sourceTakeId: null,
          model: null,
          modelName: null,
          gradePreset: 'rec709',
          lutIntensity: 1,
          ...(style ? { subtitleStyle: style } : {}),
          ...(typeof cue.speaker === 'string' ? { subtitleSpeaker: cue.speaker } : {})
        }
      })
      const nextTrack: TimelineTrack = {
        ...tr,
        name: coreSubTrack.name,
        muted: coreSubTrack.muted,
        solo: coreSubTrack.solo,
        locked: coreSubTrack.locked,
        ...(coreTrackMeta ? { metadata: coreTrackMeta } : {}),
        clipIds: clips.map((c) => c.clipId),
        clips
      }
      if (lockMeta.lockedBy !== undefined) nextTrack.lockedBy = lockMeta.lockedBy
      else delete nextTrack.lockedBy
      if (lockMeta.lockState !== undefined) nextTrack.lockState = lockMeta.lockState
      else delete nextTrack.lockState
      if (!coreTrackMeta) delete nextTrack.metadata
      return nextTrack
    }
    return tr
  })
  const candidateIndex = nextTracks.findIndex((track) => track.trackId === 'T1')
  const candidateTrack = readRenderedCandidateTrack(nextCore, fps, nextTracks[candidateIndex])
  if (candidateTrack && candidateIndex >= 0) nextTracks[candidateIndex] = candidateTrack
  else if (candidateTrack) nextTracks.push(candidateTrack)
  else if (candidateIndex >= 0) nextTracks.splice(candidateIndex, 1)

  const activeTakes: Record<string, string | null> = {}
  for (const track of nextTracks) {
    for (const clip of track.clips) {
      activeTakes[clip.clipId] = clip.sourceTakeId ?? null
    }
  }

  return {
    ...restPrev,
    stage: stageNum,
    state: {
      ...restPrev.state,
      projectName: nextCore.name,
      fps,
      revision: Math.max(restPrev.state.revision, nextCore.revision),
      playhead: nextCore.playhead,
      tracks: nextTracks,
      ...(prev.format === 'ovs' ? {
        nodeGraphs: nextCore.nodeGraphs.map((graph) => ({ ...cloneBridgeObject(graph), id: graph.id })),
        luts: nextCore.luts.map((lut) => ({ ...cloneBridgeObject(lut), id: lut.id }))
      } : {}),
      activeTakes,
      updatedAt: Date.parse(nextCore.updatedAt) || Date.now(),
      collaborationRoom: mergeBridgeRoomWithCore(restPrev.state.collaborationRoom, nextCore.collaborationRoom)
    }
  }
}

function mergeBridgeRoomWithCore(
  previous: BridgeJsonObject | undefined,
  next: CoreProjectDocument['collaborationRoom']
): BridgeJsonObject | undefined {
  if (!next) return previous
  const priorMessages = Array.isArray(previous?.messages) ? previous.messages : []
  const pathsByMessageId = new Map<unknown, unknown[]>()
  for (const message of priorMessages) {
    if (isPlainObject(message) && Array.isArray(message.extractedFilePaths)) {
      pathsByMessageId.set(message.messageId, message.extractedFilePaths)
    }
  }
  return cloneBridgeObject({
    ...previous,
    ...next,
    executedActionBatchKeys: mergeActionBatchKeys(previous, next),
    messages: next.messages.map((message) => {
      const paths = pathsByMessageId.get(message.messageId)
      return paths ? { ...message, extractedFilePaths: paths } : message
    })
  })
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
  const base = createBlankTrialProject({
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

export function decodeEditorContent(content: StructuredSessionContent): OvsEditorDocument {
  const rawText = content.kind === 'text' ? content.text.trim() : ''
  let format: OvsEditorFormat = 'ovs'
  let state: StudioProjectState
  let coreProject: CoreProjectDocument | undefined
  let coreExtras: Record<string, unknown> | undefined
  let parseError: string | undefined
  let editorMeta: Record<string, unknown> = {}

  if (!rawText) {
    format = 'core-project'
    coreProject = createBlankStudioProject()
    state = projectCoreDocumentToBridgeState(coreProject)
  } else {
    try {
      const parsed: unknown = JSON.parse(rawText)
      if (!isPlainObject(parsed)) {
        format = 'ovs'
        coreProject = undefined
        coreExtras = undefined
        parseError = 'Expected a JSON object for editor document.'
        state = createBlankTrialProject({ now: 0 })
      } else if (parsed.OTIO_SCHEMA === 'Timeline.1') {
        format = 'otio'
        state = decodeOtioTimeline(parsed)
        const ovsMeta = isPlainObject(parsed.metadata) && isPlainObject(parsed.metadata.ovs)
          ? parsed.metadata.ovs
          : undefined
        if (ovsMeta && isPlainObject(ovsMeta.editorMeta)) {
          editorMeta = ovsMeta.editorMeta
        }
      } else if (
        parsed.schemaVersion === OVS_CORE_SCHEMA_VERSION ||
        isCoreProjectDocumentPayload(parsed)
      ) {
        const checked = ProjectDocumentSchema.safeParse(parsed)
        if (checked.success) {
          format = 'core-project'
          coreProject = checked.data
          coreExtras = extractCoreExtras(parsed)
          state = projectCoreDocumentToBridgeState(checked.data)
        } else {
          format = 'ovs'
          coreProject = undefined
          coreExtras = undefined
          parseError = formatCoreProjectParseError(checked.error)
          state = normalizeStudioState(parsed, { now: 0 })
        }
      } else {
        format = 'ovs'
        state = normalizeStudioState(parsed, { now: 0 })
        if (isPlainObject(parsed.editorMeta)) {
          editorMeta = parsed.editorMeta
        }
      }
    } catch (err) {
      format = 'ovs'
      coreProject = undefined
      coreExtras = undefined
      editorMeta = {}
      parseError = err instanceof Error ? err.message : 'Failed to parse editor document.'
      state = createBlankTrialProject({ now: 0 })
    }
  }

  const stageVal = editorMeta.stage
  const stage: 1 | 2 | 3 = stageVal === 2 || stageVal === 3 ? stageVal : 1
  return {
    format,
    state,
    ...(coreProject ? { coreProject } : {}),
    ...(coreExtras ? { coreExtras } : {}),
    ...(parseError ? { parseError } : {}),
    stage,
    brief:
      typeof editorMeta.brief === 'string'
        ? editorMeta.brief
        : '',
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

export function encodeEditorDocument(doc: OvsEditorDocument): StructuredSessionContent {
  if (doc.format === 'core-project' && doc.coreProject) {
    // Lossless round-trip for full `video-studio-core` `ProjectDocument` `.ovs.json` (`apps/desktop` OVS-19).
    const serialized = {
      ...(doc.coreExtras ?? {}),
      ...doc.coreProject
    }
    return { kind: 'text', text: `${JSON.stringify(serialized, null, 2)}\n` }
  }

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
  baseList: readonly T[] | undefined | null,
  outsideList: readonly T[] | undefined | null,
  mineList: readonly T[] | undefined | null,
  getId: (item: T) => unknown,
  mergeItem?: (base: T | undefined, outside: T, mine: T) => T
): T[] {
  const safeBase = safeArray(baseList)
  const safeOutside = safeArray(outsideList)
  const safeMine = safeArray(mineList)

  const baseMap = new Map<string, T>()
  const outsideMap = new Map<string, T>()
  const mineMap = new Map<string, T>()
  for (const item of safeBase) {
    const id = extractEntityId(item, getId)
    if (id !== null) baseMap.set(id, item)
  }
  for (const item of safeOutside) {
    const id = extractEntityId(item, getId)
    if (id !== null) outsideMap.set(id, item)
  }
  for (const item of safeMine) {
    const id = extractEntityId(item, getId)
    if (id !== null) mineMap.set(id, item)
  }

  const orderedIds: string[] = []
  const seen = new Set<string>()
  const addId = (id: string | null) => {
    if (id !== null && !seen.has(id)) {
      seen.add(id)
      orderedIds.push(id)
    }
  }
  for (const item of safeOutside) addId(extractEntityId(item, getId))
  for (const item of safeMine) addId(extractEntityId(item, getId))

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
      if (!(b && stableJson(o) === stableJson(b))) {
        merged.push(o)
      }
    } else if (m && !o) {
      if (!(b && stableJson(m) === stableJson(b))) {
        merged.push(m)
      }
    }
  }
  return merged
}

function mergeScalar<T>(base: T, outside: T, mine: T): T {
  if (stableJson(mine) === stableJson(base)) return outside
  return mine
}

function mergeOptionalByKey<T>(
  baseList: readonly T[] | undefined,
  outsideList: readonly T[] | undefined,
  mineList: readonly T[] | undefined,
  getKey: (item: T) => unknown,
  mergeItem?: (base: T | undefined, outside: T, mine: T) => T
): T[] | undefined {
  if (!Array.isArray(baseList) && !Array.isArray(outsideList) && !Array.isArray(mineList)) {
    return undefined
  }
  return mergeById(baseList, outsideList, mineList, getKey, mergeItem)
}

function applyOptionalField<T extends Record<string, unknown>>(
  target: T,
  key: string,
  value: unknown
): void {
  if (value !== undefined) {
    ;(target as Record<string, unknown>)[key] = value
  } else {
    delete (target as Record<string, unknown>)[key]
  }
}

function mergeOptionalRecord<T extends Record<string, unknown>>(
  baseObj: T | undefined,
  outsideObj: T | undefined,
  mineObj: T | undefined
): T | undefined {
  if (baseObj === undefined && outsideObj === undefined && mineObj === undefined) {
    return undefined
  }
  if (!isPlainObject(outsideObj) || !isPlainObject(mineObj)) {
    return mergeScalar(baseObj, outsideObj, mineObj)
  }
  const b: Record<string, unknown> = isPlainObject(baseObj) ? baseObj : {}
  const keys = new Set<string>([
    ...Object.keys(b),
    ...Object.keys(outsideObj),
    ...Object.keys(mineObj)
  ])
  const entries: [string, unknown][] = []
  for (const key of keys) {
    const val = mergeScalar(b[key], outsideObj[key], mineObj[key])
    if (val !== undefined) {
      entries.push([key, val])
    }
  }
  if (entries.length === 0 && Object.keys(b).length > 0) {
    return undefined
  }
  return Object.fromEntries(entries) as T
}

function actionBatchKeys(room: unknown): string[] | undefined {
  return isPlainObject(room) && Array.isArray(room.executedActionBatchKeys)
    ? room.executedActionBatchKeys.filter((key): key is string => typeof key === 'string' && key.length > 0)
    : undefined
}

function mergeActionBatchKeys(...rooms: unknown[]): string[] | undefined {
  const lists = rooms.map(actionBatchKeys)
  return lists.some(Array.isArray) ? [...new Set(lists.flatMap((list) => list ?? []))] : undefined
}

function deduplicateConcurrentOrcaHistory(
  messages: Record<string, unknown>[], baseline: Record<string, unknown>[]
): Record<string, unknown>[] {
  const existingIds = new Set(baseline.filter(isPlainObject).map((message) => message.messageId))
  const isNewHistory = (message: Record<string, unknown>) =>
    typeof message.messageId === 'string' && message.messageId.startsWith('msg_orca_history_') &&
    !existingIds.has(message.messageId) && !message.turnTrace && !message.linkedProposalId &&
    !message.linkedDecisionId && !message.attachments && !message.extractedFilePaths && !message.slashCommand
  const fingerprint = ({ senderType, senderId, content }: Record<string, unknown>) =>
    typeof senderType === 'string' && typeof senderId === 'string' && typeof content === 'string'
      ? orcaHistoryFingerprint(senderType, senderId, content)
      : undefined
  // Core filters duplicates on import, but neither writer sees the other's new messages.
  // Prefer saved messages and live replies over a redundant presentation-only import.
  const seen = new Set(messages.filter((message) => !isNewHistory(message)).map(fingerprint))
  return messages.filter((message) => {
    if (!isNewHistory(message)) return true
    const key = fingerprint(message)
    if (key === undefined) return true
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function mergeCollaborationRoom<T extends object>(
  base: T | undefined,
  outside: T | undefined,
  mine: T | undefined
): T | undefined {
  const baseline = isPlainObject(base) ? base : undefined
  const keys = mergeActionBatchKeys(baseline, outside, mine)
  if (!isPlainObject(outside) || !isPlainObject(mine)) {
    const room = mergeScalar(base, outside, mine)
    if (!keys?.length) return room
    return { ...(room ?? { ...baseline, messages: [] }), executedActionBatchKeys: keys } as T
  }

  const room = mergeOptionalRecord(baseline, outside, mine) ?? { ...mine }
  applyOptionalField(room, 'executedActionBatchKeys', keys)
  const baselineMessages = Array.isArray(baseline?.messages) ? baseline.messages : undefined
  const messages = mergeOptionalByKey<Record<string, unknown>>(
    baselineMessages,
    Array.isArray(outside.messages) ? outside.messages : undefined,
    Array.isArray(mine.messages) ? mine.messages : undefined,
    (message) => (isPlainObject(message) ? message.messageId : undefined),
    (baseMessage, outsideMessage, mineMessage) => {
      const message = mergeOptionalRecord(baseMessage, outsideMessage, mineMessage) ?? { ...mineMessage }
      const baseTrace = baseMessage?.turnTrace
      const outsideTrace = outsideMessage.turnTrace
      const mineTrace = mineMessage.turnTrace
      // Only combine fields from the same turn; a replacement trace is atomic.
      if (!isPlainObject(outsideTrace) || !isPlainObject(mineTrace) || outsideTrace.turnId !== mineTrace.turnId) {
        applyOptionalField(message, 'turnTrace', mergeScalar(baseTrace, outsideTrace, mineTrace))
        return message
      }
      const baselineTrace = isPlainObject(baseTrace) && baseTrace.turnId === mineTrace.turnId ? baseTrace : undefined
      const trace = mergeOptionalRecord(baselineTrace, outsideTrace, mineTrace) ?? { ...mineTrace }
      const outsideExecution = outsideTrace.actionExecution
      const mineExecution = mineTrace.actionExecution
      const baseExecution = baselineTrace?.actionExecution
      if (isPlainObject(outsideExecution) && isPlainObject(mineExecution) &&
          outsideExecution.batchKey === mineExecution.batchKey) {
        const baselineExecution = isPlainObject(baseExecution) && baseExecution.batchKey === mineExecution.batchKey
          ? baseExecution : undefined
        const execution = mergeOptionalRecord(baselineExecution, outsideExecution, mineExecution) ?? { ...mineExecution }
        const beforeMedia = baselineExecution?.pendingMediaAuthorizations
        const outsideMedia = outsideExecution.pendingMediaAuthorizations
        const mineMedia = mineExecution.pendingMediaAuthorizations
        if (Array.isArray(outsideMedia) && Array.isArray(mineMedia) && stableJson(outsideMedia) !== stableJson(mineMedia)) {
          // Merge individual authorization requests without exceeding Core's schema limit.
          const pendingMedia = mergeById(
            Array.isArray(beforeMedia) ? beforeMedia : undefined,
            outsideMedia,
            mineMedia,
            (request: unknown) => isPlainObject(request) ? request.requestId : undefined
          ).slice(-64)
          const proposalCount = pendingMedia.length + (Array.isArray(execution.pendingActions) ? execution.pendingActions.length : 0)
          execution.pendingMediaAuthorizations = pendingMedia
          execution.proposalCount = proposalCount
          if (proposalCount > 0) execution.status = 'proposed'
        }
        applyOptionalField(trace, 'actionExecution', execution)
      }
      applyOptionalField(message, 'turnTrace', trace)
      return message
    }
  )
  if (messages !== undefined) {
    return { ...room, messages: deduplicateConcurrentOrcaHistory(messages, baselineMessages ?? []) }
  }
  return room as T
}

function mergeOptionalById<T extends { id: string }>(
  baseList: readonly T[] | undefined,
  outsideList: readonly T[] | undefined,
  mineList: readonly T[] | undefined,
  mergeItem?: (base: T | undefined, outside: T, mine: T) => T
): T[] | undefined {
  if (!Array.isArray(baseList) && !Array.isArray(outsideList) && !Array.isArray(mineList)) {
    return undefined
  }
  return mergeById(
    baseList,
    outsideList,
    mineList,
    (item) => (isPlainObject(item) ? item.id : undefined),
    mergeItem
  )
}

function mergeNodeGraphs<T extends { id: string; [key: string]: unknown }>(
  base: T[] | undefined,
  outside: T[] | undefined,
  mine: T[] | undefined
): T[] | undefined {
  return mergeOptionalById(base, outside, mine, (baseGraph, outsideGraph, mineGraph) => {
    const graph = mergeOptionalRecord(baseGraph, outsideGraph, mineGraph) ?? { ...mineGraph }
    const nodes = mergeOptionalByKey<Record<string, unknown>>(
      Array.isArray(baseGraph?.nodes) ? baseGraph.nodes : undefined,
      Array.isArray(outsideGraph.nodes) ? outsideGraph.nodes : undefined,
      Array.isArray(mineGraph.nodes) ? mineGraph.nodes : undefined,
      (node) => isPlainObject(node) ? node.id : undefined,
      (baseNode, outsideNode, mineNode) => {
        if (mineNode.kind !== outsideNode.kind ||
            (mineNode.kind !== 'color_grade' && mineNode.kind !== 'lut_3d')) return mineNode
        const baseline = baseNode?.kind === mineNode.kind ? baseNode : undefined
        const node = mergeOptionalRecord(baseline, outsideNode, mineNode) ?? { ...mineNode }
        if (isPlainObject(outsideNode.params) && isPlainObject(mineNode.params)) {
          applyOptionalField(node, 'params', mergeOptionalRecord(
            isPlainObject(baseline?.params) ? baseline.params : undefined, outsideNode.params, mineNode.params
          ))
        }
        return node
      }
    )
    applyOptionalField(graph, 'nodes', nodes)
    return graph
  })
}

function mergeCoreClip(base: CoreClip | undefined, outside: CoreClip, mine: CoreClip): CoreClip {
  const b = base ?? outside
  const takes = mergeById<CoreTakeCandidate>(
    b.takes ?? [],
    outside.takes ?? [],
    mine.takes ?? [],
    (t) => t.id,
    (bTake, oTake, mTake) => {
      if (mTake.status === 'active' && oTake.status !== 'active') return mTake
      if (oTake.status === 'active' && mTake.status !== 'active') return oTake
      if (bTake && stableJson(mTake) === stableJson(bTake)) return oTake
      return mTake
    }
  )
  const markers = mergeById(b.markers ?? [], outside.markers ?? [], mine.markers ?? [], (x) => x.id)
  const subtitleCues = mergeById(
    base?.subtitleCues ?? [],
    outside.subtitleCues ?? [],
    mine.subtitleCues ?? [],
    (x) => x.id,
    (baseCue, outsideCue, mineCue) => {
      const cue = mergeOptionalRecord(baseCue, outsideCue, mineCue) ?? { ...mineCue }
      if (isPlainObject(outsideCue.style) && isPlainObject(mineCue.style)) {
        applyOptionalField(cue, 'style', mergeOptionalRecord(
          isPlainObject(baseCue?.style) ? baseCue.style : undefined, outsideCue.style, mineCue.style
        ))
      }
      return cue
    }
  )
  const beatMarkers = mergeById(
    b.beatMarkers ?? [],
    outside.beatMarkers ?? [],
    mine.beatMarkers ?? [],
    (x) => x.id
  )

  const bRec = b as Record<string, unknown>
  const oRec = outside as Record<string, unknown>
  const mRec = mine as Record<string, unknown>

  const mergedTransitionIn = mergeScalar(bRec.transitionIn, oRec.transitionIn, mRec.transitionIn)
  const mergedTransitionOut = mergeScalar(bRec.transitionOut, oRec.transitionOut, mRec.transitionOut)
  const mergedMotion3D = mergeScalar(bRec.motion3D, oRec.motion3D, mRec.motion3D)
  const mergedPostprocessing = mergeScalar(
    bRec.postprocessing,
    oRec.postprocessing,
    mRec.postprocessing
  )
  const mergedMetadata = mergeOptionalRecord(
    base?.metadata as Record<string, unknown> | undefined,
    oRec.metadata as Record<string, unknown> | undefined,
    mRec.metadata as Record<string, unknown> | undefined
  )

  const merged: CoreClip = {
    ...outside,
    ...mine,
    name: mergeScalar(b.name, outside.name, mine.name),
    sourceRange: mergeScalar(b.sourceRange, outside.sourceRange, mine.sourceRange),
    timelineStart: mergeScalar(b.timelineStart, outside.timelineStart, mine.timelineStart),
    mediaRef: mergeScalar(b.mediaRef, outside.mediaRef, mine.mediaRef),
    activeTakeId: mergeScalar(b.activeTakeId, outside.activeTakeId, mine.activeTakeId),
    nodeGraphId: mergeScalar(b.nodeGraphId, outside.nodeGraphId, mine.nodeGraphId),
    enabled: mergeScalar(b.enabled, outside.enabled, mine.enabled),
    takes,
    markers,
    subtitleCues,
    beatMarkers
  }
  applyOptionalField(merged, 'transitionIn', mergedTransitionIn)
  applyOptionalField(merged, 'transitionOut', mergedTransitionOut)
  applyOptionalField(merged, 'motion3D', mergedMotion3D)
  applyOptionalField(merged, 'postprocessing', mergedPostprocessing)
  applyOptionalField(merged, 'metadata', mergedMetadata)
  for (const optKey of [
    'mathExplainer',
    'commercialMotion',
    'programmaticMotion',
    'aeTemplate',
    'lottiePayload',
    'lottieRef',
    'motionGraphic'
  ]) {
    if (optKey in bRec || optKey in oRec || optKey in mRec) {
      applyOptionalField(merged, optKey, mergeScalar(bRec[optKey], oRec[optKey], mRec[optKey]))
    }
  }
  return merged
}

function mergeCoreTracks(
  baseTracks: readonly CoreTrack[],
  outsideTracks: readonly CoreTrack[],
  mineTracks: readonly CoreTrack[]
): CoreTrack[] {
  return mergeById<CoreTrack>(
    baseTracks,
    outsideTracks,
    mineTracks,
    (t) => t.id,
    (bTrack, oTrack, mTrack) => {
      const b = bTrack ?? oTrack
      const bRec = b as Record<string, unknown>
      const oRec = oTrack as Record<string, unknown>
      const mRec = mTrack as Record<string, unknown>
      const mergedTrackMeta = mergeOptionalRecord(
        bRec.metadata as Record<string, unknown> | undefined,
        oRec.metadata as Record<string, unknown> | undefined,
        mRec.metadata as Record<string, unknown> | undefined
      )
      const mergedTrack: CoreTrack = {
        ...oTrack,
        ...mTrack,
        name: mergeScalar(b.name, oTrack.name, mTrack.name),
        muted: mergeScalar(b.muted, oTrack.muted, mTrack.muted),
        solo: mergeScalar(b.solo, oTrack.solo, mTrack.solo),
        locked: mergeScalar(b.locked, oTrack.locked, mTrack.locked),
        markers: mergeById(bTrack?.markers ?? [], oTrack.markers ?? [], mTrack.markers ?? [], (m) => m.id),
        clips: mergeById(bTrack?.clips ?? [], oTrack.clips ?? [], mTrack.clips ?? [], (c) => c.id, mergeCoreClip)
      }
      applyOptionalField(mergedTrack, 'metadata', mergedTrackMeta)
      applyOptionalField(mergedTrack, 'lockedBy', mergeScalar(bRec.lockedBy, oRec.lockedBy, mRec.lockedBy))
      applyOptionalField(mergedTrack, 'lockState', mergeScalar(bRec.lockState, oRec.lockState, mRec.lockState))
      return mergedTrack
    }
  )
}

function latestIsoTimestamp(candidates: readonly (string | undefined)[], fallback: string): string {
  const valid = candidates.filter((v): v is string => typeof v === 'string' && v.length > 0)
  return valid.sort((a, b) => (Date.parse(b) || 0) - (Date.parse(a) || 0))[0] ?? fallback
}

function timelineSnapshotKey(tl: {
  settings: CoreProjectDocument['settings']
  tracks: CoreTrack[]
  playhead: CoreProjectDocument['playhead']
  selectedClipId?: string | null
}): string {
  return stableJson({
    settings: tl.settings,
    tracks: tl.tracks,
    playhead: tl.playhead,
    selectedClipId: tl.selectedClipId ?? null
  })
}

function resolveDocActiveTimelineId(doc: CoreProjectDocument, fallbackId = 'tl_main'): string {
  if (Array.isArray(doc.timelines) && doc.timelines.length > 0) {
    if (
      typeof doc.activeTimelineId === 'string' &&
      doc.timelines.some((t) => t.id === doc.activeTimelineId)
    ) {
      return doc.activeTimelineId
    }
    return doc.timelines[0]!.id
  }
  return typeof doc.activeTimelineId === 'string' && doc.activeTimelineId.trim()
    ? doc.activeTimelineId
    : fallbackId
}

function normalizeTimelinesForMerge(
  doc: CoreProjectDocument,
  baseDoc: CoreProjectDocument
): { timelines: TimelineSequence[]; activeTimelineId: string } {
  const baseActiveId = resolveDocActiveTimelineId(baseDoc)
  if (Array.isArray(doc.timelines) && doc.timelines.length > 0) {
    const activeId = resolveDocActiveTimelineId(doc)
    const activeTl = doc.timelines.find((t) => t.id === activeId)!
    const topKey = timelineSnapshotKey(doc)
    if (topKey === timelineSnapshotKey(activeTl)) {
      return { timelines: doc.timelines, activeTimelineId: activeId }
    }
    const baseTl = baseDoc.timelines?.find((t) => t.id === activeId)
    const topUnchangedFromBase = topKey === timelineSnapshotKey(baseDoc)
    const tlChangedFromBase = !baseTl || timelineSnapshotKey(activeTl) !== timelineSnapshotKey(baseTl)
    // Preserve direct edits to timelines[activeIdx] or activeTimelineId switches when top-level wasn't re-projected yet.
    if (
      doc !== baseDoc &&
      topUnchangedFromBase &&
      (tlChangedFromBase || activeId !== baseActiveId)
    ) {
      return { timelines: doc.timelines, activeTimelineId: activeId }
    }
    const synced = doc.timelines.map((t) =>
      t.id === activeId
        ? {
            ...t,
            settings: doc.settings,
            tracks: doc.tracks,
            playhead: doc.playhead,
            selectedClipId: doc.selectedClipId ?? null
          }
        : t
    )
    return { timelines: synced, activeTimelineId: activeId }
  }

  const activeId = resolveDocActiveTimelineId(doc, baseActiveId)
  const baseMatch = baseDoc.timelines?.find((t) => t.id === activeId)
  const legacyTimeline: TimelineSequence = {
    id: activeId,
    name: baseMatch?.name ?? '主时间轴',
    settings: doc.settings,
    tracks: doc.tracks,
    playhead: doc.playhead,
    selectedClipId: doc.selectedClipId ?? null,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
    ...(baseMatch?.metadata ? { metadata: baseMatch.metadata } : {})
  }
  if (doc !== baseDoc && Array.isArray(baseDoc.timelines) && baseDoc.timelines.length > 0) {
    const hasMatch = baseDoc.timelines.some((t) => t.id === activeId)
    const timelines = hasMatch
      ? baseDoc.timelines.map((t) => (t.id === activeId ? legacyTimeline : t))
      : [legacyTimeline, ...baseDoc.timelines]
    return { timelines, activeTimelineId: activeId }
  }
  return { timelines: [legacyTimeline], activeTimelineId: activeId }
}

function mergeTimelineSequence(
  bTl: TimelineSequence | undefined,
  oTl: TimelineSequence,
  mTl: TimelineSequence
): TimelineSequence {
  const b = bTl ?? oTl
  const mergedSettings =
    (mergeOptionalRecord(
      bTl?.settings as unknown as Record<string, unknown> | undefined,
      oTl.settings as unknown as Record<string, unknown>,
      mTl.settings as unknown as Record<string, unknown>
    ) as CoreProjectDocument['settings'] | undefined) ??
    mergeScalar(b.settings, oTl.settings, mTl.settings)
  const mergedMeta = mergeOptionalRecord(bTl?.metadata, oTl.metadata, mTl.metadata)
  const merged: TimelineSequence = {
    ...oTl,
    ...mTl,
    name: mergeScalar(b.name, oTl.name, mTl.name),
    settings: mergedSettings,
    tracks: mergeCoreTracks(bTl?.tracks ?? [], oTl.tracks, mTl.tracks),
    playhead: mergeScalar(b.playhead, oTl.playhead, mTl.playhead),
    selectedClipId: mergeScalar(
      b.selectedClipId ?? null,
      oTl.selectedClipId ?? null,
      mTl.selectedClipId ?? null
    ),
    createdAt: mergeScalar(b.createdAt, oTl.createdAt, mTl.createdAt),
    updatedAt: latestIsoTimestamp([bTl?.updatedAt, oTl.updatedAt, mTl.updatedAt], mTl.updatedAt)
  }
  applyOptionalField(merged as unknown as Record<string, unknown>, 'metadata', mergedMeta)
  return merged
}

function mergeCoreProjectDocuments(
  base: CoreProjectDocument,
  outside: CoreProjectDocument,
  mine: CoreProjectDocument
): CoreProjectDocument {
  const hasTimelines = Boolean(
    base.timelines?.length || outside.timelines?.length || mine.timelines?.length
  )
  let tracks: CoreTrack[]
  let mergedTimelines: TimelineSequence[] | undefined
  let mergedActiveTimelineId: string | undefined
  let activeTimeline: TimelineSequence | undefined

  if (hasTimelines) {
    const baseNorm = normalizeTimelinesForMerge(base, base)
    const outsideNorm = normalizeTimelinesForMerge(outside, base)
    const mineNorm = normalizeTimelinesForMerge(mine, base)
    mergedTimelines = mergeById<TimelineSequence>(
      baseNorm.timelines,
      outsideNorm.timelines,
      mineNorm.timelines,
      (t) => t.id,
      mergeTimelineSequence
    )
    if (mergedTimelines.length === 0) {
      const fallbackTl =
        mineNorm.timelines[0] ?? outsideNorm.timelines[0] ?? baseNorm.timelines[0]
      if (fallbackTl) mergedTimelines = [fallbackTl]
    }
    const candidateActiveId = mergeScalar(
      baseNorm.activeTimelineId,
      outsideNorm.activeTimelineId,
      mineNorm.activeTimelineId
    )
    mergedActiveTimelineId = mergedTimelines.some((t) => t.id === candidateActiveId)
      ? candidateActiveId
      : mergedTimelines.some((t) => t.id === outsideNorm.activeTimelineId)
        ? outsideNorm.activeTimelineId
        : mergedTimelines.some((t) => t.id === mineNorm.activeTimelineId)
          ? mineNorm.activeTimelineId
          : mergedTimelines[0]?.id
    activeTimeline =
      mergedTimelines.find((t) => t.id === mergedActiveTimelineId) ?? mergedTimelines[0]
    tracks = activeTimeline
      ? activeTimeline.tracks
      : mergeCoreTracks(base.tracks, outside.tracks, mine.tracks)
  } else {
    tracks = mergeCoreTracks(base.tracks, outside.tracks, mine.tracks)
  }

  const nodeGraphs = mergeNodeGraphs(base.nodeGraphs, outside.nodeGraphs, mine.nodeGraphs) ?? []
  const luts = mergeById(base.luts, outside.luts, mine.luts, (l) => l.id)
  const generationBatches = mergeById(
    base.generationBatches,
    outside.generationBatches,
    mine.generationBatches,
    (g) => g.id,
    (bBatch, oBatch, mBatch) => {
      const mergedVariants = mergeOptionalById(
        bBatch?.variants,
        oBatch.variants,
        mBatch.variants
      )
      return {
        ...oBatch,
        ...mBatch,
        ...(mergedVariants !== undefined ? { variants: mergedVariants } : {})
      }
    }
  )
  const exportManifests = mergeById(
    base.exportManifests,
    outside.exportManifests,
    mine.exportManifests,
    (m) => m.id
  )
  const assetReferences = mergeOptionalById(
    base.assetReferences,
    outside.assetReferences,
    mine.assetReferences
  )
  const consistencyLocks = mergeOptionalById(
    base.consistencyLocks,
    outside.consistencyLocks,
    mine.consistencyLocks
  )
  const voiceProfiles = mergeOptionalById(
    base.voiceProfiles,
    outside.voiceProfiles,
    mine.voiceProfiles
  )
  const avSyncAnchors = mergeOptionalById(
    base.avSyncAnchors,
    outside.avSyncAnchors,
    mine.avSyncAnchors
  )

  const audioMixSpec = mergeScalar(base.audioMixSpec, outside.audioMixSpec, mine.audioMixSpec)
  const referenceBreakdown = mergeScalar(
    base.referenceBreakdown,
    outside.referenceBreakdown,
    mine.referenceBreakdown
  )
  const brandReplicationBrief = mergeScalar(
    base.brandReplicationBrief,
    outside.brandReplicationBrief,
    mine.brandReplicationBrief
  )

  // Phase 2.1 OVS-20 additive multi-bot collaboration & GitHub binding fields
  const botPresence = mergeOptionalByKey(
    base.botPresence,
    outside.botPresence,
    mine.botPresence,
    (item) => (isPlainObject(item) ? item.botId : undefined),
    (_bBot, oBot, mBot) => {
      const oTs = typeof oBot.updatedAtIso === 'string' ? Date.parse(oBot.updatedAtIso) || 0 : 0
      const mTs = typeof mBot.updatedAtIso === 'string' ? Date.parse(mBot.updatedAtIso) || 0 : 0
      return oTs > mTs ? oBot : mBot
    }
  )
  const botActions = mergeOptionalById(base.botActions, outside.botActions, mine.botActions)
  const pendingBotPatches = mergeOptionalByKey(
    base.pendingBotPatches,
    outside.pendingBotPatches,
    mine.pendingBotPatches,
    (item) => (isPlainObject(item) ? item.patchId : undefined)
  )
  const orcaConnection = mergeOptionalRecord(
    base.orcaConnection as Record<string, unknown> | undefined,
    outside.orcaConnection as Record<string, unknown> | undefined,
    mine.orcaConnection as Record<string, unknown> | undefined
  ) as CoreProjectDocument['orcaConnection']
  const githubBinding = mergeOptionalRecord(
    base.githubBinding as Record<string, unknown> | undefined,
    outside.githubBinding as Record<string, unknown> | undefined,
    mine.githubBinding as Record<string, unknown> | undefined
  ) as CoreProjectDocument['githubBinding']

  // Wave 1 / 2 / 3 additive optional contracts (OVS-21, OVS-23, OVS-24, OVS-22)
  const autoApprovePolicy = mergeOptionalRecord(
    base.autoApprovePolicy as Record<string, unknown> | undefined,
    outside.autoApprovePolicy as Record<string, unknown> | undefined,
    mine.autoApprovePolicy as Record<string, unknown> | undefined
  ) as CoreProjectDocument['autoApprovePolicy']
  const conflictSessions = mergeOptionalByKey(
    base.conflictSessions,
    outside.conflictSessions,
    mine.conflictSessions,
    (item) => (isPlainObject(item) ? item.sessionId : undefined)
  )
  const conflictAuditLog = mergeOptionalByKey(
    base.conflictAuditLog,
    outside.conflictAuditLog,
    mine.conflictAuditLog,
    (item) => (isPlainObject(item) ? item.auditId : undefined)
  )
  const conflictSnapshots = mergeOptionalByKey(
    base.conflictSnapshots,
    outside.conflictSnapshots,
    mine.conflictSnapshots,
    (item) => (isPlainObject(item) ? item.snapshotId : undefined)
  )
  const rolledBackAuditIds =
    base.rolledBackAuditIds === undefined &&
    outside.rolledBackAuditIds === undefined &&
    mine.rolledBackAuditIds === undefined
      ? undefined
      : Array.from(
          new Set([
            ...safeArray(outside.rolledBackAuditIds),
            ...safeArray(mine.rolledBackAuditIds)
          ])
        )
  const permissionMode = mergeScalar(base.permissionMode, outside.permissionMode, mine.permissionMode)
  const budgetGuard = mergeOptionalRecord(
    base.budgetGuard as Record<string, unknown> | undefined,
    outside.budgetGuard as Record<string, unknown> | undefined,
    mine.budgetGuard as Record<string, unknown> | undefined
  ) as CoreProjectDocument['budgetGuard']
  const costLedger = mergeOptionalByKey(
    base.costLedger,
    outside.costLedger,
    mine.costLedger,
    (item) => (isPlainObject(item) ? item.entryId : undefined)
  )
  const stepFingerprintCache = mergeOptionalByKey(
    base.stepFingerprintCache,
    outside.stepFingerprintCache,
    mine.stepFingerprintCache,
    (item) => (isPlainObject(item) ? item.fingerprint : undefined)
  )
  const pendingNeedsMeCards = mergeOptionalByKey(
    base.pendingNeedsMeCards,
    outside.pendingNeedsMeCards,
    mine.pendingNeedsMeCards,
    (item) => (isPlainObject(item) ? item.decisionId : undefined)
  )
  const pendingTimelineProposals = mergeOptionalByKey(
    base.pendingTimelineProposals,
    outside.pendingTimelineProposals,
    mine.pendingTimelineProposals,
    (item) => (isPlainObject(item) ? item.proposalId : undefined)
  )
  const pendingMotionProposals = mergeOptionalByKey(
    base.pendingMotionProposals,
    outside.pendingMotionProposals,
    mine.pendingMotionProposals,
    (item) => (isPlainObject(item) ? item.proposalId : undefined)
  )
  const modelPoolConfig = mergeOptionalRecord(
    base.modelPoolConfig as Record<string, unknown> | undefined,
    outside.modelPoolConfig as Record<string, unknown> | undefined,
    mine.modelPoolConfig as Record<string, unknown> | undefined
  ) as CoreProjectDocument['modelPoolConfig']
  const cycleSpentUsd =
    base.cycleSpentUsd === undefined &&
    outside.cycleSpentUsd === undefined &&
    mine.cycleSpentUsd === undefined
      ? undefined
      : Math.max(
          typeof base.cycleSpentUsd === 'number' && Number.isFinite(base.cycleSpentUsd)
            ? base.cycleSpentUsd
            : 0,
          typeof outside.cycleSpentUsd === 'number' && Number.isFinite(outside.cycleSpentUsd)
            ? outside.cycleSpentUsd
            : 0,
          typeof mine.cycleSpentUsd === 'number' && Number.isFinite(mine.cycleSpentUsd)
            ? mine.cycleSpentUsd
            : 0
        )
  const linkedBotIds = mergeScalar(base.linkedBotIds, outside.linkedBotIds, mine.linkedBotIds)
  const defaultResponderBotId = mergeScalar(
    base.defaultResponderBotId,
    outside.defaultResponderBotId,
    mine.defaultResponderBotId
  )
  const collaborationRoom = mergeCollaborationRoom(
    base.collaborationRoom,
    outside.collaborationRoom,
    mine.collaborationRoom
  )

  const latestUpdatedAt = latestIsoTimestamp(
    [base.updatedAt, outside.updatedAt, mine.updatedAt],
    mine.updatedAt
  )

  const result: CoreProjectDocument = {
    ...outside,
    ...mine,
    schemaVersion: OVS_CORE_SCHEMA_VERSION,
    id: mergeScalar(base.id, outside.id, mine.id),
    name: mergeScalar(base.name, outside.name, mine.name),
    revision: Math.max(
      safeRevision(base.revision),
      safeRevision(outside.revision),
      safeRevision(mine.revision)
    ),
    settings: activeTimeline
      ? activeTimeline.settings
      : mergeScalar(base.settings, outside.settings, mine.settings),
    playhead: activeTimeline
      ? activeTimeline.playhead
      : mergeScalar(base.playhead, outside.playhead, mine.playhead),
    selectedClipId: activeTimeline
      ? (activeTimeline.selectedClipId ?? null)
      : mergeScalar(base.selectedClipId, outside.selectedClipId, mine.selectedClipId),
    createdAt: mergeScalar(base.createdAt, outside.createdAt, mine.createdAt),
    updatedAt: latestUpdatedAt,
    tracks,
    nodeGraphs,
    luts,
    generationBatches,
    exportManifests
  }
  if (mergedTimelines && activeTimeline) {
    result.timelines = mergedTimelines
    result.activeTimelineId = activeTimeline.id
  } else {
    delete result.timelines
    delete result.activeTimelineId
  }

  applyOptionalField(result as unknown as Record<string, unknown>, 'assetReferences', assetReferences)
  applyOptionalField(result as unknown as Record<string, unknown>, 'consistencyLocks', consistencyLocks)
  applyOptionalField(result as unknown as Record<string, unknown>, 'voiceProfiles', voiceProfiles)
  applyOptionalField(result as unknown as Record<string, unknown>, 'audioMixSpec', audioMixSpec)
  applyOptionalField(result as unknown as Record<string, unknown>, 'avSyncAnchors', avSyncAnchors)
  applyOptionalField(result as unknown as Record<string, unknown>, 'referenceBreakdown', referenceBreakdown)
  applyOptionalField(result as unknown as Record<string, unknown>, 'brandReplicationBrief', brandReplicationBrief)
  applyOptionalField(result as unknown as Record<string, unknown>, 'botPresence', botPresence)
  applyOptionalField(result as unknown as Record<string, unknown>, 'botActions', botActions)
  applyOptionalField(result as unknown as Record<string, unknown>, 'pendingBotPatches', pendingBotPatches)
  applyOptionalField(result as unknown as Record<string, unknown>, 'orcaConnection', orcaConnection)
  applyOptionalField(result as unknown as Record<string, unknown>, 'githubBinding', githubBinding)
  applyOptionalField(result as unknown as Record<string, unknown>, 'autoApprovePolicy', autoApprovePolicy)
  applyOptionalField(result as unknown as Record<string, unknown>, 'conflictSessions', conflictSessions)
  applyOptionalField(result as unknown as Record<string, unknown>, 'conflictAuditLog', conflictAuditLog)
  applyOptionalField(result as unknown as Record<string, unknown>, 'conflictSnapshots', conflictSnapshots)
  applyOptionalField(result as unknown as Record<string, unknown>, 'rolledBackAuditIds', rolledBackAuditIds)
  applyOptionalField(result as unknown as Record<string, unknown>, 'permissionMode', permissionMode)
  applyOptionalField(result as unknown as Record<string, unknown>, 'budgetGuard', budgetGuard)
  applyOptionalField(result as unknown as Record<string, unknown>, 'costLedger', costLedger)
  applyOptionalField(result as unknown as Record<string, unknown>, 'stepFingerprintCache', stepFingerprintCache)
  applyOptionalField(result as unknown as Record<string, unknown>, 'pendingNeedsMeCards', pendingNeedsMeCards)
  applyOptionalField(result as unknown as Record<string, unknown>, 'pendingTimelineProposals', pendingTimelineProposals)
  applyOptionalField(result as unknown as Record<string, unknown>, 'pendingMotionProposals', pendingMotionProposals)
  applyOptionalField(result as unknown as Record<string, unknown>, 'modelPoolConfig', modelPoolConfig)
  applyOptionalField(result as unknown as Record<string, unknown>, 'cycleSpentUsd', cycleSpentUsd)
  applyOptionalField(result as unknown as Record<string, unknown>, 'linkedBotIds', linkedBotIds)
  applyOptionalField(result as unknown as Record<string, unknown>, 'defaultResponderBotId', defaultResponderBotId)
  applyOptionalField(result as unknown as Record<string, unknown>, 'collaborationRoom', collaborationRoom)

  return result
}

function mergeClip(base: SavedClip | undefined, outside: SavedClip, mine: SavedClip): SavedClip {
  const b = base ?? outside
  const bRec = b as Record<string, unknown>
  const oRec = outside as Record<string, unknown>
  const mRec = mine as Record<string, unknown>

  const mergedTransitionIn = mergeScalar(bRec.transitionIn, oRec.transitionIn, mRec.transitionIn)
  const mergedTransitionOut = mergeScalar(bRec.transitionOut, oRec.transitionOut, mRec.transitionOut)
  const mergedMotion3D = mergeScalar(bRec.motion3D, oRec.motion3D, mRec.motion3D)
  const mergedPostprocessing = mergeScalar(
    bRec.postprocessing,
    oRec.postprocessing,
    mRec.postprocessing
  )
  const mergedMetadata = mergeOptionalRecord(
    base?.metadata as Record<string, unknown> | undefined,
    oRec.metadata as Record<string, unknown> | undefined,
    mRec.metadata as Record<string, unknown> | undefined
  )

  const merged: SavedClip = {
    ...outside,
    ...mine,
    name: mergeScalar(b.name, outside.name, mine.name),
    startSec: mergeScalar(b.startSec, outside.startSec, mine.startSec),
    durationSec: mergeScalar(b.durationSec, outside.durationSec, mine.durationSec),
    sourceBatchId: mergeScalar(b.sourceBatchId, outside.sourceBatchId, mine.sourceBatchId),
    sourceTakeId: mergeScalar(b.sourceTakeId, outside.sourceTakeId, mine.sourceTakeId),
    model: mergeScalar(b.model, outside.model, mine.model),
    ...(b.modelName !== undefined || outside.modelName !== undefined || mine.modelName !== undefined
      ? {
          modelName: mergeScalar(
            b.modelName ?? null,
            outside.modelName ?? null,
            mine.modelName ?? null
          )
        }
      : {}),
    gradePreset: mergeScalar(b.gradePreset, outside.gradePreset, mine.gradePreset),
    lutIntensity: mergeScalar(b.lutIntensity, outside.lutIntensity, mine.lutIntensity)
  }
  applyOptionalField(merged as unknown as Record<string, unknown>, 'mediaRef',
    mergeScalar(b.mediaRef, outside.mediaRef, mine.mediaRef))
  applyOptionalField(merged as unknown as Record<string, unknown>, 'transitionIn', mergedTransitionIn)
  applyOptionalField(merged as unknown as Record<string, unknown>, 'transitionOut', mergedTransitionOut)
  applyOptionalField(merged as unknown as Record<string, unknown>, 'motion3D', mergedMotion3D)
  applyOptionalField(
    merged as unknown as Record<string, unknown>,
    'postprocessing',
    mergedPostprocessing
  )
  applyOptionalField(merged as unknown as Record<string, unknown>, 'metadata', mergedMetadata)
  applyOptionalField(merged as unknown as Record<string, unknown>, 'subtitleStyle',
    mergeOptionalRecord(b.subtitleStyle, outside.subtitleStyle, mine.subtitleStyle))
  for (const optKey of [
    'mathExplainer',
    'commercialMotion',
    'programmaticMotion',
    'aeTemplate',
    'lottiePayload',
    'lottieRef',
    'motionGraphic',
    'startFrame',
    'durationFrames',
    'sourceInFrame',
    'sourceOutFrame',
    'mediaAssetId',
    'text',
    'subtitleSpeaker'
  ]) {
    if (optKey in bRec || optKey in oRec || optKey in mRec) {
      applyOptionalField(
        merged as unknown as Record<string, unknown>,
        optKey,
        mergeScalar(bRec[optKey], oRec[optKey], mRec[optKey])
      )
    }
  }
  return merged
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
      const b = bTrack ?? oTrack
      const bRec = b as Record<string, unknown>
      const oRec = oTrack as Record<string, unknown>
      const mRec = mTrack as Record<string, unknown>
      const clips = mergeById(
        bTrack?.clips ?? [],
        oTrack.clips,
        mTrack.clips,
        (c) => c.clipId,
        mergeClip
      )
      const mergedTrackMeta = mergeOptionalRecord(
        bRec.metadata as Record<string, unknown> | undefined,
        oRec.metadata as Record<string, unknown> | undefined,
        mRec.metadata as Record<string, unknown> | undefined
      )
      const mergedTrack: TimelineTrack = {
        ...oTrack,
        ...mTrack,
        name: bTrack && mTrack.name === bTrack.name ? oTrack.name : mTrack.name,
        clips,
        clipIds: clips.map((c) => c.clipId)
      }
      applyOptionalField(mergedTrack as unknown as Record<string, unknown>, 'locked', mergeScalar(bRec.locked, oRec.locked, mRec.locked))
      applyOptionalField(mergedTrack as unknown as Record<string, unknown>, 'muted', mergeScalar(bRec.muted, oRec.muted, mRec.muted))
      applyOptionalField(mergedTrack as unknown as Record<string, unknown>, 'solo', mergeScalar(bRec.solo, oRec.solo, mRec.solo))
      applyOptionalField(mergedTrack as unknown as Record<string, unknown>, 'lockedBy', mergeScalar(bRec.lockedBy, oRec.lockedBy, mRec.lockedBy))
      applyOptionalField(mergedTrack as unknown as Record<string, unknown>, 'lockState', mergeScalar(bRec.lockState, oRec.lockState, mRec.lockState))
      applyOptionalField(mergedTrack as unknown as Record<string, unknown>, 'metadata', mergedTrackMeta)
      return mergedTrack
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

export function mergeEditorDocuments(
  base: OvsEditorDocument,
  outside: OvsEditorDocument,
  mine: OvsEditorDocument
): OvsEditorDocument {
  const baseKeys = actionBatchKeys(base.state.collaborationRoom) ?? []
  const outsideKeys = actionBatchKeys(outside.state.collaborationRoom)
  const mineKeys = actionBatchKeys(mine.state.collaborationRoom)
  if (stableJson(mine) === stableJson(base) && baseKeys.every((key) => outsideKeys?.includes(key))) return outside
  if (stableJson(outside) === stableJson(base) && baseKeys.every((key) => mineKeys?.includes(key))) return mine

  if (
    mine.format === 'core-project' &&
    outside.format === 'core-project' &&
    isPlainObject(mine.coreProject) &&
    isPlainObject(outside.coreProject)
  ) {
    const baseCore = isPlainObject(base.coreProject) ? base.coreProject : outside.coreProject
    const mergedCore = mergeCoreProjectDocuments(baseCore, outside.coreProject, mine.coreProject)
    const mergedExtras = mergeScalar(base.coreExtras, outside.coreExtras, mine.coreExtras)
    return {
      ...mine,
      format: 'core-project',
      coreProject: mergedCore,
      ...(mergedExtras ? { coreExtras: mergedExtras } : {}),
      state: projectCoreDocumentToBridgeState(mergedCore),
      stage: mergeScalar(base.stage, outside.stage, mine.stage)
    }
  }

  const tracks = mergeTracks(base.state.tracks, outside.state.tracks, mine.state.tracks)
  const batches = mergeBatches(base.state.batches, outside.state.batches, mine.state.batches)
  const assetLocks = mergeById<AssetConsistencyLock>(
    base.state.assetLocks ?? [],
    outside.state.assetLocks ?? [],
    mine.state.assetLocks ?? [],
    (l) => (typeof l.lockId === 'string' && l.lockId.trim() ? l.lockId : l.assetId)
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
    if (!isPlainObject(track) || !Array.isArray(track.clips)) continue
    for (const clip of track.clips) {
      if (!isPlainObject(clip) || typeof clip.clipId !== 'string' || !clip.clipId.trim()) continue
      activeTakes[clip.clipId] = clip.sourceTakeId ?? null
    }
  }

  const mergedState: StudioProjectState = {
    ...outside.state,
    ...mine.state,
    projectName: mergeScalar(
      base.state.projectName,
      outside.state.projectName,
      mine.state.projectName
    ),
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
    revision: Math.max(
      safeRevision(base.state.revision),
      safeRevision(outside.state.revision),
      safeRevision(mine.state.revision)
    ),
    updatedAt: Math.max(base.state.updatedAt || 0, outside.state.updatedAt || 0, mine.state.updatedAt || 0),
    tracks,
    batches,
    assetLocks,
    voiceProfiles,
    syncAnchors,
    activeTakes
  }

  if (base.state.nodeGraphs || outside.state.nodeGraphs || mine.state.nodeGraphs) {
    // Older .ovs files imply the blank grade graph until their first explicit grade edit.
    const defaults = createBlankStudioProject().nodeGraphs.map((graph) => ({ ...cloneBridgeObject(graph), id: graph.id }))
    mergedState.nodeGraphs = mergeNodeGraphs(
      base.state.nodeGraphs ?? defaults,
      outside.state.nodeGraphs ?? defaults,
      mine.state.nodeGraphs ?? defaults
    )
  }

  if (base.state.luts || outside.state.luts || mine.state.luts) {
    // Old .ovs files without a catalog use the blank project's LUT.
    const defaults = createBlankStudioProject().luts.map((lut) => ({ ...cloneBridgeObject(lut), id: lut.id }))
    mergedState.luts = mergeById(
      base.state.luts ?? defaults,
      outside.state.luts ?? defaults,
      mine.state.luts ?? defaults,
      (lut) => lut.id
    )
  }

  applyOptionalField(
    mergedState as unknown as Record<string, unknown>,
    'collaborationRoom',
    mergeCollaborationRoom(
      base.state.collaborationRoom,
      outside.state.collaborationRoom,
      mine.state.collaborationRoom
    )
  )

  const mergedPendingMotionProposals = mergeOptionalByKey(
    base.state.pendingMotionProposals,
    outside.state.pendingMotionProposals,
    mine.state.pendingMotionProposals,
    (item) => (isPlainObject(item) ? item.proposalId : undefined)
  )
  applyOptionalField(
    mergedState as unknown as Record<string, unknown>,
    'pendingMotionProposals',
    mergedPendingMotionProposals
  )

  const mergedParseError = mergeScalar(base.parseError, outside.parseError, mine.parseError)

  return {
    format: mine.format === 'core-project' ? 'ovs' : mine.format,
    state: mergedState,
    ...(mergedParseError ? { parseError: mergedParseError } : {}),
    stage: mergeScalar(base.stage, outside.stage, mine.stage),
    brief: mergeScalar(base.brief, outside.brief, mine.brief),
    assetPackPreset: mergeScalar(
      base.assetPackPreset,
      outside.assetPackPreset,
      mine.assetPackPreset
    ),
    voicePreset: mergeScalar(base.voicePreset, outside.voicePreset, mine.voicePreset),
    bgmPreset: mergeScalar(base.bgmPreset, outside.bgmPreset, mine.bgmPreset),
    beatSnapEnabled: mergeScalar(
      base.beatSnapEnabled,
      outside.beatSnapEnabled,
      mine.beatSnapEnabled
    ),
    gradeControls: mergeScalar(base.gradeControls, outside.gradeControls, mine.gradeControls),
    pendingProposals
  }
}

export type EditorSessionCompat<T> = Omit<StructuredSessionHandle<T>, 'onReplace'> & {
  onReplace(handler: (value: T) => void): (() => void) & { dispose(): void }
}

function wrapSessionCompat<T>(raw: StructuredSessionHandle<T>): EditorSessionCompat<T> {
  return {
    get value() {
      return raw.value
    },
    get readOnly() {
      return raw.readOnly
    },
    change(next: T) {
      raw.change(next)
    },
    flush() {
      return raw.flush()
    },
    onReplace(handler: (value: T) => void) {
      const unsub = raw.onReplace(handler)
      const fn = (() => unsub()) as (() => void) & { dispose(): void }
      fn.dispose = () => unsub()
      return fn
    },
    dispose() {
      raw.dispose()
    }
  }
}

export async function startEditorSession(options?: {
  hostAdapter?: AgentHostAdapter
  frameApi?: OrcaFrameApi
  debounceMs?: number
}): Promise<EditorSessionCompat<OvsEditorDocument>> {
  const adapter =
    options?.hostAdapter ??
    createOrcaHostAdapter({
      frameApi: options?.frameApi,
      debounceMs: options?.debounceMs
    })

  if (adapter.sessionStorage.openStructuredSession) {
    const structured = await adapter.sessionStorage.openStructuredSession<OvsEditorDocument>({
      decode: decodeEditorContent,
      encode: encodeEditorDocument,
      merge: mergeEditorDocuments,
      debounceMs: options?.debounceMs ?? 180
    })
    return wrapSessionCompat(structured)
  }

  // Fallback for minimal `AgentHostAdapter` implementations that only provide
  // `loadProject` / `saveProject` / `subscribeExternalChanges`.
  const initial = await adapter.sessionStorage.loadProject()
  let baseDoc = decodeEditorContent({ kind: 'text', text: initial.text })
  let currentDoc = baseDoc
  let revision = safeRevision(baseDoc.state.revision)
  let dirty = false
  let timer: ReturnType<typeof setTimeout> | null = null
  const listeners = new Set<(value: OvsEditorDocument) => void>()

  const notify = (doc: OvsEditorDocument) => {
    for (const cb of listeners) cb(doc)
  }

  const flush = async (): Promise<void> => {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
    if (!dirty) return
    const encoded = encodeEditorDocument(currentDoc)
    const text = encoded.kind === 'text' ? encoded.text : ''
    const saved = await adapter.sessionStorage.saveProject(text, revision)
    if (saved.ok) {
      revision = saved.revision
      baseDoc = currentDoc
      dirty = false
      return
    }
    const latest = await adapter.sessionStorage.loadProject()
    const outsideDoc = decodeEditorContent({ kind: 'text', text: latest.text })
    const merged = mergeEditorDocuments(baseDoc, outsideDoc, currentDoc)
    currentDoc = merged
    const mergedEncoded = encodeEditorDocument(merged)
    const mergedText = mergedEncoded.kind === 'text' ? mergedEncoded.text : ''
    const retry = await adapter.sessionStorage.saveProject(mergedText, saved.revision)
    revision = retry.revision
    baseDoc = merged
    dirty = false
    notify(merged)
  }

  const unsubExternal = adapter.sessionStorage.subscribeExternalChanges((nextText) => {
    const outsideDoc = decodeEditorContent({ kind: 'text', text: nextText })
    if (dirty) {
      const merged = mergeEditorDocuments(baseDoc, outsideDoc, currentDoc)
      baseDoc = outsideDoc
      currentDoc = merged
      notify(merged)
    } else {
      baseDoc = outsideDoc
      currentDoc = outsideDoc
      notify(outsideDoc)
    }
  })

  return wrapSessionCompat({
    get value() {
      return currentDoc
    },
    get readOnly() {
      return false
    },
    change(next: OvsEditorDocument) {
      currentDoc = next
      dirty = true
      if (timer !== null) clearTimeout(timer)
      timer = setTimeout(() => {
        void flush()
      }, options?.debounceMs ?? 180)
    },
    flush,
    onReplace(handler: (value: OvsEditorDocument) => void) {
      listeners.add(handler)
      return () => {
        listeners.delete(handler)
      }
    },
    dispose() {
      if (timer !== null) clearTimeout(timer)
      unsubExternal()
      listeners.clear()
    }
  })
}
