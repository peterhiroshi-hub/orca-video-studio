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
  getCwd: () => string
  chdir: (dir: string) => void
  sha256Base64: (b64: string) => string
  writeMockOrcaCli: (scriptSource: string) => string
  clearMockOrcaCli: () => void
  cleanup: () => void
}

export declare function createTinyValidPngAsset(): {
  base64: string
  byteLength: number
  sha256: string
}

export declare function buildTestDotLottieZipBase64(
  entries: Array<{
    name: string
    data?: string
    base64?: string
    deflate?: boolean
  }>
): string

export declare function runMcpToolSequence(options: {
  cwd: string
  env?: Record<string, string | undefined>
  calls: Array<{ name: string; args?: Record<string, unknown> }>
}): Promise<
  Array<{
    isError?: boolean
    structuredContent?: Record<string, unknown>
    content?: Array<{ type: string; text?: string }>
  }>
>
