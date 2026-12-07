// EXCLUSIVE Orca 1.4.283 runtime adapter (`src/adapters/orca-host-adapter.ts`).
//
// This is the SINGLE module in the plugin permitted to touch `orca.*` runtime APIs
// (`orca.document`, `orca.plugin.request`, `orca.panels.handle`, `orca.files.saveAs`,
// `orca.on('theme', ...)`, `orca.commands.register`, etc.).
//
// Every editor module (`src/editor/**`) consumes strictly `AgentHostAdapter` /
// `StudioHostBridge` and NEVER references global `orca.` directly.
import type { OrcaFrameApi } from 'orca/frame'
import type { OrcaWorkerApi } from 'orca/worker'
import '../protocol'
import {
  DEFAULT_OVS_HOST_BOTS,
  extractDocumentRevision,
  type AgentHostAdapter,
  type BotPresenceState,
  type HostBotDirectoryEntry,
  type HostReadinessProbeResult,
  type HostTheme,
  type StructuredSessionHandle,
  type StructuredSessionOptions
} from './host-bridge'

const ORCA_PLUGIN_INSTALL_CMD = 'orca plugin install peterhiroshi-hub/orca-video-studio'
const PRESENCE_STORAGE_KEY = 'ovs.botPresence.v1'

export interface OrcaHostAdapterOptions {
  /** Explicit Orca isolated-frame API (falls back to global `orca` when mounted in Orca). */
  frameApi?: OrcaFrameApi
  /** Optional trusted-worker API (enables `panelMessaging.handle` and worker commands). */
  workerApi?: OrcaWorkerApi
  /** Default debounce interval for structured document sessions. */
  debounceMs?: number
  /** Optional project path hint for display & GitHub sync popovers. */
  projectPath?: string
  /** Optional custom bot directory provider. */
  listBots?: () => Promise<HostBotDirectoryEntry[]>
  /** Optional custom file-open provider (Orca 1.4.283 frames expose `files.saveAs`). */
  openFile?: (extensions: string[]) => Promise<{ path: string; text: string } | null>
  /** Optional host command executor for frame-side command invocation. */
  invokeCommand?: (commandId: string, args?: Record<string, unknown>) => Promise<unknown>
}

export function isOrcaFrameRuntimeAvailable(): boolean {
  return typeof orca !== 'undefined' && orca !== null
}

function resolveOrcaFrameApi(explicit?: OrcaFrameApi): OrcaFrameApi | undefined {
  if (explicit) return explicit
  return typeof orca !== 'undefined' ? orca : undefined
}

/**
 * Creates a full 6-domain `AgentHostAdapter` backed by Orca 1.4.283 runtime APIs.
 *
 * Orca 1.4.283 API calibration:
 * - Frame -> Worker RPC uses `orca.plugin.request(method, input)` (NEVER `orca.panels.request`).
 * - Worker RPC handler registration uses `orca.panels.handle(method, handler)`.
 * - Lossless conflict-free document sync uses `orca.document.session({ decode, encode, merge })`.
 * - Export file dialogs use `orca.files.saveAs(...)`.
 */
export function createOrcaHostAdapter(options: OrcaHostAdapterOptions = {}): AgentHostAdapter {
  const localHandlers = new Map<string, (input: unknown) => Promise<unknown>>()
  const localCommands = new Map<string, (args?: Record<string, unknown>) => Promise<unknown>>()
  const presenceListeners = new Set<(presence: BotPresenceState[]) => void>()
  let latestPresence: BotPresenceState[] = []
  let cachedDocVersion = 0
  let cachedRevision = 0
  let cachedText = ''

  const getFrameApi = (): OrcaFrameApi => {
    const api = resolveOrcaFrameApi(options.frameApi)
    if (!api) {
      throw new Error('Orca frame runtime API is unavailable in this environment.')
    }
    return api
  }

  return {
    hostId: 'orca',

    sessionStorage: {
      async loadProject(ref?: string): Promise<{ text: string; path?: string }> {
        const api = resolveOrcaFrameApi(options.frameApi)
        if (api?.document) {
          const doc = await api.document.get()
          cachedDocVersion = doc.version
          const text = doc.content.kind === 'text' ? doc.content.text : ''
          cachedText = text
          cachedRevision = extractDocumentRevision(text, doc.version)
          return {
            text,
            ...(ref ?? options.projectPath ? { path: ref ?? options.projectPath } : {})
          }
        }
        return {
          text: cachedText,
          ...(ref ?? options.projectPath ? { path: ref ?? options.projectPath } : {})
        }
      },

      async saveProject(
        text: string,
        expectedRevision?: number
      ): Promise<{ ok: boolean; revision: number }> {
        const api = resolveOrcaFrameApi(options.frameApi)
        if (expectedRevision !== undefined && cachedRevision !== expectedRevision) {
          return { ok: false, revision: cachedRevision }
        }
        if (api?.document) {
          const latest = await api.document.get()
          cachedDocVersion = latest.version
          const latestRevision = extractDocumentRevision(
            latest.content.kind === 'text' ? latest.content.text : '',
            cachedRevision
          )
          if (expectedRevision !== undefined && latestRevision !== expectedRevision) {
            cachedRevision = latestRevision
            return { ok: false, revision: latestRevision }
          }
          try {
            await api.document.applyEdit({
              baseVersion: latest.version,
              content: { kind: 'text', text }
            })
            cachedText = text
            cachedRevision = Math.max(
              extractDocumentRevision(text, latestRevision + 1),
              latestRevision + 1
            )
            return { ok: true, revision: cachedRevision }
          } catch {
            const refreshed = await api.document.get()
            const refreshedText = refreshed.content.kind === 'text' ? refreshed.content.text : ''
            cachedRevision = extractDocumentRevision(refreshedText, cachedRevision)
            return { ok: false, revision: cachedRevision }
          }
        }
        cachedText = text
        cachedRevision = Math.max(extractDocumentRevision(text, cachedRevision + 1), cachedRevision + 1)
        return { ok: true, revision: cachedRevision }
      },

      subscribeExternalChanges(cb: (nextText: string) => void): () => void {
        const api = resolveOrcaFrameApi(options.frameApi)
        if (!api?.document) {
          return () => {}
        }
        let seenInitial = false
        const sub = api.document.onDidChange((doc) => {
          const text = doc.content.kind === 'text' ? doc.content.text : ''
          cachedDocVersion = doc.version
          const prevText = cachedText
          cachedText = text
          cachedRevision = extractDocumentRevision(text, cachedRevision)
          // Orca's `document.onDidChange` replays the initial document immediately;
          // notify listeners for subsequent external document updates.
          if (!seenInitial) {
            seenInitial = true
            return
          }
          if (text !== prevText) {
            cb(text)
          }
        })
        return () => sub.dispose()
      },

      async openStructuredSession<T>(
        sessionOpts: StructuredSessionOptions<T>
      ): Promise<StructuredSessionHandle<T>> {
        const api = getFrameApi()
        if (!api.document) {
          throw new Error('Orca custom editor document API is unavailable in this surface.')
        }
        const rawSession = await api.document.session<T>({
          decode: sessionOpts.decode,
          encode: sessionOpts.encode,
          ...(sessionOpts.merge ? { merge: sessionOpts.merge } : {}),
          debounceMs: sessionOpts.debounceMs ?? options.debounceMs ?? 180
        })
        return {
          get value() {
            return rawSession.value
          },
          get readOnly() {
            return rawSession.readOnly
          },
          change(next: T) {
            rawSession.change(next)
          },
          flush() {
            return rawSession.flush()
          },
          onReplace(handler: (value: T) => void) {
            const sub = rawSession.onReplace(handler)
            return () => sub.dispose()
          },
          dispose() {
            rawSession.dispose()
          }
        }
      }
    },

    panelMessaging: {
      async request<TReq, TRes>(
        method: string,
        input: TReq,
        timeoutMs?: number
      ): Promise<TRes> {
        const local = localHandlers.get(method)
        if (local) {
          return (await local(input)) as TRes
        }
        const api = getFrameApi()
        const req = api.plugin.request as (
          name: string,
          payload?: unknown,
          opts?: { timeoutMs?: number }
        ) => Promise<TRes>
        return req(method, input, timeoutMs ? { timeoutMs } : undefined)
      },

      handle<TReq, TRes>(
        method: string,
        fn: (input: TReq) => Promise<TRes>
      ): () => void {
        const wrapped = (input: unknown) => fn(input as TReq) as Promise<unknown>
        localHandlers.set(method, wrapped)

        let workerDisposable: { dispose(): void } | undefined
        if (options.workerApi) {
          const handleFn = options.workerApi.panels.handle as (
            name: string,
            handler: (input: unknown) => unknown
          ) => { dispose(): void }
          workerDisposable = handleFn(method, (input) => fn(input as TReq))
        }

        return () => {
          if (localHandlers.get(method) === wrapped) {
            localHandlers.delete(method)
          }
          workerDisposable?.dispose()
        }
      },

      subscribeEvent<TPayload = unknown>(
        event: string,
        cb: (payload: TPayload) => void
      ): () => void {
        const api = resolveOrcaFrameApi(options.frameApi)
        if (!api?.plugin?.on) {
          return () => {}
        }
        const onFn = api.plugin.on as (
          name: string,
          handler: (payload: unknown) => void
        ) => { dispose(): void }
        const sub = onFn(event, (payload) => {
          cb(payload as TPayload)
        })
        return () => sub.dispose()
      }
    },

    botDirectory: {
      async listAvailableBots(): Promise<HostBotDirectoryEntry[]> {
        if (options.listBots) {
          return options.listBots()
        }
        return DEFAULT_OVS_HOST_BOTS.map((b) => ({ ...b }))
      }
    },

    commandInvocation: {
      async invokeHostCommand(
        commandId: string,
        args?: Record<string, unknown>
      ): Promise<unknown> {
        if (options.invokeCommand) {
          return options.invokeCommand(commandId, args)
        }
        const localCmd = localCommands.get(commandId)
        if (localCmd) {
          return localCmd(args)
        }
        const api = resolveOrcaFrameApi(options.frameApi)
        if (api?.plugin?.request) {
          const req = api.plugin.request as (name: string, payload?: unknown) => Promise<unknown>
          return req(commandId, args)
        }
        throw new Error(`Orca host command "${commandId}" is not registered.`)
      }
    },

    fileOpenSave: {
      async openFileDialog(
        extensions: string[]
      ): Promise<{ path: string; text: string } | null> {
        if (options.openFile) {
          return options.openFile(extensions)
        }
        const api = resolveOrcaFrameApi(options.frameApi)
        if (api?.document) {
          const doc = await api.document.get()
          const text = doc.content.kind === 'text' ? doc.content.text : ''
          return {
            path: options.projectPath ?? `project${extensions[0] ?? '.ovs.json'}`,
            text
          }
        }
        return null
      },

      async saveAsDialog(
        suggestedName: string,
        mimeType: string,
        bytes: Uint8Array
      ): Promise<{ savedPath?: string; cancelled?: boolean }> {
        const api = resolveOrcaFrameApi(options.frameApi)
        if (!api?.files?.saveAs) {
          return { savedPath: suggestedName, cancelled: false }
        }
        const res = await api.files.saveAs({
          suggestedName,
          mimeType,
          data: bytes
        })
        return {
          savedPath: res.status === 'saved' ? suggestedName : undefined,
          cancelled: res.status === 'cancelled'
        }
      }
    },

    presenceTransport: {
      async publishBotPresence(presence: BotPresenceState[]): Promise<void> {
        latestPresence = presence.map((item) => ({ ...item }))
        const api = resolveOrcaFrameApi(options.frameApi)
        if (api?.storage?.set) {
          try {
            await api.storage.set(PRESENCE_STORAGE_KEY, latestPresence as never)
          } catch {
            // Non-fatal if frame storage capability is restricted in test harnesses
          }
        }
        for (const cb of presenceListeners) {
          cb(latestPresence.map((item) => ({ ...item })))
        }
      },

      subscribeBotPresence(cb: (presence: BotPresenceState[]) => void): () => void {
        presenceListeners.add(cb)
        return () => {
          presenceListeners.delete(cb)
        }
      }
    },

    subscribeTheme(cb: (theme: HostTheme) => void): () => void {
      const api = resolveOrcaFrameApi(options.frameApi)
      if (!api?.on) {
        return () => {}
      }
      const sub = api.on('theme', (theme) => {
        cb({ colorScheme: theme.colorScheme })
      })
      return () => sub.dispose()
    },

    async probeHostReadiness(): Promise<HostReadinessProbeResult> {
      const frameAvailable = Boolean(resolveOrcaFrameApi(options.frameApi))
      return {
        status: frameAvailable ? 'ready' : 'not_installed',
        orcaAppInstalled: frameAvailable,
        orcaCliPath: frameAvailable ? 'orca' : null,
        runtimeReachable: frameAvailable,
        pluginInstalled: frameAvailable,
        recommendedActionZh: frameAvailable
          ? 'Orca 宿主已就绪，多 Bots 协同已连接'
          : '安装 Orca 桌面端，解锁真实多 Bots 协同',
        installPluginCommand: ORCA_PLUGIN_INSTALL_CMD,
        checkedAtIso: new Date().toISOString()
      }
    }
  }
}

/**
 * Trusted-worker runtime binder wrapping `OrcaWorkerApi` through `OrcaHostAdapter`
 * so `src/worker.ts` delegates panel handler registration cleanly.
 */
export function createOrcaWorkerHostAdapter(workerApi: OrcaWorkerApi): AgentHostAdapter {
  return createOrcaHostAdapter({
    workerApi,
    invokeCommand: async (commandId, args) => {
      void args
      throw new Error(`Direct worker command invocation not supported for "${commandId}".`)
    }
  })
}

export interface OrcaDeclarativePanelBridge {
  request(name: string, input?: unknown, opts?: { timeoutMs?: number }): Promise<unknown>
}

/**
 * Declarative sidebar panel adapter (`ui: "components"`) wrapping Orca's panel `plugin.request`
 * strictly inside `AgentHostAdapter` so `src/panel.tsx` never touches host globals directly
 * and remains 100% testable with any injected `AgentHostAdapter`.
 */
export function createOrcaPanelHostAdapter(
  panelPlugin: OrcaDeclarativePanelBridge
): AgentHostAdapter {
  const localHandlers = new Map<string, (input: unknown) => Promise<unknown>>()
  const presenceListeners = new Set<(presence: BotPresenceState[]) => void>()

  return {
    hostId: 'orca',

    sessionStorage: {
      async loadProject(ref?: string) {
        return { text: '{}', ...(ref ? { path: ref } : {}) }
      },
      async saveProject() {
        return { ok: true, revision: 1 }
      },
      subscribeExternalChanges() {
        return () => {}
      }
    },

    panelMessaging: {
      async request<TReq, TRes>(
        method: string,
        input: TReq,
        timeoutMs?: number
      ): Promise<TRes> {
        const local = localHandlers.get(method)
        if (local) {
          return (await local(input)) as TRes
        }
        return (await panelPlugin.request(
          method,
          input,
          timeoutMs ? { timeoutMs } : undefined
        )) as TRes
      },

      handle<TReq, TRes>(method: string, fn: (input: TReq) => Promise<TRes>): () => void {
        const wrapped = (input: unknown) => fn(input as TReq) as Promise<unknown>
        localHandlers.set(method, wrapped)
        return () => {
          if (localHandlers.get(method) === wrapped) {
            localHandlers.delete(method)
          }
        }
      }
    },

    botDirectory: {
      async listAvailableBots() {
        return DEFAULT_OVS_HOST_BOTS.map((b) => ({ ...b }))
      }
    },

    commandInvocation: {
      async invokeHostCommand(commandId: string, args?: Record<string, unknown>) {
        return panelPlugin.request(commandId, args)
      }
    },

    fileOpenSave: {
      async openFileDialog() {
        return null
      },
      async saveAsDialog(suggestedName: string) {
        return { savedPath: suggestedName, cancelled: false }
      }
    },

    presenceTransport: {
      async publishBotPresence(presence: BotPresenceState[]) {
        for (const cb of presenceListeners) {
          cb(presence.map((item) => ({ ...item })))
        }
      },
      subscribeBotPresence(cb: (presence: BotPresenceState[]) => void) {
        presenceListeners.add(cb)
        return () => {
          presenceListeners.delete(cb)
        }
      }
    }
  }
}

export type { OrcaFrameApi, OrcaWorkerApi }
