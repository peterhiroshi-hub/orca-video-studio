// Platform-agnostic UI host adapter seam connecting `@ovs/workbench-ui` `<WorkbenchApp />`
// to any `AgentHostAdapter` / `StudioHostBridge` (`OrcaHostAdapter` or `GenericMcpHostAdapter`).
//
// Zero direct host global references; all host I/O flows strictly through `AgentHostAdapter`.
import type { PluginRequestInput, PluginRequestOutput, PluginRequests } from 'orca'
import type {
  AgentHostAdapter,
  HostTheme,
  StudioHostBridge
} from '../adapters/host-bridge'
import { createOrcaHostAdapter, type OrcaFrameApi } from '../adapters/orca-host-adapter'
import { LOCKED_HOST_ACTOR } from '../bridge-contract'
import '../protocol'
import {
  decodeEditorContent,
  editorDocumentToCoreProject,
  startEditorSession,
  type OvsEditorDocument
} from './sync'
import {
  ORCA_PLUGIN_INSTALL_COMMAND,
  searchOfflineFalModels,
  selectModelForShot,
  type ActiveStudioSessionPointer,
  type AgentModelRoutingDecision,
  type ApplyBotPatchHostResult,
  type CoreProjectDocument,
  type GitHubActionHostResult,
  type GitHubBindingState,
  type GitHubBotActionRequestInput,
  type NeedsMeDecisionCard,
  type OpenProjectFileResult,
  type OrcaHostProbeResult,
  type OrcaHostProbeResultV2,
  type OvsWorkerMethod,
  type SaveExportArtifactRequest as UiSaveExportArtifactRequest,
  type SaveExportArtifactResult as UiSaveExportArtifactResult,
  type WorkbenchSystemDiagnostics,
  type WorkbenchTheme,
  type WorkbenchUiHostAdapter
} from './vendor/workbench-ui.js'

export type WorkbenchHostKind = 'orca-custom-editor' | 'desktop-electron'

export type ProjectSyncHandle = {
  getCurrent(): OvsEditorDocument
  isReadOnly(): boolean
  commitLocalChange(next: OvsEditorDocument): void
  flush(): Promise<void>
  dispose(): void
}

export type SaveExportArtifactInput = {
  suggestedName: string
  mimeType: string
  data: string | Uint8Array
}

export type SaveExportArtifactResult = {
  status: 'saved' | 'cancelled' | 'unsupported'
}

export interface WorkbenchHostAdapter {
  readonly hostKind: WorkbenchHostKind
  invokeWorker<K extends keyof PluginRequests>(
    name: K,
    input?: PluginRequestInput<K>
  ): Promise<PluginRequestOutput<K>>
  subscribeProjectSync(
    onExternalChange: (doc: OvsEditorDocument) => void
  ): Promise<ProjectSyncHandle>
  saveExportArtifact(options: SaveExportArtifactInput): Promise<SaveExportArtifactResult>
  onThemeChange(handler: (theme: HostTheme) => void): () => void
}

type SandboxedWorkbenchUiHostAdapter = WorkbenchUiHostAdapter & {
  importMediaFiles(): Promise<readonly never[]>
}

function toBytes(data: string | Uint8Array | undefined): Uint8Array {
  if (data instanceof Uint8Array) return data
  if (typeof data === 'string' && typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(data)
  }
  return new Uint8Array(0)
}

export function createOrcaWorkbenchHostAdapter(options?: {
  hostBridge?: StudioHostBridge
  frameApi?: OrcaFrameApi
  debounceMs?: number
}): WorkbenchHostAdapter {
  const hostBridge: AgentHostAdapter =
    options?.hostBridge ??
    createOrcaHostAdapter({
      frameApi: options?.frameApi,
      debounceMs: options?.debounceMs
    })

  return {
    hostKind: 'orca-custom-editor',

    async invokeWorker<K extends keyof PluginRequests>(
      name: K,
      input?: PluginRequestInput<K>
    ): Promise<PluginRequestOutput<K>> {
      return hostBridge.panelMessaging.request<PluginRequestInput<K> | undefined, PluginRequestOutput<K>>(
        name as string,
        input
      )
    },

    async subscribeProjectSync(
      onExternalChange: (doc: OvsEditorDocument) => void
    ): Promise<ProjectSyncHandle> {
      const session = await startEditorSession({
        hostAdapter: hostBridge,
        debounceMs: options?.debounceMs
      })
      const unsub = session.onReplace((next) => {
        onExternalChange(next)
      })
      return {
        getCurrent: () => session.value,
        isReadOnly: () => session.readOnly,
        commitLocalChange: (next) => session.change(next),
        flush: () => session.flush(),
        dispose: () => {
          unsub()
          session.dispose()
        }
      }
    },

    async saveExportArtifact(input: SaveExportArtifactInput): Promise<SaveExportArtifactResult> {
      const res = await hostBridge.fileOpenSave.saveAsDialog(
        input.suggestedName,
        input.mimeType,
        toBytes(input.data)
      )
      if (res.cancelled) return { status: 'cancelled' }
      if (res.savedPath) return { status: 'saved' }
      return { status: 'unsupported' }
    },

    onThemeChange(handler: (theme: HostTheme) => void): () => void {
      if (!hostBridge.subscribeTheme) {
        return () => {}
      }
      return hostBridge.subscribeTheme(handler)
    }
  }
}

/**
 * Adapts an `AgentHostAdapter` / `StudioHostBridge` and external-project listener bus
 * to the `@ovs/workbench-ui` All-in-One `WorkbenchHostAdapter` contract (`PRD-OVS-20 v2.1`).
 */
export function createWorkbenchUiHostAdapter(options: {
  hostBridge?: StudioHostBridge
  frameApi?: OrcaFrameApi
  projectPath?: string
  subscribeExternalCoreProject: (cb: (doc: CoreProjectDocument) => void) => () => void
  onMediaImportUnavailable?: (message: string) => void
}): SandboxedWorkbenchUiHostAdapter {
  const hostBridge: AgentHostAdapter =
    options.hostBridge ??
    createOrcaHostAdapter({
      frameApi: options.frameApi,
      projectPath: options.projectPath
    })

  return {
    hostKind: hostBridge.hostId === 'orca' ? 'orca-custom-editor' : 'web-standalone',

    // Keep the import button as a desktop-only hint. Omit the cloud queue
    // callback so Core shows its offline generation guidance.
    async importMediaFiles() {
      options.onMediaImportUnavailable?.('本地素材导入仅在 Orca Video Studio 桌面端可用。')
      return []
    },

    async searchFalModels(query) {
      return searchOfflineFalModels(query)
    },
    probeManimConnector() {
      return hostBridge.panelMessaging.request('studio.motion.probeManimConnector', undefined)
    },

    async invokeWorker<TReq, TRes>(
      method: OvsWorkerMethod,
      input: TReq,
      timeoutMs?: number
    ): Promise<TRes> {
      return hostBridge.panelMessaging.request<TReq, TRes>(method, input, timeoutMs)
    },

    subscribeProjectSync(onExternalProjectChange: (doc: CoreProjectDocument) => void): () => void {
      return options.subscribeExternalCoreProject(onExternalProjectChange)
    },

    async saveExportArtifact(
      req: UiSaveExportArtifactRequest
    ): Promise<UiSaveExportArtifactResult> {
      return hostBridge.fileOpenSave.saveAsDialog(
        req.suggestedName,
        req.mimeType,
        toBytes(req.bytes)
      )
    },

    onThemeChange(cb: (theme: WorkbenchTheme) => void): () => void {
      if (!hostBridge.subscribeTheme) {
        return () => {}
      }
      return hostBridge.subscribeTheme((theme) => {
        cb(theme.colorScheme)
      })
    },

    async probeOrcaHost(): Promise<OrcaHostProbeResult> {
      if (hostBridge.probeHostReadiness) {
        return hostBridge.probeHostReadiness()
      }
      return {
        status: hostBridge.hostId === 'orca' ? 'ready' : 'not_installed',
        orcaAppInstalled: hostBridge.hostId === 'orca',
        orcaCliPath: hostBridge.hostId === 'orca' ? 'orca' : null,
        runtimeReachable: hostBridge.hostId === 'orca',
        pluginInstalled: hostBridge.hostId === 'orca',
        recommendedActionZh:
          hostBridge.hostId === 'orca'
            ? 'Orca 宿主已就绪，多 Bots 协同已连接'
            : '安装 Orca 桌面端，解锁真实多 Bots 协同',
        installPluginCommand: ORCA_PLUGIN_INSTALL_COMMAND,
        checkedAtIso: new Date().toISOString()
      }
    },

    async openProjectFile(): Promise<OpenProjectFileResult | null> {
      const opened = await hostBridge.fileOpenSave.openFileDialog(['.ovs.json', '.ovs', '.otio'])
      if (!opened) return null
      const decoded = decodeEditorContent({ kind: 'text', text: opened.text })
      return {
        filePath: opened.path,
        project: editorDocumentToCoreProject(decoded)
      }
    },

    async applyBotPatch(rawRequest: unknown): Promise<ApplyBotPatchHostResult> {
      return hostBridge.panelMessaging.request<unknown, ApplyBotPatchHostResult>(
        'studio.apply_bot_patch',
        rawRequest
      )
    },

    async inspectGitHubBinding(
      projectFilePath: string,
      fetchOptions?: { readonly fetchRemote?: boolean }
    ): Promise<GitHubBindingState> {
      try {
        const res = await hostBridge.panelMessaging.request<
          Record<string, unknown>,
          { binding?: GitHubBindingState }
        >('studio.github_sync_action', {
          action: 'inspect_binding',
          projectFilePath,
          ...(fetchOptions?.fetchRemote ? { fetchRemote: true } : {}),
          actor: LOCKED_HOST_ACTOR
        })
        if (res?.binding) {
          return res.binding
        }
      } catch {
        // Return clean non-crashing fallback status
      }
      return {
        status: 'not_connected',
        managedByBot: true
      }
    },

    async runGitHubAction(
      request: GitHubBotActionRequestInput
    ): Promise<GitHubActionHostResult> {
      const res = await hostBridge.panelMessaging.request<
        Record<string, unknown>,
        GitHubActionHostResult & { code?: string; openPrUrl?: string }
      >('studio.github_sync_action', {
        ...request,
        actor: LOCKED_HOST_ACTOR
      })
      return {
        ok: Boolean(res.ok),
        binding: res.binding ?? {
          status: 'auth_required',
          authGuidanceText: '请先运行 gh auth login 或在 Orca 中连接 GitHub 账号',
          managedByBot: true
        },
        ...(res.commitSha ? { commitSha: res.commitSha } : {}),
        ...(res.prUrl || res.openPrUrl ? { prUrl: res.prUrl ?? res.openPrUrl } : {}),
        ...(res.repoUrl ? { repoUrl: res.repoUrl } : {}),
        ...(res.createdRepo !== undefined ? { createdRepo: res.createdRepo } : {}),
        ...(res.errorCode || res.code ? { errorCode: res.errorCode ?? res.code } : {}),
        ...(res.message ? { message: res.message } : {}),
        ...(res.mergedProject ? { mergedProject: res.mergedProject } : {}),
        ...(res.smartMergeSummary ? { smartMergeSummary: res.smartMergeSummary } : {})
      }
    },

    async getSystemDiagnostics(): Promise<WorkbenchSystemDiagnostics> {
      return {
        platform: hostBridge.hostId,
        arch: 'plugin-isolated-frame',
        ffmpegAvailable: false,
        localTtsAvailable: false,
        externalMcpsCount: 0,
        boundProjectPath: options.projectPath ?? null
      }
    },

    async copyToClipboard(text: string): Promise<boolean> {
      try {
        const res = await hostBridge.panelMessaging.request<
          { text: string },
          { ok?: boolean; error?: string } | null
        >('studio.clipboard.writeText', { text })
        if (res && typeof res === 'object' && 'ok' in res) {
          return Boolean(res.ok)
        }
      } catch {
        // Fall back to navigator.clipboard ONLY if the worker RPC is unavailable
      }
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text)
          return true
        }
      } catch {
        // Ignore clipboard denial in sandboxed contexts
      }
      return false
    },

    async syncNeedsMeDecision(card: NeedsMeDecisionCard): Promise<void> {
      try {
        await hostBridge.panelMessaging.request<Record<string, unknown>, unknown>(
          'studio.sync_needs_me',
          {
            card,
            activeProjectPath: options.projectPath ?? null,
            carrier: 'orca_custom_editor',
            actor: LOCKED_HOST_ACTOR
          }
        )
      } catch {
        // Non-fatal in isolated previews without trusted-worker
      }
    },

    async selectShotModel(input: Record<string, unknown>): Promise<AgentModelRoutingDecision> {
      try {
        return await hostBridge.panelMessaging.request<
          Record<string, unknown>,
          AgentModelRoutingDecision
        >('studio.select_shot_model', {
          ...input,
          actor: LOCKED_HOST_ACTOR
        })
      } catch {
        return selectModelForShot(input)
      }
    },

    async discoverStudioBots(input): Promise<OrcaHostProbeResultV2> {
      const res = await hostBridge.panelMessaging.request<
        Record<string, unknown>,
        OrcaHostProbeResultV2
      >('studio.list_studio_bots', {
        forceRefresh: Boolean(input?.forceRefresh),
        activeProjectPath: input?.activeProjectPath ?? options.projectPath ?? null,
        actor: LOCKED_HOST_ACTOR
      })
      return {
        ...res,
        discoveredBots: Array.isArray(res?.discoveredBots) ? res.discoveredBots : []
      }
    },

    async authorizeStudioBot(input) {
      return hostBridge.panelMessaging.request('studio.authorize_studio_bot', {
        ...input,
        projectPath: input.projectPath ?? options.projectPath ?? null,
        actor: LOCKED_HOST_ACTOR
      })
    },

    async proposeNewStudioBot(input) {
      return hostBridge.panelMessaging.request('studio.propose_new_studio_bot', {
        ...input,
        actor: LOCKED_HOST_ACTOR
      })
    },

    async syncActiveSession(pointer: ActiveStudioSessionPointer) {
      return hostBridge.panelMessaging.request<
        Record<string, unknown>,
        { readonly ok: true; readonly filePath?: string; readonly writeDurationMs?: number }
      >('studio.sync_active_session', {
        pointer,
        editorMounted: true,
        actor: LOCKED_HOST_ACTOR
      })
    },

    async getActiveSession(): Promise<ActiveStudioSessionPointer | null> {
      try {
        const res = await hostBridge.panelMessaging.request<
          Record<string, unknown>,
          { pointer?: ActiveStudioSessionPointer | null } | ActiveStudioSessionPointer | null
        >('studio.get_active_session', { actor: LOCKED_HOST_ACTOR })
        if (!res) return null
        if (typeof res === 'object' && 'pointer' in res) {
          return res.pointer ?? null
        }
        return res as ActiveStudioSessionPointer
      } catch {
        return null
      }
    },

    async syncGroupHistory(input) {
      return hostBridge.panelMessaging.request('studio.sync_group_history', { ...input, actor: LOCKED_HOST_ACTOR })
    },
    async pollRoomReplies(input) {
      return hostBridge.panelMessaging.request('studio.poll_room_replies', { ...input, actor: LOCKED_HOST_ACTOR })
    },
    async sendRoomMessage(input) {
      return hostBridge.panelMessaging.request('studio.send_room_message', {
        ...input,
        sourceCarrier: input.sourceCarrier ?? 'orca-plugin',
        actor: LOCKED_HOST_ACTOR
      }, 30_000)
    }
  }
}
