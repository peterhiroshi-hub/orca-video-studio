export declare function startMockLiveBridgeServer(options?: {
  projectEpoch?: string
  projectId?: string
  configuredConnectorIds?: string[]
}): Promise<{
  url: string
  calls: Array<{ method: string; url: string; body: Record<string, unknown> | null }>
  close: () => Promise<void>
}>
