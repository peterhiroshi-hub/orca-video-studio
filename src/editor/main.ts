// Orca Video Studio Custom Editor (`contributes.customEditors`, `frame: "isolated"`).
// Mounts the offline-bundled All-in-One Bots-Driven `@ovs/workbench-ui` `<WorkbenchApp />`
// (`IcestoneTech/video-studio-core@8cac2bf7f4fa843f5fce3602a9cc872c8f15167b`)
// strictly through the platform-agnostic `AgentHostAdapter` / `StudioHostBridge` seam.
//
// Zero direct host runtime globals (Orca host bindings live exclusively in `src/adapters/orca-host-adapter.ts`),
// zero 3-stage navigation tabs, zero external network requests, zero CDN URLs, zero `eval`.
import type { AgentHostAdapter, StudioHostBridge } from '../adapters/host-bridge'
import {
  createOrcaHostAdapter,
  isOrcaFrameRuntimeAvailable,
  type OrcaFrameApi
} from '../adapters/orca-host-adapter'
import { LOCKED_HOST_ACTOR } from '../bridge-contract'
import { bindUndoRedoShortcuts } from './history'
import { createWorkbenchUiHostAdapter } from './host-adapter'
import { ORCA_WORKBENCH_THEME_CSS } from './styles'
import {
  applyCoreProjectToEditorDocument,
  editorDocumentToCoreProject,
  startEditorSession,
  type OvsEditorDocument
} from './sync'
import { WORKBENCH_UI_CSS } from './vendor/workbench-ui-styles.js'
import {
  mountWorkbenchUi,
  WorkbenchStore,
  type CoreProjectDocument,
  type WorkbenchLocale,
  type WorkbenchTheme
} from './vendor/workbench-ui.js'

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
  hostBridge?: StudioHostBridge
  frameApi?: OrcaFrameApi
  debounceMs?: number
  projectPath?: string
  initialLocale?: WorkbenchLocale
  initialTheme?: WorkbenchTheme
}): Promise<{
  store: WorkbenchStore
  hostBridge: AgentHostAdapter
  dispose: () => void
}> {
  injectStyles()

  const hostBridge: AgentHostAdapter =
    options?.hostBridge ??
    createOrcaHostAdapter({
      frameApi: options?.frameApi,
      debounceMs: options?.debounceMs,
      projectPath: options?.projectPath
    })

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
    hostAdapter: hostBridge,
    debounceMs: options?.debounceMs
  })

  let currentDoc: OvsEditorDocument = session.value
  let isApplyingExternal = false
  let lastCommittedJson = JSON.stringify(editorDocumentToCoreProject(currentDoc))
  let lastPublishedPresenceJson = ''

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
    hostBridge,
    projectPath: options?.projectPath,
    subscribeExternalCoreProject: (cb) => {
      externalListeners.add(cb)
      return () => {
        externalListeners.delete(cb)
      }
    }
  })

  const initialCoreProject = editorDocumentToCoreProject(currentDoc)
  const store = new WorkbenchStore(initialCoreProject)

  // Publish live Bot presence updates and sync local edits back into host session storage.
  const unsubStore = store.subscribe(() => {
    const snap = store.getSnapshot()
    const presence = snap.project.botPresence ?? []
    const presenceJson = JSON.stringify(presence)
    if (presenceJson !== lastPublishedPresenceJson) {
      lastPublishedPresenceJson = presenceJson
      void hostBridge.presenceTransport.publishBotPresence(presence).catch(() => undefined)
    }

    if (isApplyingExternal || session.readOnly) return
    const serialized = JSON.stringify(snap.project)
    if (serialized === lastCommittedJson) return
    lastCommittedJson = serialized
    currentDoc = applyCoreProjectToEditorDocument(currentDoc, snap.project, snap.activeStage)
    session.change(currentDoc)
  })

  // Subscribe to external host presence updates when pushed over the outer adapter.
  const unsubPresence = hostBridge.presenceTransport.subscribeBotPresence((incomingPresence) => {
    const incomingJson = JSON.stringify(incomingPresence)
    if (incomingJson === lastPublishedPresenceJson) return
    lastPublishedPresenceJson = incomingJson
    store.setBotPresence(incomingPresence)
  })

  // Keep root theme dataset synced alongside `<WorkbenchApp />` internal theme state.
  const initialTheme = options?.initialTheme ?? detectInitialTheme()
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

  // Probe host readiness cleanly through the outer host adapter.
  const initialOrcaHostProbe = uiHostAdapter.probeOrcaHost
    ? await uiHostAdapter.probeOrcaHost().catch(() => null)
    : null

  // Non-blocking worker RPC probe via `AgentHostAdapter.panelMessaging.request(...)`.
  void uiHostAdapter
    .invokeWorker('studio.list_external_connectors', { actor: LOCKED_HOST_ACTOR })
    .catch(() => undefined)

  const mounted = mountWorkbenchUi(container, {
    store,
    hostAdapter: uiHostAdapter,
    initialLocale: options?.initialLocale ?? 'zh-CN',
    initialProInspectorOpen: false,
    initialOrcaHostProbe,
    initialTheme
  })

  return {
    store,
    hostBridge,
    dispose: () => {
      unbindShortcuts()
      unsubTheme()
      unsubPresence()
      unsubStore()
      unsubSessionReplace()
      mounted.unmount()
      session.dispose()
    }
  }
}

// Auto-mount when loaded directly by Orca's `contributes.customEditors` isolated frame.
if (
  typeof window !== 'undefined' &&
  typeof document !== 'undefined' &&
  isOrcaFrameRuntimeAvailable()
) {
  void mountCustomEditor().catch((err) => {
    console.error('[video-studio] custom editor mount failed', err)
  })
}
