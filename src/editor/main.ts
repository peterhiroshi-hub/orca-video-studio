// Orca Video Studio Custom Editor (`contributes.customEditors`, `frame: "isolated"`).
// Mounts the real offline-bundled `@ovs/workbench-ui` `<WorkbenchApp />`
// (`IcestoneTech/video-studio-core@af9a1674c984e3dd8b6fb84794d6d5798359f022`)
// with `hostKind: "orca-custom-editor"`, `orca.plugin.request` worker RPCs,
// `orca.document.session()` lossless conflict-free sync, in-frame Undo/Redo shortcuts,
// and live Orca `--orca-*` theme calibration.
//
// Zero external network requests, zero CDN URLs, zero `eval`, zero infinite canvas / node-spaghetti UI.
import type { OrcaFrameApi } from 'orca/frame'
import { LOCKED_HOST_ACTOR } from '../bridge-contract'
import { bindUndoRedoShortcuts } from './history'
import { createWorkbenchUiHostAdapter } from './host-adapter'
import { ORCA_WORKBENCH_THEME_CSS } from './styles'
import {
  applyCoreProjectToEditorDocument,
  editorDocumentToCoreProject,
  stageNumberToWorkbenchStage,
  startEditorSession,
  type OvsEditorDocument
} from './sync'
import { WORKBENCH_UI_CSS } from './vendor/workbench-ui-styles.js'
import {
  mountWorkbenchUi,
  WorkbenchStore,
  type CoreProjectDocument,
  type WorkbenchStage,
  type WorkbenchTheme
} from './vendor/workbench-ui.js'

// 3-Stage Minimalist Workflow stage labels aligned with PRD-OVS-12 v1.3.1
// (`1. One-Click` -> `2. Guided Rough-Cut` -> `3. Pro Finishing`, zero infinite canvas).
export const OVS_WORKBENCH_STAGE_LABELS: Readonly<Record<WorkbenchStage, string>> = Object.freeze({
  one_click: '1. One-Click Production',
  rough_cut: '2. Guided Rough-Cut',
  finishing: '3. Pro Finishing'
})

function injectStyles(): void {
  if (typeof document === 'undefined') return
  if (!document.getElementById('ovs-workbench-ui-css')) {
    const baseStyle = document.createElement('style')
    baseStyle.id = 'ovs-workbench-ui-css'
    baseStyle.textContent = WORKBENCH_UI_CSS
    document.head.append(baseStyle)
  }
  if (!document.getElementById('ovs-orca-theme-css')) {
    const orcaStyle = document.createElement('style')
    orcaStyle.id = 'ovs-orca-theme-css'
    orcaStyle.textContent = ORCA_WORKBENCH_THEME_CSS
    document.head.append(orcaStyle)
  }
}

function detectInitialTheme(): WorkbenchTheme {
  if (typeof document !== 'undefined') {
    if (document.documentElement.classList.contains('light')) return 'light'
    if (document.documentElement.classList.contains('dark')) return 'dark'
  }
  return 'dark'
}

export async function mountCustomEditor(options?: {
  root?: HTMLElement
  frameApi?: OrcaFrameApi
  debounceMs?: number
}): Promise<{
  store: WorkbenchStore
  dispose: () => void
}> {
  injectStyles()

  const api = options?.frameApi ?? (typeof orca !== 'undefined' ? orca : undefined)
  if (!api) {
    throw new Error('Orca frame API (window.orca) is unavailable.')
  }

  const container =
    options?.root ??
    (() => {
      const existing = document.getElementById('ovs-workbench-root')
      if (existing) return existing
      const div = document.createElement('div')
      div.id = 'ovs-workbench-root'
      document.body.innerHTML = ''
      document.body.append(div)
      return div
    })()

  const session = await startEditorSession({
    frameApi: api,
    debounceMs: options?.debounceMs
  })

  let currentDoc: OvsEditorDocument = session.value
  let isApplyingExternal = false
  let lastCommittedJson = JSON.stringify(editorDocumentToCoreProject(currentDoc))

  const externalListeners = new Set<(doc: CoreProjectDocument) => void>()

  const unsubSessionReplace = session.onReplace((externalDoc) => {
    currentDoc = externalDoc
    const coreDoc = editorDocumentToCoreProject(externalDoc)
    lastCommittedJson = JSON.stringify(coreDoc)
    isApplyingExternal = true
    try {
      for (const listener of externalListeners) {
        listener(coreDoc)
      }
    } finally {
      isApplyingExternal = false
    }
  })

  const uiHostAdapter = createWorkbenchUiHostAdapter({
    frameApi: api,
    subscribeExternalCoreProject: (cb) => {
      externalListeners.add(cb)
      return () => {
        externalListeners.delete(cb)
      }
    }
  })

  const initialCoreProject = editorDocumentToCoreProject(currentDoc)
  const initialStage = stageNumberToWorkbenchStage(currentDoc.stage)
  const store = new WorkbenchStore(initialCoreProject, { initialStage })

  // Sync local edits from `@ovs/workbench-ui` back into `orca.document.session()`.
  const unsubStore = store.subscribe(() => {
    if (isApplyingExternal || session.readOnly) return
    const snap = store.getSnapshot()
    const serialized = JSON.stringify(snap.project)
    if (serialized === lastCommittedJson) return
    lastCommittedJson = serialized
    currentDoc = applyCoreProjectToEditorDocument(currentDoc, snap.project, snap.activeStage)
    session.change(currentDoc)
  })

  // Keep Orca's root theme dataset synced alongside `<WorkbenchApp />` internal theme state.
  const initialTheme = detectInitialTheme()
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.ovsTheme = initialTheme
  }
  const unsubTheme = uiHostAdapter.onThemeChange((nextTheme) => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.ovsTheme = nextTheme
    }
  })

  // Bind Cmd/Ctrl+Z and Cmd/Ctrl+Shift+Z to `WorkbenchStore` Undo/Redo inside the isolated frame.
  const unbindShortcuts =
    typeof window !== 'undefined'
      ? bindUndoRedoShortcuts(window, {
          onUndo: () => {
            store.undo()
          },
          onRedo: () => {
            store.redo()
          }
        })
      : () => {}

  // Non-blocking worker RPC probe via `orca.plugin.request` (verifies host worker connectivity).
  void uiHostAdapter
    .invokeWorker('studio.list_external_connectors', { actor: LOCKED_HOST_ACTOR })
    .catch(() => undefined)

  const mounted = mountWorkbenchUi(container, {
    store,
    hostAdapter: uiHostAdapter,
    initialStage,
    initialTheme
  })

  return {
    store,
    dispose: () => {
      unbindShortcuts()
      unsubTheme()
      unsubStore()
      unsubSessionReplace.dispose()
      mounted.unmount()
      session.dispose()
    }
  }
}

// Auto-mount when loaded directly by Orca's `contributes.customEditors` isolated frame.
if (typeof window !== 'undefined' && typeof document !== 'undefined' && typeof orca !== 'undefined') {
  void mountCustomEditor().catch((err) => {
    console.error('[orca-video-studio] custom editor mount failed', err)
  })
}
