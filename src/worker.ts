// Trusted worker for Orca Video Studio (`ovs.bridge.v1`).
// Runs in Node on the Orca host; manages persistent project state in `orca.storage`,
// serializes all state transitions via an async mutex (preventing lost updates),
// reads plugin settings (`settings:own`), broadcasts updates to open panels, and optionally
// proxies AI batch requests to a local loopback `video-studio-core` workbench with strict
// payload validation and graceful Standalone Trial fallback.
import type { OrcaWorkerApi } from 'orca/worker'
import {
  buildOtioSummary,
  createDefaultTrialProject,
  DEFAULT_FPS,
  DEFAULT_WORKBENCH_URL,
  dispatchBatchState,
  normalizeStudioState,
  OVS_BRIDGE_SCHEMA_VERSION,
  OVS_STORAGE_KEY,
  parsePreferredModels,
  promoteTakeState,
  setGradePresetState,
  validateRemoteTakes,
  type AiModelId,
  type BridgeStatus,
  type CandidateTake,
  type DispatchBatchInput,
  type StudioProjectState
} from './bridge-contract'
import './protocol'

type StudioSettings = {
  workbenchUrl: string
  enableLiveBridge: boolean
  defaultFps: number
  preferredModels: AiModelId[]
}

const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost', '[::1]'])

function createAsyncMutex() {
  let queue: Promise<void> = Promise.resolve()
  return async function runExclusive<T>(fn: () => Promise<T>): Promise<T> {
    const previous = queue
    let release!: () => void
    queue = new Promise<void>((resolve) => {
      release = resolve
    })
    await previous
    try {
      return await fn()
    } finally {
      release()
    }
  }
}

async function readStudioSettings(orca: OrcaWorkerApi): Promise<StudioSettings> {
  try {
    const all = await orca.settings.get()
    const workbenchUrl =
      typeof all.workbenchUrl === 'string' && all.workbenchUrl.trim()
        ? all.workbenchUrl.trim().replace(/\/+$/, '')
        : DEFAULT_WORKBENCH_URL
    const enableLiveBridge = all.enableLiveBridge === true
    const defaultFps =
      typeof all.defaultFps === 'number' && Number.isFinite(all.defaultFps)
        ? Math.min(120, Math.max(12, Math.round(all.defaultFps)))
        : DEFAULT_FPS
    const preferredModels = parsePreferredModels(all.preferredModels)
    return { workbenchUrl, enableLiveBridge, defaultFps, preferredModels }
  } catch {
    return {
      workbenchUrl: DEFAULT_WORKBENCH_URL,
      enableLiveBridge: false,
      defaultFps: DEFAULT_FPS,
      preferredModels: ['veo', 'kling', 'runway', 'flux', 'comfyui']
    }
  }
}

export function isLoopbackWorkbenchUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl)
    return parsed.protocol === 'http:' && LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase())
  } catch {
    return false
  }
}

async function fetchJsonWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<{ ok: boolean; status: number; body: unknown }> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, { ...init, signal: controller.signal })
    let body: unknown = null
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

async function resolveBridgeStatus(settings: StudioSettings, probeLive: boolean): Promise<BridgeStatus> {
  const now = Date.now()
  if (!settings.enableLiveBridge) {
    return {
      mode: 'standalone',
      workbenchUrl: settings.workbenchUrl,
      reachable: false,
      lastCheckedAt: now,
      note: 'Standalone trial mode (enableLiveBridge=false)'
    }
  }
  if (!isLoopbackWorkbenchUrl(settings.workbenchUrl)) {
    return {
      mode: 'standalone',
      workbenchUrl: settings.workbenchUrl,
      reachable: false,
      lastCheckedAt: now,
      note: 'Refused non-loopback workbenchUrl; using standalone trial mode'
    }
  }
  if (!probeLive) {
    return {
      mode: 'standalone',
      workbenchUrl: settings.workbenchUrl,
      reachable: false,
      lastCheckedAt: now,
      note: 'Live bridge configured; awaiting health probe'
    }
  }

  try {
    const res = await fetchJsonWithTimeout(
      `${settings.workbenchUrl}/api/bridge/v1/health`,
      { method: 'GET', headers: { accept: 'application/json' } },
      600
    )
    if (res.ok) {
      return {
        mode: 'core-linked',
        workbenchUrl: settings.workbenchUrl,
        reachable: true,
        lastCheckedAt: now,
        note: 'Connected to local video-studio-core workbench'
      }
    }
    return {
      mode: 'standalone',
      workbenchUrl: settings.workbenchUrl,
      reachable: false,
      lastCheckedAt: now,
      note: `Workbench returned HTTP ${res.status}; running standalone trial fallback`
    }
  } catch {
    return {
      mode: 'standalone',
      workbenchUrl: settings.workbenchUrl,
      reachable: false,
      lastCheckedAt: now,
      note: 'video-studio-core offline; running standalone trial fallback'
    }
  }
}

async function tryRemoteDispatch(
  orca: OrcaWorkerApi,
  settings: StudioSettings,
  state: StudioProjectState,
  input: DispatchBatchInput,
  batchId: string
): Promise<{ bridge: BridgeStatus; remoteTakes?: CandidateTake[] }> {
  const now = Date.now()
  if (!settings.enableLiveBridge) {
    return {
      bridge: {
        mode: 'standalone',
        workbenchUrl: settings.workbenchUrl,
        reachable: false,
        lastCheckedAt: now,
        note: 'Standalone trial mode (enableLiveBridge=false)'
      }
    }
  }
  if (!isLoopbackWorkbenchUrl(settings.workbenchUrl)) {
    return {
      bridge: {
        mode: 'standalone',
        workbenchUrl: settings.workbenchUrl,
        reachable: false,
        lastCheckedAt: now,
        note: 'Refused non-loopback workbenchUrl; using standalone trial mode'
      }
    }
  }

  try {
    const res = await fetchJsonWithTimeout(
      `${settings.workbenchUrl}/api/bridge/v1/batches`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({
          schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
          projectId: state.projectId,
          revision: state.revision,
          prompt: input.prompt,
          models: input.models,
          durationSec: input.durationSec
        })
      },
      1500
    )
    if (res.ok && res.body && typeof res.body === 'object') {
      const payload = res.body as { takes?: unknown }
      try {
        const validatedTakes = validateRemoteTakes(payload.takes, batchId)
        return {
          bridge: {
            mode: 'core-linked',
            workbenchUrl: settings.workbenchUrl,
            reachable: true,
            lastCheckedAt: now,
            note: 'Batch dispatched via local video-studio-core workbench'
          },
          remoteTakes: validatedTakes
        }
      } catch (validationErr) {
        const detail =
          validationErr instanceof Error ? validationErr.message : 'invalid candidate takes'
        orca.log(`Rejected malformed live bridge payload: ${detail}`)
        return {
          bridge: {
            mode: 'standalone',
            workbenchUrl: settings.workbenchUrl,
            reachable: false,
            lastCheckedAt: now,
            note: `Rejected malformed live bridge payload (${detail}); dispatched in standalone fallback`
          }
        }
      }
    }
    return {
      bridge: {
        mode: 'standalone',
        workbenchUrl: settings.workbenchUrl,
        reachable: false,
        lastCheckedAt: now,
        note: `Core workbench unavailable (HTTP ${res.status}); dispatched in standalone fallback`
      }
    }
  } catch {
    return {
      bridge: {
        mode: 'standalone',
        workbenchUrl: settings.workbenchUrl,
        reachable: false,
        lastCheckedAt: now,
        note: 'Core workbench unreachable; dispatched in standalone trial fallback'
      }
    }
  }
}

async function loadProjectState(
  orca: OrcaWorkerApi,
  settings: StudioSettings,
  options?: { refreshBridge?: boolean }
): Promise<StudioProjectState> {
  const stored = await orca.storage.get(OVS_STORAGE_KEY)
  let state = normalizeStudioState(stored, {
    fps: settings.defaultFps,
    workbenchUrl: settings.workbenchUrl
  })
  const needsInitPersist = stored === null || stored !== state

  let bridgeChanged = false
  if (
    options?.refreshBridge ||
    settings.enableLiveBridge ||
    state.bridge.workbenchUrl !== settings.workbenchUrl
  ) {
    const nextBridge = await resolveBridgeStatus(
      settings,
      Boolean(options?.refreshBridge || settings.enableLiveBridge)
    )
    if (
      nextBridge.mode !== state.bridge.mode ||
      nextBridge.reachable !== state.bridge.reachable ||
      nextBridge.workbenchUrl !== state.bridge.workbenchUrl ||
      nextBridge.note !== state.bridge.note
    ) {
      state = { ...state, bridge: nextBridge }
      bridgeChanged = true
    }
  }

  if (needsInitPersist || bridgeChanged) {
    await orca.storage.set(OVS_STORAGE_KEY, state)
  }
  return state
}

async function persistAndBroadcast(
  orca: OrcaWorkerApi,
  state: StudioProjectState,
  reason: string
): Promise<void> {
  await orca.storage.set(OVS_STORAGE_KEY, state)
  orca.panels.post('studio.stateChanged', { state, reason })
}

export default function activate(orca: OrcaWorkerApi): void {
  const withStateLock = createAsyncMutex()

  orca.panels.handle('studio.getState', (input) =>
    withStateLock(async () => {
      const settings = await readStudioSettings(orca)
      return loadProjectState(orca, settings, { refreshBridge: Boolean(input?.refreshBridge) })
    })
  )

  orca.panels.handle('studio.dispatchBatch', (input) =>
    withStateLock(async () => {
      const settings = await readStudioSettings(orca)
      const current = await loadProjectState(orca, settings)
      const models =
        Array.isArray(input.models) && input.models.length > 0
          ? input.models
          : settings.preferredModels
      const nextBatchId = `batch_${current.projectEpoch}_${String(current.batches.length + 1).padStart(3, '0')}`

      const remote = await tryRemoteDispatch(orca, settings, current, { ...input, models }, nextBatchId)
      const bridgedState: StudioProjectState = { ...current, bridge: remote.bridge }
      const { state, batch } = dispatchBatchState(
        bridgedState,
        { ...input, models },
        { mode: remote.bridge.mode, batchId: nextBatchId, remoteTakes: remote.remoteTakes }
      )
      await persistAndBroadcast(orca, state, 'batch.dispatched')
      orca.log(
        `Dispatched batch ${batch.batchId} (${batch.models.join(', ')}) in ${batch.mode} mode -> rev ${state.revision}`
      )
      return { state, batch }
    })
  )

  orca.panels.handle('studio.promoteTake', (input) =>
    withStateLock(async () => {
      const settings = await readStudioSettings(orca)
      const current = await loadProjectState(orca, settings)
      const { state, clip } = promoteTakeState(current, input)
      await persistAndBroadcast(orca, state, 'take.promoted')
      orca.log(
        `Promoted take ${input.takeId} -> saved clip ${clip.clipId} on ${clip.trackId} (rev ${state.revision})`
      )
      return { state, clip }
    })
  )

  orca.panels.handle('studio.setGradePreset', (input) =>
    withStateLock(async () => {
      const settings = await readStudioSettings(orca)
      const current = await loadProjectState(orca, settings)
      const { state } = setGradePresetState(current, input)
      await persistAndBroadcast(orca, state, 'grade.updated')
      orca.log(
        `Applied grade preset ${input.gradePreset}${input.clipId ? ` on ${input.clipId}` : ' on sequence'} -> rev ${state.revision}`
      )
      return { state }
    })
  )

  orca.panels.handle('studio.exportOtioSummary', () =>
    withStateLock(async () => {
      const settings = await readStudioSettings(orca)
      const current = await loadProjectState(orca, settings)
      return buildOtioSummary(current)
    })
  )

  orca.panels.handle('studio.resetTrialProject', () =>
    withStateLock(async () => {
      const settings = await readStudioSettings(orca)
      const fresh = createDefaultTrialProject({
        fps: settings.defaultFps,
        workbenchUrl: settings.workbenchUrl
      })
      const bridge = await resolveBridgeStatus(settings, settings.enableLiveBridge)
      const state: StudioProjectState = { ...fresh, bridge }
      await persistAndBroadcast(orca, state, 'project.reset')
      orca.log(
        `Reset trial project "${state.projectName}" (${state.projectId}) -> rev ${state.revision}`
      )
      return state
    })
  )

  orca.commands.register('studio.resetTrialProject', () =>
    withStateLock(async () => {
      const settings = await readStudioSettings(orca)
      const fresh = createDefaultTrialProject({
        fps: settings.defaultFps,
        workbenchUrl: settings.workbenchUrl
      })
      const bridge = await resolveBridgeStatus(settings, settings.enableLiveBridge)
      const state: StudioProjectState = { ...fresh, bridge }
      await persistAndBroadcast(orca, state, 'project.reset')
      return `Reset "${state.projectName}" (${state.fps} fps, rev ${state.revision}, epoch ${state.projectEpoch})`
    })
  )

  orca.commands.register('studio.exportOtioSummary', () =>
    withStateLock(async () => {
      const settings = await readStudioSettings(orca)
      const current = await loadProjectState(orca, settings)
      const summary = buildOtioSummary(current)
      return summary.otioJson
    })
  )
}
