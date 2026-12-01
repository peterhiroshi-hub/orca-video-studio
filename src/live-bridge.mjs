// Shared loopback-guarded HTTP live-bridge client for `ovs.bridge.v1`
// targeting `video-studio-core` at `http://127.0.0.1:5178/api/bridge/v1/*`.
// Imported ONLY by `src/worker.ts` and `src/mcp-server.mjs` (NEVER by sandboxed `src/panel.tsx`).

import {
  BridgeContractError,
  isBridgeErrorCode,
  isLoopbackWorkbenchUrl,
  normalizeStudioState,
  validateRemoteTakes
} from './bridge-core.mjs'

const PROTOCOL_REJECTION_STATUSES = new Set([400, 403, 409, 422])

function normalizeBaseUrl(rawUrl) {
  return String(rawUrl || '').trim().replace(/\/+$/, '')
}

function statusToFallbackCode(status) {
  if (status === 403) return 'UNAUTHORIZED_APPLY'
  if (status === 409) return 'REVISION_CONFLICT'
  return 'INVARIANT_VIOLATION'
}

export function buildBridgeErrorFromHttp(status, body) {
  const payload = body && typeof body === 'object' ? body : {}
  const code = isBridgeErrorCode(payload.code) ? payload.code : statusToFallbackCode(status)
  const message =
    typeof payload.message === 'string' && payload.message.trim()
      ? payload.message.trim()
      : `Live bridge rejected request with HTTP ${status} (${code}).`

  return new BridgeContractError(code, message, {
    committed:
      code === 'UNAUTHORIZED_APPLY'
        ? false
        : typeof payload.committed === 'boolean'
          ? payload.committed
          : undefined,
    currentRevision:
      typeof payload.currentRevision === 'number' ? payload.currentRevision : undefined,
    expectedRevision:
      typeof payload.expectedRevision === 'number' ? payload.expectedRevision : undefined,
    reason: typeof payload.reason === 'string' ? payload.reason : undefined,
    existingClipId:
      typeof payload.existingClipId === 'string' ? payload.existingClipId : undefined
  })
}

async function fetchJsonWithTimeout(url, init, timeoutMs) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, { ...init, signal: controller.signal })
    let body = null
    try {
      body = await response.json()
    } catch {
      body = null
    }
    return { ok: response.ok, status: response.status, body }
  } finally {
    clearTimeout(timer)
  }
}

function makeBridgeStatus(workbenchUrl, reachable, note, now = Date.now()) {
  return {
    mode: reachable ? 'core-linked' : 'standalone',
    workbenchUrl,
    reachable,
    lastCheckedAt: Math.max(0, Math.trunc(now)),
    note
  }
}

function checkProtocolRejection(res) {
  const body = res.body
  if (
    PROTOCOL_REJECTION_STATUSES.has(res.status) ||
    (body && typeof body === 'object' && body.ok === false && isBridgeErrorCode(body.code))
  ) {
    throw buildBridgeErrorFromHttp(res.status, body)
  }
}

export async function probeLiveBridgeHealth(rawWorkbenchUrl, timeoutMs = 600) {
  const workbenchUrl = normalizeBaseUrl(rawWorkbenchUrl)
  const now = Date.now()
  if (!isLoopbackWorkbenchUrl(workbenchUrl)) {
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        'Refused non-loopback workbenchUrl; using standalone trial mode',
        now
      )
    }
  }

  try {
    const res = await fetchJsonWithTimeout(
      `${workbenchUrl}/api/bridge/v1/health`,
      { method: 'GET', headers: { accept: 'application/json' } },
      timeoutMs
    )
    if (res.ok && (!res.body || typeof res.body !== 'object' || res.body.ok !== false)) {
      return {
        reachable: true,
        bridge: makeBridgeStatus(
          workbenchUrl,
          true,
          'Connected to local video-studio-core workbench',
          now
        ),
        health: res.body
      }
    }
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        `Workbench returned HTTP ${res.status}; running standalone trial fallback`,
        now
      )
    }
  } catch {
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        'video-studio-core offline; running standalone trial fallback',
        now
      )
    }
  }
}

export async function fetchLiveBridgeState(rawWorkbenchUrl, timeoutMs = 1500) {
  const workbenchUrl = normalizeBaseUrl(rawWorkbenchUrl)
  const now = Date.now()
  if (!isLoopbackWorkbenchUrl(workbenchUrl)) {
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        'Refused non-loopback workbenchUrl; using standalone trial mode',
        now
      )
    }
  }

  try {
    const res = await fetchJsonWithTimeout(
      `${workbenchUrl}/api/bridge/v1/state`,
      { method: 'GET', headers: { accept: 'application/json' } },
      timeoutMs
    )
    checkProtocolRejection(res)
    if (res.ok && res.body && typeof res.body === 'object') {
      const candidate =
        res.body.state && typeof res.body.state === 'object' ? res.body.state : res.body
      if (candidate.schemaVersion === 'ovs.bridge.v1' && typeof candidate.projectId === 'string') {
        const bridge = makeBridgeStatus(
          workbenchUrl,
          true,
          'Connected to local video-studio-core workbench',
          now
        )
        const normalized = normalizeStudioState(
          { ...candidate, bridge },
          { workbenchUrl, now, bridgeNote: bridge.note }
        )
        return { reachable: true, bridge, state: { ...normalized, bridge } }
      }
    }
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        `Workbench state endpoint returned HTTP ${res.status}; running standalone trial fallback`,
        now
      )
    }
  } catch (err) {
    if (err instanceof BridgeContractError) throw err
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        'video-studio-core offline; running standalone trial fallback',
        now
      )
    }
  }
}

export async function fetchLiveBridgeSelection(rawWorkbenchUrl, timeoutMs = 1500) {
  const workbenchUrl = normalizeBaseUrl(rawWorkbenchUrl)
  const now = Date.now()
  if (!isLoopbackWorkbenchUrl(workbenchUrl)) {
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        'Refused non-loopback workbenchUrl; using standalone trial mode',
        now
      )
    }
  }

  try {
    const res = await fetchJsonWithTimeout(
      `${workbenchUrl}/api/bridge/v1/selection`,
      { method: 'GET', headers: { accept: 'application/json' } },
      timeoutMs
    )
    checkProtocolRejection(res)
    if (res.ok && res.body && typeof res.body === 'object') {
      return {
        reachable: true,
        bridge: makeBridgeStatus(
          workbenchUrl,
          true,
          'Connected to local video-studio-core workbench',
          now
        ),
        selection: res.body
      }
    }
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        `Workbench selection endpoint returned HTTP ${res.status}; running standalone trial fallback`,
        now
      )
    }
  } catch (err) {
    if (err instanceof BridgeContractError) throw err
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        'video-studio-core offline; running standalone trial fallback',
        now
      )
    }
  }
}

export async function postLiveBridgeRoute(rawWorkbenchUrl, routePath, payload, timeoutMs = 1500) {
  const workbenchUrl = normalizeBaseUrl(rawWorkbenchUrl)
  const now = Date.now()
  if (!isLoopbackWorkbenchUrl(workbenchUrl)) {
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        'Refused non-loopback workbenchUrl; using standalone trial mode',
        now
      )
    }
  }

  try {
    const res = await fetchJsonWithTimeout(
      `${workbenchUrl}${routePath}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(payload)
      },
      timeoutMs
    )
    // NEVER silently fall back to standalone on 400/403/409/422 or structured bridge rejection.
    checkProtocolRejection(res)

    if (res.ok && res.body && typeof res.body === 'object') {
      return {
        reachable: true,
        bridge: makeBridgeStatus(
          workbenchUrl,
          true,
          'Connected to local video-studio-core workbench',
          now
        ),
        body: res.body
      }
    }

    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        `Core workbench unavailable (HTTP ${res.status}); dispatched in standalone fallback`,
        now
      )
    }
  } catch (err) {
    if (err instanceof BridgeContractError) throw err
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        'Core workbench unreachable; dispatched in standalone trial fallback',
        now
      )
    }
  }
}

export async function postLiveProposeGeneration(
  rawWorkbenchUrl,
  payload,
  context,
  timeoutMs = 1500
) {
  const workbenchUrl = normalizeBaseUrl(rawWorkbenchUrl)
  const res = await postLiveBridgeRoute(
    workbenchUrl,
    '/api/bridge/v1/propose_generation',
    payload,
    timeoutMs
  )
  if (!res.reachable) {
    return res
  }

  const body = res.body
  const rawTakes =
    Array.isArray(body.takes)
      ? body.takes
      : Array.isArray(body.batch?.takes)
        ? body.batch.takes
        : Array.isArray(body.proposal?.takes)
          ? body.proposal.takes
          : undefined

  let validatedTakes
  if (rawTakes !== undefined) {
    try {
      const batchId =
        (typeof body.batch?.batchId === 'string' && body.batch.batchId.trim()) ||
        (typeof body.proposal?.batchId === 'string' && body.proposal.batchId.trim()) ||
        context.batchId
      validatedTakes = validateRemoteTakes(rawTakes, batchId, context.projectId)
    } catch (validationErr) {
      const detail =
        validationErr instanceof Error ? validationErr.message : 'invalid candidate takes'
      return {
        reachable: false,
        malformed: true,
        detail,
        bridge: makeBridgeStatus(
          workbenchUrl,
          false,
          `Rejected malformed live bridge payload (${detail}); dispatched in standalone fallback`
        )
      }
    }
  }

  const bridge = makeBridgeStatus(
    workbenchUrl,
    true,
    'Batch proxied via local video-studio-core workbench'
  )

  return {
    reachable: true,
    bridge,
    body,
    validatedTakes
  }
}

export async function postLivePromoteTake(rawWorkbenchUrl, payload, timeoutMs = 1500) {
  return postLiveBridgeRoute(rawWorkbenchUrl, '/api/bridge/v1/promote_take', payload, timeoutMs)
}

export async function postLiveUpdateGrade(rawWorkbenchUrl, payload, timeoutMs = 1500) {
  return postLiveBridgeRoute(rawWorkbenchUrl, '/api/bridge/v1/update_grade', payload, timeoutMs)
}

export async function postLiveExportPlan(rawWorkbenchUrl, payload, timeoutMs = 1500) {
  return postLiveBridgeRoute(rawWorkbenchUrl, '/api/bridge/v1/export_plan', payload, timeoutMs)
}
