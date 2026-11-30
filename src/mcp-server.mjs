#!/usr/bin/env node
// Zero-dependency stdio MCP server for Orca Video Studio (`ovs.bridge.v1`).
// Speaks JSON-RPC 2.0 over newline-delimited stdio; reuses the exact pure contract in
// `src/bridge-core.mjs` (zero duplicated domain logic) and wraps read-modify-atomic-rename
// persistence in an inter-process exclusive file lock to prevent lost updates across processes.

import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline'
import {
  AI_MODEL_IDS,
  BridgeContractError,
  buildOtioSummary,
  createDefaultTrialProject,
  DEFAULT_WORKBENCH_URL,
  dispatchBatchState,
  GRADE_PRESET_IDS,
  normalizeStudioState,
  OVS_BRIDGE_SCHEMA_VERSION,
  promoteTakeState,
  setGradePresetState
} from './bridge-core.mjs'

const SERVER_INFO = { name: 'orca-video-studio', version: '0.1.0' }
const PROTOCOL_VERSION = '2024-11-05'
const LOCK_TIMEOUT_MS = 5000
const STALE_LOCK_MS = 10000

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function resolveStateFilePath() {
  return path.resolve(
    process.env.OVS_STATE_FILE || path.join(process.cwd(), '.ovs', 'studio-state.json')
  )
}

function writeStateAtomic(filePath, state) {
  const dir = path.dirname(filePath)
  fs.mkdirSync(dir, { recursive: true })
  const tmpPath = `${filePath}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`
  fs.writeFileSync(tmpPath, `${JSON.stringify(state, null, 2)}\n`, 'utf8')
  fs.renameSync(tmpPath, filePath)
}

/**
 * Inter-process exclusive file lock around read -> validate -> mutate -> atomic rename.
 * Uses atomic POSIX O_CREAT|O_EXCL (`wx`) lockfile with stale-lock recovery and jittered backoff.
 */
async function withStateFileLock(filePath, fn) {
  const dir = path.dirname(filePath)
  fs.mkdirSync(dir, { recursive: true })
  const lockPath = `${filePath}.lock`
  const deadline = Date.now() + LOCK_TIMEOUT_MS
  let acquired = false

  while (!acquired) {
    try {
      const fd = fs.openSync(lockPath, 'wx')
      try {
        fs.writeFileSync(fd, `${process.pid}:${Date.now()}\n`, 'utf8')
      } finally {
        fs.closeSync(fd)
      }
      acquired = true
    } catch (err) {
      if (!err || err.code !== 'EEXIST') {
        throw err
      }
      // Recover stale lockfiles left by crashed processes.
      try {
        const stat = fs.statSync(lockPath)
        if (Date.now() - stat.mtimeMs > STALE_LOCK_MS) {
          try {
            fs.unlinkSync(lockPath)
            continue
          } catch (unlinkErr) {
            if (unlinkErr && unlinkErr.code !== 'ENOENT') throw unlinkErr
          }
        }
      } catch (statErr) {
        if (statErr && statErr.code === 'ENOENT') continue
      }

      if (Date.now() >= deadline) {
        throw new BridgeContractError(
          'unavailable',
          `Timed out acquiring state lock for ${filePath}`,
          { reason: 'lock_timeout' }
        )
      }
      await sleep(8 + Math.floor(Math.random() * 14))
    }
  }

  try {
    return await fn()
  } finally {
    try {
      fs.unlinkSync(lockPath)
    } catch (err) {
      if (err && err.code !== 'ENOENT') {
        process.stderr.write(`[ovs-mcp] Failed releasing lock ${lockPath}: ${err.message}\n`)
      }
    }
  }
}

function readOrInitializeStateLocked(filePath) {
  const workbenchUrl = (process.env.OVS_WORKBENCH_URL || DEFAULT_WORKBENCH_URL).trim()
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
      return normalizeStudioState(parsed, {
        workbenchUrl,
        bridgeNote: 'MCP standalone state store'
      })
    }
  } catch (err) {
    if (err && err.code !== 'ENOENT') {
      process.stderr.write(`[ovs-mcp] Failed reading ${filePath}, reinitializing: ${err.message}\n`)
    }
  }
  const fresh = createDefaultTrialProject({
    workbenchUrl,
    bridgeNote: 'MCP standalone state store'
  })
  writeStateAtomic(filePath, fresh)
  return fresh
}

const TOOLS = [
  {
    name: 'ovs_get_project_state',
    description:
      'Read the current Orca Video Studio project state (ovs.bridge.v1), including revision, projectId, tracks, saved_clips, candidate_take batches, and active LUT/grade.',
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
      'Promote an unadopted candidate_take into a committed saved_clip on V1 or V2. Enforces optimistic concurrency via expectedRevision and rejects duplicate promotions.',
    inputSchema: {
      type: 'object',
      required: ['batchId', 'takeId', 'expectedRevision'],
      properties: {
        batchId: { type: 'string' },
        takeId: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 1 },
        expectedProjectId: { type: 'string' },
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
        expectedProjectId: { type: 'string' },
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

async function handleToolCall(name, args) {
  const filePath = resolveStateFilePath()

  return withStateFileLock(filePath, async () => {
    const state = readOrInitializeStateLocked(filePath)

    switch (name) {
      case 'ovs_get_project_state':
        return { ok: true, result: state }

      case 'ovs_dispatch_ai_batch': {
        const models =
          Array.isArray(args?.models) && args.models.length > 0
            ? args.models
            : ['veo', 'kling', 'runway']
        const { state: nextState, batch } = dispatchBatchState(state, {
          prompt: args?.prompt,
          models,
          durationSec: args?.durationSec
        })
        writeStateAtomic(filePath, nextState)
        return { ok: true, result: { state: nextState, batch } }
      }

      case 'ovs_promote_take_to_timeline': {
        const { state: nextState, clip } = promoteTakeState(state, args)
        writeStateAtomic(filePath, nextState)
        return { ok: true, result: { state: nextState, clip } }
      }

      case 'ovs_apply_lut_or_grade': {
        const { state: nextState } = setGradePresetState(state, args)
        writeStateAtomic(filePath, nextState)
        return { ok: true, result: { state: nextState } }
      }

      case 'ovs_export_otio_summary':
        return { ok: true, result: buildOtioSummary(state) }

      default:
        return { ok: false, unknownTool: true }
    }
  })
}

async function handleRequest(msg) {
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
        const outcome = await handleToolCall(toolName, toolArgs)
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
        if (err instanceof BridgeContractError) {
          const errorPayload = {
            error: true,
            code: err.code,
            message: err.message,
            ...(err.reason !== undefined ? { reason: err.reason } : {}),
            ...(err.expectedRevision !== undefined
              ? { expectedRevision: err.expectedRevision }
              : {}),
            ...(err.actualRevision !== undefined ? { actualRevision: err.actualRevision } : {}),
            ...(err.existingClipId !== undefined ? { existingClipId: err.existingClipId } : {})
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

// Serialize stdin message handling per process so pipelined requests execute in order.
let requestChain = Promise.resolve()

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity
})

rl.on('line', (line) => {
  const trimmed = line.trim()
  if (!trimmed) return
  requestChain = requestChain
    .then(async () => {
      let parsed
      try {
        parsed = JSON.parse(trimmed)
      } catch {
        sendError(null, -32700, 'Parse error')
        return
      }
      await handleRequest(parsed)
    })
    .catch((err) => {
      process.stderr.write(`[ovs-mcp] Unhandled error: ${err?.message || err}\n`)
    })
})

rl.on('close', () => {
  void requestChain.finally(() => process.exit(0))
})
