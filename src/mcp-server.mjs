#!/usr/bin/env node
// Zero-dependency stdio MCP server for Orca Video Studio (`ovs.bridge.v1`).
// Speaks JSON-RPC 2.0 over newline-delimited stdio; persists deterministic state atomically
// to `OVS_STATE_FILE` (default `./.ovs/studio-state.json`).

import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline'

const OVS_BRIDGE_SCHEMA_VERSION = 'ovs.bridge.v1'
const DEFAULT_WORKBENCH_URL = 'http://127.0.0.1:4173'
const DEFAULT_FPS = 24
const SERVER_INFO = { name: 'orca-video-studio', version: '0.1.0' }
const PROTOCOL_VERSION = '2024-11-05'

const AI_MODEL_IDS = ['veo', 'kling', 'runway', 'flux', 'comfyui']
const AI_MODEL_CATALOG = {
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

const GRADE_PRESET_IDS = ['rec709', 'teal_orange', 'kodak_2383', 'bw_contrast']
const GRADE_PRESET_CATALOG = {
  rec709: {
    id: 'rec709',
    label: 'Rec.709',
    lutName: 'Neutral_Rec709_v1.cube',
    defaultIntensity: 1.0
  },
  teal_orange: {
    id: 'teal_orange',
    label: 'Teal & Orange',
    lutName: 'Cinema_TealOrange_33.cube',
    defaultIntensity: 0.8
  },
  kodak_2383: {
    id: 'kodak_2383',
    label: 'Film Kodak 2383',
    lutName: 'Kodak_2383_D65_Print.cube',
    defaultIntensity: 0.85
  },
  bw_contrast: {
    id: 'bw_contrast',
    label: 'B&W Contrast',
    lutName: 'Monochrome_HighContrast.cube',
    defaultIntensity: 0.95
  }
}

class BridgeError extends Error {
  constructor(code, message, details = {}) {
    super(message)
    this.name = 'BridgeError'
    this.code = code
    this.expectedRevision = details.expectedRevision
    this.actualRevision = details.actualRevision
  }
}

function deterministicHash(seedText) {
  let hash = 2166136261
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function clampIntensity(value, fallback) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback
  return Math.round(Math.min(1, Math.max(0, value)) * 100) / 100
}

function createDefaultState(now = Date.now()) {
  const workbenchUrl = (process.env.OVS_WORKBENCH_URL || DEFAULT_WORKBENCH_URL).trim()
  return {
    schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
    projectId: 'proj_ai_product_launch_15s',
    projectName: 'AI Product Launch 15s',
    fps: DEFAULT_FPS,
    revision: 1,
    activeGradePreset: 'rec709',
    bridge: {
      mode: 'standalone',
      workbenchUrl,
      reachable: false,
      lastCheckedAt: now,
      note: 'MCP standalone state store'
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

function resolveStateFilePath() {
  return path.resolve(process.env.OVS_STATE_FILE || path.join(process.cwd(), '.ovs', 'studio-state.json'))
}

function writeStateAtomic(filePath, state) {
  const dir = path.dirname(filePath)
  fs.mkdirSync(dir, { recursive: true })
  const tmpPath = `${filePath}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`
  fs.writeFileSync(tmpPath, `${JSON.stringify(state, null, 2)}\n`, 'utf8')
  fs.renameSync(tmpPath, filePath)
}

function readState(filePath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8')
    const parsed = JSON.parse(raw)
    if (
      parsed &&
      typeof parsed === 'object' &&
      parsed.schemaVersion === OVS_BRIDGE_SCHEMA_VERSION &&
      typeof parsed.projectId === 'string' &&
      typeof parsed.revision === 'number' &&
      Array.isArray(parsed.tracks) &&
      Array.isArray(parsed.batches)
    ) {
      return parsed
    }
  } catch (err) {
    if (err && err.code !== 'ENOENT') {
      process.stderr.write(`[ovs-mcp] Failed reading ${filePath}, reinitializing: ${err.message}\n`)
    }
  }
  const fresh = createDefaultState()
  writeStateAtomic(filePath, fresh)
  return fresh
}

function dispatchBatch(state, args) {
  const prompt = typeof args?.prompt === 'string' ? args.prompt.trim() : ''
  if (!prompt) {
    throw new BridgeError('invalid_params', 'prompt must be a non-empty string.')
  }

  const rawModels = Array.isArray(args?.models) && args.models.length > 0 ? args.models : ['veo', 'kling', 'runway']
  const models = []
  const seen = new Set()
  for (const rawModel of rawModels) {
    const modelId = typeof rawModel === 'string' ? rawModel.trim().toLowerCase() : ''
    if (!AI_MODEL_IDS.includes(modelId)) {
      throw new BridgeError(
        'invalid_params',
        `Unsupported model "${String(rawModel)}". Allowed: ${AI_MODEL_IDS.join(', ')}.`
      )
    }
    if (!seen.has(modelId)) {
      seen.add(modelId)
      models.push(modelId)
    }
  }

  const now = Date.now()
  const batchNumber = state.batches.length + 1
  const batchId = `batch_${String(batchNumber).padStart(3, '0')}`
  const takes = models.map((modelId) => {
    const spec = AI_MODEL_CATALOG[modelId]
    const hash = deterministicHash(`${batchId}:${modelId}:${prompt}`)
    const scoreOffset = (hash % 7) - 3
    const latencyJitter = ((hash >>> 4) % 420) - 180
    const seed = 10000 + (hash % 89999)
    const durationSec =
      typeof args?.durationSec === 'number' && Number.isFinite(args.durationSec) && args.durationSec > 0
        ? Math.min(30, Math.round(args.durationSec * 10) / 10)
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

  const batch = {
    batchId,
    prompt,
    models,
    createdAt: now,
    mode: state.bridge?.mode || 'standalone',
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

function promoteTake(state, args) {
  const expectedRevision = args?.expectedRevision
  if (typeof expectedRevision !== 'number' || !Number.isInteger(expectedRevision)) {
    throw new BridgeError(
      'invalid_params',
      'expectedRevision must be an integer matching the current project revision.'
    )
  }
  if (expectedRevision !== state.revision) {
    throw new BridgeError(
      'conflict',
      `Stale revision: expected ${expectedRevision}, actual ${state.revision}. Refresh project state before promoting.`,
      { expectedRevision, actualRevision: state.revision }
    )
  }

  const targetTrackId = args?.targetTrackId || 'V1'
  if (targetTrackId !== 'V1' && targetTrackId !== 'V2') {
    throw new BridgeError('invalid_params', `targetTrackId must be "V1" or "V2", received "${String(targetTrackId)}".`)
  }

  const batch = state.batches.find((b) => b.batchId === args?.batchId)
  if (!batch) {
    throw new BridgeError('invalid_params', `Batch "${String(args?.batchId)}" not found.`)
  }
  const take = batch.takes.find((t) => t.takeId === args?.takeId)
  if (!take) {
    throw new BridgeError(
      'invalid_params',
      `Candidate take "${String(args?.takeId)}" not found in batch "${batch.batchId}".`
    )
  }
  const track = state.tracks.find((t) => t.trackId === targetTrackId)
  if (!track) {
    throw new BridgeError('invalid_params', `Track "${targetTrackId}" not found.`)
  }

  const startSec = track.clips.reduce(
    (maxEnd, clip) => Math.max(maxEnd, Math.round((clip.startSec + clip.durationSec) * 100) / 100),
    0
  )
  const clipId = `clip_${targetTrackId.toLowerCase()}_${String(track.clips.length + 1).padStart(2, '0')}_${take.model}`
  const modelLabel = AI_MODEL_CATALOG[take.model].label
  const shortPrompt = take.prompt.length > 36 ? `${take.prompt.slice(0, 33).trimEnd()}...` : take.prompt
  const clipName = typeof args?.clipName === 'string' && args.clipName.trim()
    ? args.clipName.trim()
    : `${modelLabel}: ${shortPrompt}`
  const gradeSpec = GRADE_PRESET_CATALOG[state.activeGradePreset] || GRADE_PRESET_CATALOG.rec709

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

  const now = Date.now()
  const nextTracks = state.tracks.map((t) =>
    t.trackId === targetTrackId ? { ...t, clips: [...t.clips, clip] } : t
  )
  const nextBatches = state.batches.map((b) =>
    b.batchId === batch.batchId
      ? {
          ...b,
          takes: b.takes.map((t) =>
            t.takeId === take.takeId ? { ...t, status: 'promoted', promotedClipId: clip.clipId } : t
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

function applyLutOrGrade(state, args) {
  const expectedRevision = args?.expectedRevision
  if (typeof expectedRevision !== 'number' || !Number.isInteger(expectedRevision)) {
    throw new BridgeError(
      'invalid_params',
      'expectedRevision must be an integer matching the current project revision.'
    )
  }
  if (expectedRevision !== state.revision) {
    throw new BridgeError(
      'conflict',
      `Stale revision: expected ${expectedRevision}, actual ${state.revision}. Refresh project state before applying grade.`,
      { expectedRevision, actualRevision: state.revision }
    )
  }

  const gradePreset = typeof args?.gradePreset === 'string' ? args.gradePreset.trim() : ''
  if (!GRADE_PRESET_IDS.includes(gradePreset)) {
    throw new BridgeError(
      'invalid_params',
      `Unsupported gradePreset "${String(args?.gradePreset)}". Allowed: ${GRADE_PRESET_IDS.join(', ')}.`
    )
  }

  const presetSpec = GRADE_PRESET_CATALOG[gradePreset]
  const intensity = clampIntensity(args?.lutIntensity, presetSpec.defaultIntensity)
  const targetClipId = typeof args?.clipId === 'string' && args.clipId.trim() ? args.clipId.trim() : null
  const now = Date.now()

  if (targetClipId) {
    let found = false
    const nextTracks = state.tracks.map((track) => ({
      ...track,
      clips: track.clips.map((clip) => {
        if (clip.clipId === targetClipId) {
          found = true
          return { ...clip, gradePreset, lutIntensity: intensity }
        }
        return clip
      })
    }))
    if (!found) {
      throw new BridgeError('invalid_params', `Saved clip "${targetClipId}" not found.`)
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
            gradePreset,
            lutIntensity: intensity
          }))
        }
      : track
  )

  return {
    state: {
      ...state,
      revision: state.revision + 1,
      activeGradePreset: gradePreset,
      tracks: nextTracks,
      updatedAt: now
    }
  }
}

function buildOtioSummary(state) {
  const fps = state.fps
  let clipCount = 0
  let totalDurationSec = 0

  const otioTracks = state.tracks.map((track) => {
    const trackKind = track.kind === 'Audio' ? 'Audio' : 'Video'
    const children = track.clips.map((clip) => {
      clipCount += 1
      const endSec = Math.round((clip.startSec + clip.durationSec) * 100) / 100
      if (endSec > totalDurationSec) totalDurationSec = endSec
      const gradeSpec = GRADE_PRESET_CATALOG[clip.gradePreset] || GRADE_PRESET_CATALOG.rec709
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

  const activeSpec = GRADE_PRESET_CATALOG[state.activeGradePreset] || GRADE_PRESET_CATALOG.rec709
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

const TOOLS = [
  {
    name: 'ovs_get_project_state',
    description:
      'Read the current Orca Video Studio project state (ovs.bridge.v1), including revision, tracks, saved_clips, candidate_take batches, and active LUT/grade.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false
    }
  },
  {
    name: 'ovs_dispatch_ai_batch',
    description:
      'Dispatch a concurrent multi-model AI generation batch producing unadopted candidate_take entries across selected models (veo, kling, runway, flux, comfyui).',
    inputSchema: {
      type: 'object',
      required: ['prompt'],
      properties: {
        prompt: { type: 'string', description: 'Shot prompt to generate across models.' },
        models: {
          type: 'array',
          items: { type: 'string', enum: AI_MODEL_IDS },
          description: 'Models to invoke (defaults to veo, kling, runway).'
        },
        durationSec: { type: 'number', minimum: 1, maximum: 30 }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_promote_take_to_timeline',
    description:
      'Promote an unadopted candidate_take into a committed saved_clip on V1 or V2. Enforces optimistic concurrency via expectedRevision.',
    inputSchema: {
      type: 'object',
      required: ['batchId', 'takeId', 'expectedRevision'],
      properties: {
        batchId: { type: 'string' },
        takeId: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 1 },
        targetTrackId: { type: 'string', enum: ['V1', 'V2'] },
        clipName: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_apply_lut_or_grade',
    description:
      'Apply a primary LUT / grade preset (rec709, teal_orange, kodak_2383, bw_contrast) to a specific saved_clip or across video tracks. Enforces expectedRevision.',
    inputSchema: {
      type: 'object',
      required: ['gradePreset', 'expectedRevision'],
      properties: {
        gradePreset: { type: 'string', enum: GRADE_PRESET_IDS },
        expectedRevision: { type: 'integer', minimum: 1 },
        clipId: { type: 'string' },
        lutIntensity: { type: 'number', minimum: 0, maximum: 1 }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_export_otio_summary',
    description:
      'Export an OpenTimelineIO (OTIO v0.16.0) JSON snapshot and track/clip summary of the current committed timeline.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false
    }
  }
]

function writeJsonRpc(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`)
}

function sendResult(id, result) {
  writeJsonRpc({ jsonrpc: '2.0', id, result })
}

function sendError(id, code, message, data) {
  const error = { code, message }
  if (data !== undefined) error.data = data
  writeJsonRpc({ jsonrpc: '2.0', id, error })
}

function handleToolCall(name, args) {
  const filePath = resolveStateFilePath()
  const state = readState(filePath)

  switch (name) {
    case 'ovs_get_project_state':
      return { ok: true, result: state }

    case 'ovs_dispatch_ai_batch': {
      const { state: nextState, batch } = dispatchBatch(state, args)
      writeStateAtomic(filePath, nextState)
      return { ok: true, result: { state: nextState, batch } }
    }

    case 'ovs_promote_take_to_timeline': {
      const { state: nextState, clip } = promoteTake(state, args)
      writeStateAtomic(filePath, nextState)
      return { ok: true, result: { state: nextState, clip } }
    }

    case 'ovs_apply_lut_or_grade': {
      const { state: nextState } = applyLutOrGrade(state, args)
      writeStateAtomic(filePath, nextState)
      return { ok: true, result: { state: nextState } }
    }

    case 'ovs_export_otio_summary':
      return { ok: true, result: buildOtioSummary(state) }

    default:
      return { ok: false, unknownTool: true }
  }
}

function handleRequest(msg) {
  const hasId = Object.prototype.hasOwnProperty.call(msg, 'id') && msg.id !== undefined
  const id = msg.id

  if (msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    if (hasId) sendError(id, -32600, 'Invalid Request')
    return
  }

  switch (msg.method) {
    case 'initialize':
      if (hasId) {
        sendResult(id, {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO
        })
      }
      return

    case 'notifications/initialized':
      return

    case 'ping':
      if (hasId) sendResult(id, {})
      return

    case 'tools/list':
      if (hasId) sendResult(id, { tools: TOOLS })
      return

    case 'tools/call': {
      const toolName = msg.params?.name
      const toolArgs = msg.params?.arguments ?? {}
      if (typeof toolName !== 'string') {
        if (hasId) sendError(id, -32602, 'Invalid params: missing tool name')
        return
      }
      try {
        const outcome = handleToolCall(toolName, toolArgs)
        if (outcome.unknownTool) {
          if (hasId) sendError(id, -32602, `Unknown tool: ${toolName}`)
          return
        }
        if (hasId) {
          sendResult(id, {
            isError: false,
            content: [{ type: 'text', text: JSON.stringify(outcome.result, null, 2) }],
            structuredContent: outcome.result
          })
        }
      } catch (err) {
        if (err instanceof BridgeError) {
          const errorPayload = {
            error: true,
            code: err.code,
            message: err.message,
            ...(err.expectedRevision !== undefined ? { expectedRevision: err.expectedRevision } : {}),
            ...(err.actualRevision !== undefined ? { actualRevision: err.actualRevision } : {})
          }
          if (hasId) {
            sendResult(id, {
              isError: true,
              content: [{ type: 'text', text: JSON.stringify(errorPayload, null, 2) }],
              structuredContent: errorPayload
            })
          }
          return
        }
        if (hasId) {
          sendError(id, -32603, err instanceof Error ? err.message : 'Internal server error')
        }
      }
      return
    }

    default:
      if (hasId) sendError(id, -32601, `Method not found: ${msg.method}`)
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity
})

rl.on('line', (line) => {
  const trimmed = line.trim()
  if (!trimmed) return
  let parsed
  try {
    parsed = JSON.parse(trimmed)
  } catch {
    sendError(null, -32700, 'Parse error')
    return
  }
  handleRequest(parsed)
})

rl.on('close', () => {
  process.exit(0)
})
