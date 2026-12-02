// Pure browser-safe Wave 3 reducers & validators for `Standard PRD v1.4` Modules 4.8, 4.9, 4.10.
// Zero `node:*` imports and zero host runtime globals so both `src/mcp-server.mjs`,
// `src/worker.ts`, and `src/panel.tsx` share a single authoritative implementation.

export const TIMELINE_EDIT_OP_TYPES = [
  'split_clip',
  'move_clip',
  'trim_clip',
  'ripple_delete_clip',
  'insert_clip',
  'close_gaps',
  'snap_to_beats',
  'upsert_subtitle_cue',
  'toggle_track'
]

export const STUDIO_BOT_ROLES = [
  'director-bot',
  'visual-grade-bot',
  'audio-beat-bot',
  'edit-export-bot'
]

export const EXECUTION_PERMISSION_MODES = [
  'ask_before_generating',
  'auto_within_budget'
]

export const SHOT_SEMANTIC_CLASSES = [
  'title_typography',
  'infographic_motion',
  'brand_endcard',
  'still_reference',
  'live_video_hero'
]

export const BOT_ROLE_META = Object.freeze({
  'director-bot': Object.freeze({
    role: 'director-bot',
    displayNameZh: '分镜导演',
    colorHex: '#4F46E5',
    defaultAnchor: 'track:V1',
    responsibilityZh: '拆解剧本分镜、规划镜头节奏与开场钩子'
  }),
  'visual-grade-bot': Object.freeze({
    role: 'visual-grade-bot',
    displayNameZh: '视觉调色',
    colorHex: '#E11D48',
    defaultAnchor: 'zone:preview',
    responsibilityZh: '统一产品质感、光影影调与主画面调色'
  }),
  'audio-beat-bot': Object.freeze({
    role: 'audio-beat-bot',
    displayNameZh: '音频节拍',
    colorHex: '#059669',
    defaultAnchor: 'track:A1',
    responsibilityZh: '分析背景音乐重拍、人声闪避与音画卡点'
  }),
  'edit-export-bot': Object.freeze({
    role: 'edit-export-bot',
    displayNameZh: '字幕导出',
    colorHex: '#D97706',
    defaultAnchor: 'track:S1',
    responsibilityZh: '编排中文精修字幕、无空隙精剪与成片交付'
  })
})

export const DEFAULT_FAL_MODEL_CATALOG = Object.freeze([
  Object.freeze({
    modelId: 'fal-ai/kling-video/v2.1/master/image-to-video',
    displayName: 'Kling 2.1 Master (视频主镜)',
    modality: 'video',
    supportsImageToVideo: true,
    strengthTags: ['cinematic_motion', 'product_sku', 'photoreal'],
    estimatedUnitCostUsd: 0.35,
    typicalLatencySec: 28
  }),
  Object.freeze({
    modelId: 'fal-ai/veo3',
    displayName: 'Google Veo 3 (写实商业视频)',
    modality: 'video',
    supportsImageToVideo: true,
    strengthTags: ['photoreal', 'cinematic_motion'],
    estimatedUnitCostUsd: 0.5,
    typicalLatencySec: 34
  }),
  Object.freeze({
    modelId: 'fal-ai/wan/v2.2/text-to-video',
    displayName: 'Wan 2.2 (快速草图视频)',
    modality: 'video',
    supportsImageToVideo: false,
    strengthTags: ['fast_draft', 'cinematic_motion'],
    estimatedUnitCostUsd: 0.14,
    typicalLatencySec: 14
  }),
  Object.freeze({
    modelId: 'fal-ai/minimax/hailuo-02/pro',
    displayName: 'Hailuo 02 Pro (动态镜头)',
    modality: 'video',
    supportsImageToVideo: true,
    strengthTags: ['cinematic_motion', 'product_sku'],
    estimatedUnitCostUsd: 0.28,
    typicalLatencySec: 24
  }),
  Object.freeze({
    modelId: 'fal-ai/flux-pro/v1.1-ultra',
    displayName: 'Flux 1.1 Pro Ultra (写实静帧)',
    modality: 'image',
    supportsImageToVideo: false,
    strengthTags: ['photoreal', 'product_sku'],
    estimatedUnitCostUsd: 0.06,
    typicalLatencySec: 5
  }),
  Object.freeze({
    modelId: 'fal-ai/flux/schnell',
    displayName: 'Flux Schnell (极速静帧草图)',
    modality: 'image',
    supportsImageToVideo: false,
    strengthTags: ['fast_draft', 'photoreal'],
    estimatedUnitCostUsd: 0.015,
    typicalLatencySec: 2
  })
])

export const DEFAULT_MODEL_POOL_CONFIG = Object.freeze({
  preferMotionGraphicForGraphics: true,
  enabledModelIds: Object.freeze([
    'fal-ai/kling-video/v2.1/master/image-to-video',
    'fal-ai/veo3',
    'fal-ai/flux-pro/v1.1-ultra'
  ]),
  defaultDispatchMode: 'single_model',
  maxConcurrentCompareModels: 2,
  customFalEndpoints: Object.freeze([])
})

export const BUILTIN_LOCAL_PERSPECTIVE_BOTS = Object.freeze(
  STUDIO_BOT_ROLES.map((role, idx) =>
    Object.freeze({
      botId: role,
      displayName: BOT_ROLE_META[role].displayNameZh,
      agent: 'builtin-local',
      origin: 'builtin_local_perspective',
      linkState: 'offline_builtin',
      paused: false,
      isDefaultLead: idx === 0,
      specialtySummary: BOT_ROLE_META[role].responsibilityZh,
      signals: Object.freeze({
        hasVideoStudioMcp: false,
        installedOvsSkills: Object.freeze([`ovs-${role}`]),
        soulCapabilityTag: false,
        explicitProjectBinding: false
      })
    })
  )
)

function deepClone(value) {
  return JSON.parse(JSON.stringify(value))
}

function stableShortHash(input) {
  let h1 = 0x811c9dc5
  let h2 = 0x9e3779b9
  const str = String(input)
  for (let i = 0; i < str.length; i += 1) {
    const c = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0
  }
  return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`.slice(0, 12)
}

export function getMinClipDurationFrames(fps) {
  const safeFps = Number.isFinite(fps) && fps > 0 ? fps : 24
  return Math.max(1, Math.round(0.25 * safeFps))
}

export function classifyStudioBotLinkState(signals) {
  const s = signals && typeof signals === 'object' ? signals : {}
  const hasMcp = Boolean(s.hasVideoStudioMcp)
  const skills = Array.isArray(s.installedOvsSkills) ? s.installedOvsSkills : []
  const soulTag = Boolean(s.soulCapabilityTag)
  const explicitBinding = Boolean(s.explicitProjectBinding)

  if (explicitBinding) {
    return hasMcp ? 'linked_ready' : 'needs_mcp_setup'
  }
  if (hasMcp || skills.length > 0 || soulTag) {
    return 'capable_unbound'
  }
  return 'unrelated_hidden'
}

export function createBuiltinLocalPerspectiveBots(defaultResponderBotId = null) {
  const effectiveLead =
    defaultResponderBotId &&
    BUILTIN_LOCAL_PERSPECTIVE_BOTS.some((b) => b.botId === defaultResponderBotId)
      ? defaultResponderBotId
      : 'director-bot'
  return BUILTIN_LOCAL_PERSPECTIVE_BOTS.map((bot) => ({
    ...bot,
    isDefaultLead: bot.botId === effectiveLead,
    signals: {
      ...bot.signals,
      installedOvsSkills: [...bot.signals.installedOvsSkills]
    }
  }))
}

export function createDefaultCollaborationRoomState(
  discoveredBots = [],
  existingMessages = [],
  preferredDefaultLeadId = null
) {
  const realLinked = discoveredBots.filter(
    (b) => b && b.origin === 'orca_real_bot' && b.linkState === 'linked_ready'
  )
  if (realLinked.length > 0) {
    const chosenLead =
      preferredDefaultLeadId && realLinked.some((b) => b.botId === preferredDefaultLeadId)
        ? preferredDefaultLeadId
        : (realLinked.find((b) => b.isDefaultLead)?.botId ?? realLinked[0].botId)
    return {
      roomMode: 'orca_linked_group',
      defaultResponderBotId: chosenLead,
      linkedBotIds: realLinked.map((b) => b.botId),
      messages: [...existingMessages]
    }
  }
  const builtinLead =
    preferredDefaultLeadId &&
    BUILTIN_LOCAL_PERSPECTIVE_BOTS.some((b) => b.botId === preferredDefaultLeadId)
      ? preferredDefaultLeadId
      : 'director-bot'
  return {
    roomMode: 'local_builtin_studio',
    defaultResponderBotId: builtinLead,
    linkedBotIds: [],
    messages: [...existingMessages]
  }
}

// ============================================================================
// 1. Minimalist DaVinci Timeline Inspect & Propose (`ovs_timeline_inspect`,
//    `ovs_propose_timeline_edit` — Standard PRD v1.4 §4.9, TC-29)
// ============================================================================

function normalizeTrackKind(rawKind, trackId = '') {
  const lower = String(rawKind || '').toLowerCase()
  if (lower === 'audio' || /^a\d+/i.test(trackId)) return 'audio'
  if (lower === 'subtitle' || /^s\d+/i.test(trackId)) return 'subtitle'
  if (lower === 'take' || lower === 'take-candidates' || /^t\d+/i.test(trackId)) return 'take'
  return 'video'
}

function toBridgeTrackKind(normKind) {
  if (normKind === 'audio') return 'Audio'
  if (normKind === 'subtitle') return 'Subtitle'
  return 'Video'
}

function getTrackIdKey(track) {
  return track.trackId || track.id || ''
}

function resolveTrack(tracks, rawTrackId) {
  const needle = String(rawTrackId || '').trim()
  if (!needle) return null
  const lower = needle.toLowerCase()
  return (
    tracks.find(
      (t) =>
        t.trackId === needle ||
        t.id === needle ||
        t.coreTrackId === needle ||
        String(t.trackId || '').toLowerCase() === lower ||
        String(t.id || '').toLowerCase() === lower ||
        String(t.coreTrackId || '').toLowerCase() === lower ||
        (lower === 'v1' && (t.trackId === 'V1' || t.id === 'trk_v1')) ||
        (lower === 'v2' && (t.trackId === 'V2' || t.id === 'trk_v2')) ||
        (lower === 'a1' && (t.trackId === 'A1' || t.id === 'trk_a1')) ||
        (lower === 's1' && (t.trackId === 'S1' || t.id === 'trk_s1'))
    ) || null
  )
}

function getClipFrames(clip, fps) {
  const startFrame =
    Number.isInteger(clip.startFrame) && clip.startFrame >= 0
      ? clip.startFrame
      : Math.max(0, Math.round((Number(clip.startSec) || 0) * fps))
  const durFrames =
    Number.isInteger(clip.durationFrames) && clip.durationFrames > 0
      ? clip.durationFrames
      : Math.max(1, Math.round(Math.max(0.1, Number(clip.durationSec) || 1) * fps))
  const sourceInFrame =
    Number.isInteger(clip.sourceInFrame) && clip.sourceInFrame >= 0 ? clip.sourceInFrame : 0
  const sourceOutFrame =
    Number.isInteger(clip.sourceOutFrame) && clip.sourceOutFrame > sourceInFrame
      ? clip.sourceOutFrame
      : sourceInFrame + durFrames
  return {
    startFrame,
    endFrame: startFrame + durFrames,
    durationFrames: durFrames,
    sourceInFrame,
    sourceOutFrame
  }
}

function setClipFrames(clip, fps, startFrame, durationFrames, sourceInFrame = 0) {
  const safeStart = Math.max(0, Math.round(startFrame))
  const safeDur = Math.max(1, Math.round(durationFrames))
  const safeSourceIn = Math.max(0, Math.round(sourceInFrame))
  clip.startFrame = safeStart
  clip.durationFrames = safeDur
  clip.sourceInFrame = safeSourceIn
  clip.sourceOutFrame = safeSourceIn + safeDur
  clip.startSec = Math.round((safeStart / fps) * 1000) / 1000
  clip.durationSec = Math.round((safeDur / fps) * 1000) / 1000
}

function getClipIdKey(clip) {
  return clip.clipId || clip.id || ''
}

function findClipAcrossTracks(tracks, clipId) {
  for (const track of tracks) {
    const clips = Array.isArray(track.clips) ? track.clips : []
    const idx = clips.findIndex((c) => getClipIdKey(c) === clipId)
    if (idx >= 0) {
      return { track, clip: clips[idx], index: idx }
    }
  }
  return null
}

function detectTrackGaps(tracks, fps) {
  const gaps = []
  for (const track of tracks) {
    const kind = normalizeTrackKind(track.kind, getTrackIdKey(track))
    if (kind !== 'video' && kind !== 'audio') continue
    const clips = Array.isArray(track.clips) ? track.clips : []
    if (clips.length === 0) continue
    const sorted = clips
      .map((c) => ({ clip: c, ...getClipFrames(c, fps) }))
      .sort((a, b) => a.startFrame - b.startFrame)
    let cursor = 0
    for (const item of sorted) {
      if (item.startFrame > cursor) {
        gaps.push({
          trackId: getTrackIdKey(track),
          startFrame: cursor,
          endFrame: item.startFrame
        })
      }
      cursor = Math.max(cursor, item.endFrame)
    }
  }
  return gaps
}

function countTrackOverlaps(tracks, fps) {
  let overlaps = 0
  for (const track of tracks) {
    const kind = normalizeTrackKind(track.kind, getTrackIdKey(track))
    if (kind !== 'video' && kind !== 'audio') continue
    const sorted = (Array.isArray(track.clips) ? track.clips : [])
      .map((c) => getClipFrames(c, fps))
      .sort((a, b) => a.startFrame - b.startFrame)
    for (let i = 1; i < sorted.length; i += 1) {
      if (sorted[i].startFrame < sorted[i - 1].endFrame) {
        overlaps += 1
      }
    }
  }
  return overlaps
}

function extractBeatMarkers(state, fps, durationFrames) {
  if (Array.isArray(state.beatMarkers) && state.beatMarkers.length > 0) {
    return state.beatMarkers
      .filter((b) => b && typeof b.frame === 'number' && b.frame >= 0)
      .map((b) => ({
        frame: Math.round(b.frame),
        kind: b.kind === 'downbeat' ? 'downbeat' : 'beat',
        strength: typeof b.strength === 'number' ? Math.min(1, Math.max(0, b.strength)) : 0.85
      }))
      .sort((a, b) => a.frame - b.frame)
  }

  const fromAnchors = []
  if (Array.isArray(state.syncAnchors)) {
    for (const anchor of state.syncAnchors) {
      if (Array.isArray(anchor?.cutPointsSec)) {
        anchor.cutPointsSec.forEach((sec, idx) => {
          if (typeof sec === 'number' && Number.isFinite(sec) && sec >= 0) {
            fromAnchors.push({
              frame: Math.round(sec * fps),
              kind: idx % 2 === 0 ? 'downbeat' : 'beat',
              strength: idx % 2 === 0 ? 0.96 : 0.72
            })
          }
        })
      }
    }
  }
  if (fromAnchors.length > 0) {
    return fromAnchors.sort((a, b) => a.frame - b.frame)
  }

  // Deterministic 120 BPM default beat grid (2 beats/sec -> downbeat every 2s)
  const stepFrames = Math.max(1, Math.round(fps * 0.5))
  const markers = []
  for (let f = 0, idx = 0; f <= durationFrames; f += stepFrames, idx += 1) {
    const isDownbeat = idx % 4 === 0
    markers.push({
      frame: f,
      kind: isDownbeat ? 'downbeat' : 'beat',
      strength: isDownbeat ? 0.96 : 0.68
    })
  }
  return markers
}

/**
 * Read-only `ovs_timeline_inspect` snapshot (`Standard PRD v1.4` §4.9, `<= 80ms`).
 */
export function inspectTimelineState(state, options = {}) {
  const startedAt = Date.now()
  const fps = typeof state?.fps === 'number' && state.fps > 0 ? state.fps : 24
  const rawTracks = Array.isArray(state?.tracks) ? state.tracks : []

  let maxEndFrame = Math.max(1, Math.round(fps * 15))
  const subtitles = []
  const availableMediaMap = new Map()

  const tracks = rawTracks.map((track) => {
    const trackId = getTrackIdKey(track)
    const kind = normalizeTrackKind(track.kind, trackId)
    const clips = (Array.isArray(track.clips) ? track.clips : []).map((clip) => {
      const clipId = getClipIdKey(clip)
      const frames = getClipFrames(clip, fps)
      maxEndFrame = Math.max(maxEndFrame, frames.endFrame)
      const mediaAssetId =
        typeof clip.mediaAssetId === 'string' && clip.mediaAssetId.trim()
          ? clip.mediaAssetId.trim()
          : `media_${clipId}`

      if (kind === 'subtitle') {
        subtitles.push({
          cueId: clipId,
          startFrame: frames.startFrame,
          endFrame: frames.endFrame,
          text: String(clip.text || clip.name || clipId)
        })
      } else if (!availableMediaMap.has(mediaAssetId)) {
        availableMediaMap.set(mediaAssetId, {
          mediaAssetId,
          label: String(clip.name || clipId),
          kind: kind === 'audio' ? 'audio' : 'video',
          durationFrames: Math.max(frames.durationFrames, frames.sourceOutFrame)
        })
      }

      return {
        clipId,
        label: String(clip.name || clipId),
        mediaAssetId,
        startFrame: frames.startFrame,
        endFrame: frames.endFrame,
        sourceInFrame: frames.sourceInFrame,
        sourceOutFrame: frames.sourceOutFrame
      }
    })

    return {
      trackId,
      kind,
      name: String(track.name || trackId),
      solo: Boolean(track.solo),
      mute: Boolean(track.muted ?? track.mute),
      locked: Boolean(track.locked),
      clips
    }
  })

  // Also include candidate takes in availableMedia
  if (Array.isArray(state?.batches)) {
    for (const batch of state.batches) {
      if (!Array.isArray(batch?.takes)) continue
      for (const take of batch.takes) {
        if (!take?.takeId) continue
        const mediaAssetId = `take_${take.takeId}`
        if (!availableMediaMap.has(mediaAssetId)) {
          availableMediaMap.set(mediaAssetId, {
            mediaAssetId,
            label: `${take.model || 'ai'} — ${take.previewSummary || take.takeId}`,
            kind: 'video',
            durationFrames: Math.max(
              getMinClipDurationFrames(fps),
              Math.round((Number(take.durationSec) || 4) * fps)
            )
          })
        }
      }
    }
  }

  const playheadFrame =
    state?.playhead && typeof state.playhead.value === 'number' && state.playhead.value >= 0
      ? Math.round(
          state.playhead.rate && state.playhead.rate > 0
            ? (state.playhead.value / state.playhead.rate) * fps
            : state.playhead.value
        )
      : 0

  const selectedClipIds = []
  if (state?.selectionAnchor?.anchorKind === 'saved_clip' && state.selectionAnchor.clipId) {
    selectedClipIds.push(state.selectionAnchor.clipId)
  } else if (typeof state?.selectedClipId === 'string' && state.selectedClipId) {
    selectedClipIds.push(state.selectedClipId)
  }

  const gapsDetected = detectTrackGaps(rawTracks, fps)
  const beatMarkers = extractBeatMarkers(state, fps, maxEndFrame)

  return {
    projectPath:
      options.projectPath !== undefined
        ? options.projectPath
        : (state?.activeProjectPath ?? state?.orcaConnection?.boundProjectPath ?? null),
    revision: Number.isSafeInteger(state?.revision) ? state.revision : 1,
    fps,
    durationFrames: maxEndFrame,
    playheadFrame,
    selectedClipIds,
    tracks,
    subtitles: subtitles.sort((a, b) => a.startFrame - b.startFrame),
    beatMarkers,
    availableMedia: Array.from(availableMediaMap.values()),
    gapsDetected,
    elapsedMs: Date.now() - startedAt
  }
}

function makeTimelineFailure(statusCode, code, messageZh, extra = {}) {
  return {
    ok: false,
    committed: false,
    statusCode,
    code,
    messageZh,
    ...extra
  }
}

function isNonNegativeInt(val) {
  return typeof val === 'number' && Number.isSafeInteger(val) && val >= 0
}

function isPositiveInt(val) {
  return typeof val === 'number' && Number.isSafeInteger(val) && val > 0
}

function syncTrackClipIds(track) {
  track.clipIds = (track.clips || []).map((c) => getClipIdKey(c))
}

function sortTrackClips(track, fps) {
  track.clips.sort((a, b) => getClipFrames(a, fps).startFrame - getClipFrames(b, fps).startFrame)
  syncTrackClipIds(track)
}

function applySingleTimelineOp(working, op, opIdx, fps, minDurFrames, beatMarkers) {
  if (!op || typeof op !== 'object' || typeof op.op !== 'string') {
    return makeTimelineFailure(400, 'INVALID_REQUEST', `第 ${opIdx + 1} 项操作格式无效。`, {
      operationIndex: opIdx
    })
  }

  const tracks = working.tracks

  switch (op.op) {
    case 'split_clip': {
      const track = resolveTrack(tracks, op.trackId)
      if (!track) {
        return makeTimelineFailure(404, 'TRACK_NOT_FOUND', `未找到轨道 ${op.trackId}，整批修改已回滚。`, {
          trackId: op.trackId,
          operationIndex: opIdx
        })
      }
      if (track.locked) {
        return makeTimelineFailure(
          423,
          'TRACK_LOCKED',
          `目标轨道 ${track.name || track.trackId} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`,
          { trackId: getTrackIdKey(track), operationIndex: opIdx }
        )
      }
      if (!isNonNegativeInt(op.atFrame)) {
        return makeTimelineFailure(400, 'INVALID_FRAME_RANGE', '切割帧位置必须为非负整数，整批修改已原子回滚。', {
          trackId: getTrackIdKey(track),
          operationIndex: opIdx
        })
      }
      const clipIdx = track.clips.findIndex((c) => getClipIdKey(c) === op.clipId)
      if (clipIdx < 0) {
        return makeTimelineFailure(404, 'CLIP_NOT_FOUND', `未找到片段 ${op.clipId}，整批修改已回滚。`, {
          trackId: getTrackIdKey(track),
          operationIndex: opIdx
        })
      }
      const clip = track.clips[clipIdx]
      const { startFrame, endFrame, sourceInFrame } = getClipFrames(clip, fps)
      const leftDur = op.atFrame - startFrame
      const rightDur = endFrame - op.atFrame
      if (leftDur < minDurFrames || rightDur < minDurFrames) {
        return makeTimelineFailure(
          400,
          'INVALID_FRAME_RANGE',
          `切割点 ${op.atFrame} 帧导致片段时长低于最小时长（${minDurFrames} 帧），整批修改已原子回滚。`,
          { trackId: getTrackIdKey(track), operationIndex: opIdx }
        )
      }
      const rightClip = deepClone(clip)
      const rightId = `${getClipIdKey(clip)}_part2_${op.atFrame}`
      rightClip.clipId = rightId
      rightClip.name = `${clip.name} (Part 2)`
      setClipFrames(clip, fps, startFrame, leftDur, sourceInFrame)
      setClipFrames(rightClip, fps, op.atFrame, rightDur, sourceInFrame + leftDur)
      track.clips.splice(clipIdx + 1, 0, rightClip)
      sortTrackClips(track, fps)
      return null
    }

    case 'move_clip': {
      const found = findClipAcrossTracks(tracks, op.clipId)
      if (!found) {
        return makeTimelineFailure(404, 'CLIP_NOT_FOUND', `未找到片段 ${op.clipId}，整批修改已回滚。`, {
          operationIndex: opIdx
        })
      }
      const targetTrack = resolveTrack(tracks, op.targetTrackId)
      if (!targetTrack) {
        return makeTimelineFailure(
          404,
          'TRACK_NOT_FOUND',
          `未找到目标轨道 ${op.targetTrackId}，整批修改已回滚。`,
          { trackId: op.targetTrackId, operationIndex: opIdx }
        )
      }
      if (found.track.locked) {
        return makeTimelineFailure(
          423,
          'TRACK_LOCKED',
          `源轨道 ${found.track.name || found.track.trackId} 已锁定（L），禁止移出片段`,
          { trackId: getTrackIdKey(found.track), operationIndex: opIdx }
        )
      }
      if (targetTrack.locked) {
        return makeTimelineFailure(
          423,
          'TRACK_LOCKED',
          `目标轨道 ${targetTrack.name || targetTrack.trackId} 已锁定（L），禁止移入片段`,
          { trackId: getTrackIdKey(targetTrack), operationIndex: opIdx }
        )
      }
      const srcKind = normalizeTrackKind(found.track.kind, getTrackIdKey(found.track))
      const dstKind = normalizeTrackKind(targetTrack.kind, getTrackIdKey(targetTrack))
      if (srcKind !== dstKind) {
        return makeTimelineFailure(
          400,
          'TRACK_KIND_MISMATCH',
          `禁止跨轨道类型移动（${srcKind} -> ${dstKind}），整批修改已原子回滚。`,
          { trackId: getTrackIdKey(targetTrack), operationIndex: opIdx }
        )
      }
      if (!isNonNegativeInt(op.newStartFrame)) {
        return makeTimelineFailure(400, 'INVALID_FRAME_RANGE', '目标起始帧必须为非负整数，整批修改已原子回滚。', {
          trackId: getTrackIdKey(targetTrack),
          operationIndex: opIdx
        })
      }
      const { durationFrames, sourceInFrame } = getClipFrames(found.clip, fps)
      const newEnd = op.newStartFrame + durationFrames
      const otherClips = targetTrack.clips.filter((c) => getClipIdKey(c) !== op.clipId)
      for (const other of otherClips) {
        const of = getClipFrames(other, fps)
        if (op.newStartFrame < of.endFrame && newEnd > of.startFrame) {
          return makeTimelineFailure(
            400,
            'INVALID_FRAME_RANGE',
            `移动目标区间 [${op.newStartFrame}, ${newEnd}] 与轨道 ${getTrackIdKey(targetTrack)} 现有片段重叠，整批修改已原子回滚。`,
            { trackId: getTrackIdKey(targetTrack), operationIndex: opIdx }
          )
        }
      }
      found.track.clips.splice(found.index, 1)
      syncTrackClipIds(found.track)
      found.clip.trackId = getTrackIdKey(targetTrack)
      setClipFrames(found.clip, fps, op.newStartFrame, durationFrames, sourceInFrame)
      targetTrack.clips.push(found.clip)
      sortTrackClips(targetTrack, fps)
      return null
    }

    case 'trim_clip': {
      const found = findClipAcrossTracks(tracks, op.clipId)
      if (!found) {
        return makeTimelineFailure(404, 'CLIP_NOT_FOUND', `未找到片段 ${op.clipId}，整批修改已回滚。`, {
          operationIndex: opIdx
        })
      }
      if (found.track.locked) {
        return makeTimelineFailure(
          423,
          'TRACK_LOCKED',
          `目标轨道 ${found.track.name || found.track.trackId} 已锁定（L），禁止裁切片段`,
          { trackId: getTrackIdKey(found.track), operationIndex: opIdx }
        )
      }
      if ((op.edge !== 'in' && op.edge !== 'out') || !isNonNegativeInt(op.newFrame)) {
        return makeTimelineFailure(400, 'INVALID_FRAME_RANGE', '裁切边缘或帧号无效，整批修改已原子回滚。', {
          trackId: getTrackIdKey(found.track),
          operationIndex: opIdx
        })
      }
      const cur = getClipFrames(found.clip, fps)
      let nextStart = cur.startFrame
      let nextEnd = cur.endFrame
      let nextSourceIn = cur.sourceInFrame
      if (op.edge === 'in') {
        nextStart = op.newFrame
        nextSourceIn = Math.max(0, cur.sourceInFrame + (op.newFrame - cur.startFrame))
      } else {
        nextEnd = op.newFrame
      }
      const nextDur = nextEnd - nextStart
      if (nextStart < 0 || nextDur < minDurFrames) {
        return makeTimelineFailure(
          400,
          'INVALID_FRAME_RANGE',
          `裁切后片段时长（${nextDur} 帧）低于最小时长（${minDurFrames} 帧），整批修改已原子回滚。`,
          { trackId: getTrackIdKey(found.track), operationIndex: opIdx }
        )
      }
      for (const other of found.track.clips) {
        if (getClipIdKey(other) === op.clipId) continue
        const of = getClipFrames(other, fps)
        if (nextStart < of.endFrame && nextEnd > of.startFrame) {
          return makeTimelineFailure(
            400,
            'INVALID_FRAME_RANGE',
            `裁切后区间 [${nextStart}, ${nextEnd}] 与相邻片段重叠，整批修改已原子回滚。`,
            { trackId: getTrackIdKey(found.track), operationIndex: opIdx }
          )
        }
      }
      setClipFrames(found.clip, fps, nextStart, nextDur, nextSourceIn)
      sortTrackClips(found.track, fps)
      return null
    }

    case 'ripple_delete_clip': {
      const track = resolveTrack(tracks, op.trackId)
      if (!track) {
        return makeTimelineFailure(404, 'TRACK_NOT_FOUND', `未找到轨道 ${op.trackId}，整批修改已回滚。`, {
          trackId: op.trackId,
          operationIndex: opIdx
        })
      }
      if (track.locked) {
        return makeTimelineFailure(
          423,
          'TRACK_LOCKED',
          `目标轨道 ${track.name || track.trackId} 已锁定（L），禁止波纹删除`,
          { trackId: getTrackIdKey(track), operationIndex: opIdx }
        )
      }
      const clipIdx = track.clips.findIndex((c) => getClipIdKey(c) === op.clipId)
      if (clipIdx < 0) {
        return makeTimelineFailure(404, 'CLIP_NOT_FOUND', `未找到片段 ${op.clipId}，整批修改已回滚。`, {
          trackId: getTrackIdKey(track),
          operationIndex: opIdx
        })
      }
      const removed = track.clips[clipIdx]
      const removedFrames = getClipFrames(removed, fps)
      track.clips.splice(clipIdx, 1)
      for (const other of track.clips) {
        const of = getClipFrames(other, fps)
        if (of.startFrame >= removedFrames.endFrame) {
          setClipFrames(
            other,
            fps,
            Math.max(0, of.startFrame - removedFrames.durationFrames),
            of.durationFrames,
            of.sourceInFrame
          )
        }
      }
      sortTrackClips(track, fps)
      return null
    }

    case 'insert_clip': {
      const track = resolveTrack(tracks, op.trackId)
      if (!track) {
        return makeTimelineFailure(404, 'TRACK_NOT_FOUND', `未找到轨道 ${op.trackId}，整批修改已回滚。`, {
          trackId: op.trackId,
          operationIndex: opIdx
        })
      }
      if (track.locked) {
        return makeTimelineFailure(
          423,
          'TRACK_LOCKED',
          `目标轨道 ${track.name || track.trackId} 已锁定（L），禁止插入片段`,
          { trackId: getTrackIdKey(track), operationIndex: opIdx }
        )
      }
      if (
        typeof op.mediaAssetId !== 'string' ||
        !op.mediaAssetId.trim() ||
        !isNonNegativeInt(op.atFrame) ||
        !isPositiveInt(op.durationFrames) ||
        op.durationFrames < minDurFrames ||
        (op.mode !== 'insert' && op.mode !== 'append')
      ) {
        return makeTimelineFailure(
          400,
          'INVALID_FRAME_RANGE',
          `插入片段参数无效（时长需 >= ${minDurFrames} 帧），整批修改已原子回滚。`,
          { trackId: getTrackIdKey(track), operationIndex: opIdx }
        )
      }
      let insertAt = op.atFrame
      if (op.mode === 'append') {
        const trackEnd = track.clips.reduce(
          (maxF, c) => Math.max(maxF, getClipFrames(c, fps).endFrame),
          0
        )
        insertAt = Math.max(insertAt, trackEnd)
      } else {
        for (const other of track.clips) {
          const of = getClipFrames(other, fps)
          if (of.endFrame > insertAt) {
            setClipFrames(other, fps, of.startFrame + op.durationFrames, of.durationFrames, of.sourceInFrame)
          }
        }
      }
      const newClipId = `clip_ins_${stableShortHash(`${op.trackId}:${op.mediaAssetId}:${insertAt}:${opIdx}`)}`
      const newClip = {
        entityKind: 'saved_clip',
        clipId: newClipId,
        trackId: getTrackIdKey(track),
        name: op.mediaAssetId.trim(),
        mediaAssetId: op.mediaAssetId.trim(),
        startSec: 0,
        durationSec: 1,
        sourceBatchId: null,
        sourceTakeId: null,
        model: null,
        modelName: null,
        gradePreset: working.activeGradePreset || 'rec709',
        lutIntensity: 0.85
      }
      setClipFrames(newClip, fps, insertAt, op.durationFrames, 0)
      track.clips.push(newClip)
      sortTrackClips(track, fps)
      return null
    }

    case 'close_gaps': {
      const track = resolveTrack(tracks, op.trackId)
      if (!track) {
        return makeTimelineFailure(404, 'TRACK_NOT_FOUND', `未找到轨道 ${op.trackId}，整批修改已回滚。`, {
          trackId: op.trackId,
          operationIndex: opIdx
        })
      }
      if (track.locked) {
        return makeTimelineFailure(
          423,
          'TRACK_LOCKED',
          `目标轨道 ${track.name || track.trackId} 已锁定（L），禁止闭合空隙`,
          { trackId: getTrackIdKey(track), operationIndex: opIdx }
        )
      }
      sortTrackClips(track, fps)
      let cursor = 0
      for (const clip of track.clips) {
        const cf = getClipFrames(clip, fps)
        setClipFrames(clip, fps, cursor, cf.durationFrames, cf.sourceInFrame)
        cursor += cf.durationFrames
      }
      syncTrackClipIds(track)
      return null
    }

    case 'snap_to_beats': {
      const track = resolveTrack(tracks, op.trackId)
      if (!track) {
        return makeTimelineFailure(404, 'TRACK_NOT_FOUND', `未找到轨道 ${op.trackId}，整批修改已回滚。`, {
          trackId: op.trackId,
          operationIndex: opIdx
        })
      }
      if (track.locked) {
        return makeTimelineFailure(
          423,
          'TRACK_LOCKED',
          `目标轨道 ${track.name || track.trackId} 已锁定（L），禁止节拍卡点对齐`,
          { trackId: getTrackIdKey(track), operationIndex: opIdx }
        )
      }
      const targetBeats =
        op.beatKind === 'downbeat'
          ? beatMarkers.filter((b) => b.kind === 'downbeat')
          : beatMarkers
      const beatFrames = targetBeats.map((b) => b.frame)
      if (beatFrames.length === 0) return null
      const filterIds = Array.isArray(op.clipIds) && op.clipIds.length > 0 ? new Set(op.clipIds) : null
      sortTrackClips(track, fps)
      let prevEnd = 0
      for (const clip of track.clips) {
        const cf = getClipFrames(clip, fps)
        if (!filterIds || filterIds.has(getClipIdKey(clip))) {
          let bestBeat = cf.startFrame
          let bestDist = Infinity
          for (const bf of beatFrames) {
            if (bf < prevEnd) continue
            const d = Math.abs(bf - cf.startFrame)
            if (d < bestDist) {
              bestDist = d
              bestBeat = bf
            }
          }
          setClipFrames(clip, fps, Math.max(prevEnd, bestBeat), cf.durationFrames, cf.sourceInFrame)
          prevEnd = Math.max(prevEnd, bestBeat) + cf.durationFrames
        } else {
          prevEnd = Math.max(prevEnd, cf.endFrame)
        }
      }
      sortTrackClips(track, fps)
      return null
    }

    case 'upsert_subtitle_cue': {
      let subTrack = tracks.find((t) => normalizeTrackKind(t.kind, getTrackIdKey(t)) === 'subtitle')
      if (!subTrack) {
        subTrack = {
          id: 'S1',
          trackId: 'S1',
          coreTrackId: 'track-s1',
          name: 'S1 Subtitles',
          kind: toBridgeTrackKind('subtitle'),
          solo: false,
          muted: false,
          locked: false,
          clipIds: [],
          clips: []
        }
        tracks.push(subTrack)
      }
      if (subTrack.locked) {
        return makeTimelineFailure(
          423,
          'TRACK_LOCKED',
          `字幕轨道 ${subTrack.name || subTrack.trackId} 已锁定（L），禁止修改字幕`,
          { trackId: getTrackIdKey(subTrack), operationIndex: opIdx }
        )
      }
      if (
        !isNonNegativeInt(op.startFrame) ||
        !isPositiveInt(op.endFrame) ||
        op.endFrame <= op.startFrame ||
        typeof op.text !== 'string' ||
        !op.text.trim()
      ) {
        return makeTimelineFailure(
          400,
          'INVALID_FRAME_RANGE',
          '字幕起止帧区间无效或文案为空，整批修改已原子回滚。',
          { trackId: getTrackIdKey(subTrack), operationIndex: opIdx }
        )
      }
      const cueId =
        typeof op.cueId === 'string' && op.cueId.trim()
          ? op.cueId.trim()
          : `cue_${stableShortHash(`${op.startFrame}:${op.endFrame}:${op.text}`)}`
      const existingIdx = subTrack.clips.findIndex((c) => getClipIdKey(c) === cueId)
      const cueClip = {
        entityKind: 'saved_clip',
        clipId: cueId,
        trackId: getTrackIdKey(subTrack),
        name: op.text.trim(),
        text: op.text.trim(),
        startSec: 0,
        durationSec: 1,
        sourceBatchId: null,
        sourceTakeId: null,
        model: null,
        modelName: null,
        gradePreset: 'rec709',
        lutIntensity: 1
      }
      setClipFrames(cueClip, fps, op.startFrame, op.endFrame - op.startFrame, 0)
      if (existingIdx >= 0) {
        subTrack.clips.splice(existingIdx, 1, cueClip)
      } else {
        subTrack.clips.push(cueClip)
      }
      sortTrackClips(subTrack, fps)
      return null
    }

    case 'toggle_track': {
      const track = resolveTrack(tracks, op.trackId)
      if (!track) {
        return makeTimelineFailure(404, 'TRACK_NOT_FOUND', `未找到轨道 ${op.trackId}，整批修改已回滚。`, {
          trackId: op.trackId,
          operationIndex: opIdx
        })
      }
      // Bots NEVER edit or unlock a locked track!
      if (track.locked) {
        return makeTimelineFailure(
          423,
          'TRACK_LOCKED',
          `目标轨道 ${track.name || track.trackId} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`,
          { trackId: getTrackIdKey(track), operationIndex: opIdx }
        )
      }
      if (
        (op.flag !== 'solo' && op.flag !== 'mute' && op.flag !== 'locked') ||
        typeof op.value !== 'boolean'
      ) {
        return makeTimelineFailure(400, 'INVALID_REQUEST', '轨道开关参数无效，整批修改已原子回滚。', {
          trackId: getTrackIdKey(track),
          operationIndex: opIdx
        })
      }
      if (op.flag === 'solo') track.solo = op.value
      else if (op.flag === 'mute') track.muted = op.value
      else track.locked = op.value
      return null
    }

    default:
      return makeTimelineFailure(
        400,
        'INVALID_REQUEST',
        `不支持的时间线操作类型 "${op.op}"，整批修改已原子回滚。`,
        { operationIndex: opIdx }
      )
  }
}

/**
 * Atomic multi-op timeline edit proposal (`ovs_propose_timeline_edit` — PRD v1.4 §4.9, TC-29).
 * Enforces `mode: "propose_only"`, `expectedRevision`, `423 TRACK_LOCKED`,
 * `400 INVALID_FRAME_RANGE` all-or-nothing rollback, min 6-frame invariant, cross-track kind guard,
 * and `requiresNeedsMe: true` + `NeedsMeDecisionCard` on `ripple_delete_clip`.
 */
export function proposeTimelineEditState(state, rawInput, options = {}) {
  const startedAt = Date.now()
  if (!rawInput || typeof rawInput !== 'object' || Array.isArray(rawInput)) {
    return makeTimelineFailure(400, 'INVALID_REQUEST', '时间线编辑提案参数无效，请求体必须为对象。')
  }

  // Hard guardrail: forbid ANY non-propose_only direct commit!
  if (rawInput.mode !== 'propose_only') {
    return makeTimelineFailure(
      403,
      'UNAUTHORIZED_APPLY',
      '安全护栏拦截：Bots 仅允许以 mode="propose_only" 提交时间线提案，严禁直接写入主轨。'
    )
  }

  if (
    !Number.isSafeInteger(rawInput.expectedRevision) ||
    rawInput.expectedRevision < 0 ||
    rawInput.expectedRevision >= Number.MAX_SAFE_INTEGER
  ) {
    return makeTimelineFailure(400, 'INVALID_REQUEST', 'expectedRevision 必须为安全非负整数。')
  }

  const currentRev = Number.isSafeInteger(state?.revision) ? state.revision : 1
  if (rawInput.expectedRevision !== currentRev) {
    return makeTimelineFailure(
      409,
      'REVISION_CONFLICT',
      `工程版本已更新（期望修订 v${rawInput.expectedRevision}，当前 v${currentRev}），请先读取最新时间线或交由冲突仲裁模块处理。`,
      {
        currentRevision: currentRev,
        expectedRevision: rawInput.expectedRevision,
        conflictMetadata: {
          domain: 'revision_stale',
          expectedRevision: rawInput.expectedRevision,
          actualRevision: currentRev,
          routingModule: '4.6'
        }
      }
    )
  }

  if (!Array.isArray(rawInput.operations) || rawInput.operations.length === 0) {
    return makeTimelineFailure(400, 'INVALID_REQUEST', 'operations 不能为空数组。')
  }

  const botId =
    typeof rawInput.botId === 'string' && rawInput.botId.trim()
      ? rawInput.botId.trim()
      : 'edit-export-bot'
  const role = STUDIO_BOT_ROLES.includes(rawInput.role) ? rawInput.role : 'edit-export-bot'
  const targetAnchor =
    typeof rawInput.targetAnchor === 'string' && rawInput.targetAnchor.trim()
      ? rawInput.targetAnchor.trim()
      : BOT_ROLE_META[role].defaultAnchor
  const actionBubbleZh =
    typeof rawInput.actionBubbleZh === 'string' && rawInput.actionBubbleZh.trim()
      ? rawInput.actionBubbleZh.trim()
      : '已生成多轨道精剪提案'

  const fps = typeof state?.fps === 'number' && state.fps > 0 ? state.fps : 24
  const minDurFrames = getMinClipDurationFrames(fps)

  // Deep clone for all-or-nothing atomic dry-run simulation (ZERO main-track mutation!)
  const working = deepClone(state)
  const initialInspect = inspectTimelineState(working, { projectPath: rawInput.projectPath })
  const beatMarkers = initialInspect.beatMarkers

  for (let i = 0; i < rawInput.operations.length; i += 1) {
    const failure = applySingleTimelineOp(
      working,
      rawInput.operations[i],
      i,
      fps,
      minDurFrames,
      beatMarkers
    )
    if (failure) {
      return failure
    }
  }

  const overlapCount = countTrackOverlaps(working.tracks, fps)
  if (overlapCount > 0) {
    return makeTimelineFailure(
      400,
      'INVALID_FRAME_RANGE',
      `时间线自检检测到 ${overlapCount} 处片段重叠，整批修改已原子回滚。`
    )
  }

  const simulatedSnapshot = inspectTimelineState(working, {
    projectPath: rawInput.projectPath ?? options.projectPath
  })
  const nowIso = rawInput.nowIso || options.nowIso || new Date().toISOString()
  const proposalHash = stableShortHash(
    `${state.projectId || state.id}:${currentRev}:${botId}:${nowIso}:${JSON.stringify(rawInput.operations)}`
  )
  const proposalId = `tlprop_${proposalHash}`

  const destructiveOps = rawInput.operations.filter((op) => op && op.op === 'ripple_delete_clip')
  const requiresNeedsMe = destructiveOps.length > 0
  const botMeta = BOT_ROLE_META[role]

  let needsMeCard = null
  if (requiresNeedsMe) {
    const deletedNames = destructiveOps.map((op) => {
      const found = findClipAcrossTracks(state.tracks || [], op.clipId)
      return found ? String(found.clip.name || op.clipId) : String(op.clipId)
    })
    needsMeCard = {
      decisionId: `needsme_tl_${proposalHash}`,
      triggerKind: 'destructive_edit_guard',
      pausedNodeId: proposalId,
      contextSummaryZh: `${botMeta.displayNameZh} 请求波纹删除 ${deletedNames.join('、')}（共 ${rawInput.operations.length} 项时间线调整），尚未写入主轨。`,
      questionZh: '是否确认执行本次删除并自动闭合时间线空隙？',
      options: [
        {
          optionId: `opt_apply_${proposalHash}`,
          labelZh: '确认应用并支持 Cmd+Z 撤销',
          recommended: true,
          actionType: 'approve_plan',
          payload: { timelineProposalId: proposalId }
        },
        {
          optionId: `opt_cancel_${proposalHash}`,
          labelZh: '取消，保留当前镜头',
          actionType: 'cancel',
          payload: { timelineProposalId: proposalId }
        }
      ],
      allowFreeformReply: true,
      orcaNativeNeedsYouSync: true,
      createdAtIso: nowIso
    }
  }

  const selfQc = {
    valid: true,
    gapCount: simulatedSnapshot.gapsDetected.length,
    overlapCount: 0,
    outOfBoundsCount: 0
  }

  const proposal = {
    proposalId,
    expectedRevision: rawInput.expectedRevision,
    botId,
    role,
    mode: 'propose_only',
    targetAnchor,
    actionBubbleZh,
    operations: deepClone(rawInput.operations),
    requiresNeedsMe,
    ...(needsMeCard ? { needsMeDecisionId: needsMeCard.decisionId } : {}),
    appliedToMainTrack: false,
    selfQc,
    createdAtIso: nowIso
  }

  const botPresenceEntry = {
    botId,
    role,
    displayNameZh: botMeta.displayNameZh,
    colorHex: botMeta.colorHex,
    status: 'waiting_approval',
    targetAnchor,
    actionBubbleZh,
    progressPct: 100,
    updatedAtIso: nowIso,
    ttlMs: 10000
  }

  const botActionEvent = {
    id: `act_tl_${proposalHash}`,
    botId,
    role,
    targetAnchor,
    summaryZh: actionBubbleZh,
    timestampIso: nowIso,
    proposalId
  }

  // Record proposal, 4-color presence & NeedsMe card WITHOUT mutating committed tracks or revision!
  const nextState = deepClone(state)
  nextState.botPresence = [
    ...(Array.isArray(nextState.botPresence) ? nextState.botPresence : []).filter(
      (b) => b.botId !== botId
    ),
    botPresenceEntry
  ]
  nextState.botActions = [
    ...(Array.isArray(nextState.botActions) ? nextState.botActions : []),
    botActionEvent
  ].slice(-50)
  nextState.pendingTimelineProposals = [
    ...(Array.isArray(nextState.pendingTimelineProposals)
      ? nextState.pendingTimelineProposals
      : []
    ).filter((p) => p.proposalId !== proposalId),
    proposal
  ]
  if (needsMeCard) {
    nextState.pendingNeedsMeCards = [
      ...(Array.isArray(nextState.pendingNeedsMeCards) ? nextState.pendingNeedsMeCards : []).filter(
        (c) => c.decisionId !== needsMeCard.decisionId
      ),
      needsMeCard
    ]
  }

  return {
    ok: true,
    statusCode: 200,
    committed: false,
    appliedToMainTrack: false,
    proposal,
    requiresNeedsMe,
    needsMeCard,
    simulatedSnapshot,
    selfQc,
    botPresenceEntry,
    botActionEvent,
    state: nextState,
    elapsedMs: Date.now() - startedAt
  }
}

// ============================================================================
// 2. Dual-Carrier Collaboration Room Routing, Posting & Needs Me Sync (PRD §4.8)
// ============================================================================

export function parseFileReferencePaths(content) {
  const results = []
  const regex = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g
  let match
  while ((match = regex.exec(String(content || ''))) !== null) {
    const p = (match[1] ?? match[2] ?? '').trim()
    if (p.length > 0 && !results.includes(p)) {
      results.push(p)
    }
  }
  return results
}

export function parseLeadingSlashCommand(content) {
  const match = /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(String(content || ''))
  return match?.[1]?.toLowerCase()
}

export function extractRawMentionHandles(content) {
  const stripped = String(content || '').replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, ' ')
  const handles = []
  const regex = /(?:^|[\s,，;；(（])@([A-Za-z0-9_\u4e00-\u9fff][A-Za-z0-9._\-\u4e00-\u9fff]*)/g
  let match
  while ((match = regex.exec(stripped)) !== null) {
    const handle = match[1]?.trim()
    if (handle && !handles.includes(handle)) {
      handles.push(handle)
    }
  }
  return handles
}

function matchBotByHandle(handle, bots) {
  const norm = String(handle || '').trim().toLowerCase()
  if (!norm) return null
  return (
    bots.find(
      (b) =>
        String(b.botId || '').toLowerCase() === norm ||
        String(b.displayName || '').replace(/\s+/g, '').toLowerCase() === norm
    ) || null
  )
}

export function routeRoomMessageState(roomState, discoveredBots, input) {
  const content = typeof input?.content === 'string' ? input.content : ''
  const trimmed = content.trim()
  const attachments = Array.isArray(input?.attachments) ? input.attachments : []
  const extractedFilePaths = parseFileReferencePaths(trimmed)
  const slashCommand = parseLeadingSlashCommand(trimmed)

  if (trimmed.length === 0 && attachments.length === 0) {
    return {
      ok: false,
      statusCode: 400,
      code: 'EMPTY_MESSAGE',
      messageZh: '请输入消息内容或添加至少一个附件后再发送。',
      defaultResponderBotId: roomState.defaultResponderBotId ?? null
    }
  }

  const effectiveBots =
    roomState.roomMode === 'local_builtin_studio' && (!discoveredBots || discoveredBots.length === 0)
      ? createBuiltinLocalPerspectiveBots(roomState.defaultResponderBotId)
      : discoveredBots

  const rawMentions =
    Array.isArray(input?.explicitMentions) && input.explicitMentions.length > 0
      ? Array.from(
          new Set(
            input.explicitMentions
              .map((m) => String(m).replace(/^@/, '').trim())
              .filter(Boolean)
          )
        )
      : extractRawMentionHandles(trimmed)

  if (rawMentions.length > 0) {
    const resolvedIds = []
    const invalidHandles = []
    const unboundBotIds = []
    const pausedBotIds = []

    for (const handle of rawMentions) {
      const matched = matchBotByHandle(handle, effectiveBots)
      if (!matched) {
        invalidHandles.push(handle)
        continue
      }
      if (roomState.roomMode === 'orca_linked_group') {
        if (
          matched.origin !== 'orca_real_bot' ||
          matched.linkState !== 'linked_ready' ||
          !matched.signals?.hasVideoStudioMcp
        ) {
          unboundBotIds.push(matched.botId)
          continue
        }
        if (matched.paused) {
          pausedBotIds.push(matched.botId)
          continue
        }
      } else if (matched.paused) {
        pausedBotIds.push(matched.botId)
        continue
      }
      if (!resolvedIds.includes(matched.botId)) {
        resolvedIds.push(matched.botId)
      }
    }

    if (invalidHandles.length > 0) {
      return {
        ok: false,
        statusCode: 400,
        code: 'INVALID_MENTION_HANDLE',
        invalidHandles,
        defaultResponderBotId: roomState.defaultResponderBotId ?? null,
        messageZh: `未找到 @${invalidHandles.join('、@')} 对应的成员，请从成员列表中点选有效对象。`
      }
    }
    if (unboundBotIds.length > 0) {
      return {
        ok: false,
        statusCode: 409,
        code: 'MENTIONED_BOT_UNBOUND',
        unboundBotIds,
        defaultResponderBotId: roomState.defaultResponderBotId ?? null,
        messageZh: `被点名成员（${unboundBotIds.join('、')}）尚未绑定本工程或缺少 video-studio MCP，请先授权绑定后再 @ 派单。`
      }
    }
    if (pausedBotIds.length > 0) {
      return {
        ok: false,
        statusCode: 409,
        code: 'MENTIONED_BOT_PAUSED',
        pausedBotIds,
        defaultResponderBotId: roomState.defaultResponderBotId ?? null,
        messageZh: `被点名成员（${pausedBotIds.join('、')}）当前处于暂停状态，请先恢复或改 @ 其他在线成员。`
      }
    }

    return {
      ok: true,
      statusCode: 200,
      roomMode: roomState.roomMode,
      mentions: resolvedIds,
      routedToBotIds: resolvedIds,
      defaultResponderBotId: roomState.defaultResponderBotId ?? null,
      routingKind: 'explicit_mention',
      isOfflineBuiltin: roomState.roomMode === 'local_builtin_studio',
      ...(slashCommand ? { slashCommand } : {}),
      extractedFilePaths
    }
  }

  // No explicit @mentions: route to defaultResponderBotId
  if (roomState.roomMode === 'orca_linked_group') {
    const leadId = roomState.defaultResponderBotId
    if (!leadId) {
      return {
        ok: false,
        statusCode: 409,
        code: 'DEFAULT_LEAD_UNAVAILABLE',
        defaultResponderBotId: null,
        messageZh: '当前未指定默认负责人，消息未发送。请先设定默认负责人或使用 @成员 点名派单。'
      }
    }
    const lead = effectiveBots.find((b) => b.botId === leadId)
    if (!lead) {
      return {
        ok: false,
        statusCode: 409,
        code: 'DEFAULT_LEAD_UNAVAILABLE',
        defaultResponderBotId: leadId,
        messageZh: '原默认负责人已从当前工程移除，消息未发送。请重新指派新的默认负责人或使用 @成员 派单。'
      }
    }
    if (lead.paused) {
      return {
        ok: false,
        statusCode: 409,
        code: 'DEFAULT_LEAD_UNAVAILABLE',
        defaultResponderBotId: leadId,
        messageZh: `默认负责人「${lead.displayName}」当前已暂停，无法自动接单。请恢复该成员、改选其他默认负责人，或直接 @在线成员 派单。`
      }
    }
    if (
      lead.origin !== 'orca_real_bot' ||
      lead.linkState !== 'linked_ready' ||
      !lead.signals?.hasVideoStudioMcp
    ) {
      return {
        ok: false,
        statusCode: 409,
        code: 'DEFAULT_LEAD_UNAVAILABLE',
        defaultResponderBotId: leadId,
        messageZh: `默认负责人「${lead.displayName}」缺少 video-studio MCP 连接，请先完成授权绑定后再发送。`
      }
    }
    return {
      ok: true,
      statusCode: 200,
      roomMode: 'orca_linked_group',
      mentions: [],
      routedToBotIds: [lead.botId],
      defaultResponderBotId: lead.botId,
      routingKind: 'default_lead',
      isOfflineBuiltin: false,
      ...(slashCommand ? { slashCommand } : {}),
      extractedFilePaths
    }
  }

  const builtinBots =
    effectiveBots.filter((b) => b.origin === 'builtin_local_perspective').length > 0
      ? effectiveBots.filter((b) => b.origin === 'builtin_local_perspective')
      : createBuiltinLocalPerspectiveBots(roomState.defaultResponderBotId)
  const chosenBuiltin =
    builtinBots.find((b) => b.botId === roomState.defaultResponderBotId) ?? builtinBots[0]

  return {
    ok: true,
    statusCode: 200,
    roomMode: 'local_builtin_studio',
    mentions: [],
    routedToBotIds: [chosenBuiltin.botId],
    defaultResponderBotId: chosenBuiltin.botId,
    routingKind: 'offline_builtin',
    isOfflineBuiltin: true,
    ...(slashCommand ? { slashCommand } : {}),
    extractedFilePaths
  }
}

export function sendRoomMessageState(state, discoveredBots, input) {
  const existingRoom = state?.collaborationRoom
  const effectiveBots =
    Array.isArray(discoveredBots) && discoveredBots.length > 0
      ? discoveredBots
      : createBuiltinLocalPerspectiveBots(
          existingRoom?.defaultResponderBotId ?? state?.defaultResponderBotId
        )

  const currentRoom =
    existingRoom && typeof existingRoom === 'object'
      ? {
          roomMode: existingRoom.roomMode || 'local_builtin_studio',
          defaultResponderBotId:
            existingRoom.defaultResponderBotId !== undefined
              ? existingRoom.defaultResponderBotId
              : (state?.defaultResponderBotId ?? null),
          linkedBotIds: Array.isArray(existingRoom.linkedBotIds) ? existingRoom.linkedBotIds : [],
          messages: Array.isArray(existingRoom.messages) ? existingRoom.messages : []
        }
      : createDefaultCollaborationRoomState(effectiveBots, [], state?.defaultResponderBotId ?? null)

  const routing = routeRoomMessageState(currentRoom, effectiveBots, input)
  if (!routing.ok) {
    return {
      ok: false,
      statusCode: routing.statusCode,
      code: routing.code,
      messageZh: routing.messageZh,
      routing
    }
  }

  const createdAtIso = input?.createdAtIso || new Date().toISOString()
  const senderId =
    typeof input?.senderId === 'string' && input.senderId.trim()
      ? input.senderId.trim()
      : 'creator-local'
  const senderName =
    typeof input?.senderName === 'string' && input.senderName.trim()
      ? input.senderName.trim()
      : '创作者'
  const sourceCarrier =
    input?.sourceCarrier === 'desktop-standalone' ? 'desktop-standalone' : 'orca-plugin'

  const msgHash = stableShortHash(
    `${state.projectId || state.id}:${senderId}:${input.content}:${createdAtIso}:${currentRoom.messages.length}`
  )
  const message = {
    messageId: `msg_${msgHash}`,
    senderType: 'user',
    senderId,
    senderName,
    content: String(input.content || '').trim() || '（已附加素材文件）',
    ...(Array.isArray(input?.attachments) && input.attachments.length > 0
      ? { attachments: input.attachments }
      : {}),
    ...(routing.slashCommand ? { slashCommand: routing.slashCommand } : {}),
    mentions: [...routing.mentions],
    routedToBotIds: [...routing.routedToBotIds],
    sourceCarrier,
    createdAtIso
  }

  const nextRoom = {
    ...currentRoom,
    defaultResponderBotId: currentRoom.defaultResponderBotId,
    messages: [...currentRoom.messages, message]
  }

  const nextState = deepClone(state)
  nextState.collaborationRoom = nextRoom
  nextState.defaultResponderBotId = nextRoom.defaultResponderBotId
  nextState.linkedBotIds = nextRoom.linkedBotIds

  return {
    ok: true,
    statusCode: 200,
    routing,
    message,
    roomState: nextRoom,
    state: nextState
  }
}

export function postRoomMessageState(state, input) {
  if (!input || typeof input !== 'object') {
    return {
      ok: false,
      statusCode: 400,
      code: 'INVALID_REQUEST',
      messageZh: '消息参数无效。'
    }
  }
  const senderId = typeof input.senderId === 'string' ? input.senderId.trim() : ''
  const senderName = typeof input.senderName === 'string' ? input.senderName.trim() : ''
  const content = typeof input.content === 'string' ? input.content.trim() : ''
  if (!senderId || !senderName || !content) {
    return {
      ok: false,
      statusCode: 400,
      code: 'INVALID_REQUEST',
      messageZh: 'senderId、senderName 与 content 均不能为空。'
    }
  }

  const senderType =
    input.senderType === 'user' || input.senderType === 'system' ? input.senderType : 'bot'
  const sourceCarrier =
    input.sourceCarrier === 'desktop-standalone' ? 'desktop-standalone' : 'orca-plugin'
  const currentRoom =
    state?.collaborationRoom && typeof state.collaborationRoom === 'object'
      ? state.collaborationRoom
      : createDefaultCollaborationRoomState([], [], state?.defaultResponderBotId ?? null)
  const existingMessages = Array.isArray(currentRoom.messages) ? currentRoom.messages : []
  const createdAtIso = input.createdAtIso || new Date().toISOString()
  const messageId =
    typeof input.messageId === 'string' && input.messageId.trim()
      ? input.messageId.trim()
      : `msg_${stableShortHash(`${state.projectId || state.id}:${senderId}:${content}:${createdAtIso}:${existingMessages.length}`)}`

  const message = {
    messageId,
    senderType,
    senderId,
    senderName,
    content,
    ...(Array.isArray(input.attachments) && input.attachments.length > 0
      ? { attachments: input.attachments }
      : {}),
    mentions: Array.isArray(input.mentions) ? input.mentions : [],
    routedToBotIds: Array.isArray(input.routedToBotIds) ? input.routedToBotIds : [],
    sourceCarrier,
    ...(input.turnTrace && typeof input.turnTrace === 'object' ? { turnTrace: input.turnTrace } : {}),
    ...(typeof input.linkedProposalId === 'string' && input.linkedProposalId.trim()
      ? { linkedProposalId: input.linkedProposalId.trim() }
      : {}),
    ...(typeof input.linkedDecisionId === 'string' && input.linkedDecisionId.trim()
      ? { linkedDecisionId: input.linkedDecisionId.trim() }
      : {}),
    createdAtIso
  }

  const nextRoom = {
    ...currentRoom,
    messages: [...existingMessages, message]
  }
  const nextState = deepClone(state)
  nextState.collaborationRoom = nextRoom

  return {
    ok: true,
    statusCode: 200,
    message,
    roomState: nextRoom,
    state: nextState
  }
}

export function buildActiveSessionPointerFromState(state, options = {}) {
  const linkedStudioBots = Array.from(
    new Set(
      options.linkedStudioBots ??
        state?.collaborationRoom?.linkedBotIds ??
        state?.linkedBotIds ??
        state?.orcaConnection?.connectedBotNames ??
        []
    )
  )
  const defaultResponderBotId =
    options.defaultResponderBotId !== undefined
      ? options.defaultResponderBotId
      : (state?.collaborationRoom?.defaultResponderBotId ??
          state?.defaultResponderBotId ??
          linkedStudioBots[0] ??
          null)
  const pendingNeedsMeIds = Array.from(
    new Set(
      options.pendingNeedsMeIds ??
        (Array.isArray(state?.pendingNeedsMeCards) ? state.pendingNeedsMeCards : [])
          .map((c) => c?.decisionId)
          .filter((id) => typeof id === 'string' && id.length > 0)
    )
  )
  const permissionMode = EXECUTION_PERMISSION_MODES.includes(
    options.permissionMode ?? state?.permissionMode
  )
    ? (options.permissionMode ?? state.permissionMode)
    : 'ask_before_generating'
  const carrier = options.carrier === 'desktop_app' ? 'desktop_app' : 'orca_custom_editor'

  return {
    schemaVersion: 1,
    activeProjectPath:
      options.activeProjectPath !== undefined
        ? options.activeProjectPath
        : (state?.activeProjectPath ?? state?.orcaConnection?.boundProjectPath ?? null),
    activeProjectRevision: Number.isSafeInteger(state?.revision) ? state.revision : 1,
    carrier,
    defaultResponderBotId,
    linkedStudioBots,
    permissionMode,
    pendingNeedsMeIds,
    updatedAtIso: options.nowIso || new Date().toISOString()
  }
}

export function syncNeedsMeState(state, input = {}) {
  const nowIso = input.nowIso || new Date().toISOString()
  let nextCards = Array.isArray(state?.pendingNeedsMeCards)
    ? deepClone(state.pendingNeedsMeCards)
    : []

  if (typeof input.dismissDecisionId === 'string' && input.dismissDecisionId.trim()) {
    const dismissId = input.dismissDecisionId.trim()
    nextCards = nextCards.filter((c) => c.decisionId !== dismissId)
  }

  if (input.card && typeof input.card === 'object') {
    const c = input.card
    if (
      typeof c.decisionId !== 'string' ||
      !c.decisionId.trim() ||
      typeof c.questionZh !== 'string' ||
      !c.questionZh.trim()
    ) {
      return {
        ok: false,
        statusCode: 400,
        code: 'INVALID_REQUEST',
        messageZh: 'NeedsMeDecisionCard 必须包含有效的 decisionId 和 questionZh。'
      }
    }
    const normalizedCard = {
      decisionId: c.decisionId.trim(),
      triggerKind:
        typeof c.triggerKind === 'string' && c.triggerKind.trim()
          ? c.triggerKind.trim()
          : 'destructive_edit_guard',
      pausedNodeId:
        typeof c.pausedNodeId === 'string' && c.pausedNodeId.trim()
          ? c.pausedNodeId.trim()
          : c.decisionId.trim(),
      contextSummaryZh:
        typeof c.contextSummaryZh === 'string' && c.contextSummaryZh.trim()
          ? c.contextSummaryZh.trim()
          : c.questionZh.trim(),
      questionZh: c.questionZh.trim(),
      options: Array.isArray(c.options) && c.options.length > 0
        ? c.options
        : [
            { optionId: 'opt_confirm', labelZh: '确认执行', recommended: true, actionType: 'approve_plan' },
            { optionId: 'opt_cancel', labelZh: '取消', actionType: 'cancel' }
          ],
      allowFreeformReply: c.allowFreeformReply !== false,
      orcaNativeNeedsYouSync: c.orcaNativeNeedsYouSync !== false,
      createdAtIso: typeof c.createdAtIso === 'string' && c.createdAtIso ? c.createdAtIso : nowIso
    }
    nextCards = [...nextCards.filter((item) => item.decisionId !== normalizedCard.decisionId), normalizedCard]
  }

  const nextState = deepClone(state)
  nextState.pendingNeedsMeCards = nextCards

  const sessionPointer = buildActiveSessionPointerFromState(nextState, {
    activeProjectPath: input.activeProjectPath,
    carrier: input.carrier,
    nowIso
  })

  return {
    ok: true,
    statusCode: 200,
    pendingNeedsMeCards: nextCards,
    pendingNeedsMeIds: nextCards.map((c) => c.decisionId),
    orcaNativeNeedsYouSync: nextCards.every((c) => c.orcaNativeNeedsYouSync !== false),
    sessionPointer,
    state: nextState
  }
}

// ============================================================================
// 3. Shot-Semantic Model Router (`ovs_select_shot_model` — PRD v1.4 §4.10)
// ============================================================================

const MOTION_GRAPHIC_CLASSES = new Set([
  'title_typography',
  'infographic_motion',
  'brand_endcard'
])

const BRAND_ENDCARD_PATTERNS = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
]

const INFOGRAPHIC_MOTION_PATTERNS = [
  /infographic/i,
  /data\s*(?:viz|motion|chart|bar|graph|counter)/i,
  /kpi/i,
  /hud\b/i,
  /callout/i,
  /spec\s*(?:sheet|card|comparison|table)/i,
  /信息图/,
  /数据动效/,
  /数据图表/,
  /参数卡片/,
  /动态遮罩/,
  /转场包装/,
  /包装动效/,
  /图表动画/
]

const TITLE_TYPOGRAPHY_PATTERNS = [
  /title\s*(?:card|sequence|intro|opener|slate)/i,
  /kinetic\s*typography/i,
  /typography/i,
  /lower\s*third/i,
  /subtitle\s*animation/i,
  /caption\s*card/i,
  /headline\s*card/i,
  /标题/,
  /字卡/,
  /动态文字/,
  /片头字幕/,
  /花字/,
  /人名条/
]

const STILL_REFERENCE_PATTERNS = [
  /keyframe/i,
  /still\s*(?:frame|image|reference|photo|poster)/i,
  /storyboard\s*frame/i,
  /product\s*(?:still|photo|poster|packshot)/i,
  /静帧/,
  /参考图/,
  /分镜静帧/,
  /海报图/,
  /商品静图/
]

export function classifyShotSemanticClass(input = {}) {
  if (input.shotSemanticClass && SHOT_SEMANTIC_CLASSES.includes(input.shotSemanticClass)) {
    return input.shotSemanticClass
  }
  const text = `${input.shotTitle || ''} ${input.prompt || ''}`.trim()
  if (!text) return 'live_video_hero'
  if (BRAND_ENDCARD_PATTERNS.some((re) => re.test(text))) return 'brand_endcard'
  if (INFOGRAPHIC_MOTION_PATTERNS.some((re) => re.test(text))) return 'infographic_motion'
  if (TITLE_TYPOGRAPHY_PATTERNS.some((re) => re.test(text))) return 'title_typography'
  if (STILL_REFERENCE_PATTERNS.some((re) => re.test(text))) return 'still_reference'
  return 'live_video_hero'
}

function formatSemanticClassZh(semanticClass) {
  switch (semanticClass) {
    case 'title_typography':
      return '标题字卡 / 动态文字'
    case 'infographic_motion':
      return '数据图表 / 信息动效'
    case 'brand_endcard':
      return '品牌落版 / Logo 定版'
    case 'still_reference':
      return '写实静帧参考'
    default:
      return '实拍感商业主镜视频'
  }
}

function inferPreferredTags(semanticClass, text, explicitTags) {
  if (Array.isArray(explicitTags) && explicitTags.length > 0) return explicitTags
  const tags = []
  if (/product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(text)) {
    tags.push('product_sku')
  }
  if (/photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(text)) {
    tags.push('photoreal')
  }
  if (/draft|quick|fast|草图|快剪|预览/i.test(text)) {
    tags.push('fast_draft')
  }
  if (semanticClass === 'live_video_hero') tags.push('cinematic_motion')
  else if (semanticClass === 'still_reference') tags.push('photoreal')
  return tags
}

function scoreModelEntry(entry, preferredTags, requiresI2v) {
  let score = 0
  const strengthTags = Array.isArray(entry.strengthTags) ? entry.strengthTags : []
  for (const tag of preferredTags) {
    if (strengthTags.includes(tag)) score += 20
  }
  if (requiresI2v && entry.supportsImageToVideo) score += 15
  score -= Math.min(10, (Number(entry.typicalLatencySec) || 20) / 10)
  if (typeof entry.estimatedUnitCostUsd === 'number') {
    score -= Math.min(5, entry.estimatedUnitCostUsd * 2)
  }
  return score
}

/**
 * Deterministic Shot-Semantic Model Router (`ovs_select_shot_model`, PRD v1.4 §4.10).
 * - `$0.00` `local_motion_graphic_ae` priority for title/infographic/endcard shots.
 * - Strictly filters inside user's `modelPool.enabledModelIds` allowlist for fal models.
 */
export function selectModelForShotState(rawInput = {}) {
  const shotId =
    typeof rawInput.shotId === 'string' && rawInput.shotId.trim()
      ? rawInput.shotId.trim()
      : 'shot_01'
  const shotTitle = typeof rawInput.shotTitle === 'string' ? rawInput.shotTitle : ''
  const prompt = typeof rawInput.prompt === 'string' ? rawInput.prompt : ''
  const modelPool = {
    ...DEFAULT_MODEL_POOL_CONFIG,
    ...(rawInput.modelPool && typeof rawInput.modelPool === 'object' ? rawInput.modelPool : {})
  }
  const hasConfiguredFalKey = rawInput.hasConfiguredFalKey !== false
  const offlineMode = rawInput.offlineMode === true
  const explicitForceExternalAi = rawInput.explicitForceExternalAi === true
  const remainingBudgetUsd =
    typeof rawInput.remainingBudgetUsd === 'number' && Number.isFinite(rawInput.remainingBudgetUsd)
      ? Math.max(0, rawInput.remainingBudgetUsd)
      : undefined

  const semanticClass = classifyShotSemanticClass({
    shotTitle,
    prompt,
    shotSemanticClass: rawInput.shotSemanticClass
  })

  if (
    MOTION_GRAPHIC_CLASSES.has(semanticClass) &&
    modelPool.preferMotionGraphicForGraphics !== false &&
    !explicitForceExternalAi
  ) {
    return {
      ok: true,
      shotId,
      shotSemanticClass: semanticClass,
      chosenChannel: 'local_motion_graphic_ae',
      selectedModelIds: [],
      estimatedCostUsd: 0.0,
      rationaleZh: `识别为「${formatSemanticClassZh(semanticClass)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    }
  }

  if (offlineMode) {
    return {
      ok: true,
      shotId,
      shotSemanticClass: semanticClass,
      chosenChannel: 'local_motion_graphic_ae',
      selectedModelIds: [],
      estimatedCostUsd: 0.0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${formatSemanticClassZh(semanticClass)}」画面。`
    }
  }

  if (!hasConfiguredFalKey) {
    return {
      ok: true,
      shotId,
      shotSemanticClass: semanticClass,
      chosenChannel: 'local_motion_graphic_ae',
      selectedModelIds: [],
      estimatedCostUsd: 0.0,
      rationaleZh: '尚未配置加密 fal API 密钥，已自动降级至本地动效 / AE 引擎（$0.00）。'
    }
  }

  const enabledList = Array.isArray(modelPool.enabledModelIds) ? modelPool.enabledModelIds : []
  const enabledSet = new Set(enabledList)
  if (enabledSet.size === 0) {
    return {
      ok: true,
      shotId,
      shotSemanticClass: semanticClass,
      chosenChannel: 'local_motion_graphic_ae',
      selectedModelIds: [],
      estimatedCostUsd: 0.0,
      rationaleZh: '当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。'
    }
  }

  const baseCatalog = Array.isArray(rawInput.catalog) ? rawInput.catalog : DEFAULT_FAL_MODEL_CATALOG
  const customEndpoints = Array.isArray(modelPool.customFalEndpoints)
    ? modelPool.customFalEndpoints
    : []
  const mergedMap = new Map()
  for (const item of baseCatalog) {
    if (item && typeof item.modelId === 'string') mergedMap.set(item.modelId, item)
  }
  for (const item of customEndpoints) {
    if (item && typeof item.modelId === 'string') {
      mergedMap.set(item.modelId, {
        displayName: item.displayName || item.modelId,
        modality: item.modality === 'image' ? 'image' : 'video',
        supportsImageToVideo: Boolean(item.supportsImageToVideo),
        strengthTags: Array.isArray(item.strengthTags) ? item.strengthTags : ['cinematic_motion'],
        estimatedUnitCostUsd:
          typeof item.estimatedUnitCostUsd === 'number' ? item.estimatedUnitCostUsd : 0.25,
        typicalLatencySec: typeof item.typicalLatencySec === 'number' ? item.typicalLatencySec : 20,
        ...item
      })
    }
  }

  const targetModality = semanticClass === 'still_reference' ? 'image' : 'video'
  const requiresI2v = Boolean(rawInput.requiresImageToVideo)

  let matching = Array.from(mergedMap.values()).filter(
    (entry) => enabledSet.has(entry.modelId) && entry.modality === targetModality
  )
  if (requiresI2v) {
    const i2vOnly = matching.filter((entry) => entry.supportsImageToVideo)
    if (i2vOnly.length > 0) matching = i2vOnly
  }

  if (matching.length === 0) {
    return {
      ok: true,
      shotId,
      shotSemanticClass: semanticClass,
      chosenChannel: 'local_motion_graphic_ae',
      selectedModelIds: [],
      estimatedCostUsd: 0.0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${targetModality === 'image' ? '图像' : '视频'}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    }
  }

  if (remainingBudgetUsd !== undefined) {
    const affordable = matching.filter(
      (entry) =>
        entry.estimatedUnitCostUsd === null ||
        entry.estimatedUnitCostUsd === undefined ||
        entry.estimatedUnitCostUsd <= remainingBudgetUsd + 1e-12
    )
    if (affordable.length === 0) {
      return {
        ok: true,
        shotId,
        shotSemanticClass: semanticClass,
        chosenChannel: 'local_motion_graphic_ae',
        selectedModelIds: [],
        estimatedCostUsd: 0.0,
        rationaleZh: `当前剩余额度（$${remainingBudgetUsd.toFixed(2)}）不足以调用已勾选的外部 fal 模型，已自动降级为本地动效 / AE 引擎（$0.00）。`
      }
    }
    matching = affordable
  }

  const preferredTags = inferPreferredTags(
    semanticClass,
    `${shotTitle} ${prompt}`,
    rawInput.preferredStrengthTags
  )
  const ranked = [...matching].sort((a, b) => {
    const diff =
      scoreModelEntry(b, preferredTags, requiresI2v) -
      scoreModelEntry(a, preferredTags, requiresI2v)
    if (diff !== 0) return diff
    return String(a.modelId).localeCompare(String(b.modelId))
  })

  const requestedMode = rawInput.dispatchMode || modelPool.defaultDispatchMode || 'single_model'
  const maxCompare = Math.min(3, Math.max(1, Number(modelPool.maxConcurrentCompareModels) || 2))

  let selectedEntries
  if (requestedMode === 'multi_model' && ranked.length >= 2 && maxCompare >= 2) {
    selectedEntries = []
    let runningCost = 0
    for (const cand of ranked) {
      if (selectedEntries.length >= maxCompare) break
      const unitCost = typeof cand.estimatedUnitCostUsd === 'number' ? cand.estimatedUnitCostUsd : 0
      if (
        remainingBudgetUsd !== undefined &&
        selectedEntries.length >= 1 &&
        runningCost + unitCost > remainingBudgetUsd + 1e-12
      ) {
        continue
      }
      selectedEntries.push(cand)
      runningCost += unitCost
    }
  } else {
    selectedEntries = [ranked[0]]
  }

  const estimatedCostUsd = Number(
    selectedEntries
      .reduce(
        (acc, item) =>
          acc + (typeof item.estimatedUnitCostUsd === 'number' ? item.estimatedUnitCostUsd : 0),
        0
      )
      .toFixed(6)
  )
  const chosenChannel =
    selectedEntries.length >= 2 ? 'fal_multi_model_compare' : 'fal_single'
  const modelNamesZh = selectedEntries.map((m) => m.displayName || m.modelId).join('、')

  return {
    ok: true,
    shotId,
    shotSemanticClass: semanticClass,
    chosenChannel,
    selectedModelIds: selectedEntries.map((m) => m.modelId),
    estimatedCostUsd,
    rationaleZh:
      chosenChannel === 'fal_multi_model_compare'
        ? `识别为「${formatSemanticClassZh(semanticClass)}」，从用户已勾选模型池中并发选择 ${selectedEntries.length} 路模型对比（${modelNamesZh}），合计预估 $${estimatedCostUsd.toFixed(2)}。`
        : `识别为「${formatSemanticClassZh(semanticClass)}」，从用户已勾选模型池中按需选用「${modelNamesZh}」，预估 $${estimatedCostUsd.toFixed(2)}。`
  }
}
