// Local loopback `http.createServer` mock for `/api/bridge/v1/*` routes and test fs helpers.
import { spawn } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import { fileURLToPath } from 'node:url'
import zlib from 'node:zlib'
import {
  createDefaultTrialProject,
  invokeExternalConnectorState,
  listExternalConnectorsState,
  OVS_BRIDGE_SCHEMA_VERSION,
  OVS_CORE_SCHEMA_VERSION,
  proposeAvSyncState,
  upsertAssetLockState,
  upsertVoiceProfileState
} from './bridge-core.mjs'

export function startMockLiveBridgeServer(options = {}) {
  let state = createDefaultTrialProject({
    now: 1764517200000,
    projectEpoch: options.projectEpoch ?? 'live_core',
    projectId: options.projectId ?? 'proj_live_core_01'
  })
  const calls = []

  const server = http.createServer((req, res) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8')
      const body = raw ? JSON.parse(raw) : null
      const url = req.url || '/'
      calls.push({ method: req.method || 'GET', url, body })

      const json = (status, payload) => {
        res.writeHead(status, { 'content-type': 'application/json' })
        res.end(JSON.stringify(payload))
      }

      if (req.method === 'GET' && url === '/api/bridge/v1/health') {
        return json(200, { ok: true, schemaVersion: OVS_BRIDGE_SCHEMA_VERSION, port: 5178 })
      }
      if (req.method === 'GET' && url === '/api/bridge/v1/state') {
        return json(200, { ok: true, state })
      }
      if (req.method === 'GET' && url === '/api/bridge/v1/selection') {
        return json(200, {
          schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
          coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
          projectId: state.projectId,
          revision: state.revision,
          playhead: state.playhead,
          selectionAnchor: state.selectionAnchor
        })
      }
      if (req.method === 'POST' && url === '/api/bridge/v1/propose_generation') {
        if (body?.actor === 'orca-plugin' && body?.applyMode === 'commit') {
          return json(403, {
            ok: false,
            code: 'UNAUTHORIZED_APPLY',
            committed: false,
            message: 'Live bridge forbids direct commit from orca-plugin.'
          })
        }
        if (typeof body?.expectedRevision === 'number' && body.expectedRevision !== state.revision) {
          return json(409, {
            ok: false,
            code: 'REVISION_CONFLICT',
            currentRevision: state.revision,
            message: `Stale revision ${body.expectedRevision}, current ${state.revision}`
          })
        }
        const batchId = `batch_live_${state.batches.length + 1}`
        const takeId = `take_${batchId}_veo`
        const take = {
          entityKind: 'candidate_take',
          batchId,
          takeId,
          variantId: `var_${takeId}`,
          providerId: 'veo',
          model: 'veo',
          modelName: 'Veo',
          prompt: String(body?.prompt ?? 'Live prompt'),
          status: 'ready',
          durationSec: 4,
          score: 0.93,
          latencyMs: 1200,
          seed: 42424,
          previewSummary: 'Veo live core preview',
          promotedClipId: null,
          assetUri: `ovs://projects/${state.projectId}/takes/${takeId}.mp4`
        }
        if (body?.applyMode === 'propose_only') {
          return json(200, {
            ok: true,
            committed: false,
            proposal: {
              operation: 'propose_generation',
              actor: body.actor,
              applyMode: 'propose_only',
              batchId,
              takes: [take]
            },
            state
          })
        }
        state = {
          ...state,
          revision: state.revision + 1,
          batches: [
            {
              batchId,
              prompt: take.prompt,
              status: 'completed',
              mode: 'core-linked',
              createdAt: 1764517210000,
              models: ['veo'],
              providers: ['veo'],
              takes: [take]
            },
            ...state.batches
          ]
        }
        return json(200, { ok: true, committed: true, batch: state.batches[0], state })
      }
      if (req.method === 'POST' && url === '/api/bridge/v1/promote_take') {
        if (body && ('operation' in body || 'targetAnchor' in body) && !body.targetAnchor?.anchorKind) {
          return json(422, {
            ok: false,
            code: 'ANCHOR_KIND_MISMATCH',
            committed: false,
            message: 'targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "undefined"'
          })
        }
        if (body?.actor === 'orca-plugin' && body?.applyMode === 'commit') {
          return json(403, {
            ok: false,
            code: 'UNAUTHORIZED_APPLY',
            committed: false,
            message: 'Live bridge forbids direct promote commit from orca-plugin.'
          })
        }
        if (body?.expectedRevision !== state.revision) {
          return json(409, {
            ok: false,
            code: 'REVISION_CONFLICT',
            currentRevision: state.revision,
            message: `Revision conflict: expected ${String(body?.expectedRevision)}, current ${state.revision}`
          })
        }
        if (body?.targetTrackId === 'take-candidates') {
          return json(422, {
            ok: false,
            code: 'ANCHOR_KIND_MISMATCH',
            message: 'Target track "take-candidates" is not saved timeline content.'
          })
        }
        return json(200, {
          ok: true,
          committed: false,
          proposal: {
            operation: 'promote_take',
            actor: body?.actor,
            applyMode: 'propose_only',
            batchId: body?.batchId,
            takeId: body?.takeId
          },
          state
        })
      }
      if (req.method === 'POST' && url === '/api/bridge/v1/update_grade') {
        if (body && 'operation' in body && (!body.targetAnchor || !body.graphId || !body.nodeId)) {
          return json(400, {
            ok: false,
            code: 'INVARIANT_VIOLATION',
            committed: false,
            message: 'Envelope grade request requires targetAnchor, graphId, nodeId'
          })
        }
        if (body?.actor === 'orca-plugin' && body?.applyMode === 'commit') {
          return json(403, {
            ok: false,
            code: 'UNAUTHORIZED_APPLY',
            committed: false,
            message: 'Live bridge forbids direct grade commit from orca-plugin.'
          })
        }
        if (body?.expectedRevision !== state.revision) {
          return json(409, {
            ok: false,
            code: 'REVISION_CONFLICT',
            currentRevision: state.revision,
            message: `Revision conflict: currentRevision=${state.revision}`
          })
        }
        return json(200, {
          ok: true,
          committed: false,
          proposal: {
            operation: 'update_grade',
            gradePreset: body?.gradePreset
          },
          state
        })
      }
      if (req.method === 'POST' && url === '/api/bridge/v1/export_plan') {
        return json(200, {
          ok: true,
          schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
          coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
          format: body?.format ?? 'otio',
          otioVersion: '0.16.0',
          projectId: state.projectId,
          projectName: state.projectName,
          revision: state.revision,
          fps: state.fps,
          trackCount: state.tracks.length,
          clipCount: 6,
          totalDurationSec: 15,
          otioJson: JSON.stringify({ OTIO_SCHEMA: 'Timeline.1', name: state.projectName })
        })
      }
      if (req.method === 'POST' && url === '/api/bridge/v1/upsert_asset_lock') {
        try {
          const result = upsertAssetLockState(state, body ?? {}, { surface: 'Live Bridge' })
          return json(200, result)
        } catch (err) {
          const code = err?.code
          const status = code === 'UNAUTHORIZED_APPLY' ? 403 : code === 'REVISION_CONFLICT' ? 409 : 400
          return json(status, err?.toPayload ? err.toPayload() : { ok: false, message: String(err) })
        }
      }
      if (req.method === 'POST' && url === '/api/bridge/v1/upsert_voice_profile') {
        try {
          const result = upsertVoiceProfileState(state, body ?? {}, { surface: 'Live Bridge' })
          return json(200, result)
        } catch (err) {
          const code = err?.code
          const status = code === 'UNAUTHORIZED_APPLY' ? 403 : code === 'REVISION_CONFLICT' ? 409 : 400
          return json(status, err?.toPayload ? err.toPayload() : { ok: false, message: String(err) })
        }
      }
      if (req.method === 'POST' && url === '/api/bridge/v1/propose_av_sync') {
        try {
          const result = proposeAvSyncState(state, body ?? {}, { surface: 'Live Bridge' })
          return json(200, result)
        } catch (err) {
          const code = err?.code
          const status =
            code === 'UNAUTHORIZED_APPLY'
              ? 403
              : code === 'REVISION_CONFLICT'
                ? 409
                : code === 'ANCHOR_KIND_MISMATCH'
                  ? 422
                  : 400
          return json(status, err?.toPayload ? err.toPayload() : { ok: false, message: String(err) })
        }
      }
      if (req.method === 'GET' && url === '/api/bridge/v1/external_connectors') {
        const result = listExternalConnectorsState(
          { ...state, bridge: { ...state.bridge, reachable: true, mode: 'core-linked' } },
          {},
          { configuredConnectorIds: options.configuredConnectorIds ?? ['veo-studio', 'elevenlabs-tts'] }
        )
        return json(200, result)
      }
      if (req.method === 'POST' && url === '/api/bridge/v1/invoke_external_connector') {
        try {
          const result = invokeExternalConnectorState(
            { ...state, bridge: { ...state.bridge, reachable: true, mode: 'core-linked' } },
            body ?? {},
            {
              configuredConnectorIds: options.configuredConnectorIds ?? ['veo-studio', 'elevenlabs-tts'],
              surface: 'Live Bridge'
            }
          )
          return json(200, result)
        } catch (err) {
          const code = err?.code
          const status = code === 'UNAUTHORIZED_APPLY' ? 403 : code === 'REVISION_CONFLICT' ? 409 : 400
          return json(status, err?.toPayload ? err.toPayload() : { ok: false, message: String(err) })
        }
      }
      return json(404, { ok: false, message: 'Not found' })
    })
  })

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      const port = typeof addr === 'object' && addr ? addr.port : 0
      resolve({
        url: `http://127.0.0.1:${port}`,
        calls,
        close: () => new Promise((done) => server.close(() => done()))
      })
    })
  })
}

export function createEditorLaunchTestEnv(prefix = 'ovs-hotfix654-') {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), prefix))
  const workspaceDir = path.join(tempRoot, 'workspace')
  const stateDir = path.join(tempRoot, 'state')
  const outsideDir = path.join(tempRoot, 'outside')
  fs.mkdirSync(workspaceDir, { recursive: true })
  fs.mkdirSync(stateDir, { recursive: true })
  fs.mkdirSync(outsideDir, { recursive: true })

  const prevHome = process.env.HOME
  process.env.HOME = tempRoot
  const prevStateDir = process.env.OVS_STATE_DIR
  const prevCliPath = process.env.OVS_ORCA_CLI_PATH
  process.env.OVS_STATE_DIR = stateDir

  return {
    tempRoot,
    workspaceDir,
    stateDir,
    outsideDir,
    join: (...parts) => path.join(...parts),
    exists: (p) => fs.existsSync(p),
    readText: (p) => fs.readFileSync(p, 'utf8'),
    writeText: (p, text) => {
      fs.mkdirSync(path.dirname(p), { recursive: true })
      fs.writeFileSync(p, text, 'utf8')
    },
    mkdir: (p) => fs.mkdirSync(p, { recursive: true }),
    symlink: (target, linkPath) => fs.symlinkSync(target, linkPath),
    realpath: (p) => fs.realpathSync(p),
    getCwd: () => process.cwd(),
    chdir: (dir) => process.chdir(dir),
    sha256Base64: (b64) => crypto.createHash('sha256').update(Buffer.from(b64, 'base64')).digest('hex'),
    writeMockOrcaCli: (scriptSource) => {
      const cliFile = path.join(tempRoot, 'mock-orca-cli.mjs')
      fs.writeFileSync(cliFile, scriptSource, { encoding: 'utf8', mode: 0o755 })
      process.env.OVS_ORCA_CLI_PATH = cliFile
      return cliFile
    },
    clearMockOrcaCli: () => {
      delete process.env.OVS_ORCA_CLI_PATH
    },
    cleanup: () => {
      if (prevHome === undefined) delete process.env.HOME
      else process.env.HOME = prevHome
      if (prevStateDir === undefined) delete process.env.OVS_STATE_DIR
      else process.env.OVS_STATE_DIR = prevStateDir
      if (prevCliPath === undefined) delete process.env.OVS_ORCA_CLI_PATH
      else process.env.OVS_ORCA_CLI_PATH = prevCliPath
      fs.rmSync(tempRoot, { recursive: true, force: true })
    }
  }
}

const __mockFilename = fileURLToPath(import.meta.url)
const __mockDirname = path.dirname(__mockFilename)
const MCP_SERVER_SCRIPT_PATH = path.resolve(__mockDirname, 'mcp-server.mjs')

const TEST_CRC32_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i += 1) {
    let c = i
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[i] = c >>> 0
  }
  return table
})()

function testCrc32(buf) {
  let crc = 0xffffffff
  for (let i = 0; i < buf.length; i += 1) {
    crc = TEST_CRC32_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

export function createTinyValidPngAsset() {
  // Minimal valid 1x1 RGBA PNG
  const pngBytes = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
    'base64'
  )
  return {
    base64: pngBytes.toString('base64'),
    byteLength: pngBytes.byteLength,
    sha256: crypto.createHash('sha256').update(pngBytes).digest('hex')
  }
}

export function buildTestDotLottieZipBase64(entries) {
  const localParts = []
  const cdParts = []
  let offset = 0

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8')
    const rawBuf = Buffer.isBuffer(entry.data)
      ? entry.data
      : entry.base64
        ? Buffer.from(entry.base64, 'base64')
        : Buffer.from(String(entry.data ?? ''), 'utf8')
    const method = entry.deflate ? 8 : 0
    const compBuf = method === 8 ? zlib.deflateRawSync(rawBuf) : rawBuf
    const crc = testCrc32(rawBuf)

    const lfh = Buffer.alloc(30)
    lfh.writeUInt32LE(0x04034b50, 0)
    lfh.writeUInt16LE(20, 4)
    lfh.writeUInt16LE(0, 6)
    lfh.writeUInt16LE(method, 8)
    lfh.writeUInt16LE(0, 10)
    lfh.writeUInt16LE(0, 12)
    lfh.writeUInt32LE(crc, 14)
    lfh.writeUInt32LE(compBuf.length, 18)
    lfh.writeUInt32LE(rawBuf.length, 22)
    lfh.writeUInt16LE(nameBuf.length, 26)
    lfh.writeUInt16LE(0, 28)

    localParts.push(lfh, nameBuf, compBuf)

    const cdh = Buffer.alloc(46)
    cdh.writeUInt32LE(0x02014b50, 0)
    cdh.writeUInt16LE(20, 4)
    cdh.writeUInt16LE(20, 6)
    cdh.writeUInt16LE(0, 8)
    cdh.writeUInt16LE(method, 10)
    cdh.writeUInt16LE(0, 12)
    cdh.writeUInt16LE(0, 14)
    cdh.writeUInt32LE(crc, 16)
    cdh.writeUInt32LE(compBuf.length, 20)
    cdh.writeUInt32LE(rawBuf.length, 24)
    cdh.writeUInt16LE(nameBuf.length, 28)
    cdh.writeUInt16LE(0, 30)
    cdh.writeUInt16LE(0, 32)
    cdh.writeUInt16LE(0, 34)
    cdh.writeUInt16LE(0, 36)
    cdh.writeUInt32LE(0, 38)
    cdh.writeUInt32LE(offset, 42)
    cdParts.push(cdh, nameBuf)

    offset += lfh.length + nameBuf.length + compBuf.length
  }

  const cdBuf = Buffer.concat(cdParts)
  const eocd = Buffer.alloc(22)
  eocd.writeUInt32LE(0x06054b50, 0)
  eocd.writeUInt16LE(0, 4)
  eocd.writeUInt16LE(0, 6)
  eocd.writeUInt16LE(entries.length, 8)
  eocd.writeUInt16LE(entries.length, 10)
  eocd.writeUInt32LE(cdBuf.length, 12)
  eocd.writeUInt32LE(offset, 16)
  eocd.writeUInt16LE(0, 20)

  return Buffer.concat([...localParts, cdBuf, eocd]).toString('base64')
}

export async function runMcpToolSequence({ cwd, env = {}, calls = [] }) {
  const childEnv = { ...process.env, OVS_ENABLE_LIVE_BRIDGE: 'false' }
  for (const [k, v] of Object.entries(env)) {
    if (v === undefined) delete childEnv[k]
    else childEnv[k] = String(v)
  }

  const child = spawn(process.execPath, [MCP_SERVER_SCRIPT_PATH], {
    cwd,
    env: childEnv,
    stdio: ['pipe', 'pipe', 'pipe']
  })

  const pending = new Map()
  let nextId = 1
  let stderrText = ''
  child.stderr.on('data', (chunk) => {
    stderrText += chunk.toString('utf8')
  })

  const rl = readline.createInterface({ input: child.stdout })
  rl.on('line', (line) => {
    const trimmed = line.trim()
    if (!trimmed) return
    const msg = JSON.parse(trimmed)
    const entry = pending.get(msg.id)
    if (!entry) return
    pending.delete(msg.id)
    if (msg.error) entry.reject(new Error(`JSON-RPC ${msg.error.code}: ${msg.error.message}`))
    else entry.resolve(msg.result)
  })

  const sendReq = (method, params) => {
    const id = nextId++
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id)
        reject(new Error(`MCP request ${method} timed out. stderr=${stderrText}`))
      }, 8000)
      pending.set(id, {
        resolve: (val) => {
          clearTimeout(timer)
          resolve(val)
        },
        reject: (err) => {
          clearTimeout(timer)
          reject(err)
        }
      })
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
    })
  }

  try {
    await sendReq('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'ovs-worker-test-mcp', version: '1.0.0' }
    })

    const results = []
    for (const call of calls) {
      const res = await sendReq('tools/call', {
        name: call.name,
        arguments: call.args ?? {}
      })
      results.push(res)
    }
    return results
  } finally {
    rl.close()
    child.stdin.end()
    await new Promise((resolve) => {
      const killTimer = setTimeout(() => {
        child.kill('SIGKILL')
        resolve()
      }, 1500)
      child.once('exit', () => {
        clearTimeout(killTimer)
        resolve()
      })
    })
  }
}
