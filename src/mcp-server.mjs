#!/usr/bin/env node
// Zero-dependency stdio MCP server for Orca Video Studio (`ovs.bridge.v1`).
// Speaks JSON-RPC 2.0 over newline-delimited stdio; reuses the exact pure contract in
// `src/bridge-core.mjs` (zero duplicated domain logic) and wraps read-modify-atomic-rename
// persistence in an atomic `linkSync` PID-checked, token-fenced inter-process exclusive file lock.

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

function envPositiveMs(name, fallback) {
  const raw = process.env[name]
  if (!raw) return fallback
  const parsed = Number(raw)
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback
}

function getLockTimeoutMs() {
  return envPositiveMs('OVS_LOCK_TIMEOUT_MS', 5000)
}

function getStaleLockMs() {
  return envPositiveMs('OVS_STALE_LOCK_MS', 10000)
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function resolveStateFilePath() {
  return path.resolve(
    process.env.OVS_STATE_FILE || path.join(process.cwd(), '.ovs', 'studio-state.json')
  )
}

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false
  try {
    process.kill(pid, 0)
    return true
  } catch (err) {
    // EPERM means the process exists under another user/permission boundary.
    if (err && err.code === 'EPERM') return true
    // ESRCH means no such process.
    return false
  }
}

function readLockRecord(lockPath) {
  try {
    const raw = fs.readFileSync(lockPath, 'utf8')
    if (!raw.trim()) return null
    const parsed = JSON.parse(raw)
    if (
      parsed &&
      typeof parsed === 'object' &&
      typeof parsed.token === 'string' &&
      parsed.token.length > 0 &&
      typeof parsed.pid === 'number' &&
      Number.isInteger(parsed.pid)
    ) {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

function verifyLockOwnership(lockPath, myToken) {
  const record = readLockRecord(lockPath)
  return Boolean(record && record.token === myToken && record.pid === process.pid)
}

/**
 * Atomically publishes an exclusive lockfile via populated temp file + `fs.linkSync`.
 * Because the target inode is already populated before `linkSync`, no concurrent reader can
 * ever observe an empty or half-written lockfile. Returns true if acquired, false on EEXIST.
 */
function createExclusiveLock(targetPath, record) {
  const tmpPath = `${targetPath}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`
  fs.writeFileSync(tmpPath, `${JSON.stringify(record)}\n`, { encoding: 'utf8', flag: 'wx' })
  try {
    fs.linkSync(tmpPath, targetPath)
    return true
  } catch (err) {
    if (err && err.code === 'EEXIST') {
      return false
    }
    throw err
  } finally {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // Ignore cleanup error if already removed.
    }
  }
}

/**
 * Safely reclaims a dead primary lockfile under an exclusive token-bearing secondary reclaim lock
 * so two waiting processes can never unlink a successor's newly acquired lock.
 */
async function tryReclaimDeadLock(lockPath, staleLockMs) {
  const reclaimLockPath = `${lockPath}.reclaim.lock`
  const reclaimToken = crypto.randomUUID()
  const reclaimAcquired = createExclusiveLock(reclaimLockPath, {
    pid: process.pid,
    token: reclaimToken,
    acquiredAt: Date.now()
  })

  if (!reclaimAcquired) {
    // Inspect existing reclaim lock: NEVER evict while holder PID is alive.
    try {
      const reclaimStat = fs.lstatSync(reclaimLockPath)
      const reclaimRec = readLockRecord(reclaimLockPath)
      if (reclaimRec) {
        if (isPidAlive(reclaimRec.pid)) {
          return false
        }
        // Dead PID reclaim holder: re-verify inode & token match before unlinking.
        const recheckStat = fs.lstatSync(reclaimLockPath)
        const recheckRec = readLockRecord(reclaimLockPath)
        if (
          recheckStat.ino === reclaimStat.ino &&
          recheckRec &&
          recheckRec.token === reclaimRec.token &&
          !isPidAlive(recheckRec.pid)
        ) {
          fs.unlinkSync(reclaimLockPath)
        }
      } else if (Date.now() - reclaimStat.mtimeMs > staleLockMs) {
        const recheckStat = fs.lstatSync(reclaimLockPath)
        if (recheckStat.ino === reclaimStat.ino && !readLockRecord(reclaimLockPath)) {
          fs.unlinkSync(reclaimLockPath)
        }
      }
    } catch {
      // Ignore concurrent reclaim release.
    }
    return false
  }

  try {
    let holderStat
    try {
      holderStat = fs.lstatSync(lockPath)
    } catch (err) {
      if (err && err.code === 'ENOENT') return true
      throw err
    }

    const holderIno = holderStat.ino
    const holder = readLockRecord(lockPath)
    if (holder && isPidAlive(holder.pid)) {
      // NEVER steal a lock while the holding PID is still alive, regardless of mtime age.
      return false
    }
    if (!holder && Date.now() - holderStat.mtimeMs <= staleLockMs) {
      return false
    }

    const testReclaimDelayMs = envPositiveMs('OVS_TEST_DELAY_BEFORE_RECLAIM_UNLINK_MS', 0)
    if (testReclaimDelayMs > 0) {
      await sleep(testReclaimDelayMs)
    }

    // Ownership fence: confirm we STILL own reclaimLockPath before unlinking primary lockPath.
    if (!verifyLockOwnership(reclaimLockPath, reclaimToken)) {
      return false
    }

    let currentStat
    try {
      currentStat = fs.lstatSync(lockPath)
    } catch (err) {
      if (err && err.code === 'ENOENT') return true
      throw err
    }
    if (currentStat.ino !== holderIno) {
      return false
    }

    const recheck = readLockRecord(lockPath)
    if (holder) {
      if (!recheck || recheck.token !== holder.token || isPidAlive(recheck.pid)) {
        return false
      }
    } else if (recheck || Date.now() - currentStat.mtimeMs <= staleLockMs) {
      return false
    }

    try {
      fs.unlinkSync(lockPath)
      return true
    } catch (unlinkErr) {
      if (unlinkErr && unlinkErr.code === 'ENOENT') return true
      throw unlinkErr
    }
  } finally {
    // Ownership fence before unlink: NEVER delete a successor's reclaim lockfile.
    if (verifyLockOwnership(reclaimLockPath, reclaimToken)) {
      try {
        fs.unlinkSync(reclaimLockPath)
      } catch (err) {
        if (err && err.code !== 'ENOENT') {
          process.stderr.write(`[ovs-mcp] Failed releasing reclaim lock: ${err.message}\n`)
        }
      }
    }
  }
}

/**
 * Writes state atomically via temp + rename, fenced by lock ownership right before renameSync.
 * If lock ownership was lost, deletes tmpPath and throws `conflict` (`lock_lost`) without renaming.
 */
async function writeStateAtomic(filePath, state, lockContext) {
  const dir = path.dirname(filePath)
  fs.mkdirSync(dir, { recursive: true })
  const tmpPath = `${filePath}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`
  fs.writeFileSync(tmpPath, `${JSON.stringify(state, null, 2)}\n`, 'utf8')

  const testDelayMs = envPositiveMs('OVS_TEST_DELAY_BEFORE_RENAME_MS', 0)
  if (testDelayMs > 0) {
    await sleep(testDelayMs)
  }

  if (lockContext && !verifyLockOwnership(lockContext.lockPath, lockContext.token)) {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // Ignore cleanup error if already removed.
    }
    throw new BridgeContractError(
      'conflict',
      'lock_lost: Lock ownership lost before commit; aborted atomic rename to preserve successor state.',
      { reason: 'lock_lost' }
    )
  }

  try {
    fs.renameSync(tmpPath, filePath)
  } catch (err) {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // Ignore cleanup error.
    }
    throw err
  }
}

/**
 * Inter-process exclusive file lock around read -> validate -> mutate -> fenced atomic rename.
 * - Atomically publishes `{ pid, token, acquiredAt }` via populated temp file + `fs.linkSync`.
 * - Never steals a lock while holder PID is alive (`process.kill(pid, 0)`).
 * - Only unlinks dead-PID locks via token-bearing secondary reclaim lock + inode/token recheck.
 * - Verifies lock token before `unlinkSync` in `finally` so a displaced writer never deletes a successor's lock.
 */
async function withStateFileLock(filePath, fn) {
  const dir = path.dirname(filePath)
  fs.mkdirSync(dir, { recursive: true })
  const lockPath = `${filePath}.lock`
  const myToken = crypto.randomUUID()
  const lockTimeoutMs = getLockTimeoutMs()
  const staleLockMs = getStaleLockMs()
  const deadline = Date.now() + lockTimeoutMs
  let acquired = false

  while (!acquired) {
    acquired = createExclusiveLock(lockPath, {
      pid: process.pid,
      token: myToken,
      acquiredAt: Date.now()
    })
    if (acquired) break

    const holder = readLockRecord(lockPath)
    if (holder) {
      if (!isPidAlive(holder.pid)) {
        if (await tryReclaimDeadLock(lockPath, staleLockMs)) {
          continue
        }
      }
      // If holder.pid is alive, DO NOT steal regardless of lock age.
    } else {
      // Corrupt/unparseable lockfile; only reclaim if stale past staleLockMs.
      try {
        const stat = fs.lstatSync(lockPath)
        if (Date.now() - stat.mtimeMs > staleLockMs) {
          if (await tryReclaimDeadLock(lockPath, staleLockMs)) {
            continue
          }
        }
      } catch (statErr) {
        if (statErr && statErr.code === 'ENOENT') continue
      }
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

  const lockContext = { lockPath, token: myToken }
  try {
    return await fn(lockContext)
  } finally {
    // Ownership fence before unlink: NEVER delete a successor's lockfile.
    if (verifyLockOwnership(lockPath, myToken)) {
      try {
        fs.unlinkSync(lockPath)
      } catch (err) {
        if (err && err.code !== 'ENOENT') {
          process.stderr.write(`[ovs-mcp] Failed releasing lock ${lockPath}: ${err.message}\n`)
        }
      }
    }
  }
}

async function readOrInitializeStateLocked(filePath, lockContext) {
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
  await writeStateAtomic(filePath, fresh, lockContext)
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

  return withStateFileLock(filePath, async (lockContext) => {
    const state = await readOrInitializeStateLocked(filePath, lockContext)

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
        await writeStateAtomic(filePath, nextState, lockContext)
        return { ok: true, result: { state: nextState, batch } }
      }

      case 'ovs_promote_take_to_timeline': {
        const { state: nextState, clip } = promoteTakeState(state, args)
        await writeStateAtomic(filePath, nextState, lockContext)
        return { ok: true, result: { state: nextState, clip } }
      }

      case 'ovs_apply_lut_or_grade': {
        const { state: nextState } = setGradePresetState(state, args)
        await writeStateAtomic(filePath, nextState, lockContext)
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
