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
      typeof payload.existingClipId === 'string' ? payload.existingClipId : undefined,
    upstreamStatus: status
  })
}

function summarizeRawText(rawText) {
  if (typeof rawText !== 'string') return ''
  const compact = rawText.replace(/\s+/g, ' ').trim()
  if (!compact) return ''
  return compact.length > 160 ? `${compact.slice(0, 157)}...` : compact
}

async function fetchJsonWithTimeout(url, init, timeoutMs) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, { ...init, signal: controller.signal })
    const rawText = await response.text()
    let body = null
    let parseError = null
    if (!rawText.trim()) {
      parseError = 'empty response body'
    } else {
      try {
        body = JSON.parse(rawText)
      } catch (err) {
        parseError = err instanceof Error ? err.message : 'invalid JSON'
      }
    }
    return { ok: response.ok, status: response.status, body, parseError, rawText }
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
    (body && typeof body === 'object' && !Array.isArray(body) && body.ok === false && isBridgeErrorCode(body.code))
  ) {
    throw buildBridgeErrorFromHttp(res.status, body)
  }
}

function checkUpstreamResponse(res, endpointLabel) {
  // 1. Propagate structured 400/403/409/422 or bridge-coded rejections first.
  checkProtocolRejection(res)

  // 2. HTTP 5xx from an active upstream workbench MUST surface as UPSTREAM_ERROR (never silently mask).
  if (res.status >= 500 && res.status <= 599) {
    const detail =
      res.body && typeof res.body === 'object' && typeof res.body.message === 'string' && res.body.message.trim()
        ? res.body.message.trim()
        : summarizeRawText(res.rawText)
    throw new BridgeContractError(
      'UPSTREAM_ERROR',
      `Upstream workbench error on ${endpointLabel} (HTTP ${res.status})${detail ? `: ${detail}` : '.'}`,
      {
        committed: false,
        upstreamStatus: res.status,
        reason: 'upstream_http_5xx'
      }
    )
  }

  // 3. Any other non-2xx HTTP status from the upstream workbench surfaces structured UPSTREAM_ERROR.
  if (!res.ok) {
    const detail =
      res.body && typeof res.body === 'object' && typeof res.body.message === 'string' && res.body.message.trim()
        ? res.body.message.trim()
        : summarizeRawText(res.rawText)
    throw new BridgeContractError(
      'UPSTREAM_ERROR',
      `Upstream workbench returned unexpected HTTP ${res.status} on ${endpointLabel}${detail ? `: ${detail}` : '.'}`,
      {
        committed: false,
        upstreamStatus: res.status,
        reason: 'upstream_http_error'
      }
    )
  }

  // 4. Malformed / non-JSON / non-object HTTP 2xx body MUST surface as structured diagnostic error.
  if (res.parseError || !res.body || typeof res.body !== 'object' || Array.isArray(res.body)) {
    throw new BridgeContractError(
      'UPSTREAM_ERROR',
      `Upstream workbench returned malformed/non-JSON response on ${endpointLabel} (HTTP ${res.status}): ${res.parseError || 'expected JSON object'}.`,
      {
        committed: false,
        upstreamStatus: res.status,
        reason: 'upstream_malformed_json'
      }
    )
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
    if (
      res.ok &&
      !res.parseError &&
      res.body &&
      typeof res.body === 'object' &&
      !Array.isArray(res.body) &&
      res.body.ok !== false
    ) {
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
      upstreamStatus: res.status,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        res.parseError
          ? `Workbench health endpoint returned malformed/non-JSON response (HTTP ${res.status})`
          : `Workbench returned HTTP ${res.status}; running standalone trial fallback`,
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
    checkUpstreamResponse(res, 'GET /api/bridge/v1/state')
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
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Upstream workbench state endpoint returned malformed ovs.bridge.v1 payload (HTTP ${res.status}).`,
      {
        committed: false,
        upstreamStatus: res.status,
        reason: 'upstream_invalid_state'
      }
    )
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
    checkUpstreamResponse(res, 'GET /api/bridge/v1/selection')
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
    // NEVER silently fall back to standalone on 400/403/409/422, HTTP 5xx, or malformed/non-JSON responses.
    checkUpstreamResponse(res, `POST ${routePath}`)

    return {
      reachable: true,
      status: res.status,
      bridge: makeBridgeStatus(
        workbenchUrl,
        true,
        'Connected to local video-studio-core workbench',
        now
      ),
      body: res.body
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
      throw new BridgeContractError(
        'INVARIANT_VIOLATION',
        `Rejected malformed live bridge payload (${detail}).`,
        {
          committed: false,
          upstreamStatus: res.status ?? 200,
          reason: 'malformed_bridge_takes'
        }
      )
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

export async function postLiveUpsertAssetLock(rawWorkbenchUrl, payload, timeoutMs = 1500) {
  return postLiveBridgeRoute(rawWorkbenchUrl, '/api/bridge/v1/upsert_asset_lock', payload, timeoutMs)
}

export async function postLiveUpsertVoiceProfile(rawWorkbenchUrl, payload, timeoutMs = 1500) {
  return postLiveBridgeRoute(
    rawWorkbenchUrl,
    '/api/bridge/v1/upsert_voice_profile',
    payload,
    timeoutMs
  )
}

export async function postLiveProposeAvSync(rawWorkbenchUrl, payload, timeoutMs = 1500) {
  return postLiveBridgeRoute(rawWorkbenchUrl, '/api/bridge/v1/propose_av_sync', payload, timeoutMs)
}

export async function fetchLiveExternalConnectors(rawWorkbenchUrl, timeoutMs = 1500) {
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
      `${workbenchUrl}/api/bridge/v1/external_connectors`,
      { method: 'GET', headers: { accept: 'application/json' } },
      timeoutMs
    )
    checkUpstreamResponse(res, 'GET /api/bridge/v1/external_connectors')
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
  } catch (err) {
    if (err instanceof BridgeContractError) throw err
    return {
      reachable: false,
      bridge: makeBridgeStatus(
        workbenchUrl,
        false,
        'video-studio-core offline; running built-in baseline connectors',
        now
      )
    }
  }
}

export async function postLiveInvokeExternalConnector(rawWorkbenchUrl, payload, timeoutMs = 1500) {
  return postLiveBridgeRoute(
    rawWorkbenchUrl,
    '/api/bridge/v1/invoke_external_connector',
    payload,
    timeoutMs
  )
}

export async function postLiveApplyBotPatch(rawWorkbenchUrl, payload, timeoutMs = 1500) {
  return postLiveBridgeRoute(rawWorkbenchUrl, '/api/bridge/v1/apply_bot_patch', payload, timeoutMs)
}

export async function postLiveGitHubSyncAction(rawWorkbenchUrl, payload, timeoutMs = 1500) {
  return postLiveBridgeRoute(
    rawWorkbenchUrl,
    '/api/bridge/v1/github_sync_action',
    payload,
    timeoutMs
  )
}
