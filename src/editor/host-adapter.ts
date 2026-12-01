// Host adapter seam connecting `@ovs/workbench-ui` `<WorkbenchApp />` to Orca 1.4.283
// `customEditors` (`hostKind: "orca-custom-editor"`).
//
// Orca 1.4.283 API Calibration:
// - UI frames ALWAYS call `orca.plugin.request(name, input)` for worker RPCs (NEVER `orca.panels.request`).
// - Trusted worker (`src/worker.ts`) registers handlers via `orca.panels.handle(name, handler)`.
// - Document sync uses `orca.document.session({ decode, encode, merge })`.
import type { PluginRequestInput, PluginRequestOutput, PluginRequests } from 'orca'
import type { FrameTheme, OrcaFrameApi } from 'orca/frame'
import '../protocol'
import { startEditorSession, type OvsEditorDocument } from './sync'
import type {
  CoreProjectDocument,
  OvsWorkerMethod,
  SaveExportArtifactRequest as UiSaveExportArtifactRequest,
  SaveExportArtifactResult as UiSaveExportArtifactResult,
  WorkbenchTheme,
  WorkbenchUiHostAdapter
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
  onThemeChange(handler: (theme: FrameTheme) => void): () => void
}

export function createOrcaWorkbenchHostAdapter(options?: {
  frameApi?: OrcaFrameApi
  debounceMs?: number
}): WorkbenchHostAdapter {
  const getFrameApi = (): OrcaFrameApi => {
    const api = options?.frameApi ?? (typeof orca !== 'undefined' ? orca : undefined)
    if (!api) {
      throw new Error('Orca frame API (window.orca) is unavailable.')
    }
    return api
  }

  return {
    hostKind: 'orca-custom-editor',

    async invokeWorker<K extends keyof PluginRequests>(
      name: K,
      input?: PluginRequestInput<K>
    ): Promise<PluginRequestOutput<K>> {
      const api = getFrameApi()
      // Strictly invoke the frame-side worker RPC bridge via `orca.plugin.request`.
      const req = api.plugin.request as (
        method: K,
        payload?: PluginRequestInput<K>
      ) => Promise<PluginRequestOutput<K>>
      return req(name, input)
    },

    async subscribeProjectSync(
      onExternalChange: (doc: OvsEditorDocument) => void
    ): Promise<ProjectSyncHandle> {
      const api = getFrameApi()
      const session = await startEditorSession({
        frameApi: api,
        debounceMs: options?.debounceMs
      })
      const sub = session.onReplace((next) => {
        onExternalChange(next)
      })
      return {
        getCurrent: () => session.value,
        isReadOnly: () => session.readOnly,
        commitLocalChange: (next) => session.change(next),
        flush: () => session.flush(),
        dispose: () => {
          sub.dispose()
          session.dispose()
        }
      }
    },

    async saveExportArtifact(input: SaveExportArtifactInput): Promise<SaveExportArtifactResult> {
      const api = getFrameApi()
      if (!api.files?.saveAs) {
        return { status: 'unsupported' }
      }
      const res = await api.files.saveAs({
        suggestedName: input.suggestedName,
        mimeType: input.mimeType,
        data: input.data
      })
      return { status: res.status }
    },

    onThemeChange(handler: (theme: FrameTheme) => void): () => void {
      const api = getFrameApi()
      const sub = api.on('theme', (theme) => {
        handler(theme)
      })
      return () => sub.dispose()
    }
  }
}

/**
 * Adapts an active Orca custom editor frame & external-project listener bus to the exact
 * `@ovs/workbench-ui` `WorkbenchHostAdapter` contract (`hostKind: "orca-custom-editor"`).
 */
export function createWorkbenchUiHostAdapter(options: {
  frameApi?: OrcaFrameApi
  subscribeExternalCoreProject: (cb: (doc: CoreProjectDocument) => void) => () => void
}): WorkbenchUiHostAdapter {
  const getFrameApi = (): OrcaFrameApi => {
    const api = options.frameApi ?? (typeof orca !== 'undefined' ? orca : undefined)
    if (!api) {
      throw new Error('Orca frame API (window.orca) is unavailable.')
    }
    return api
  }

  return {
    hostKind: 'orca-custom-editor',

    async invokeWorker<TReq, TRes>(
      method: OvsWorkerMethod,
      input: TReq,
      timeoutMs?: number
    ): Promise<TRes> {
      const api = getFrameApi()
      const req = api.plugin.request as (
        name: string,
        payload?: unknown,
        opts?: { timeoutMs?: number }
      ) => Promise<TRes>
      return req(method, input, timeoutMs ? { timeoutMs } : undefined)
    },

    subscribeProjectSync(onExternalProjectChange: (doc: CoreProjectDocument) => void): () => void {
      return options.subscribeExternalCoreProject(onExternalProjectChange)
    },

    async saveExportArtifact(
      req: UiSaveExportArtifactRequest
    ): Promise<UiSaveExportArtifactResult> {
      const api = getFrameApi()
      if (!api.files?.saveAs) {
        return { savedPath: req.suggestedName, cancelled: false }
      }
      const data = req.bytes ?? ''
      const res = await api.files.saveAs({
        suggestedName: req.suggestedName,
        mimeType: req.mimeType,
        data
      })
      return {
        savedPath: res.status === 'saved' ? req.suggestedName : undefined,
        cancelled: res.status === 'cancelled'
      }
    },

    onThemeChange(cb: (theme: WorkbenchTheme) => void): () => void {
      const api = getFrameApi()
      const sub = api.on('theme', (theme) => {
        cb(theme.colorScheme)
      })
      return () => sub.dispose()
    }
  }
}
