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
  createOrcaWorkerWorkspaceBridge,
  type OrcaWorkerWorkspaceBridge
} from './adapters/orca-worker-workspace-bridge'
import {
  applyBotPatchState,
  assertLockedHostActor,
  assertProtocolVersion,
  assertSafeRevision,
  BridgeContractError,
  buildExportPlan,
  buildOtioSummary,
  createBlankTrialProject,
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
  applyApprovedMotionProposalToProjectFileAtomic,
  authorizeStudioBot,
  createGroupChatRouter,
  createTeamProvisioningAdapter,
  discoverStudioCapableBots,
  launchProjectInNativeEditor,
  MAX_CLIPBOARD_TEXT_LENGTH,
  PRESET_VIDEO_TEAM_TEMPLATES,
  proposeNewStudioBot,
  readActiveStudioSessionPointer,
  readGroupRoute,
  readSharedMcpStateFileSafe,
  readStudioBotsRegistrySafe,
  resolveActiveWorkspaceRoot,
  syncActiveSessionFromState,
  TeamProvisioningError,
  writeActiveStudioSessionPointer,
  writeClipboardTextSafe,
  writeSharedMcpStateFileAtomicSafe,
  type ImportExistingGroupInput,
  type OrcaGroupMemberSummary,
  type OrcaGroupSummary,
  type ProvisionTeamFromTemplateInput,
  type RefreshTemplateProvisioningInput,
  type TeamProvisioningMode,
  type TeamProvisioningResult,
  type VideoTeamTemplate
} from './dual-carrier-runtime.mjs'
import {
  buildActiveSessionPointerFromState,
  formatBotAuthorNameZh,
  formatTargetAnchorZh,
  inspectTimelineState,
  postRoomMessageState,
  proposeTimelineEditState,
  selectModelForShotState,
  sendRoomMessageState,
  syncNeedsMeState
} from './wave3-bridge-core.mjs'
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
import {
  formatMotionProposalTitleZh,
  resolveMotionProposalState
} from './motion-transitions-core.mjs'
import './protocol'
import { probeManimConnector } from './manim-probe.mjs'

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

type WorkerSharedStateContext = {
  workspaceBridge: OrcaWorkerWorkspaceBridge
  lastWrittenFilePath: string | null
  lastWrittenMtimeMs: number
  lastWrittenSha256: string | null
}

const workerSharedStateContexts = new WeakMap<OrcaWorkerApi, WorkerSharedStateContext>()

async function resolveWorkerWorkspaceRoot(orca: OrcaWorkerApi): Promise<string | null> {
  const ctx = workerSharedStateContexts.get(orca)
  if (!ctx) return null
  return resolveActiveWorkspaceRoot(ctx.workspaceBridge)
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
  let needsInitPersist = stored === null || stored !== state

  // R2-P1-P1a: Resolve shared MCP state via explicit OVS_STATE_FILE or active workspace:read
  // `<workspaceRoot>/.ovs/studio-state.json` (never depending on Worker process.cwd()).
  const workerCtx = workerSharedStateContexts.get(orca)
  const workspaceRoot = await resolveWorkerWorkspaceRoot(orca)
  const sharedDisk = readSharedMcpStateFileSafe({ workspaceRoot })
  if (sharedDisk) {
    const normalizedDisk = normalizeStudioState(sharedDisk.rawState, {
      fps: settings.defaultFps,
      workbenchUrl: settings.workbenchUrl
    })
    const fileChangedExternally =
      !workerCtx ||
      sharedDisk.filePath !== workerCtx.lastWrittenFilePath ||
      sharedDisk.sha256 !== workerCtx.lastWrittenSha256 ||
      sharedDisk.mtimeMs !== workerCtx.lastWrittenMtimeMs
    if (stored === null) {
      state = {
        ...normalizedDisk,
        ...(state.activeProjectPath && !normalizedDisk.activeProjectPath
          ? { activeProjectPath: state.activeProjectPath }
          : {})
      }
      needsInitPersist = true
    } else if (fileChangedExternally) {
      const diskProposals = Array.isArray(normalizedDisk.pendingMotionProposals)
        ? normalizedDisk.pendingMotionProposals
        : []
      const sameProject = normalizedDisk.projectId === state.projectId
      state = {
        ...state,
        ...(sameProject && normalizedDisk.revision >= state.revision
          ? { revision: normalizedDisk.revision, tracks: normalizedDisk.tracks }
          : {}),
        pendingMotionProposals: diskProposals,
        ...(Array.isArray(normalizedDisk.botPresence)
          ? { botPresence: normalizedDisk.botPresence }
          : {}),
        ...(Array.isArray(normalizedDisk.botActions)
          ? { botActions: normalizedDisk.botActions }
          : {})
      }
      needsInitPersist = true
    }
    if (workerCtx && fileChangedExternally) {
      workerCtx.lastWrittenFilePath = sharedDisk.filePath
      workerCtx.lastWrittenMtimeMs = sharedDisk.mtimeMs
      workerCtx.lastWrittenSha256 = sharedDisk.sha256
    }
  }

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

const MAX_BROADCAST_PAYLOAD_BYTES = 200 * 1024 // 204,800 B strict threshold safely below Orca Host's 256 KiB post limit

function utf8ByteLength(text: string): number {
  return new TextEncoder().encode(text).byteLength
}

async function persistAndBroadcast(
  orca: OrcaWorkerApi,
  state: StudioProjectState,
  reason: string
): Promise<void> {
  await orca.storage.set(OVS_STORAGE_KEY, state)
  const workerCtx = workerSharedStateContexts.get(orca)
  const workspaceRoot = await resolveWorkerWorkspaceRoot(orca)
  const written = writeSharedMcpStateFileAtomicSafe(state, { workspaceRoot })
  if (written && workerCtx) {
    workerCtx.lastWrittenFilePath = written.filePath
    workerCtx.lastWrittenMtimeMs = written.mtimeMs
    workerCtx.lastWrittenSha256 = written.sha256
  }
  const fullPayload = { state, reason }
  const fullBytes = utf8ByteLength(JSON.stringify(fullPayload))
  if (fullBytes > MAX_BROADCAST_PAYLOAD_BYTES) {
    orca.panels.post('studio.stateChanged', {
      reason,
      projectId: state.projectId,
      projectPath: state.activeProjectPath ?? null,
      revision: state.revision,
      requiresDocumentPull: true,
      payloadBytes: fullBytes
    })
  } else {
    orca.panels.post('studio.stateChanged', fullPayload)
  }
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
  const workspaceBridge = createOrcaWorkerWorkspaceBridge(orca)
  workerSharedStateContexts.set(orca, {
    workspaceBridge,
    lastWrittenFilePath: null,
    lastWrittenMtimeMs: -1,
    lastWrittenSha256: null
  })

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

  // ============================================================================
  // Wave 3 Part B (OVS-22): 8 New MCP/Bridge RPCs + Pure Config/Display Cockpit
  // ============================================================================

  let editorOpenState = false

  const buildRecentCockpitProposals = (state: StudioProjectState) => {
    const proposals: Array<{
      proposalId: string
      titleZh: string
      authorBotName: string
      targetAnchor: string
      status: 'pending' | 'applied' | 'rejected' | 'rolled_back'
      kind:
        | 'timeline'
        | 'patch'
        | 'needs_me'
        | 'transition'
        | 'motion_graphic'
        | 'ae_template'
        | 'motion_3d'
        | 'programmatic_motion'
        | 'math_explainer'
        | 'rendered_clip'
      createdAtIso: string
    }> = []

    const motionProps = Array.isArray(state.pendingMotionProposals)
      ? state.pendingMotionProposals
      : []
    for (const p of motionProps) {
      if (!p || typeof p !== 'object') continue
      const kind:
        | 'transition'
        | 'motion_graphic'
        | 'ae_template'
        | 'motion_3d'
        | 'programmatic_motion'
        | 'math_explainer'
        | 'rendered_clip' =
        p.kind === 'transition' ||
        p.kind === 'motion_graphic' ||
        p.kind === 'ae_template' ||
        p.kind === 'motion_3d' ||
        p.kind === 'programmatic_motion' ||
        p.kind === 'math_explainer' ||
        p.kind === 'rendered_clip'
          ? p.kind
          : 'motion_graphic'
      const rawAnchor =
        typeof p.clipId === 'string' && p.clipId.trim()
          ? `clip:${p.clipId.trim()}`
          : typeof p.trackId === 'string' && p.trackId.trim()
            ? `track:${p.trackId.trim()}`
            : 'track:V1'
      proposals.push({
        proposalId: String(p.proposalId || 'mgprop_pending'),
        titleZh: formatMotionProposalTitleZh(p),
        authorBotName: formatBotAuthorNameZh(p.botId || 'visual-grade-bot'),
        targetAnchor: formatTargetAnchorZh(rawAnchor),
        status:
          p.status === 'applied'
            ? 'applied'
            : p.status === 'rejected'
              ? 'rejected'
              : 'pending',
        kind,
        createdAtIso: String(p.createdAtIso || new Date(state.updatedAt || Date.now()).toISOString())
      })
    }

    const timelineProps = Array.isArray(state.pendingTimelineProposals)
      ? state.pendingTimelineProposals
      : []
    for (const p of timelineProps) {
      if (!p || typeof p !== 'object') continue
      proposals.push({
        proposalId: String(p.proposalId || 'tlprop_pending'),
        titleZh: String(p.actionBubbleZh || '多轨道时间线精剪提案'),
        authorBotName: formatBotAuthorNameZh(p.botId || 'edit-export-bot'),
        targetAnchor: formatTargetAnchorZh(p.targetAnchor || 'track:V1'),
        status: p.appliedToMainTrack ? 'applied' : 'pending',
        kind: 'timeline',
        createdAtIso: String(p.createdAtIso || new Date(state.updatedAt || Date.now()).toISOString())
      })
    }

    const patchProps = Array.isArray(state.pendingBotPatches) ? state.pendingBotPatches : []
    for (const p of patchProps) {
      if (!p || typeof p !== 'object') continue
      proposals.push({
        proposalId: String(p.patchId || 'patch_pending'),
        titleZh: String(p.summaryZh || '参数调色 / 混音提案'),
        authorBotName: formatBotAuthorNameZh(p.authorBotId || 'visual-grade-bot'),
        targetAnchor: formatTargetAnchorZh(p.targetAnchor || 'zone:preview'),
        status: 'pending',
        kind: 'patch',
        createdAtIso: new Date(state.updatedAt || Date.now()).toISOString()
      })
    }

    const needsMeCards = Array.isArray(state.pendingNeedsMeCards) ? state.pendingNeedsMeCards : []
    for (const card of needsMeCards) {
      if (!card || typeof card !== 'object') continue
      proposals.push({
        proposalId: String(card.decisionId || 'needsme_pending'),
        titleZh: String(card.questionZh || card.contextSummaryZh || '需你拍板确认事项'),
        authorBotName: formatBotAuthorNameZh('Orca Group (Needs Me)'),
        targetAnchor: formatTargetAnchorZh('track:V1'),
        status: 'pending',
        kind: 'needs_me',
        createdAtIso: String(card.createdAtIso || new Date(state.updatedAt || Date.now()).toISOString())
      })
    }

    return proposals
  }

  hostAdapter.panelMessaging.handle<
    { schemaVersion?: string; projectPath?: string | null; actor?: unknown } | undefined,
    Record<string, unknown>
  >('studio.timeline_inspect', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      return inspectTimelineState(current as unknown as Record<string, unknown>, {
        projectPath: input?.projectPath
      })
    })
  )

  hostAdapter.panelMessaging.handle<Record<string, unknown>, Record<string, unknown>>(
    'studio.propose_timeline_edit',
    (input) =>
      withStateLock(async () => {
        assertProtocolVersion(input)
        resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
        const settings = await readStudioSettings(orca)
        const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
        const outcome = proposeTimelineEditState(
          current as unknown as Record<string, unknown>,
          input
        )
        if (outcome.ok && outcome.state) {
          const nextState = outcome.state as unknown as StudioProjectState
          await persistAndBroadcast(orca, nextState, 'timeline.proposal_added')
          if (outcome.requiresNeedsMe) {
            try {
              syncActiveSessionFromState(nextState as unknown as Record<string, unknown>, {
                carrier: 'orca_custom_editor'
              })
            } catch {
              // Non-fatal in restricted storage environments
            }
          }
        }
        return outcome
      })
  )

  hostAdapter.panelMessaging.handle<
    { schemaVersion?: string; actor?: unknown } | undefined,
    Record<string, unknown>
  >('studio.get_active_session', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const existing = readActiveStudioSessionPointer()
      if (existing) return existing
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      return buildActiveSessionPointerFromState(current as unknown as Record<string, unknown>, {
        carrier: 'orca_custom_editor'
      })
    })
  )

  hostAdapter.panelMessaging.handle<
    {
      schemaVersion?: string
      pointer?: Record<string, unknown>
      activeProjectPath?: string | null
      carrier?: 'orca_custom_editor' | 'desktop_app'
      editorMounted?: boolean
      actor?: unknown
    },
    { ok: true; filePath?: string; writeDurationMs?: number; pointer?: Record<string, unknown> }
  >('studio.sync_active_session', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      if (input?.pointer && typeof input.pointer === 'object') {
        const written = writeActiveStudioSessionPointer(input.pointer)
        if (
          input.editorMounted === true &&
          typeof input.pointer.activeProjectPath === 'string' &&
          input.pointer.activeProjectPath
        ) {
          editorOpenState = true
          if (current.activeProjectPath !== input.pointer.activeProjectPath) {
            const updated: StudioProjectState = {
              ...current,
              activeProjectPath: input.pointer.activeProjectPath
            }
            await persistAndBroadcast(orca, updated, 'session.synced')
          }
        }
        return {
          ok: true,
          filePath: written.filePath,
          writeDurationMs: written.writeDurationMs,
          pointer: written.pointer
        }
      }
      const written = syncActiveSessionFromState(current as unknown as Record<string, unknown>, {
        activeProjectPath: input?.activeProjectPath ?? current.activeProjectPath ?? null,
        carrier: input?.carrier ?? 'orca_custom_editor'
      })
      return {
        ok: true,
        filePath: written.filePath,
        writeDurationMs: written.writeDurationMs,
        pointer: written.pointer
      }
    })
  )

  hostAdapter.panelMessaging.handle<
    {
      schemaVersion?: string
      forceRefresh?: boolean
      activeProjectPath?: string | null
      actor?: unknown
    } | undefined,
    Record<string, unknown>
  >('studio.list_studio_bots', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      return discoverStudioCapableBots({
        forceRefresh: Boolean(input?.forceRefresh),
        activeProjectPath: input?.activeProjectPath ?? current.activeProjectPath ?? null,
        projectLinkedBotIds: current.linkedBotIds ?? [],
        projectDefaultResponderBotId: current.defaultResponderBotId ?? null
      })
    })
  )

  hostAdapter.panelMessaging.handle<
    {
      schemaVersion?: string
      botId: string
      displayName?: string
      projectPath?: string | null
      action?: 'bind' | 'unbind'
      setDefaultLead?: boolean
      attachVideoStudioMcp?: boolean
      actor?: unknown
    },
    {
      ok: boolean
      botId: string
      displayName: string
      action: 'bind' | 'unbind'
      linkedBotIds: string[]
      mcpAttached: boolean
      messageZh: string
    }
  >('studio.authorize_studio_bot', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      const projectPath = input?.projectPath ?? current.activeProjectPath ?? null
      const result = authorizeStudioBot({
        ...input,
        projectPath
      })
      const nextState: StudioProjectState = {
        ...current,
        linkedBotIds: result.linkedBotIds,
        ...(input?.setDefaultLead ? { defaultResponderBotId: result.botId } : {})
      }
      await persistAndBroadcast(orca, nextState, 'bots.authorized')
      try {
        syncActiveSessionFromState(nextState as unknown as Record<string, unknown>, {
          activeProjectPath: projectPath,
          carrier: 'orca_custom_editor'
        })
      } catch {
        // Non-fatal in test mocks
      }
      return result
    })
  )

  hostAdapter.panelMessaging.handle<
    { schemaVersion?: string; name?: string; purpose?: string; actor?: unknown },
    {
      ok: boolean
      mode: 'bot_chat_handoff' | 'native_host_card'
      cardPoppedInOrca: boolean
      invokedOfferCli: boolean
      botPromptText: string
      targetHintZh: string
      offerCommands: string[]
      offerCommandPreview: string
      messageZh: string
    }
  >('studio.propose_new_studio_bot', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      return proposeNewStudioBot({
        name: input?.name,
        purpose: input?.purpose
      })
    })
  )

  const groupChat = createGroupChatRouter()
  hostAdapter.panelMessaging.handle<Record<string, unknown>, Record<string, unknown>>(
    'studio.poll_room_replies', async input => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      if (!Array.isArray(input.targets) || input.targets.length > 5) throw createInvalidParamsError('Invalid targets')
      const current = await loadLocalProjectState(orca, await readStudioSettings(orca), { refreshBridge: false })
      return { ok: true, replies: await groupChat.poll(current.projectId, input.targets) }
    }
  )
  hostAdapter.panelMessaging.handle<Record<string, unknown>, Record<string, unknown>>(
    'studio.sync_group_history', async input => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const current = await loadLocalProjectState(orca, await readStudioSettings(orca), { refreshBridge: false })
      if (input.projectId !== current.projectId) return { stale: true, messages: [] }
      const route = readGroupRoute(current.projectId)
      return {
        groupTitle: route?.binding.groupTitle,
        bindingSignature: JSON.stringify([route?.binding, route?.members]),
        messages: route ? groupChat.history(current.projectId) : []
      }
    }
  )
  hostAdapter.panelMessaging.handle<Record<string, unknown>, Record<string, unknown>>(
    'studio.send_room_message',
    (input) =>
      withStateLock(async () => {
        assertProtocolVersion(input)
        resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
        const settings = await readStudioSettings(orca)
        const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
        const route = input.requireOrca === true ? readGroupRoute(current.projectId) : null
        const discovery = await discoverStudioCapableBots({
          forceRefresh: true, forRoomRouting: true,
          activeProjectPath: current.activeProjectPath ?? null,
          projectLinkedBotIds: route?.members ?? current.linkedBotIds ?? [],
          projectDefaultResponderBotId: current.defaultResponderBotId ?? null
        })
        const discovered = discovery.discoveredBots as Array<Record<string, unknown>>
        const room = route ? {
          ...current.collaborationRoom, roomMode: 'orca_linked_group',
          linkedBotIds: route.members, defaultResponderBotId: current.defaultResponderBotId
        } : current.collaborationRoom
        const outcome = sendRoomMessageState(
          { ...current, collaborationRoom: room },
          route ? discovered.filter(b => route.members.includes(String(b.botId)) &&
            (b.serverOn ?? undefined) === route.binding.serverOn) : discovered,
          input,
          { enforceBotSender: false }
        )
        if (outcome.ok && outcome.state) {
          if (input.requireOrca === true) {
            if (!route || typeof discovery.orcaCliPath !== 'string') {
              return { ok: false, statusCode: 409, messageZh: '请先绑定可用的 Orca 协作群。' }
            }
            const message = outcome.message as { routedToBotIds: string[]; content: string; messageId: string }
            const delivery = await groupChat.send(current.projectId, discovery.orcaCliPath, message.routedToBotIds, message.content)
            const ok = delivery.dispatchedTargets.length > 0
            Object.assign(outcome, delivery, {
              ok, dispatchedViaOrca: ok, messageId: message.messageId,
              statusCode: ok ? 200 : 409, messageZh: delivery.failedTargets[0]?.error ?? '已发送至成员直连会话。'
            })
            if (!ok) return outcome
          }
          await persistAndBroadcast(
            orca,
            outcome.state as unknown as StudioProjectState,
            'room.message_sent'
          )
        }
        return outcome
      })
  )

  hostAdapter.panelMessaging.handle<Record<string, unknown>, Record<string, unknown>>(
    'studio.post_room_message',
    (input) =>
      withStateLock(async () => {
        assertProtocolVersion(input)
        resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
        const settings = await readStudioSettings(orca)
        const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
        const outcome = postRoomMessageState(current as unknown as Record<string, unknown>, input)
        if (outcome.ok && outcome.state) {
          await persistAndBroadcast(
            orca,
            outcome.state as unknown as StudioProjectState,
            'room.message_posted'
          )
        }
        return outcome
      })
  )

  hostAdapter.panelMessaging.handle<Record<string, unknown>, Record<string, unknown>>(
    'studio.sync_needs_me',
    (input) =>
      withStateLock(async () => {
        assertProtocolVersion(input)
        resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
        const settings = await readStudioSettings(orca)
        const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
        const outcome = syncNeedsMeState(current as unknown as Record<string, unknown>, input)
        if (outcome.ok && outcome.state) {
          await persistAndBroadcast(
            orca,
            outcome.state as unknown as StudioProjectState,
            'needs_me.synced'
          )
          if (outcome.sessionPointer && typeof outcome.sessionPointer === 'object') {
            try {
              writeActiveStudioSessionPointer(
                outcome.sessionPointer as Record<string, unknown>
              )
            } catch {
              // Non-fatal in test mocks
            }
          }
        }
        return outcome
      })
  )

  hostAdapter.panelMessaging.handle<Record<string, unknown>, Record<string, unknown>>(
    'studio.select_shot_model',
    (input) =>
      withStateLock(async () => {
        assertProtocolVersion(input)
        resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
        const settings = await readStudioSettings(orca)
        const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
        const effectivePool =
          input?.modelPool && typeof input.modelPool === 'object'
            ? input.modelPool
            : current.modelPoolConfig
        return selectModelForShotState(
          {
            ...input,
            ...(effectivePool ? { modelPool: effectivePool } : {})
          },
          { trustedProjectModelPool: current.modelPoolConfig }
        )
      })
  )

  hostAdapter.panelMessaging.handle<
    { schemaVersion?: string; forceRefreshBots?: boolean; actor?: unknown } | undefined,
    Record<string, unknown>
  >('studio.get_cockpit_state', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      const activePointer = readActiveStudioSessionPointer()
      const activeProjectPath =
        (typeof activePointer?.activeProjectPath === 'string' && activePointer.activeProjectPath) ||
        current.activeProjectPath ||
        `projects/${current.projectId}.ovs.json`
      const discovery = await discoverStudioCapableBots({
        forceRefresh: Boolean(input?.forceRefreshBots),
        activeProjectPath,
        projectLinkedBotIds: current.linkedBotIds ?? [],
        projectDefaultResponderBotId: current.defaultResponderBotId ?? null
      })
      const budget = current.budgetGuard ?? {}
      const singleStepCapUsd =
        typeof budget.singleStepCapUsd === 'number' && budget.singleStepCapUsd > 0
          ? budget.singleStepCapUsd
          : 2.0
      const sessionCapUsd =
        typeof budget.sessionCapUsd === 'number' && budget.sessionCapUsd > 0
          ? budget.sessionCapUsd
          : 10.0
      const cycleCapUsd =
        typeof budget.cycleCapUsd === 'number' && budget.cycleCapUsd > 0
          ? budget.cycleCapUsd
          : 30.0
      const linkedCount = Number(discovery.linkedCount ?? 0)
      let persistedGroupLabel: string | null = null
      try {
        const reg = readStudioBotsRegistrySafe()
        persistedGroupLabel =
          (activeProjectPath && reg.groupLabelByProject?.[activeProjectPath]) || null
      } catch {
        persistedGroupLabel = null
      }
      const resolvedGroupLabel =
        current.linkedGroupLabel ||
        persistedGroupLabel ||
        (linkedCount > 0
          ? `Orca Group (${linkedCount} 位联动就绪)`
          : 'Orca Group（待绑定或离线视角）')
      return {
        activeProjectPath,
        projectName: current.projectName,
        projectId: current.projectId,
        revision: current.revision,
        fps: current.fps,
        editorOpen: editorOpenState,
        mcpServerStatus: 'running',
        linkedGroupLabel: resolvedGroupLabel,
        defaultResponderBotId:
          current.defaultResponderBotId ??
          (typeof discovery.defaultResponderBotId === 'string'
            ? discovery.defaultResponderBotId
            : null),
        discoveredBots: Array.isArray(discovery.discoveredBots) ? discovery.discoveredBots : [],
        linkedCount,
        capableUnboundCount: Number(discovery.capableUnboundCount ?? 0),
        unrelatedHiddenCount: Number(discovery.unrelatedHiddenCount ?? 0),
        defaultPermissionMode: current.permissionMode ?? 'ask_before_generating',
        defaultCostCapUsd: singleStepCapUsd,
        costCaps: {
          singleStepCapUsd,
          sessionCapUsd,
          cycleCapUsd
        },
        recentProposals: buildRecentCockpitProposals(current)
      }
    })
  )

  hostAdapter.panelMessaging.handle<
    {
      schemaVersion?: string
      permissionMode?: 'ask_before_generating' | 'auto_within_budget'
      singleStepCapUsd?: number
      sessionCapUsd?: number
      cycleCapUsd?: number
      defaultResponderBotId?: string | null
      actor?: unknown
    },
    Record<string, unknown>
  >('studio.update_policy_config', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      const nextPermissionMode =
        input?.permissionMode === 'auto_within_budget' ||
        input?.permissionMode === 'ask_before_generating'
          ? input.permissionMode
          : (current.permissionMode ?? 'ask_before_generating')
      const prevBudget = current.budgetGuard ?? {}
      const nextBudgetGuard = {
        ...prevBudget,
        singleStepCapUsd:
          typeof input?.singleStepCapUsd === 'number' &&
          Number.isFinite(input.singleStepCapUsd) &&
          input.singleStepCapUsd >= 0.1
            ? Math.min(100, input.singleStepCapUsd)
            : (prevBudget.singleStepCapUsd ?? 2.0),
        sessionCapUsd:
          typeof input?.sessionCapUsd === 'number' &&
          Number.isFinite(input.sessionCapUsd) &&
          input.sessionCapUsd >= 0.5
            ? Math.min(500, input.sessionCapUsd)
            : (prevBudget.sessionCapUsd ?? 10.0),
        cycleCapUsd:
          typeof input?.cycleCapUsd === 'number' &&
          Number.isFinite(input.cycleCapUsd) &&
          input.cycleCapUsd >= 1
            ? Math.min(2000, input.cycleCapUsd)
            : (prevBudget.cycleCapUsd ?? 30.0)
      }
      const nextLead =
        input?.defaultResponderBotId !== undefined
          ? input.defaultResponderBotId
          : (current.defaultResponderBotId ?? null)

      const nextState: StudioProjectState = {
        ...current,
        permissionMode: nextPermissionMode,
        budgetGuard: nextBudgetGuard,
        defaultResponderBotId: nextLead
      }
      await persistAndBroadcast(orca, nextState, 'policy.updated')
      try {
        syncActiveSessionFromState(nextState as unknown as Record<string, unknown>, {
          carrier: 'orca_custom_editor'
        })
      } catch {
        // Non-fatal in test mocks
      }
      return {
        ok: true,
        permissionMode: nextPermissionMode,
        budgetGuard: nextBudgetGuard,
        defaultResponderBotId: nextLead
      }
    })
  )

  hostAdapter.panelMessaging.handle<
    { schemaVersion?: string; projectPath?: string | null; actor?: unknown } | undefined,
    {
      ok: boolean
      activeProjectPath: string | null
      editorOpen: boolean
      errorCode?: string
      launchPath?: 'workspace_editor_open' | 'cli_plugin_open_editor'
      messageZh: string
    }
  >('studio.open_editor', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      const outcome = await launchProjectInNativeEditor({
        state: current as unknown as Record<string, unknown>,
        requestedPath: input?.projectPath ?? current.activeProjectPath ?? null,
        createUnique: false,
        workspaceBridge
      })
      if (outcome.ok && outcome.editorOpen && outcome.activeProjectPath) {
        editorOpenState = true
        const nextState: StudioProjectState = {
          ...current,
          activeProjectPath: outcome.activeProjectPath
        }
        await persistAndBroadcast(orca, nextState, 'editor.opened')
        return {
          ok: true,
          activeProjectPath: outcome.activeProjectPath,
          editorOpen: true,
          ...(outcome.launchPath ? { launchPath: outcome.launchPath } : {}),
          messageZh: outcome.messageZh
        }
      }
      editorOpenState = false
      if (outcome.activeProjectPath && outcome.activeProjectPath !== current.activeProjectPath) {
        const savedState: StudioProjectState = {
          ...current,
          activeProjectPath: outcome.activeProjectPath
        }
        await persistAndBroadcast(orca, savedState, 'editor.open_failed')
      }
      return {
        ok: false,
        activeProjectPath: outcome.activeProjectPath ?? current.activeProjectPath ?? null,
        editorOpen: false,
        errorCode: outcome.errorCode || 'editor_open_failed',
        messageZh: outcome.messageZh
      }
    })
  )

  hostAdapter.panelMessaging.handle<
    { schemaVersion?: string; projectName?: string; actor?: unknown } | undefined,
    {
      ok: boolean
      activeProjectPath: string | null
      editorOpen: boolean
      errorCode?: string
      launchPath?: 'workspace_editor_open' | 'cli_plugin_open_editor'
      state: StudioProjectState
      messageZh: string
    }
  >('studio.create_project', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const fresh = createBlankTrialProject({
        fps: settings.defaultFps,
        workbenchUrl: settings.workbenchUrl
      })
      const name =
        typeof input?.projectName === 'string' && input.projectName.trim()
          ? input.projectName.trim()
          : fresh.projectName
      const candidateState: StudioProjectState = {
        ...fresh,
        projectName: name
      }
      const outcome = await launchProjectInNativeEditor({
        state: candidateState as unknown as Record<string, unknown>,
        createUnique: true,
        workspaceBridge
      })
      const nextState: StudioProjectState = {
        ...candidateState,
        ...(outcome.activeProjectPath ? { activeProjectPath: outcome.activeProjectPath } : {})
      }
      if (outcome.ok && outcome.editorOpen && outcome.activeProjectPath) {
        editorOpenState = true
        await persistAndBroadcast(orca, nextState, 'project.created')
        return {
          ok: true,
          activeProjectPath: outcome.activeProjectPath,
          editorOpen: true,
          ...(outcome.launchPath ? { launchPath: outcome.launchPath } : {}),
          state: nextState,
          messageZh: `已新建工程「${name}」（${outcome.activeProjectPath}）并在主多轨道编辑器中打开。`
        }
      }
      editorOpenState = false
      if (outcome.activeProjectPath) {
        await persistAndBroadcast(orca, nextState, 'project.created')
      }
      return {
        ok: false,
        activeProjectPath: outcome.activeProjectPath ?? null,
        editorOpen: false,
        errorCode: outcome.errorCode || 'editor_open_failed',
        state: nextState,
        messageZh: outcome.messageZh
      }
    })
  )

  hostAdapter.panelMessaging.handle<
    { schemaVersion?: string; proposalId: string; targetAnchor?: string; actor?: unknown },
    {
      ok: boolean
      proposalId: string
      targetAnchor: string
      activeProjectPath?: string | null
      editorOpen: boolean
      openedSplitCompare: boolean
      errorCode?: string
      messageZh: string
    }
  >('studio.focus_editor_proposal', (input) =>
    withStateLock(async () => {
      assertProtocolVersion(input)
      resolveActorAndApplyMode(input, { surface: 'Plugin RPC' })
      const proposalId = String(input?.proposalId || '').trim()
      const targetAnchor = String(input?.targetAnchor || 'zone:split_compare').trim()
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      const outcome = await launchProjectInNativeEditor({
        state: current as unknown as Record<string, unknown>,
        requestedPath: current.activeProjectPath ?? null,
        createUnique: false,
        workspaceBridge
      })
      if (outcome.ok && outcome.editorOpen && outcome.activeProjectPath) {
        editorOpenState = true
        if (current.activeProjectPath !== outcome.activeProjectPath) {
          const nextState: StudioProjectState = {
            ...current,
            activeProjectPath: outcome.activeProjectPath
          }
          await persistAndBroadcast(orca, nextState, 'editor.opened')
        }
        return {
          ok: true,
          proposalId,
          targetAnchor,
          activeProjectPath: outcome.activeProjectPath,
          editorOpen: true,
          openedSplitCompare: true,
          messageZh: `已跳转至主多轨道编辑器并聚焦提案（${formatTargetAnchorZh(targetAnchor)} · 分屏对比）。`
        }
      }
      editorOpenState = false
      return {
        ok: false,
        proposalId,
        targetAnchor,
        activeProjectPath: outcome.activeProjectPath ?? current.activeProjectPath ?? null,
        editorOpen: false,
        openedSplitCompare: false,
        errorCode: outcome.errorCode || 'editor_open_failed',
        messageZh: outcome.messageZh
      }
    })
  )

  // ============================================================================
  // OVS-25: Dual-Mode TeamProvisioningAdapter RPCs (`AgentHostAdapter`)
  // ============================================================================

  const MAX_TEAM_GROUP_NAME_LENGTH = 128
  const FORBIDDEN_PROTO_KEYS = new Set(['__proto__', 'constructor', 'prototype'])
  const TEAM_DETECT_MODE_ALLOWED_KEYS = new Set(['schemaVersion', 'actor'])
  const TEAM_LIST_GROUPS_ALLOWED_KEYS = new Set(['schemaVersion', 'actor'])
  const TEAM_IMPORT_GROUP_ALLOWED_KEYS = new Set([
    'schemaVersion',
    'actor',
    'groupId',
    'groupName',
    'hostScope',
    'memberBotIds',
    'defaultResponderBotId',
    'attachMissingMcp',
    'projectPath'
  ])
  const TEAM_PROVISION_TEMPLATE_ALLOWED_KEYS = new Set([
    'schemaVersion',
    'actor',
    'templateId',
    'groupName',
    'selectedRoleKeys',
    'memberNameOverrides',
    'defaultLeadRoleKey',
    'worktreeSelector',
    'attachMissingMcp',
    'projectPath',
    'retryRoleKeys'
  ])
  const TEAM_REFRESH_PROVISIONING_ALLOWED_KEYS = new Set([
    'schemaVersion',
    'actor',
    'templateId',
    'groupName',
    'memberRequests',
    'attachMissingMcp',
    'projectPath'
  ])
  const TEAM_REFRESH_MEMBER_REQUEST_ALLOWED_KEYS = new Set([
    'roleKey',
    'requestedName',
    'isDefaultLead'
  ])
  const CLIPBOARD_WRITE_TEXT_ALLOWED_KEYS = new Set(['text'])
  const LIST_MOTION_PROPOSALS_ALLOWED_KEYS = new Set(['schemaVersion', 'actor'])
  const REVIEW_MOTION_PROPOSAL_ALLOWED_KEYS = new Set([
    'schemaVersion',
    'actor',
    'proposalId',
    'decision',
    'expectedRevision'
  ])

  const createInvalidParamsError = (messageZh: string): TeamProvisioningError =>
    new TeamProvisioningError({
      statusCode: 400,
      code: 'invalid_params',
      messageZh
    })

  const isPlainObject = (value: unknown): value is Record<string, unknown> => {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
      return false
    }
    const proto = Object.getPrototypeOf(value)
    return proto === Object.prototype || proto === null
  }

  const assertStrictObjectKeys = (
    input: unknown,
    allowedKeys: ReadonlySet<string>,
    options: { allowUndefined?: boolean; fieldName?: string } = {}
  ): Record<string, unknown> => {
    const fieldName = options.fieldName ?? 'payload'
    if (input === undefined) {
      if (options.allowUndefined) {
        return {}
      }
      throw createInvalidParamsError(`${fieldName} 必须为非空纯对象。`)
    }
    if (!isPlainObject(input)) {
      throw createInvalidParamsError(`${fieldName} 必须为纯对象，不接受 null、数组或原始类型。`)
    }
    if (Object.getOwnPropertySymbols(input).length > 0) {
      throw createInvalidParamsError(`${fieldName} 不允许包含 Symbol 属性键。`)
    }
    const ownKeys = new Set<string>([
      ...Object.keys(input),
      ...Object.getOwnPropertyNames(input)
    ])
    for (const key of ownKeys) {
      if (!Object.prototype.hasOwnProperty.call(input, key)) {
        continue
      }
      if (FORBIDDEN_PROTO_KEYS.has(key)) {
        throw createInvalidParamsError(`${fieldName} 包含禁止的原型属性键 "${key}"。`)
      }
      if (!allowedKeys.has(key)) {
        throw createInvalidParamsError(`${fieldName} 包含未允许的参数键 "${key}"。`)
      }
    }
    return input
  }

  const assertStrictStringRecord = (
    input: unknown,
    fieldName: string
  ): Record<string, string> => {
    if (!isPlainObject(input)) {
      throw createInvalidParamsError(`${fieldName} 必须为纯对象映射。`)
    }
    if (Object.getOwnPropertySymbols(input).length > 0) {
      throw createInvalidParamsError(`${fieldName} 不允许包含 Symbol 属性键。`)
    }
    const ownKeys = new Set<string>([
      ...Object.keys(input),
      ...Object.getOwnPropertyNames(input)
    ])
    for (const key of ownKeys) {
      if (!Object.prototype.hasOwnProperty.call(input, key)) {
        continue
      }
      if (FORBIDDEN_PROTO_KEYS.has(key)) {
        throw createInvalidParamsError(`${fieldName} 包含禁止的原型属性键 "${key}"。`)
      }
      if (key.length === 0 || key.length > 80) {
        throw createInvalidParamsError(`${fieldName} 的角色键长度必须在 1 至 80 个字符之间。`)
      }
      if (typeof input[key] !== 'string') {
        throw createInvalidParamsError(`${fieldName}["${key}"] 必须为字符串。`)
      }
    }
    return input as Record<string, string>
  }

  const assertValidOptionalGroupName = (groupName: unknown): void => {
    if (groupName === undefined) {
      return
    }
    if (typeof groupName !== 'string') {
      throw createInvalidParamsError('groupName 必须为字符串。')
    }
    const trimmed = groupName.trim()
    if (trimmed.length === 0 || trimmed.length > MAX_TEAM_GROUP_NAME_LENGTH) {
      throw createInvalidParamsError(
        `groupName 去除首尾空白后长度必须在 1 至 ${MAX_TEAM_GROUP_NAME_LENGTH} 个字符之间。`
      )
    }
  }

  const assertStrictRefreshMemberRequests = (memberRequests: unknown): void => {
    if (memberRequests === undefined) {
      return
    }
    if (!Array.isArray(memberRequests)) {
      throw createInvalidParamsError('memberRequests 必须为对象数组。')
    }
    for (let i = 0; i < memberRequests.length; i += 1) {
      const item = assertStrictObjectKeys(
        memberRequests[i],
        TEAM_REFRESH_MEMBER_REQUEST_ALLOWED_KEYS,
        { fieldName: `memberRequests[${i}]` }
      )
      if (
        typeof item.roleKey !== 'string' ||
        item.roleKey.trim().length === 0 ||
        item.roleKey.trim().length > 80
      ) {
        throw createInvalidParamsError(`memberRequests[${i}].roleKey 必须为 1 至 80 字符的非空字符串。`)
      }
      if (
        typeof item.requestedName !== 'string' ||
        item.requestedName.trim().length === 0 ||
        item.requestedName.trim().length > MAX_TEAM_GROUP_NAME_LENGTH
      ) {
        throw createInvalidParamsError(
          `memberRequests[${i}].requestedName 必须为 1 至 ${MAX_TEAM_GROUP_NAME_LENGTH} 字符的非空字符串。`
        )
      }
      if (item.isDefaultLead !== undefined && typeof item.isDefaultLead !== 'boolean') {
        throw createInvalidParamsError(`memberRequests[${i}].isDefaultLead 必须为布尔值。`)
      }
    }
  }

  let latestWorkerStateSnapshot: StudioProjectState | null = null
  const teamProvisioningAdapter = createTeamProvisioningAdapter({
    getActiveProjectContext: () =>
      latestWorkerStateSnapshot
        ? {
            state: latestWorkerStateSnapshot as unknown as Record<string, unknown>,
            activeProjectPath: latestWorkerStateSnapshot.activeProjectPath ?? null
          }
        : null
  })

  hostAdapter.panelMessaging.handle<
    { schemaVersion?: string; actor?: unknown } | undefined,
    { mode: TeamProvisioningMode; templates: readonly VideoTeamTemplate[] }
  >('studio.team.detectMode', (input) =>
    withStateLock(async () => {
      const validated = assertStrictObjectKeys(input, TEAM_DETECT_MODE_ALLOWED_KEYS, {
        allowUndefined: true,
        fieldName: 'studio.team.detectMode'
      })
      assertProtocolVersion(validated)
      resolveActorAndApplyMode(validated, { surface: 'Plugin RPC' })
      const mode = await teamProvisioningAdapter.detectProvisioningMode()
      return {
        mode,
        templates: PRESET_VIDEO_TEAM_TEMPLATES
      }
    })
  )

  hostAdapter.panelMessaging.handle<
    { text: string },
    { ok: boolean; error?: string }
  >('studio.clipboard.writeText', async (input) => {
    const validated = assertStrictObjectKeys(input, CLIPBOARD_WRITE_TEXT_ALLOWED_KEYS, {
      fieldName: 'studio.clipboard.writeText'
    })
    const text = validated.text
    if (typeof text !== 'string' || text.length < 1 || text.length > MAX_CLIPBOARD_TEXT_LENGTH) {
      throw createInvalidParamsError(
        `studio.clipboard.writeText.text 必须为 1 至 ${MAX_CLIPBOARD_TEXT_LENGTH} 字符的非空字符串。`
      )
    }
    return writeClipboardTextSafe(text)
  })

  hostAdapter.panelMessaging.handle<
    { schemaVersion?: string; actor?: unknown } | undefined,
    { mode: TeamProvisioningMode; groups: OrcaGroupSummary[]; availableBots: OrcaGroupMemberSummary[] }
  >('studio.team.listGroups', (input) =>
    withStateLock(async () => {
      const validated = assertStrictObjectKeys(input, TEAM_LIST_GROUPS_ALLOWED_KEYS, {
        allowUndefined: true,
        fieldName: 'studio.team.listGroups'
      })
      assertProtocolVersion(validated)
      resolveActorAndApplyMode(validated, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      latestWorkerStateSnapshot = await loadLocalProjectState(orca, settings, {
        refreshBridge: false
      })
      const [mode, groups] = await Promise.all([
        teamProvisioningAdapter.detectProvisioningMode(),
        teamProvisioningAdapter.listExistingGroups()
      ])
      const availableBots = await teamProvisioningAdapter.listAvailableBots()
      return { mode, groups, availableBots }
    })
  )

  hostAdapter.panelMessaging.handle<
    ImportExistingGroupInput & { schemaVersion?: string; actor?: unknown },
    TeamProvisioningResult
  >('studio.team.importGroup', (input) =>
    withStateLock(async () => {
      const validated = assertStrictObjectKeys(input, TEAM_IMPORT_GROUP_ALLOWED_KEYS, {
        fieldName: 'studio.team.importGroup'
      }) as unknown as ImportExistingGroupInput & { schemaVersion?: string; actor?: unknown }
      assertValidOptionalGroupName(validated.groupName)
      assertProtocolVersion(validated)
      resolveActorAndApplyMode(validated, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      latestWorkerStateSnapshot = current
      const projectPath = validated.projectPath ?? current.activeProjectPath ?? null
      const result = await teamProvisioningAdapter.importGroupToProject({
        groupId: validated.groupId,
        ...(validated.groupName !== undefined ? { groupName: validated.groupName } : {}),
        ...(validated.hostScope !== undefined ? { hostScope: validated.hostScope } : {}),
        ...(validated.memberBotIds !== undefined ? { memberBotIds: validated.memberBotIds } : {}),
        ...(validated.defaultResponderBotId !== undefined
          ? { defaultResponderBotId: validated.defaultResponderBotId }
          : {}),
        ...(validated.attachMissingMcp !== undefined
          ? { attachMissingMcp: validated.attachMissingMcp }
          : {}),
        projectPath
      })
      const nextState: StudioProjectState = {
        ...current,
        linkedBotIds: result.linkedBotIds,
        defaultResponderBotId: result.defaultResponderBotId,
        linkedGroupLabel: result.groupName
      }
      latestWorkerStateSnapshot = nextState
      await persistAndBroadcast(orca, nextState, 'team.imported')
      return result
    })
  )

  hostAdapter.panelMessaging.handle<
    ProvisionTeamFromTemplateInput & { schemaVersion?: string; actor?: unknown },
    TeamProvisioningResult
  >('studio.team.provisionTemplate', (input) =>
    withStateLock(async () => {
      const validated = assertStrictObjectKeys(input, TEAM_PROVISION_TEMPLATE_ALLOWED_KEYS, {
        fieldName: 'studio.team.provisionTemplate'
      }) as unknown as ProvisionTeamFromTemplateInput & { schemaVersion?: string; actor?: unknown }
      assertValidOptionalGroupName(validated.groupName)
      if (validated.memberNameOverrides !== undefined) {
        assertStrictStringRecord(validated.memberNameOverrides, 'memberNameOverrides')
      }
      assertProtocolVersion(validated)
      resolveActorAndApplyMode(validated, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      latestWorkerStateSnapshot = current
      const projectPath = validated.projectPath ?? current.activeProjectPath ?? null
      const result = await teamProvisioningAdapter.provisionTeamFromTemplate({
        templateId: validated.templateId,
        ...(validated.groupName !== undefined ? { groupName: validated.groupName } : {}),
        ...(validated.selectedRoleKeys !== undefined
          ? { selectedRoleKeys: validated.selectedRoleKeys }
          : {}),
        ...(validated.memberNameOverrides !== undefined
          ? { memberNameOverrides: validated.memberNameOverrides }
          : {}),
        ...(validated.defaultLeadRoleKey !== undefined
          ? { defaultLeadRoleKey: validated.defaultLeadRoleKey }
          : {}),
        ...(validated.worktreeSelector !== undefined
          ? { worktreeSelector: validated.worktreeSelector }
          : {}),
        ...(validated.attachMissingMcp !== undefined
          ? { attachMissingMcp: validated.attachMissingMcp }
          : {}),
        ...(validated.retryRoleKeys !== undefined ? { retryRoleKeys: validated.retryRoleKeys } : {}),
        projectPath
      })
      const nextState: StudioProjectState = {
        ...current,
        linkedBotIds:
          result.linkedBotIds.length > 0 ? result.linkedBotIds : (current.linkedBotIds ?? []),
        defaultResponderBotId:
          result.defaultResponderBotId ?? current.defaultResponderBotId ?? null,
        linkedGroupLabel: result.groupName
      }
      latestWorkerStateSnapshot = nextState
      await persistAndBroadcast(orca, nextState, 'team.provisioned')
      return result
    })
  )

  hostAdapter.panelMessaging.handle<
    RefreshTemplateProvisioningInput & { schemaVersion?: string; actor?: unknown },
    TeamProvisioningResult
  >('studio.team.refreshProvisioning', (input) =>
    withStateLock(async () => {
      const validated = assertStrictObjectKeys(input, TEAM_REFRESH_PROVISIONING_ALLOWED_KEYS, {
        fieldName: 'studio.team.refreshProvisioning'
      }) as unknown as RefreshTemplateProvisioningInput & {
        schemaVersion?: string
        actor?: unknown
      }
      assertValidOptionalGroupName(validated.groupName)
      assertStrictRefreshMemberRequests(validated.memberRequests)
      assertProtocolVersion(validated)
      resolveActorAndApplyMode(validated, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      latestWorkerStateSnapshot = current
      const projectPath = validated.projectPath ?? current.activeProjectPath ?? null
      const result = await teamProvisioningAdapter.refreshTemplateProvisioningStatus({
        templateId: validated.templateId,
        ...(validated.groupName !== undefined ? { groupName: validated.groupName } : {}),
        ...(validated.memberRequests !== undefined
          ? { memberRequests: validated.memberRequests }
          : {}),
        ...(validated.attachMissingMcp !== undefined
          ? { attachMissingMcp: validated.attachMissingMcp }
          : {}),
        projectPath
      })
      const nextState: StudioProjectState = {
        ...current,
        linkedBotIds:
          result.linkedBotIds.length > 0 ? result.linkedBotIds : (current.linkedBotIds ?? []),
        defaultResponderBotId:
          result.defaultResponderBotId ?? current.defaultResponderBotId ?? null,
        linkedGroupLabel: result.groupName
      }
      latestWorkerStateSnapshot = nextState
      await persistAndBroadcast(orca, nextState, 'team.refreshed')
      return result
    })
  )

  hostAdapter.panelMessaging.handle<
    { schemaVersion?: string; actor?: unknown } | undefined,
    { ok: true; revision: number; proposals: Array<Record<string, unknown>> }
  >('studio.list_motion_proposals', (input) =>
    withStateLock(async () => {
      const validated = assertStrictObjectKeys(input, LIST_MOTION_PROPOSALS_ALLOWED_KEYS, {
        allowUndefined: true,
        fieldName: 'studio.list_motion_proposals'
      })
      assertProtocolVersion(validated)
      resolveActorAndApplyMode(validated, { surface: 'Plugin RPC' })
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      return {
        ok: true,
        revision: current.revision,
        proposals: Array.isArray(current.pendingMotionProposals)
          ? (current.pendingMotionProposals as Array<Record<string, unknown>>)
          : []
      }
    })
  )

  orca.panels.handle('studio.motion.probeManimConnector', () => probeManimConnector())

  const handleMotionProposalResolution = (
    input: {
      schemaVersion?: string
      proposalId: string
      decision: 'approve' | 'reject'
      expectedRevision?: number
      actor?: unknown
    },
    fieldName: string
  ) =>
    withStateLock(async (): Promise<Record<string, unknown>> => {
      const validated = assertStrictObjectKeys(input, REVIEW_MOTION_PROPOSAL_ALLOWED_KEYS, {
        fieldName
      })
      assertProtocolVersion(validated)
      resolveActorAndApplyMode(validated, { surface: 'Plugin RPC' })
      if (
        typeof validated.proposalId !== 'string' ||
        validated.proposalId.trim().length === 0 ||
        validated.proposalId.trim().length > 128
      ) {
        throw createInvalidParamsError('proposalId 必须为 1 至 128 字符的非空字符串。')
      }
      if (validated.decision !== 'approve' && validated.decision !== 'reject') {
        throw createInvalidParamsError('decision 必须为 "approve" 或 "reject"。')
      }
      if (
        validated.expectedRevision !== undefined &&
        (typeof validated.expectedRevision !== 'number' ||
          !Number.isSafeInteger(validated.expectedRevision) ||
          validated.expectedRevision < 0)
      ) {
        throw createInvalidParamsError('expectedRevision 必须为安全非负整数。')
      }
      const settings = await readStudioSettings(orca)
      const current = await loadLocalProjectState(orca, settings, { refreshBridge: false })
      const outcome = resolveMotionProposalState(
        current as unknown as Record<string, unknown>,
        {
          proposalId: validated.proposalId.trim(),
          decision: validated.decision,
          ...(validated.expectedRevision !== undefined
            ? { expectedRevision: validated.expectedRevision }
            : {})
        }
      )
      if (outcome.ok === true && outcome.state) {
        const nextState = outcome.state as unknown as StudioProjectState
        const proposal = outcome.proposal as Record<string, unknown> | undefined
        const renderedImport = validated.decision === 'approve' && proposal?.kind === 'rendered_clip'
        if (!renderedImport) {
          await persistAndBroadcast(
            orca,
            nextState,
            validated.decision === 'approve' ? 'motion.proposal_approved' : 'motion.proposal_rejected'
          )
        }

        if (validated.decision === 'approve' && outcome.proposal) {
          const workspaceRoot = await resolveActiveWorkspaceRoot(workspaceBridge)
          const pointer = readActiveStudioSessionPointer()
          const activeProjectPath =
            (typeof nextState.activeProjectPath === 'string' && nextState.activeProjectPath.trim()
              ? nextState.activeProjectPath.trim()
              : null) ||
            (typeof pointer?.activeProjectPath === 'string' && pointer.activeProjectPath.trim()
              ? pointer.activeProjectPath.trim()
              : null)

          let projectFileUpdated = false
          let writebackBlocked = false
          let writebackReason: 'SYMLINK_BLOCKED' | 'OUTSIDE_WORKSPACE_SANDBOX' | undefined
          let writebackWarningZh: string | undefined
          if (renderedImport && proposal.projectPath && proposal.projectPath !== activeProjectPath) {
            return { ok: false, committed: false, statusCode: 409, code: 'REVISION_CONFLICT',
              messageZh: '活跃工程已切换，请返回提交提案时所在的工程再审批。' }
          }
          if (activeProjectPath) {
            const diskWrite = applyApprovedMotionProposalToProjectFileAtomic(
              activeProjectPath,
              outcome.proposal,
              {
                workspaceRoot,
                nextRevision: typeof outcome.revision === 'number' ? outcome.revision : nextState.revision
              }
            )
            if (renderedImport && !diskWrite.updated) {
              return {
                ok: false,
                committed: false,
                statusCode: diskWrite.blocked ? 422 : 409,
                code: diskWrite.blocked ? 'SANDBOX_VIOLATION' : 'REVISION_CONFLICT',
                messageZh: diskWrite.blocked
                  ? '当前工程文件无法安全写入。请将它保存为工作区内的常规工程文件后重试。'
                  : '当前工程文件或目标轨道已变化，暂未导入。请刷新工程并检查轨道锁后重试。'
              }
            }
            projectFileUpdated = diskWrite.ok && diskWrite.updated
            if (diskWrite.blocked === true) {
              writebackBlocked = true
              writebackReason = diskWrite.writebackReason ?? 'OUTSIDE_WORKSPACE_SANDBOX'
              writebackWarningZh =
                writebackReason === 'SYMLINK_BLOCKED'
                  ? '提案已在当前会话生效，但目标工程文件为符号链接，出于安全原因已跳过自动写入磁盘，请改用工作区内的常规工程文件保存。'
                  : '提案已在当前会话生效，但目标工程文件位于当前工作区之外，出于安全原因已跳过自动写入磁盘，请将工程保存至当前工作区目录内。'
            }
          }
          if (renderedImport) {
            await persistAndBroadcast(orca, nextState, 'motion.proposal_approved')
          }

          const resolvedProposalId = String(outcome.proposalId ?? validated.proposalId.trim())
          const resolvedOperation = String(outcome.operation ?? '')
          const resolvedTrackId = String(outcome.trackId ?? '')
          const resolvedClipId = String(outcome.clipId ?? '')
          const resolvedRevision =
            typeof outcome.revision === 'number' ? outcome.revision : nextState.revision

          const writebackMeta = writebackBlocked
            ? {
                writebackBlocked: true,
                writebackReason,
                writebackWarningZh
              }
            : {}

          const baseBroadcastPayload = {
            proposalId: resolvedProposalId,
            operation: resolvedOperation,
            trackId: resolvedTrackId,
            clipId: resolvedClipId,
            revision: resolvedRevision,
            projectPath: activeProjectPath,
            activeProjectPath,
            projectFileUpdated,
            ...writebackMeta,
            proposal: outcome.proposal as Record<string, unknown>,
            ...(outcome.appliedClip
              ? { appliedClip: outcome.appliedClip as Record<string, unknown> }
              : {})
          }
          // P2-R3-2: Orca Host broadcast limit is 256 KiB. Strictly cap broadcasts at 200 KiB (204,800 B);
          // when the payload exceeds 200 KiB, broadcast a lightweight revision notice so the editor pulls
          // the authoritative updated document via `document.get()` without exceeding host IPC limits.
          // If disk writeback was blocked (SYMLINK_BLOCKED / OUTSIDE_WORKSPACE_SANDBOX) or did not update
          // disk, skip emitting the invalid `requiresDocumentPull: true` notice and surface an honest warning.
          let pullBroadcastSkipped = false
          let pullBroadcastSkipReason:
            | 'WRITEBACK_BLOCKED_OVERSIZED_PAYLOAD'
            | 'DISK_NOT_UPDATED_OVERSIZED_PAYLOAD'
            | undefined
          let syncWarningZh: string | undefined
          let oversizedPayloadBytes: number | undefined

          const withState = { ...baseBroadcastPayload, state: nextState }
          const withStateBytes = utf8ByteLength(JSON.stringify(withState))
          if (withStateBytes <= MAX_BROADCAST_PAYLOAD_BYTES) {
            orca.panels.post('motion.proposal_approved', withState)
          } else {
            const baseBytes = utf8ByteLength(JSON.stringify(baseBroadcastPayload))
            if (baseBytes <= MAX_BROADCAST_PAYLOAD_BYTES) {
              orca.panels.post('motion.proposal_approved', baseBroadcastPayload)
            } else if (writebackBlocked || !projectFileUpdated) {
              pullBroadcastSkipped = true
              oversizedPayloadBytes = baseBytes
              pullBroadcastSkipReason = writebackBlocked
                ? 'WRITEBACK_BLOCKED_OVERSIZED_PAYLOAD'
                : 'DISK_NOT_UPDATED_OVERSIZED_PAYLOAD'
              syncWarningZh = writebackBlocked
                ? `${writebackWarningZh} 同时因提案体积超过 200 KiB 且磁盘工程文件未更新，已跳过向编辑器广播拉取重载通知，请先将工程迁移至工作区常规文件后再同步。`
                : '提案已在当前会话生效，但因提案体积超过 200 KiB 且目标工程文件未自动写回磁盘，已跳过向编辑器广播拉取重载通知，请保存工程至工作区内常规文件后再同步。'
            } else {
              orca.panels.post('motion.proposal_approved', {
                proposalId: resolvedProposalId,
                operation: resolvedOperation,
                trackId: resolvedTrackId,
                clipId: resolvedClipId,
                projectPath: activeProjectPath,
                activeProjectPath,
                revision: resolvedRevision,
                projectFileUpdated,
                requiresDocumentPull: true,
                payloadBytes: baseBytes,
                ...writebackMeta
              })
            }
          }

          const finalWritebackMeta = writebackBlocked
            ? {
                writebackBlocked: true,
                writebackReason,
                writebackWarningZh: syncWarningZh ?? writebackWarningZh
              }
            : {}
          const pullSkippedMeta = pullBroadcastSkipped
            ? {
                pullBroadcastSkipped: true,
                pullBroadcastSkipReason,
                requiresDocumentPull: false,
                payloadBytes: oversizedPayloadBytes,
                syncWarningZh
              }
            : {}

          return {
            ...outcome,
            activeProjectPath,
            projectFileUpdated,
            ...finalWritebackMeta,
            ...pullSkippedMeta
          }
        }
      }
      return outcome
    })

  hostAdapter.panelMessaging.handle<
    {
      schemaVersion?: string
      proposalId: string
      decision: 'approve' | 'reject'
      expectedRevision?: number
      actor?: unknown
    },
    Record<string, unknown>
  >('studio.review_motion_proposal', (input) =>
    handleMotionProposalResolution(input, 'studio.review_motion_proposal')
  )

  hostAdapter.panelMessaging.handle<
    {
      schemaVersion?: string
      proposalId: string
      decision: 'approve' | 'reject'
      expectedRevision?: number
      actor?: unknown
    },
    Record<string, unknown>
  >('studio.motion.resolveProposal', (input) =>
    handleMotionProposalResolution(input, 'studio.motion.resolveProposal')
  )

  orca.panels.handle('studio.resetTrialProject', (input) =>
    withStateLock(async () => {
      const settings = await readStudioSettings(orca)
      const bridge = await assertCanResetTrialProject(orca, settings, input, true)
      const fresh = createBlankTrialProject({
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
      const fresh = createBlankTrialProject({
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
