import type { GenericMcpSessionDriver } from './generic-mcp-host-adapter'

export declare function createNodeFileSessionStorage(
  filePath: string,
  options?: { debounceMs?: number }
): GenericMcpSessionDriver
