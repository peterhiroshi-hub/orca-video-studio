// Orca Video Studio Custom Editor (`contributes.customEditors`, `frame: "isolated"`).
// Mounts the offline-bundled De-Nested `@ovs/workbench-ui` `<WorkbenchApp carrierMode="orca-plugin" />`
// (`IcestoneTech/video-studio-core@ff0add219490108a8b52d8aa6dda42df15797b85`, `embedBotChat: false`)
// strictly through the platform-agnostic `AgentHostAdapter` / `StudioHostBridge` seam.
//
// Zero direct host runtime globals (Orca host bindings live exclusively in `src/adapters/orca-host-adapter.ts`),
// zero embedded Bot chat panel / prompt input in `customEditor`, 100% stage width for WebGPU Preview +
// Minimalist DaVinci Multi-Track Timeline, atomic `active-session.json` sync (`carrier: "orca_custom_editor"`),
// zero external network requests, zero CDN URLs, zero `eval`.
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
  ActiveStudioSessionPointerSchema,
  mountWorkbenchUi,
  WorkbenchStore,
  type ActiveStudioSessionPointer,
  type CoreProjectDocument,
  type StudioBotCapabilityRecord,
  type StudioCarrierMode,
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

export function buildActiveSessionPointer(
  project: CoreProjectDocument,
  projectPath?: string | null
): ActiveStudioSessionPointer {
  const linkedStudioBots = Array.from(
    new Set(
      project.collaborationRoom?.linkedBotIds ??
        project.linkedBotIds ??
        project.orcaConnection?.connectedBotNames ??
        []
    )
  )
  const defaultResponderBotId =
    project.collaborationRoom?.defaultResponderBotId ??
    project.defaultResponderBotId ??
    linkedStudioBots[0] ??
    null
  const pendingNeedsMeIds = Array.from(
    new Set((project.pendingNeedsMeCards ?? []).map((card) => card.decisionId))
  )

  return ActiveStudioSessionPointerSchema.parse({
    schemaVersion: 1,
    activeProjectPath: projectPath ?? project.orcaConnection?.boundProjectPath ?? null,
    activeProjectRevision: project.revision,
    carrier: 'orca_custom_editor',
    defaultResponderBotId,
    linkedStudioBots,
    permissionMode: project.permissionMode ?? 'ask_before_generating',
    pendingNeedsMeIds,
    updatedAtIso: new Date().toISOString()
  })
}

export const FORCED_PLUGIN_CARRIER_MODE = 'orca-plugin' as const

export function resolvePluginCarrierMode(_requested?: unknown): 'orca-plugin' {
  // P2-2: Hard-clamp carrierMode to "orca-plugin" at runtime so URL/message/caller params
  // can never re-enable embedded Bot chat inside the de-nested Orca plugin customEditor.
  return FORCED_PLUGIN_CARRIER_MODE
}

export async function mountCustomEditor(options?: {
  root?: HTMLElement
  hostBridge?: StudioHostBridge
  frameApi?: OrcaFrameApi
  debounceMs?: number
  projectPath?: string
  carrierMode?: StudioCarrierMode
  initialLocale?: WorkbenchLocale
  initialTheme?: WorkbenchTheme
  initialPluginProposalsPopoverOpen?: boolean
  initialSplitCompareOpen?: boolean
  initialDiscoveredBots?: readonly StudioBotCapabilityRecord[] | null
}): Promise<{
  store: WorkbenchStore
  hostBridge: AgentHostAdapter
  dispose: () => void
}> {
  injectStyles()

  const carrierMode: StudioCarrierMode = resolvePluginCarrierMode(options?.carrierMode)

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
  let lastActiveSessionKey = ''

  const externalListeners = new Set<(doc: CoreProjectDocument) => void>()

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

  const pushActiveSession = (project: CoreProjectDocument, force = false): void => {
    if (!uiHostAdapter.syncActiveSession) return
    const pointer = buildActiveSessionPointer(project, options?.projectPath)
    const dedupeKey = JSON.stringify({
      activeProjectPath: pointer.activeProjectPath,
      activeProjectRevision: pointer.activeProjectRevision,
      carrier: pointer.carrier,
      defaultResponderBotId: pointer.defaultResponderBotId,
      linkedStudioBots: pointer.linkedStudioBots,
      permissionMode: pointer.permissionMode,
      pendingNeedsMeIds: pointer.pendingNeedsMeIds
    })
    if (!force && dedupeKey === lastActiveSessionKey) return
    lastActiveSessionKey = dedupeKey
    void uiHostAdapter.syncActiveSession(pointer).catch(() => undefined)
  }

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
    pushActiveSession(coreDoc)
  })

  const initialCoreProject = editorDocumentToCoreProject(currentDoc)
  const store = new WorkbenchStore(initialCoreProject)

  // Atomic `active-session.json` sync on initial open (`TC-25`, `carrier: "orca_custom_editor"`).
  pushActiveSession(initialCoreProject, true)

  // Publish live Bot presence updates, sync local edits back into host session storage,
  // and keep `~/.orca/video-studio/active-session.json` atomically updated.
  const unsubStore = store.subscribe(() => {
    const snap = store.getSnapshot()
    const presence = snap.project.botPresence ?? []
    const presenceJson = JSON.stringify(presence)
    if (presenceJson !== lastPublishedPresenceJson) {
      lastPublishedPresenceJson = presenceJson
      void hostBridge.presenceTransport.publishBotPresence(presence).catch(() => undefined)
    }

    pushActiveSession(snap.project)

    if (isApplyingExternal || session.readOnly) return
    const serialized = JSON.stringify(snap.project)
    if (serialized === lastCommittedJson) return
    lastCommittedJson = serialized
    currentDoc = applyCoreProjectToEditorDocument(currentDoc, snap.project, snap.activeStage)
    session.change(currentDoc)
  })

  // Refresh active-session pointer whenever the editor gains window focus (`TC-25`).
  const onWindowFocus = () => {
    pushActiveSession(store.getSnapshot().project, true)
  }
  const onVisibilityChange = () => {
    if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
      pushActiveSession(store.getSnapshot().project, true)
    }
  }
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('focus', onWindowFocus)
  }
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', onVisibilityChange)
  }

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

  // De-Nested `orca-plugin` carrier (`embedBotChat: false`): 0 embedded left Bot chat,
  // 100% stage width for WebGPU Preview + Minimalist DaVinci Multi-Track Timeline + Top Bar Proposals drawer!
  const mounted = mountWorkbenchUi(container, {
    store,
    hostAdapter: uiHostAdapter,
    carrierMode,
    initialLocale: options?.initialLocale ?? 'zh-CN',
    initialProInspectorOpen: false,
    initialPluginProposalsPopoverOpen: options?.initialPluginProposalsPopoverOpen ?? false,
    initialSplitCompareOpen: options?.initialSplitCompareOpen ?? false,
    initialOrcaHostProbe,
    initialDiscoveredBots: options?.initialDiscoveredBots ?? null,
    initialTheme
  })

  return {
    store,
    hostBridge,
    dispose: () => {
      if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
        window.removeEventListener('focus', onWindowFocus)
      }
      if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
        document.removeEventListener('visibilitychange', onVisibilityChange)
      }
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
