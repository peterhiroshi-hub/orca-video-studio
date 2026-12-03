// Worker-only Orca workspace & native editor host bridge (`src/adapters/orca-worker-workspace-bridge.ts`).
//
// Isolated from `src/adapters/orca-host-adapter.ts` so browser-bundled panel and custom-editor
// surfaces never pull worker-only host methods (`workspace.list`, `workspace.open`, `editor.open`)
// into their module graph while keeping zero direct `orca.*` global references outside adapters.
import type { OrcaWorkerApi } from 'orca/worker'

export interface OrcaWorkspaceContextSnapshot {
  workspaceId?: string
  branch: string
  displayName: string
  terminals: { id: string; title?: string }[]
}

export interface OrcaWorkspaceListEntry {
  id: string
  kind: 'worktree' | 'folder'
  name: string
  project?: string | null
  projectId?: string | null
  path: string
  branch: string | null
  hostId: string | null
}

export interface OrcaWorkerWorkspaceBridge {
  readContext(): Promise<OrcaWorkspaceContextSnapshot | null>
  listWorkspaces(): Promise<{ workspaces: OrcaWorkspaceListEntry[]; truncated: boolean }>
  openWorkspace(workspaceId: string): Promise<{ opened: boolean }>
  openEditor(workspaceId: string, relativePath: string): Promise<{ opened: boolean }>
}

export function createOrcaWorkerWorkspaceBridge(
  workerApi: OrcaWorkerApi
): OrcaWorkerWorkspaceBridge {
  return {
    async readContext() {
      return workerApi.host.call('workspace.readContext')
    },
    async listWorkspaces() {
      return workerApi.host.call('workspace.list')
    },
    async openWorkspace(workspaceId: string) {
      return workerApi.host.call('workspace.open', { workspaceId })
    },
    async openEditor(workspaceId: string, relativePath: string) {
      return workerApi.host.call('editor.open', { workspaceId, path: relativePath })
    }
  }
}
