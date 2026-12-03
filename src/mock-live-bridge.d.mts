export declare function startMockLiveBridgeServer(options?: {
  projectEpoch?: string
  projectId?: string
  configuredConnectorIds?: string[]
}): Promise<{
  url: string
  calls: Array<{ method: string; url: string; body: Record<string, unknown> | null }>
  close: () => Promise<void>
}>

export declare function createEditorLaunchTestEnv(prefix?: string): {
  tempRoot: string
  workspaceDir: string
  stateDir: string
  outsideDir: string
  join: (...parts: string[]) => string
  exists: (p: string) => boolean
  readText: (p: string) => string
  writeText: (p: string, text: string) => void
  mkdir: (p: string) => void
  symlink: (target: string, linkPath: string) => void
  realpath: (p: string) => string
  writeMockOrcaCli: (scriptSource: string) => string
  clearMockOrcaCli: () => void
  cleanup: () => void
}
