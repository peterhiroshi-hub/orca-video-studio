// Shared by Node project-file writeback and the isolated editor. No host APIs.
export function appendRenderedClipToBridgeTracks(state, proposal) {
  const isCandidate = proposal.trackId === 'T1'
  let track = state.tracks.find((entry) => (entry.trackId ?? entry.id) === proposal.trackId)
  if (!track) {
    if (!isCandidate) return null
    track = {
      id: 'T1', trackId: 'T1', coreTrackId: 'trk_takes', name: 'T1 Take Candidates',
      kind: 'Video', clipIds: [], clips: []
    }
  }
  if (track.locked || (track.lockedBy && track.lockedBy !== proposal.botId) ||
      state.tracks.some((entry) => entry.clips.some((item) => item.clipId === proposal.clipId))) return null
  const clip = {
    entityKind: isCandidate ? 'candidate_take' : 'saved_clip',
    clipId: proposal.clipId, trackId: proposal.trackId, name: proposal.label,
    startSec: track.clips.reduce((end, item) => Math.max(end, item.startSec + item.durationSec), 0),
    durationSec: proposal.metadata.durationSeconds,
    sourceBatchId: null, sourceTakeId: null, model: null, modelName: null,
    gradePreset: state.activeGradePreset || 'rec709', lutIntensity: 0.85,
    mediaRef: { ...proposal.mediaRef }, metadata: { ...proposal.metadata }
  }
  const updated = { ...track, clips: [...track.clips, clip], clipIds: [...track.clips.map((item) => item.clipId), clip.clipId] }
  const tracks = state.tracks.includes(track)
    ? state.tracks.map((entry) => entry === track ? updated : entry)
    : [...state.tracks, updated]
  return { tracks, clip, track: updated }
}

export function appendRenderedClipToCoreTracks(project, proposal) {
  if (proposal.trackId !== 'V1' && proposal.trackId !== 'T1') return null
  const isCandidate = proposal.trackId === 'T1'
  const kind = isCandidate ? 'take-candidates' : 'video'
  const target = project.tracks.find((track) => track.kind === kind)
  const lockedBy = target?.metadata?.lockedBy
  if ((!target && !isCandidate) || target?.locked || (lockedBy && lockedBy !== proposal.botId) || project.tracks.some((track) =>
    track.clips.some((clip) => clip.id === proposal.clipId))) return null

  const duration = proposal.metadata?.durationSeconds
  if (!Number.isFinite(duration) || duration <= 0 || !proposal.mediaRef?.uri) return null
  const fps = project.settings.fps
  const track = target ?? {
    id: `trk_takes_${proposal.proposalId}`,
    name: 'T1 Take Candidates',
    kind, muted: false, solo: false, locked: false, markers: [], clips: []
  }
  const seconds = (time) => time.value / time.rate
  const end = track.clips.reduce((latest, clip) => Math.max(latest,
    seconds(clip.timelineStart) + seconds(clip.sourceRange.duration)), 0)
  const clip = buildRenderedCoreClip(proposal, fps, end)
  const updated = { ...track, clips: [...track.clips, clip] }
  return target ? project.tracks.map((entry) => entry === target ? updated : entry) : [...project.tracks, updated]
}

export function buildRenderedCoreClip(proposal, fps, startSec) {
  const isCandidate = proposal.trackId === 'T1'
  const mediaRef = { ...proposal.mediaRef }
  const metadata = { ...proposal.metadata }
  return {
    id: proposal.clipId,
    name: proposal.label,
    sourceRange: {
      startTime: { value: 0, rate: fps },
      duration: { value: Math.max(1, Math.round(metadata.durationSeconds * fps)), rate: fps }
    },
    timelineStart: { value: Math.round(startSec * fps), rate: fps },
    activeTakeId: null,
    takes: isCandidate ? [{
      id: `take_${proposal.clipId}`, clipId: proposal.clipId, providerId: 'mock',
      label: proposal.label, status: 'candidate', mediaRef: { ...mediaRef, metadata },
      createdAt: proposal.createdAtIso
    }] : [],
    mediaRef, metadata, nodeGraphId: null, markers: [], subtitleCues: [], beatMarkers: [], enabled: true
  }
}
