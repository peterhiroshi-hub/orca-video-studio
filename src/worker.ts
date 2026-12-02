// Trusted worker for Orca Video Studio (`ovs.bridge.v1`).
// Runs in Node on the Orca host; manages persistent project state in `orca.storage`,
// serializes all state transitions via an async mutex (preventing lost updates),
// reads plugin settings (`settings:own`), broadcasts updates to open panels, and
// proxies all `/api/bridge/v1/*` routes to a local loopback `video-studio-core`
// workbench (`http://127.0.0.1:5178`) when `enableLiveBridge` is true, propagating
// protocol/guardrail rejections (400/403/409/422) directly without silent fallback.
import type { OrcaWorkerApi } from 'orca/worker'
import { createOrcaWorkerHostAdapter } from './adapters/orca-host-adapter'
import {
  applyBotPatchState,
  assertLockedHostActor,
  assertProtocolVersion,
  assertSafeRevision,
  BridgeContractError,
  buildExportPlan,
  buildOtioSummary,
  createDefaultTrialProject,
  DEFAULT_FPS,
  DEFAULT_WORKBENCH_URL,
  getSelectionState,
  invokeExternalConnectorState,
  isLoopbackWorkbenchUrl,
  listExternalConnectorsState,
  LOCKED_HOST_ACTOR,
  normalizeStudioState,
  OVS_BRIDGE_SCHEMA_VERSION,
  OVS_CORE_SCHEMA_VERSION,
  OVS_STORAGE_KEY,
  parsePreferredModels,
  promoteTakeState,
  proposeAvSyncState,
  proposeGenerationState,
  resolveActorAndApplyMode,
  updateGradeState,
  upsertAssetLockState,
  upsertVoiceProfileState,
  type AiModelId,
  type ApplyBotPatchInput,
  type ApplyBotPatchResult,
  type AssetConsistencyLock,
  type AvSyncAnchor,
  type BotDrivenParameterPatch,
  type BridgeStatus,
  type ExportPlanInput,
  type ExternalConnectorExecution,
  type GenerationBatch,
  type InvokeExternalConnectorInput,
  type InvokeExternalConnectorResult,
  type ListExternalConnectorsInput,
  type ListExternalConnectorsResult,
  type OtioExportSummary,
  type PromoteTakeInput,
  type PromoteTakeResult,
  type ProposeAvSyncInput,
  type ProposeAvSyncResult,
  type ProposeGenerationInput,
  type ProposeGenerationResult,
  type SavedClip,
  type SelectionSnapshot,
  type StudioProjectState,
  type UpdateGradeInput,
  type UpdateGradeResult,
  type UpsertAssetLockInput,
  type UpsertAssetLockResult,
  type UpsertVoiceProfileInput,
  type UpsertVoiceProfileResult,
  type VoiceProfile
} from './bridge-contract'
import {
  executeGitHubSyncActionFromEnv,
  type GitHubSyncActionInput,
  type GitHubSyncActionResult
} from './github-sync.mjs'
import {
  fetchLiveBridgeSelection,
  fetchLiveBridgeState,
  fetchLiveExternalConnectors,
  postLiveApplyBotPatch,
  postLiveExportPlan,
  postLiveGitHubSyncAction,
  postLiveInvokeExternalConnector,
  postLivePromoteTake,
  postLiveProposeAvSync,
  postLiveProposeGeneration,
  postLiveUpdateGrade,
  postLiveUpsertAssetLock,
  postLiveUpsertVoiceProfile,
  probeLiveBridgeHealth
} from './live-bridge.mjs'
import './protocol'

export { isLoopbackWorkbenchUrl }

type StudioSettings = {
  workbenchUrl: string
  enableLiveBridge: boolean
  defaultFps: number
  preferredModels: AiModelId[]
}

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

async function resolveBridgeStatus(
  settings: StudioSettings,
  probeLive: boolean
): Promise<BridgeStatus> {
  const now = Math.max(0, Math.trunc(Date.now()))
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
  const probe = await probeLiveBridgeHealth(settings.workbenchUrl, 600)
  return probe.bridge
}

async function loadLocalProjectState(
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
    state.bridge.workbenchUrl !== settings.workbenchUrl ||
    (!settings.enableLiveBridge && state.bridge.mode === 'core-linked')
  ) {
    const nextBridge = await resolveBridgeStatus(
      settings,
      Boolean(options?.refreshBridge && settings.enableLiveBridge)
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

async function loadProjectState(
  orca: OrcaWorkerApi,
  settings: StudioSettings,
  options?: { refreshBridge?: boolean }
): Promise<StudioProjectState> {
  if (settings.enableLiveBridge) {
    const live = await fetchLiveBridgeState(settings.workbenchUrl, 1200)
    if (live.reachable && live.state) {
      await orca.storage.set(OVS_STORAGE_KEY, live.state)
      return live.state
    }
    const local = await loadLocalProjectState(orca, settings, { refreshBridge: false })
    if (
      local.bridge.mode !== live.bridge.mode ||
      local.bridge.reachable !== live.bridge.reachable ||
      local.bridge.note !== live.bridge.note ||
      local.bridge.workbenchUrl !== live.bridge.workbenchUrl
    ) {
      const updated = { ...local, bridge: live.bridge }
      await orca.storage.set(OVS_STORAGE_KEY, updated)
      return updated
    }
    return local
  }

  return loadLocalProjectState(orca, settings, options)
}

async function persistAndBroadcast(
  orca: OrcaWorkerApi,
  state: StudioProjectState,
  reason: string
): Promise<void> {
  await orca.storage.set(OVS_STORAGE_KEY, state)
  orca.panels.post('studio.stateChanged', { state, reason })
}

async function assertCanResetTrialProject(
  orca: OrcaWorkerApi,
  settings: StudioSettings,
  input: { schemaVersion?: string; actor?: unknown; confirmStandaloneReset?: boolean } | undefined,
  requireConfirmation: boolean
): Promise<BridgeStatus> {
  assertProtocolVersion(input)
  assertLockedHostActor(input, { surface: 'Plugin RPC' })

  if (requireConfirmation && input?.confirmStandaloneReset !== true) {
    throw new BridgeContractError(
      'UNAUTHORIZED_APPLY',
      'studio.resetTrialProject requires explicit { confirmStandaloneReset: true } in standalone trial mode.',
      { committed: false, reason: 'reset_confirmation_required' }
    )
  }

  const stored = (await orca.storage.get(OVS_STORAGE_KEY)) as Partial<StudioProjectState> | null
  if (stored?.bridge?.mode === 'core-linked' && stored?.bridge?.reachable === true) {
    throw new BridgeContractError(
      'UNAUTHORIZED_APPLY',
      'Cannot reset trial project while linked to a live video-studio-core workbench (core-linked mode).',
      { committed: false, reason: 'core_linked_reset_forbidden' }
    )
  }

  const bridge = await resolveBridgeStatus(settings, settings.enableLiveBridge)
  if (bridge.mode === 'core-linked' || bridge.reachable) {
    throw new BridgeContractError(
      'UNAUTHORIZED_APPLY',
      'Cannot reset trial project while a live video-studio-core workbench is reachable (core-linked mode).',
      { committed: false, reason: 'core_linked_reset_forbidden' }
    )
  }

  return bridge
}

export default function activate(orca: OrcaWorkerApi): void {
  const withStateLock = createAsyncMutex()
  const hostAdapter = createOrcaWorkerHostAdapter(orca)

  orca.panels.handle('studio.get_state', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      return loadProjectState(orca, settings, { refreshBridge: Boolean(input?.refreshBridge) })
    })
  )

  orca.panels.handle('studio.get_selection', (input) =>
    withStateLock(async (): Promise<SelectionSnapshot> => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      if (settings.enableLiveBridge) {
        const live = await fetchLiveBridgeSelection(settings.workbenchUrl, 1200)
        if (live.reachable && live.selection) {
          const sel = live.selection as Record<string, unknown>
          const fallback = await loadLocalProjectState(orca, settings, { refreshBridge: false })
          return {
            schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
            coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
            projectId:
              typeof sel.projectId === 'string' && sel.projectId.trim()
                ? sel.projectId
                : fallback.projectId,
            revision: typeof sel.revision === 'number' ? sel.revision : fallback.revision,
            playhead:
              (sel.playhead as SelectionSnapshot['playhead'] | undefined) ?? fallback.playhead,
            selectionAnchor:
              (sel.selectionAnchor as SelectionSnapshot['selectionAnchor']) ?? null
          }
        }
      }
      const current = await loadLocalProjectState(orca, settings)
      return getSelectionState(current, input, { surface: 'Plugin RPC' })
    })
  )

  orca.panels.handle('studio.propose_generation', (input: ProposeGenerationInput) =>
    withStateLock(async (): Promise<ProposeGenerationResult> => {
      assertProtocolVersion(input)
      // Hard-lock plugin RPC identity to "orca-plugin" and applyMode to "propose_only" before any live HTTP request or local state read.
      const { actor, applyMode } = resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      const models =
        Array.isArray(input?.models) && input.models.length > 0
          ? input.models
          : settings.preferredModels
      const nextBatchId = `batch_${current.projectEpoch}_${String(current.batches.length + 1).padStart(3, '0')}`

      let bridgeOverride: BridgeStatus | undefined

      if (settings.enableLiveBridge) {
        const live = await postLiveProposeGeneration(
          settings.workbenchUrl,
          {
            schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
            expectedRevision: input?.expectedRevision ?? current.revision,
            ...(input?.expectedProjectId ? { expectedProjectId: input.expectedProjectId } : {}),
            actor,
            applyMode,
            prompt: input?.prompt,
            models,
            ...(input?.durationSec !== undefined ? { durationSec: input.durationSec } : {}),
            ...(input?.targetTrackId ? { targetTrackId: input.targetTrackId } : {}),
            ...(input?.targetClipId ? { targetClipId: input.targetClipId } : {}),
            ...(input?.reason !== undefined ? { reason: input.reason } : {})
          },
          { batchId: nextBatchId, projectId: current.projectId },
          1500
        )

        if (live.reachable && live.body) {
          // Defense-in-depth: never allow orca-plugin commit even if remote returned 200.
          resolveActorAndApplyMode({ actor: LOCKED_HOST_ACTOR, applyMode }, { surface: 'Plugin RPC' })
          const body = live.body
          const remoteState =
            body.state && typeof body.state === 'object'
              ? {
                  ...normalizeStudioState(body.state, {
                    fps: settings.defaultFps,
                    workbenchUrl: settings.workbenchUrl
                  }),
                  bridge: live.bridge
                }
              : undefined

          if (body.committed === false || (applyMode === 'propose_only' && body.proposal)) {
            return {
              ok: true,
              committed: false,
              proposal: (body.proposal as Record<string, unknown> | undefined) ?? body,
              ...(body.batch ? { batch: body.batch as GenerationBatch } : {}),
              state: remoteState ?? { ...current, bridge: live.bridge }
            }
          }

          if (remoteState) {
            await persistAndBroadcast(orca, remoteState, 'batch.dispatched')
            return {
              ok: true,
              committed: true,
              state: remoteState,
              batch: (body.batch as GenerationBatch | undefined) ?? remoteState.batches[0]
            }
          }

          if (live.validatedTakes) {
            const bridgedState: StudioProjectState = { ...current, bridge: live.bridge }
            const result = proposeGenerationState(
              bridgedState,
              { ...input, models, actor: LOCKED_HOST_ACTOR, applyMode },
              {
                mode: 'core-linked',
                batchId: nextBatchId,
                remoteTakes: live.validatedTakes,
                surface: 'Plugin RPC'
              }
            )
            if (result.committed) {
              await persistAndBroadcast(orca, result.state, 'batch.dispatched')
            }
            return result
          }
        }

        bridgeOverride = live.bridge
      }

      const baseState = bridgeOverride ? { ...current, bridge: bridgeOverride } : current
      const result = proposeGenerationState(
        baseState,
        { ...input, models, actor: LOCKED_HOST_ACTOR, applyMode },
        {
          mode: baseState.bridge.mode,
          batchId: nextBatchId,
          surface: 'Plugin RPC'
        }
      )

      if (result.committed) {
        await persistAndBroadcast(orca, result.state, 'batch.dispatched')
        orca.log(
          `Dispatched batch ${result.batch?.batchId ?? nextBatchId} (${models.join(', ')}) in ${result.state.bridge.mode} mode -> rev ${result.state.revision}`
        )
      }
      return result
    })
  )

  orca.panels.handle('studio.promote_take', (input: PromoteTakeInput) =>
    withStateLock(async (): Promise<PromoteTakeResult> => {
      assertProtocolVersion(input)
      // Hard-lock plugin RPC identity to "orca-plugin" and applyMode to "propose_only" before any live HTTP request or local state read.
      const { actor, applyMode } = resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })

      if (settings.enableLiveBridge) {
        const live = await postLivePromoteTake(
          settings.workbenchUrl,
          {
            schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
            expectedRevision: input?.expectedRevision,
            ...(input?.expectedProjectId ? { expectedProjectId: input.expectedProjectId } : {}),
            actor,
            applyMode,
            batchId: input?.batchId,
            takeId: input?.takeId,
            ...(input?.variantId ? { variantId: input.variantId } : {}),
            targetTrackId: input?.targetTrackId ?? 'V1',
            ...(input?.targetAnchor !== undefined ? { targetAnchor: input.targetAnchor } : {}),
            ...(input?.clipName ? { clipName: input.clipName } : {}),
            ...(input?.reason !== undefined ? { reason: input.reason } : {})
          },
          1500
        )

        if (live.reachable && live.body) {
          resolveActorAndApplyMode({ actor: LOCKED_HOST_ACTOR, applyMode }, { surface: 'Plugin RPC' })
          const body = live.body
          const remoteState =
            body.state && typeof body.state === 'object'
              ? {
                  ...normalizeStudioState(body.state, {
                    fps: settings.defaultFps,
                    workbenchUrl: settings.workbenchUrl
                  }),
                  bridge: live.bridge
                }
              : { ...current, bridge: live.bridge }
          const committed = body.committed === true
          if (committed && body.state) {
            await persistAndBroadcast(orca, remoteState, 'take.promoted')
          }
          return {
            ok: true,
            committed,
            ...(body.proposal ? { proposal: body.proposal as Record<string, unknown> } : {}),
            ...(body.clip ? { clip: body.clip as SavedClip } : {}),
            state: remoteState
          }
        }
      }

      const result = promoteTakeState(
        current,
        { ...input, actor: LOCKED_HOST_ACTOR, applyMode },
        { surface: 'Plugin RPC' }
      )
      if (result.committed) {
        await persistAndBroadcast(orca, result.state, 'take.promoted')
        orca.log(
          `Promoted take ${input.takeId} -> saved clip ${result.clip?.clipId ?? 'unknown'} on ${result.clip?.trackId ?? 'V1'} (rev ${result.state.revision})`
        )
      }
      return result
    })
  )

  orca.panels.handle('studio.update_grade', (input: UpdateGradeInput) =>
    withStateLock(async (): Promise<UpdateGradeResult> => {
      assertProtocolVersion(input)
      // Hard-lock plugin RPC identity to "orca-plugin" and applyMode to "propose_only" before any live HTTP request or local state read.
      const { actor, applyMode } = resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      const targetClipId = input?.targetClipId ?? input?.clipId ?? null

      if (settings.enableLiveBridge) {
        const live = await postLiveUpdateGrade(
          settings.workbenchUrl,
          {
            schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
            expectedRevision: input?.expectedRevision,
            ...(input?.expectedProjectId ? { expectedProjectId: input.expectedProjectId } : {}),
            actor,
            applyMode,
            gradePreset: input?.gradePreset,
            ...(input?.lutIntensity !== undefined ? { lutIntensity: input.lutIntensity } : {}),
            ...(targetClipId ? { targetClipId } : {}),
            ...(input?.gradeParams !== undefined ? { gradeParams: input.gradeParams } : {}),
            ...(input?.reason !== undefined ? { reason: input.reason } : {})
          },
          1500
        )

        if (live.reachable && live.body) {
          resolveActorAndApplyMode({ actor: LOCKED_HOST_ACTOR, applyMode }, { surface: 'Plugin RPC' })
          const body = live.body
          const remoteState =
            body.state && typeof body.state === 'object'
              ? {
                  ...normalizeStudioState(body.state, {
                    fps: settings.defaultFps,
                    workbenchUrl: settings.workbenchUrl
                  }),
                  bridge: live.bridge
                }
              : { ...current, bridge: live.bridge }
          const committed = body.committed === true
          if (committed && body.state) {
            await persistAndBroadcast(orca, remoteState, 'grade.updated')
          }
          return {
            ok: true,
            committed,
            ...(body.proposal ? { proposal: body.proposal as Record<string, unknown> } : {}),
            state: remoteState
          }
        }
      }

      const result = updateGradeState(
        current,
        { ...input, targetClipId, actor: LOCKED_HOST_ACTOR, applyMode },
        { surface: 'Plugin RPC' }
      )
      if (result.committed) {
        await persistAndBroadcast(orca, result.state, 'grade.updated')
        orca.log(
          `Applied grade preset ${input.gradePreset}${targetClipId ? ` on ${targetClipId}` : ' on sequence'} -> rev ${result.state.revision}`
        )
      }
      return result
    })
  )

  orca.panels.handle('studio.export_plan', (input?: ExportPlanInput) =>
    withStateLock(async (): Promise<OtioExportSummary> => {
      assertProtocolVersion(input)
      const { actor } = resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      const format = input?.format ?? 'otio'

      if (settings.enableLiveBridge) {
        const live = await postLiveExportPlan(
          settings.workbenchUrl,
          {
            schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
            format,
            ...(input?.expectedRevision !== undefined
              ? { expectedRevision: input.expectedRevision }
              : {}),
            actor
          },
          1500
        )

        if (live.reachable && live.body) {
          const body = live.body
          const remoteState =
            body.state && typeof body.state === 'object'
              ? normalizeStudioState(body.state, {
                  fps: settings.defaultFps,
                  workbenchUrl: settings.workbenchUrl
                })
              : current
          const fallbackSummary = buildOtioSummary(remoteState)
          const planObj =
            body.plan && typeof body.plan === 'object'
              ? (body.plan as Record<string, unknown>)
              : undefined
          const summaryObj =
            (body.otioSummary && typeof body.otioSummary === 'object'
              ? (body.otioSummary as Record<string, unknown>)
              : planObj?.summary && typeof planObj.summary === 'object'
                ? (planObj.summary as Record<string, unknown>)
                : undefined) ?? {}
          const otioJson =
            typeof body.otioJson === 'string'
              ? body.otioJson
              : typeof planObj?.otioJson === 'string'
                ? planObj.otioJson
                : fallbackSummary.otioJson
          return {
            ok: true,
            schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
            coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
            format: (body.format as OtioExportSummary['format']) ?? format,
            otioVersion: '0.16.0',
            projectId:
              typeof body.projectId === 'string' ? body.projectId : remoteState.projectId,
            projectName:
              typeof body.projectName === 'string'
                ? body.projectName
                : remoteState.projectName,
            revision: typeof body.revision === 'number' ? body.revision : remoteState.revision,
            fps: typeof body.fps === 'number' ? body.fps : remoteState.fps,
            trackCount:
              typeof body.trackCount === 'number'
                ? body.trackCount
                : typeof summaryObj.trackCount === 'number'
                  ? summaryObj.trackCount
                  : fallbackSummary.trackCount,
            clipCount:
              typeof body.clipCount === 'number'
                ? body.clipCount
                : typeof summaryObj.clipCount === 'number'
                  ? summaryObj.clipCount
                  : fallbackSummary.clipCount,
            totalDurationSec:
              typeof body.totalDurationSec === 'number'
                ? body.totalDurationSec
                : fallbackSummary.totalDurationSec,
            otioJson
          }
        }
      }

      return buildExportPlan(
        current,
        { ...input, actor: LOCKED_HOST_ACTOR, format },
        { surface: 'Plugin RPC' }
      )
    })
  )

  orca.panels.handle('studio.upsert_asset_lock', (input: UpsertAssetLockInput) =>
    withStateLock(async (): Promise<UpsertAssetLockResult> => {
      assertProtocolVersion(input)
      const { actor, applyMode } = resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })

      if (settings.enableLiveBridge) {
        const live = await postLiveUpsertAssetLock(
          settings.workbenchUrl,
          { ...input, schemaVersion: OVS_BRIDGE_SCHEMA_VERSION, actor, applyMode },
          1500
        )
        if (live.reachable && live.body) {
          resolveActorAndApplyMode({ actor: LOCKED_HOST_ACTOR, applyMode }, { surface: 'Plugin RPC' })
          const body = live.body
          const remoteState =
            body.state && typeof body.state === 'object'
              ? {
                  ...normalizeStudioState(body.state, {
                    fps: settings.defaultFps,
                    workbenchUrl: settings.workbenchUrl
                  }),
                  bridge: live.bridge
                }
              : { ...current, bridge: live.bridge }
          return {
            ok: true,
            committed: false,
            ...(body.proposal ? { proposal: body.proposal as Record<string, unknown> } : {}),
            assetLock: body.assetLock as AssetConsistencyLock,
            state: remoteState
          }
        }
      }

      return upsertAssetLockState(
        current,
        { ...input, actor: LOCKED_HOST_ACTOR, applyMode },
        { surface: 'Plugin RPC' }
      )
    })
  )

  orca.panels.handle('studio.upsert_voice_profile', (input: UpsertVoiceProfileInput) =>
    withStateLock(async (): Promise<UpsertVoiceProfileResult> => {
      assertProtocolVersion(input)
      const { actor, applyMode } = resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })

      if (settings.enableLiveBridge) {
        const live = await postLiveUpsertVoiceProfile(
          settings.workbenchUrl,
          { ...input, schemaVersion: OVS_BRIDGE_SCHEMA_VERSION, actor, applyMode },
          1500
        )
        if (live.reachable && live.body) {
          resolveActorAndApplyMode({ actor: LOCKED_HOST_ACTOR, applyMode }, { surface: 'Plugin RPC' })
          const body = live.body
          const remoteState =
            body.state && typeof body.state === 'object'
              ? {
                  ...normalizeStudioState(body.state, {
                    fps: settings.defaultFps,
                    workbenchUrl: settings.workbenchUrl
                  }),
                  bridge: live.bridge
                }
              : { ...current, bridge: live.bridge }
          return {
            ok: true,
            committed: false,
            ...(body.proposal ? { proposal: body.proposal as Record<string, unknown> } : {}),
            voiceProfile: body.voiceProfile as VoiceProfile,
            state: remoteState
          }
        }
      }

      return upsertVoiceProfileState(
        current,
        { ...input, actor: LOCKED_HOST_ACTOR, applyMode },
        { surface: 'Plugin RPC' }
      )
    })
  )

  orca.panels.handle('studio.propose_av_sync', (input: ProposeAvSyncInput) =>
    withStateLock(async (): Promise<ProposeAvSyncResult> => {
      assertProtocolVersion(input)
      const { actor, applyMode } = resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })

      if (settings.enableLiveBridge) {
        const live = await postLiveProposeAvSync(
          settings.workbenchUrl,
          { ...input, schemaVersion: OVS_BRIDGE_SCHEMA_VERSION, actor, applyMode },
          1500
        )
        if (live.reachable && live.body) {
          resolveActorAndApplyMode({ actor: LOCKED_HOST_ACTOR, applyMode }, { surface: 'Plugin RPC' })
          const body = live.body
          const remoteState =
            body.state && typeof body.state === 'object'
              ? {
                  ...normalizeStudioState(body.state, {
                    fps: settings.defaultFps,
                    workbenchUrl: settings.workbenchUrl
                  }),
                  bridge: live.bridge
                }
              : { ...current, bridge: live.bridge }
          return {
            ok: true,
            committed: false,
            ...(body.proposal ? { proposal: body.proposal as Record<string, unknown> } : {}),
            syncAnchor: body.syncAnchor as AvSyncAnchor,
            state: remoteState
          }
        }
      }

      return proposeAvSyncState(
        current,
        { ...input, actor: LOCKED_HOST_ACTOR, applyMode },
        { surface: 'Plugin RPC' }
      )
    })
  )

  orca.panels.handle('studio.list_external_connectors', (input?: ListExternalConnectorsInput) =>
    withStateLock(async (): Promise<ListExternalConnectorsResult> => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })

      if (settings.enableLiveBridge) {
        const live = await fetchLiveExternalConnectors(settings.workbenchUrl, 1200)
        if (live.reachable && live.body && Array.isArray(live.body.connectors)) {
          return live.body as unknown as ListExternalConnectorsResult
        }
      }

      return listExternalConnectorsState(
        current,
        { ...input, actor: LOCKED_HOST_ACTOR },
        { surface: 'Plugin RPC' }
      )
    })
  )

  orca.panels.handle('studio.invoke_external_connector', (input: InvokeExternalConnectorInput) =>
    withStateLock(async (): Promise<InvokeExternalConnectorResult> => {
      assertProtocolVersion(input)
      const { actor, applyMode } = resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })

      if (settings.enableLiveBridge) {
        const live = await postLiveInvokeExternalConnector(
          settings.workbenchUrl,
          { ...input, schemaVersion: OVS_BRIDGE_SCHEMA_VERSION, actor, applyMode },
          1500
        )
        if (live.reachable && live.body) {
          resolveActorAndApplyMode({ actor: LOCKED_HOST_ACTOR, applyMode }, { surface: 'Plugin RPC' })
          const body = live.body
          const remoteState =
            body.state && typeof body.state === 'object'
              ? {
                  ...normalizeStudioState(body.state, {
                    fps: settings.defaultFps,
                    workbenchUrl: settings.workbenchUrl
                  }),
                  bridge: live.bridge
                }
              : { ...current, bridge: live.bridge }
          return {
            ok: true,
            committed: false,
            ...(body.proposal ? { proposal: body.proposal as Record<string, unknown> } : {}),
            execution: body.execution as ExternalConnectorExecution,
            state: remoteState
          }
        }
      }

      return invokeExternalConnectorState(
        current,
        { ...input, actor: LOCKED_HOST_ACTOR, applyMode },
        { surface: 'Plugin RPC' }
      )
    })
  )

  hostAdapter.panelMessaging.handle<ApplyBotPatchInput, ApplyBotPatchResult>(
    'studio.apply_bot_patch',
    (input) =>
      withStateLock(async (): Promise<ApplyBotPatchResult> => {
        assertProtocolVersion(input)
        const { actor, applyMode } = resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
        const rawPatch = input?.patch && typeof input.patch === 'object' ? input.patch : input
        if (rawPatch?.mode === 'human_confirmed_apply') {
          throw new BridgeContractError(
            'UNAUTHORIZED_APPLY',
            'Actor "orca-plugin" cannot directly commit or send patch.mode="human_confirmed_apply" for studio.apply_bot_patch; use applyMode="propose_only" and patch.mode="propose_only".',
            { committed: false, reason: 'unauthorized_direct_commit' }
          )
        }
        const settings = await readStudioSettings(orca)
        const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })

        if (settings.enableLiveBridge) {
          const live = await postLiveApplyBotPatch(
            settings.workbenchUrl,
            { ...input, schemaVersion: OVS_BRIDGE_SCHEMA_VERSION, actor, applyMode },
            1500
          )
          if (live.reachable && live.body) {
            resolveActorAndApplyMode(
              { actor: LOCKED_HOST_ACTOR, applyMode },
              { surface: 'Plugin RPC' }
            )
            const body = live.body
            const remoteState =
              body.state && typeof body.state === 'object'
                ? {
                    ...normalizeStudioState(body.state, {
                      fps: settings.defaultFps,
                      workbenchUrl: settings.workbenchUrl
                    }),
                    bridge: live.bridge
                  }
                : { ...current, bridge: live.bridge }
            return {
              ok: true,
              committed: false,
              ...(body.proposal ? { proposal: body.proposal as Record<string, unknown> } : {}),
              patch: (body.patch ?? rawPatch) as BotDrivenParameterPatch,
              state: remoteState
            }
          }
        }

        return applyBotPatchState(
          current,
          { ...input, actor: LOCKED_HOST_ACTOR, applyMode },
          { surface: 'Plugin RPC' }
        )
      })
  )

  hostAdapter.panelMessaging.handle<GitHubSyncActionInput, GitHubSyncActionResult>(
    'studio.github_sync_action',
    (input) =>
      withStateLock(async (): Promise<GitHubSyncActionResult> => {
        assertProtocolVersion(input)
        const { actor, applyMode } = resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
        const settings = await readStudioSettings(orca)
        const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })

        if (input?.expectedRevision !== undefined) {
          assertSafeRevision(input.expectedRevision, 'expectedRevision')
          if (input.expectedRevision !== current.revision) {
            throw new BridgeContractError(
              'REVISION_CONFLICT',
              `Expected revision ${input.expectedRevision} does not match current project revision ${current.revision}.`,
              {
                committed: false,
                currentRevision: current.revision,
                expectedRevision: input.expectedRevision
              }
            )
          }
        }

        if (settings.enableLiveBridge) {
          const live = await postLiveGitHubSyncAction(
            settings.workbenchUrl,
            { ...input, schemaVersion: OVS_BRIDGE_SCHEMA_VERSION, actor, applyMode },
            1500
          )
          if (live.reachable && live.body) {
            return live.body as unknown as GitHubSyncActionResult
          }
        }

        return executeGitHubSyncActionFromEnv({
          ...input,
          actor: LOCKED_HOST_ACTOR,
          applyMode
        })
      })
  )

  orca.panels.handle('studio.resetTrialProject', (input) =>
    withStateLock(async () => {
      const settings = await readStudioSettings(orca)
      const bridge = await assertCanResetTrialProject(orca, settings, input, true)
      const fresh = createDefaultTrialProject({
        fps: settings.defaultFps,
        workbenchUrl: settings.workbenchUrl
      })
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
      const bridge = await assertCanResetTrialProject(orca, settings, undefined, false)
      const fresh = createDefaultTrialProject({
        fps: settings.defaultFps,
        workbenchUrl: settings.workbenchUrl
      })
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

export { BridgeContractError }
