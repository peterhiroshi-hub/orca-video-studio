// Browser-safe reference `GenericMcpHostAdapter` (`PRD-OVS-20 v2.1` §4.7.1, Oracle #20).
//
// Full, non-stub implementation of all 6 `AgentHostAdapter` / `StudioHostBridge`
// capability domains for non-Orca or custom multi-Agent platforms.
//
// Zero host-specific runtime globals and zero `node:*` imports — local `.ovs.json` filesystem
// backing is injected via `sessionDriver` (see `generic-mcp-node-storage.mjs` for Node).
import {
  DEFAULT_OVS_HOST_BOTS,
  extractDocumentRevision,
  type AgentHostAdapter,
  type BotPresenceState,
  type HostBotDirectoryEntry,
  type HostReadinessProbeResult,
  type HostTheme,
  type StructuredSessionContent,
  type StructuredSessionHandle,
  type StructuredSessionOptions
} from './host-bridge'

export interface GenericMcpSessionDriver {
  loadProject(ref?: string): Promise<{ text: string; path?: string }>
  saveProject(
    text: string,
    expectedRevision?: number
  ): Promise<{ ok: boolean; revision: number }>
  subscribeExternalChanges(cb: (nextText: string) => void): () => void
}

export type GenericMcpRequestDispatcher = (
  method: string,
  input: unknown,
  timeoutMs?: number
) => Promise<unknown>

export type GenericMcpHttpTransport = (
  url: string,
  init: { method: string; headers: Record<string, string>; body: string; timeoutMs?: number }
) => Promise<{ ok: boolean; status: number; json(): Promise<unknown> }>

export interface GenericMcpHostAdapterOptions {
  hostId?: string
  initialText?: string
  projectPath?: string
  /** Optional external session driver (e.g. `createNodeFileSessionStorage(filePath)` in Node). */
  sessionDriver?: GenericMcpSessionDriver
  /** Optional custom MCP request dispatcher for `panelMessaging.request(...)`. */
  mcpRequest?: GenericMcpRequestDispatcher
  /** Optional JSON-RPC endpoint URL paired with `httpTransport`. */
  endpointUrl?: string
  /** Optional injected HTTP transport (keeps browser bundles free of bare `fetch(`). */
  httpTransport?: GenericMcpHttpTransport
  /** Optional bot directory override. */
  bots?: HostBotDirectoryEntry[]
  /** Optional custom command registry. */
  commands?: Record<string, (args?: Record<string, unknown>) => Promise<unknown> | unknown>
  /** Optional custom file open dialog handler. */
  openFile?: (extensions: string[]) => Promise<{ path: string; text: string } | null>
  /** Optional custom save-as dialog handler. */
  saveAs?: (
    suggestedName: string,
    mimeType: string,
    bytes: Uint8Array
  ) => Promise<{ savedPath?: string; cancelled?: boolean }>
  /** Initial UI theme. */
  initialTheme?: HostTheme
}

export interface GenericMcpHostAdapterController extends AgentHostAdapter {
  /** Simulates or injects an external `.ovs.json` update (useful for tests & custom transports). */
  emitExternalChange(nextText: string): void
  /** Updates the host theme and notifies theme subscribers. */
  setTheme(theme: HostTheme): void
  /** Registers a host command executable via `commandInvocation.invokeHostCommand`. */
  registerCommand(
    commandId: string,
    handler: (args?: Record<string, unknown>) => Promise<unknown> | unknown
  ): () => void
  /** Returns the latest saved export artifacts recorded by the default in-memory saveAs handler. */
  getSavedArtifacts(): ReadonlyArray<{
    suggestedName: string
    mimeType: string
    bytes: Uint8Array
  }>
}

function createInMemorySessionDriver(
  initialText: string,
  projectPath?: string
): GenericMcpSessionDriver & { emitExternal(nextText: string): void } {
  let currentText = initialText
  let currentRevision = extractDocumentRevision(initialText, 0)
  const listeners = new Set<(nextText: string) => void>()

  return {
    async loadProject(ref?: string) {
      return {
        text: currentText,
        ...(ref ?? projectPath ? { path: ref ?? projectPath } : {})
      }
    },
    async saveProject(text: string, expectedRevision?: number) {
      if (expectedRevision !== undefined && expectedRevision !== currentRevision) {
        return { ok: false, revision: currentRevision }
      }
      currentText = text
      currentRevision = Math.max(
        extractDocumentRevision(text, currentRevision + 1),
        currentRevision + 1
      )
      return { ok: true, revision: currentRevision }
    },
    subscribeExternalChanges(cb: (nextText: string) => void) {
      listeners.add(cb)
      return () => {
        listeners.delete(cb)
      }
    },
    emitExternal(nextText: string) {
      currentText = nextText
      currentRevision = Math.max(
        extractDocumentRevision(nextText, currentRevision + 1),
        currentRevision + 1
      )
      for (const cb of listeners) {
        cb(nextText)
      }
    }
  }
}

export function createGenericMcpHostAdapter(
  options: GenericMcpHostAdapterOptions = {}
): GenericMcpHostAdapterController {
  const hostId = options.hostId?.trim() || 'generic-mcp'
  const memoryDriver = options.sessionDriver
    ? null
    : createInMemorySessionDriver(options.initialText ?? '{}', options.projectPath)
  const driver: GenericMcpSessionDriver = options.sessionDriver ?? memoryDriver!

  const handlers = new Map<string, (input: unknown) => Promise<unknown>>()
  const commands = new Map<string, (args?: Record<string, unknown>) => Promise<unknown> | unknown>(
    Object.entries(options.commands ?? {})
  )
  const externalListeners = new Set<(nextText: string) => void>()
  const presenceListeners = new Set<(presence: BotPresenceState[]) => void>()
  const themeListeners = new Set<(theme: HostTheme) => void>()
  const savedArtifacts: Array<{ suggestedName: string; mimeType: string; bytes: Uint8Array }> = []

  let latestPresence: BotPresenceState[] = []
  let currentTheme: HostTheme = options.initialTheme ?? { colorScheme: 'dark' }
  let jsonRpcId = 1

  const dispatchViaHttpJsonRpc = async <TReq, TRes>(
    method: string,
    input: TReq,
    timeoutMs?: number
  ): Promise<TRes> => {
    if (!options.endpointUrl || !options.httpTransport) {
      throw new Error(`No handler or MCP transport registered for "${method}".`)
    }
    const id = jsonRpcId++
    const res = await options.httpTransport(options.endpointUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id,
        method: 'tools/call',
        params: { name: method, arguments: input ?? {} }
      }),
      timeoutMs
    })
    const body = (await res.json()) as {
      result?: { structuredContent?: unknown; isError?: boolean }
      error?: { message?: string }
    }
    if (!res.ok || body.error) {
      throw new Error(body.error?.message || `MCP HTTP transport error (${res.status})`)
    }
    if (body.result && typeof body.result === 'object' && 'structuredContent' in body.result) {
      return body.result.structuredContent as TRes
    }
    return body.result as TRes
  }

  const adapter: GenericMcpHostAdapterController = {
    hostId,

    sessionStorage: {
      loadProject(ref?: string) {
        return driver.loadProject(ref)
      },

      saveProject(text: string, expectedRevision?: number) {
        return driver.saveProject(text, expectedRevision)
      },

      subscribeExternalChanges(cb: (nextText: string) => void): () => void {
        externalListeners.add(cb)
        const unsubDriver = driver.subscribeExternalChanges(cb)
        return () => {
          externalListeners.delete(cb)
          unsubDriver()
        }
      },

      async openStructuredSession<T>(
        sessionOpts: StructuredSessionOptions<T>
      ): Promise<StructuredSessionHandle<T>> {
        const loaded = await driver.loadProject(options.projectPath)
        let baseValue = sessionOpts.decode({ kind: 'text', text: loaded.text })
        let currentValue = baseValue
        let knownRevision = extractDocumentRevision(loaded.text, 0)
        let dirty = false
        let timer: ReturnType<typeof setTimeout> | null = null
        const replaceListeners = new Set<(value: T) => void>()

        const notifyReplace = (val: T) => {
          for (const listener of replaceListeners) {
            listener(val)
          }
        }

        const flushNow = async (): Promise<void> => {
          if (timer !== null) {
            clearTimeout(timer)
            timer = null
          }
          if (!dirty) return
          const encoded: StructuredSessionContent = sessionOpts.encode(currentValue)
          const text = encoded.kind === 'text' ? encoded.text : ''
          const res = await driver.saveProject(text, knownRevision)
          if (res.ok) {
            knownRevision = res.revision
            baseValue = currentValue
            dirty = false
            return
          }
          // Optimistic revision conflict: reload outside text and run 3-way merge when provided.
          const latest = await driver.loadProject(options.projectPath)
          const outsideValue = sessionOpts.decode({ kind: 'text', text: latest.text })
          knownRevision = extractDocumentRevision(latest.text, res.revision)
          const merged = sessionOpts.merge
            ? sessionOpts.merge(baseValue, outsideValue, currentValue)
            : outsideValue
          currentValue = merged
          const mergedEncoded = sessionOpts.encode(merged)
          const mergedText = mergedEncoded.kind === 'text' ? mergedEncoded.text : ''
          const retry = await driver.saveProject(mergedText, knownRevision)
          knownRevision = retry.revision
          baseValue = merged
          dirty = false
          notifyReplace(merged)
        }

        const unsubExternal = adapter.sessionStorage.subscribeExternalChanges((nextText) => {
          const outsideValue = sessionOpts.decode({ kind: 'text', text: nextText })
          knownRevision = extractDocumentRevision(nextText, knownRevision + 1)
          if (dirty && sessionOpts.merge) {
            const merged = sessionOpts.merge(baseValue, outsideValue, currentValue)
            baseValue = outsideValue
            currentValue = merged
            notifyReplace(merged)
          } else {
            baseValue = outsideValue
            currentValue = outsideValue
            dirty = false
            notifyReplace(outsideValue)
          }
        })

        return {
          get value() {
            return currentValue
          },
          get readOnly() {
            return false
          },
          change(next: T) {
            currentValue = next
            dirty = true
            if (timer !== null) clearTimeout(timer)
            const delay = sessionOpts.debounceMs ?? 120
            timer = setTimeout(() => {
              void flushNow()
            }, delay)
          },
          flush: flushNow,
          onReplace(handler: (value: T) => void) {
            replaceListeners.add(handler)
            return () => {
              replaceListeners.delete(handler)
            }
          },
          dispose() {
            if (timer !== null) {
              clearTimeout(timer)
              timer = null
            }
            unsubExternal()
            replaceListeners.clear()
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
        const local = handlers.get(method)
        if (local) {
          return (await local(input)) as TRes
        }
        if (options.mcpRequest) {
          return (await options.mcpRequest(method, input, timeoutMs)) as TRes
        }
        return dispatchViaHttpJsonRpc<TReq, TRes>(method, input, timeoutMs)
      },

      handle<TReq, TRes>(
        method: string,
        fn: (input: TReq) => Promise<TRes>
      ): () => void {
        const wrapped = (input: unknown) => fn(input as TReq) as Promise<unknown>
        handlers.set(method, wrapped)
        return () => {
          if (handlers.get(method) === wrapped) {
            handlers.delete(method)
          }
        }
      }
    },

    botDirectory: {
      async listAvailableBots(): Promise<HostBotDirectoryEntry[]> {
        const source = options.bots ?? DEFAULT_OVS_HOST_BOTS
        return source.map((bot) => ({ ...bot }))
      }
    },

    commandInvocation: {
      async invokeHostCommand(
        commandId: string,
        args?: Record<string, unknown>
      ): Promise<unknown> {
        const cmd = commands.get(commandId)
        if (cmd) {
          return await cmd(args)
        }
        if (options.mcpRequest) {
          return await options.mcpRequest(commandId, args ?? {})
        }
        throw new Error(`GenericMcpHostAdapter command "${commandId}" is not registered.`)
      }
    },

    fileOpenSave: {
      async openFileDialog(
        extensions: string[]
      ): Promise<{ path: string; text: string } | null> {
        if (options.openFile) {
          return options.openFile(extensions)
        }
        const loaded = await driver.loadProject(options.projectPath)
        return {
          path: loaded.path ?? `project${extensions[0] ?? '.ovs.json'}`,
          text: loaded.text
        }
      },

      async saveAsDialog(
        suggestedName: string,
        mimeType: string,
        bytes: Uint8Array
      ): Promise<{ savedPath?: string; cancelled?: boolean }> {
        if (options.saveAs) {
          return options.saveAs(suggestedName, mimeType, bytes)
        }
        const copy = new Uint8Array(bytes.byteLength)
        copy.set(bytes)
        savedArtifacts.push({ suggestedName, mimeType, bytes: copy })
        return { savedPath: suggestedName, cancelled: false }
      }
    },

    presenceTransport: {
      async publishBotPresence(presence: BotPresenceState[]): Promise<void> {
        latestPresence = presence.map((item) => ({ ...item }))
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
      themeListeners.add(cb)
      void currentTheme
      return () => {
        themeListeners.delete(cb)
      }
    },

    async probeHostReadiness(): Promise<HostReadinessProbeResult> {
      return {
        status: 'not_installed',
        orcaAppInstalled: false,
        orcaCliPath: null,
        runtimeReachable: false,
        pluginInstalled: false,
        recommendedActionZh: '当前通过 Generic MCP 宿主运行；安装 Orca 桌面端可解锁原生集成',
        installPluginCommand: 'orca plugin install peterhiroshi-hub/orca-video-studio',
        checkedAtIso: new Date().toISOString()
      }
    },

    emitExternalChange(nextText: string): void {
      if (memoryDriver) {
        memoryDriver.emitExternal(nextText)
        return
      }
      for (const cb of externalListeners) {
        cb(nextText)
      }
    },

    setTheme(theme: HostTheme): void {
      currentTheme = theme
      for (const cb of themeListeners) {
        cb(theme)
      }
    },

    registerCommand(
      commandId: string,
      handler: (args?: Record<string, unknown>) => Promise<unknown> | unknown
    ): () => void {
      commands.set(commandId, handler)
      return () => {
        if (commands.get(commandId) === handler) {
          commands.delete(commandId)
        }
      }
    },

    getSavedArtifacts() {
      return savedArtifacts
    }
  }

  return adapter
}
