// Orca Video Studio Custom Editor (`contributes.customEditors`, `frame: "isolated"`).
// Mounts the offline-bundled De-Nested `@ovs/workbench-ui` `<WorkbenchApp carrierMode="orca-plugin" />`
// (pinned Core vendor bundle, `embedBotChat: false`)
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
import { appendRenderedClipToCoreTracks } from '../rendered-clip-project.mjs'
import { bindUndoRedoShortcuts } from './history'
import { createWorkbenchUiHostAdapter } from './host-adapter'
import { ORCA_WORKBENCH_THEME_CSS } from './styles'
import {
  applyCoreProjectToEditorDocument,
  decodeEditorContent,
  editorDocumentToCoreProject,
  startEditorSession,
  type EditorSessionCompat,
  type OvsEditorDocument
} from './sync'
import { syncActiveTimelineSnapshot } from './vendor/core-schema.js'
import { WORKBENCH_UI_CSS } from './vendor/workbench-ui-styles.js'
import {
  ActiveStudioSessionPointerSchema,
  mountWorkbenchUi,
  MathExplainerSceneSchema,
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

export interface MotionProposalApprovedEvent {
  proposalId: string
  operation: string
  trackId: string
  clipId: string
  revision?: number
  projectPath?: string | null
  activeProjectPath?: string | null
  projectFileUpdated?: boolean
  requiresDocumentPull?: boolean
  payloadBytes?: number
  writebackBlocked?: boolean
  writebackReason?: string
  writebackWarningZh?: string
  proposal?: Record<string, unknown>
  appliedClip?: Record<string, unknown>
}

function cloneJsonObjectSafe<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function normalizeComparableProjectPath(raw: string | null | undefined): string | null {
  if (typeof raw !== 'string' || !raw.trim()) return null
  return raw.trim().replace(/\\/g, '/')
}

/**
 * R2-P1-P1b: Purely applies an approved motion/transition/AE proposal broadcast onto the
 * in-memory `CoreProjectDocument`, preserving 100% of unrelated tracks, clips, and metadata.
 */
export function applyApprovedMotionProposalToCoreProject(
  project: CoreProjectDocument,
  event: MotionProposalApprovedEvent
): CoreProjectDocument | null {
  const proposal = event?.proposal
  if (!proposal || typeof proposal !== 'object' || Array.isArray(proposal)) {
    return null
  }
  if (proposal.kind === 'rendered_clip') {
    if (proposal.projectId !== project.id ||
        (typeof event.revision === 'number' && event.revision <= project.revision)) return null
    const tracks = appendRenderedClipToCoreTracks(project, proposal)
    if (!tracks) return null
    return syncActiveTimelineSnapshot({
      ...project,
      tracks,
      revision: event.revision ?? project.revision + 1,
      updatedAt: new Date().toISOString()
    })
  }
  const targetClipId =
    (typeof event.clipId === 'string' && event.clipId.trim()) ||
    (typeof proposal.clipId === 'string' && proposal.clipId.trim()) ||
    ''
  if (!targetClipId) return null

  const targetTrackId =
    (typeof event.trackId === 'string' && event.trackId.trim()) ||
    (typeof proposal.trackId === 'string' && proposal.trackId.trim()) ||
    ''

  let mutated = false
  const nextTracks = project.tracks.map((track) => {
    const trackMatchesHint =
      !targetTrackId ||
      track.id === targetTrackId ||
      (track as Record<string, unknown>).trackId === targetTrackId ||
      (track as Record<string, unknown>).coreTrackId === targetTrackId
    const hasClip = track.clips.some(
      (c) => c.id === targetClipId || (c as Record<string, unknown>).clipId === targetClipId
    )
    if (!hasClip && !trackMatchesHint) return track
    if (!hasClip) return track

    const nextClips = track.clips.map((clip) => {
      if (clip.id !== targetClipId && (clip as Record<string, unknown>).clipId !== targetClipId) {
        return clip
      }
      const nextClip = cloneJsonObjectSafe(clip) as Record<string, unknown>
      if (proposal.kind === 'transition') {
        const edge = proposal.edge === 'out' ? 'out' : 'in'
        if (proposal.operation === 'clear_transition') {
          if (edge === 'in') delete nextClip.transitionIn
          else delete nextClip.transitionOut
          mutated = true
        } else if (
          proposal.transition &&
          typeof proposal.transition === 'object' &&
          !Array.isArray(proposal.transition)
        ) {
          if (edge === 'in') nextClip.transitionIn = cloneJsonObjectSafe(proposal.transition)
          else nextClip.transitionOut = cloneJsonObjectSafe(proposal.transition)
          mutated = true
        }
      } else if (proposal.kind === 'motion_graphic') {
        const existingMeta =
          nextClip.metadata &&
          typeof nextClip.metadata === 'object' &&
          !Array.isArray(nextClip.metadata)
            ? { ...(nextClip.metadata as Record<string, unknown>) }
            : {}
        if (proposal.operation === 'clear_motion_graphic') {
          delete existingMeta.commercialMotion
          nextClip.metadata = existingMeta
          mutated = true
        } else if (typeof proposal.templateId === 'string' && proposal.templateId.trim()) {
          existingMeta.commercialMotion = {
            engine: typeof proposal.engine === 'string' ? proposal.engine : 'animejs-v4',
            templateId: proposal.templateId,
            params: cloneJsonObjectSafe(
              (proposal.params as Record<string, unknown> | undefined) ?? {}
            )
          }
          nextClip.metadata = existingMeta
          mutated = true
        }
      } else if (proposal.kind === 'ae_template') {
        const existingMeta =
          nextClip.metadata &&
          typeof nextClip.metadata === 'object' &&
          !Array.isArray(nextClip.metadata)
            ? { ...(nextClip.metadata as Record<string, unknown>) }
            : {}
        existingMeta.aeTemplate = {
          templateId: proposal.templateId,
          format: proposal.format,
          activeAnimationId: proposal.activeAnimationId ?? null,
          summary: cloneJsonObjectSafe(
            (proposal.summary as Record<string, unknown> | undefined) ?? {}
          ),
          ...(proposal.lottiePayload
            ? { lottiePayload: cloneJsonObjectSafe(proposal.lottiePayload) }
            : {}),
          ...(proposal.embeddedAssets
            ? { embeddedAssets: cloneJsonObjectSafe(proposal.embeddedAssets) }
            : {}),
          ...(proposal.sourceRef ? { sourceRef: cloneJsonObjectSafe(proposal.sourceRef) } : {}),
          ...(proposal.manifest ? { manifest: cloneJsonObjectSafe(proposal.manifest) } : {}),
          textOverrides: cloneJsonObjectSafe(
            (proposal.textOverrides as Record<string, unknown> | undefined) ?? {}
          ),
          paramOverrides: cloneJsonObjectSafe(
            (proposal.paramOverrides as Record<string, unknown> | undefined) ?? {}
          ),
          alphaMode: 'straight'
        }
        nextClip.metadata = existingMeta
        mutated = true
      } else if (proposal.kind === 'motion_3d') {
        if (proposal.operation === 'clear_motion_3d') {
          delete nextClip.motion3D
          delete nextClip.postprocessing
          mutated = true
        } else if (
          proposal.motion3D &&
          typeof proposal.motion3D === 'object' &&
          !Array.isArray(proposal.motion3D)
        ) {
          const clonedScene = cloneJsonObjectSafe(proposal.motion3D) as Record<string, unknown>
          nextClip.motion3D = clonedScene
          if (
            proposal.postprocessing &&
            typeof proposal.postprocessing === 'object' &&
            !Array.isArray(proposal.postprocessing)
          ) {
            nextClip.postprocessing = cloneJsonObjectSafe(proposal.postprocessing)
          } else if (
            clonedScene.postprocessing &&
            typeof clonedScene.postprocessing === 'object' &&
            !Array.isArray(clonedScene.postprocessing)
          ) {
            nextClip.postprocessing = cloneJsonObjectSafe(clonedScene.postprocessing)
          }
          mutated = true
        }
      } else if (proposal.kind === 'math_explainer') {
        if (proposal.operation === 'clear_math_explainer') {
          delete nextClip.mathExplainer
        } else {
          const parsed = MathExplainerSceneSchema.safeParse(proposal.mathExplainer)
          if (!parsed.success) return clip
          nextClip.mathExplainer = parsed.data
        }
        mutated = true
      } else if (proposal.kind === 'programmatic_motion') {
        const existingMeta =
          nextClip.metadata &&
          typeof nextClip.metadata === 'object' &&
          !Array.isArray(nextClip.metadata)
            ? { ...(nextClip.metadata as Record<string, unknown>) }
            : {}
        if (proposal.operation === 'clear_programmatic_motion') {
          delete existingMeta.programmaticMotion
          nextClip.metadata = existingMeta
          mutated = true
        } else if (typeof proposal.templateId === 'string' && proposal.templateId.trim()) {
          existingMeta.programmaticMotion = {
            templateId: proposal.templateId,
            engine: typeof proposal.engine === 'string' ? proposal.engine : 'motion-canvas-core',
            params: cloneJsonObjectSafe(
              (proposal.params as Record<string, unknown> | undefined) ?? {}
            ),
            updatedAt: new Date().toISOString()
          }
          nextClip.metadata = existingMeta
          mutated = true
        }
      }
      return nextClip as typeof clip
    })

    return { ...track, clips: nextClips }
  })

  if (!mutated) return null

  const rawProjectRec = project as unknown as Record<string, unknown>
  const existingPending = Array.isArray(rawProjectRec.pendingMotionProposals)
    ? (rawProjectRec.pendingMotionProposals as Array<Record<string, unknown>>)
    : null
  const nextPending = existingPending
    ? existingPending.filter((p) => p?.proposalId !== event.proposalId)
    : undefined

  return syncActiveTimelineSnapshot({
    ...project,
    revision: Math.max(
      project.revision + 1,
      typeof event.revision === 'number' && Number.isSafeInteger(event.revision)
        ? event.revision
        : project.revision + 1
    ),
    updatedAt: new Date().toISOString(),
    tracks: nextTracks,
    ...(nextPending !== undefined ? { pendingMotionProposals: nextPending } : {})
  } as CoreProjectDocument)
}

function readSafeRevision(value: unknown): number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : 0
}

/**
 * R2-P1-P1b / PB-P1-P1: Subscribes to Worker `'motion.proposal_approved'` broadcasts via
 * `AgentHostAdapter` so the custom editor immediately syncs approved transitions/motion/AE/3D/
 * Motion Canvas changes into its in-memory `WorkbenchStore` project document and triggers
 * controlled save, while invalidating in-flight `document.get()` pulls across EVERY state-changing
 * path and enforcing monotonic `lastAppliedRevision` guarding so delayed pulls never resurrect
 * cleared 3D/motion state.
 */
export function bindMotionProposalApprovedSync(options: {
  hostBridge: AgentHostAdapter
  store: WorkbenchStore
  session: EditorSessionCompat<OvsEditorDocument>
  projectPath?: string
  getCurrentDoc: () => OvsEditorDocument
  setCurrentDoc: (doc: OvsEditorDocument) => void
  setLastCommittedJson: (json: string) => void
  setApplyingExternal: (flag: boolean) => void
  notifyExternalListeners: (doc: CoreProjectDocument) => void
  pushActiveSession: (doc: CoreProjectDocument) => void
  onRegisterInvalidator?: (invalidate: (revision?: number) => void) => void
}): () => void {
  if (!options.hostBridge.panelMessaging.subscribeEvent) {
    return () => {}
  }
  let pullSequence = 0
  let lastAppliedRevision = readSafeRevision(options.store.getSnapshot().project.revision)
  let lastObservedProjectJson = JSON.stringify(options.store.getSnapshot().project)
  let isApplyingSync = false

  const invalidatePendingPulls = (nextRevision?: number): number => {
    pullSequence += 1
    const rev = readSafeRevision(nextRevision)
    if (rev > lastAppliedRevision) {
      lastAppliedRevision = rev
    }
    return pullSequence
  }

  options.onRegisterInvalidator?.(invalidatePendingPulls)

  // Path 3: Any local editor edit / store mutation invalidates all in-flight `document.get()` pulls.
  const unsubStoreObserver = options.store.subscribe(() => {
    if (isApplyingSync) return
    const snap = options.store.getSnapshot()
    const serialized = JSON.stringify(snap.project)
    if (serialized === lastObservedProjectJson) return
    lastObservedProjectJson = serialized
    invalidatePendingPulls(snap.project.revision)
  })

  // Path 4: Any external document update / host reload invalidates all in-flight `document.get()` pulls.
  const unsubSessionReplaceObserver = options.session.onReplace((externalDoc) => {
    if (isApplyingSync) return
    const coreDoc = editorDocumentToCoreProject(externalDoc)
    lastObservedProjectJson = JSON.stringify(coreDoc)
    invalidatePendingPulls(coreDoc.revision)
  })

  const unsubApprovedEvent = options.hostBridge.panelMessaging.subscribeEvent<MotionProposalApprovedEvent>(
    'motion.proposal_approved',
    (event) => {
      if (!event || typeof event !== 'object') return
      const localPath = normalizeComparableProjectPath(options.projectPath)
      const eventPath = normalizeComparableProjectPath(event.projectPath ?? event.activeProjectPath)
      if (localPath && eventPath && localPath !== eventPath) {
        return
      }

      // P2-R3-2 / PB-P1-P1: When the broadcast exceeded 200 KiB, Worker emits a lightweight revision notice
      // with `requiresDocumentPull: true`. Pull the authoritative updated document via `document.get()`
      // (`hostBridge.sessionStorage.loadProject`) and sync the live editor cleanly without dropping Core fields,
      // discarding stale responses whenever `pullSequence` advanced or `pulledRevision < lastAppliedRevision`.
      if (event.requiresDocumentPull === true) {
        if (event.writebackBlocked === true || event.projectFileUpdated === false) {
          return
        }
        // Path 1: Starting a pull-only refresh invalidates any prior in-flight pull.
        const mySeq = ++pullSequence
        const pullRef = options.projectPath ?? event.projectPath ?? event.activeProjectPath ?? undefined
        void options.hostBridge.sessionStorage
          .loadProject(pullRef ?? undefined)
          .then((loaded) => {
            if (mySeq !== pullSequence) return
            if (!loaded || typeof loaded.text !== 'string' || !loaded.text.trim()) return
            const pulledDoc = decodeEditorContent({ kind: 'text', text: loaded.text })
            const pulledCore = editorDocumentToCoreProject(pulledDoc)
            const pulledRevision = readSafeRevision(pulledCore.revision)
            const floorRevision = Math.max(
              lastAppliedRevision,
              readSafeRevision(options.store.getSnapshot().project.revision)
            )
            if (mySeq !== pullSequence || pulledRevision < floorRevision) {
              return
            }
            isApplyingSync = true
            options.setCurrentDoc(pulledDoc)
            options.setLastCommittedJson(JSON.stringify(pulledCore))
            options.setApplyingExternal(true)
            try {
              options.store.applyExternalProjectDocument(pulledCore)
              const appliedProject = options.store.getSnapshot().project
              lastAppliedRevision = Math.max(
                lastAppliedRevision,
                pulledRevision,
                readSafeRevision(appliedProject.revision)
              )
              lastObservedProjectJson = JSON.stringify(appliedProject)
              options.notifyExternalListeners(pulledCore)
            } finally {
              options.setApplyingExternal(false)
              isApplyingSync = false
            }
            options.pushActiveSession(pulledCore)
          })
          .catch(() => undefined)
        return
      }

      if (typeof event.revision === 'number' && event.revision < lastAppliedRevision) {
        return
      }
      const snap = options.store.getSnapshot()
      const updatedCore = applyApprovedMotionProposalToCoreProject(snap.project, event)
      if (!updatedCore) return

      // Path 2: Applying an inline `'motion.proposal_approved'` payload invalidates all in-flight pulls.
      invalidatePendingPulls(updatedCore.revision)

      const nextDoc = applyCoreProjectToEditorDocument(
        options.getCurrentDoc(),
        updatedCore,
        snap.activeStage
      )
      isApplyingSync = true
      options.setCurrentDoc(nextDoc)
      options.setLastCommittedJson(JSON.stringify(updatedCore))
      options.setApplyingExternal(true)
      try {
        options.store.applyExternalProjectDocument(updatedCore)
        const appliedProject = options.store.getSnapshot().project
        lastAppliedRevision = Math.max(
          lastAppliedRevision,
          readSafeRevision(updatedCore.revision),
          readSafeRevision(appliedProject.revision)
        )
        lastObservedProjectJson = JSON.stringify(appliedProject)
        options.notifyExternalListeners(updatedCore)
      } finally {
        options.setApplyingExternal(false)
        isApplyingSync = false
      }
      options.pushActiveSession(updatedCore)
      if (!options.session.readOnly) {
        options.session.change(nextDoc)
        void options.session.flush().catch(() => undefined)
      }
    }
  )

  return () => {
    pullSequence += 1
    unsubApprovedEvent()
    unsubStoreObserver()
    unsubSessionReplaceObserver()
  }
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
  let mediaImportNotice: HTMLDialogElement | undefined

  const uiHostAdapter = createWorkbenchUiHostAdapter({
    hostBridge,
    projectPath: options?.projectPath,
    onMediaImportUnavailable(message) {
      if (!mediaImportNotice) {
        const notice = document.createElement('dialog')
        notice.className = 'ovs-media-import-notice'
        notice.setAttribute('aria-label', '导入素材')
        const text = document.createElement('p')
        text.textContent = message
        const close = document.createElement('button')
        close.type = 'button'
        close.className = 'btn btn-primary'
        close.textContent = '知道了'
        close.addEventListener('click', () => notice.close())
        notice.append(text, close)
        document.body.append(notice)
        mediaImportNotice = notice
      }
      if (!mediaImportNotice.open) mediaImportNotice.showModal()
    },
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

  let invalidatePendingPulls: (revision?: number) => void = () => {}

  const unsubSessionReplace = session.onReplace((externalDoc) => {
    currentDoc = externalDoc
    const coreDoc = editorDocumentToCoreProject(externalDoc)
    invalidatePendingPulls(coreDoc.revision)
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
    invalidatePendingPulls(snap.project.revision)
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

  // R2-P1-P1b: Subscribe to Worker `'motion.proposal_approved'` broadcasts so approved
  // transition/motion/AE changes immediately sync into the live editor & trigger controlled save.
  const unsubMotionApproved = bindMotionProposalApprovedSync({
    hostBridge,
    store,
    session,
    projectPath: options?.projectPath,
    getCurrentDoc: () => currentDoc,
    setCurrentDoc: (next) => {
      currentDoc = next
    },
    setLastCommittedJson: (json) => {
      lastCommittedJson = json
    },
    setApplyingExternal: (flag) => {
      isApplyingExternal = flag
    },
    notifyExternalListeners: (doc) => {
      for (const listener of externalListeners) {
        listener(doc)
      }
    },
    pushActiveSession: (doc) => {
      pushActiveSession(doc)
    },
    onRegisterInvalidator: (fn) => {
      invalidatePendingPulls = fn
    }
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
      unsubMotionApproved()
      unsubPresence()
      unsubStore()
      unsubSessionReplace()
      mediaImportNotice?.remove()
      mounted.unmount()
      store.dispose?.()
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
