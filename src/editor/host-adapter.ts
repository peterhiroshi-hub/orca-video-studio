// Host adapter seam enabling future `@ovs/workbench-ui` drop-in across
// Orca custom editors (`orca-custom-editor`) and macOS Desktop (`desktop-electron`)
// with zero architectural rewrite.
//
// Orca 1.4.283 API Calibration:
// - UI frames ALWAYS call `orca.plugin.request(name, input)` for worker RPCs.
// - Trusted worker (`src/worker.ts`) registers handlers via `orca.panels.handle(name, handler)`.
// - Document sync uses `orca.document.session({ decode, encode, merge })`.
import type { PluginRequestInput, PluginRequestOutput, PluginRequests } from 'orca'
import type { FrameTheme, OrcaFrameApi } from 'orca/frame'
import '../protocol'
import { startEditorSession, type OvsEditorDocument } from './sync'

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
  data: string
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
