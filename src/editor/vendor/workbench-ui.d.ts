// Standalone TypeScript declarations for the offline-bundled `@ovs/workbench-ui` ESM chunks
// built from IcestoneTech/video-studio-core@af9a1674c984e3dd8b6fb84794d6d5798359f022.
// Zero external package dependencies so `tsc -p . --noEmit` runs 100% offline.

export type WorkbenchStage = 'one_click' | 'rough_cut' | 'finishing'
export type WorkbenchTheme = 'light' | 'dark'
export type WorkbenchHostKind = 'orca-custom-editor' | 'desktop-electron' | 'web-standalone'

export type OvsWorkerMethod =
  | 'studio.get_state'
  | 'studio.get_selection'
  | 'studio.propose_generation'
  | 'studio.promote_take'
  | 'studio.update_grade'
  | 'studio.export_plan'
  | 'studio.upsert_asset_lock'
  | 'studio.upsert_voice_profile'
  | 'studio.propose_av_sync'
  | 'studio.list_external_connectors'
  | 'studio.invoke_external_connector'

export interface SaveExportArtifactRequest {
  readonly suggestedName: string
  readonly mimeType: string
  readonly bytes?: Uint8Array
  readonly localPath?: string
}

export interface SaveExportArtifactResult {
  readonly savedPath?: string
  readonly cancelled?: boolean
}

export interface WorkbenchUiHostAdapter {
  readonly hostKind: WorkbenchHostKind
  invokeWorker<TReq, TRes>(
    method: OvsWorkerMethod,
    input: TReq,
    timeoutMs?: number
  ): Promise<TRes>
  subscribeProjectSync(
    onExternalProjectChange: (doc: CoreProjectDocument) => void
  ): () => void
  saveExportArtifact(req: SaveExportArtifactRequest): Promise<SaveExportArtifactResult>
  onThemeChange(cb: (theme: WorkbenchTheme) => void): () => void
}

export interface CoreRationalTime {
  value: number
  rate: number
}

export interface CoreTimeRange {
  startTime: CoreRationalTime
  duration: CoreRationalTime
}

export interface CoreProjectSettings {
  width: number
  height: number
  fps: number
  sampleRate: number
  colorSpace: 'rec709' | 'srgb' | 'p3'
}

export interface CoreTakeCandidate {
  id: string
  clipId: string
  batchId: string
  variantId: string
  providerId: string
  label: string
  status: 'candidate' | 'active' | 'rejected'
  mediaRef: {
    uri: string
    kind: string
    mimeType?: string
    [key: string]: unknown
  }
  prompt?: string
  seed?: number
  score?: number
  createdAt: string
  [key: string]: unknown
}

export interface CoreClip {
  id: string
  name: string
  sourceRange: CoreTimeRange
  timelineStart: CoreRationalTime
  mediaRef: {
    uri: string
    kind: string
    mimeType?: string
    [key: string]: unknown
  }
  activeTakeId: string | null
  takes: CoreTakeCandidate[]
  nodeGraphId: string | null
  markers: Array<{ id: string; [key: string]: unknown }>
  subtitleCues: Array<{ id: string; [key: string]: unknown }>
  beatMarkers: Array<{ id: string; [key: string]: unknown }>
  enabled: boolean
  [key: string]: unknown
}

export interface CoreTrack {
  id: string
  name: string
  kind: 'video' | 'audio' | 'subtitle' | 'take-candidates'
  muted: boolean
  solo: boolean
  locked: boolean
  markers: Array<{ id: string; [key: string]: unknown }>
  clips: CoreClip[]
  [key: string]: unknown
}

export interface CoreProjectDocument {
  schemaVersion: '1.0.0'
  id: string
  name: string
  revision: number
  settings: CoreProjectSettings
  tracks: CoreTrack[]
  nodeGraphs: Array<{ id: string; [key: string]: unknown }>
  luts: Array<{ id: string; [key: string]: unknown }>
  generationBatches: Array<{
    id: string
    variants?: Array<{ id: string; [key: string]: unknown }>
    [key: string]: unknown
  }>
  exportManifests: Array<{ id: string; [key: string]: unknown }>
  playhead: CoreRationalTime
  selectedClipId?: string | null
  createdAt: string
  updatedAt: string
  assetReferences?: Array<{ id: string; [key: string]: unknown }>
  consistencyLocks?: Array<{ id: string; [key: string]: unknown }>
  voiceProfiles?: Array<{ id: string; [key: string]: unknown }>
  audioMixSpec?: Record<string, unknown>
  avSyncAnchors?: Array<{ id: string; [key: string]: unknown }>
  referenceBreakdown?: Record<string, unknown>
  brandReplicationBrief?: Record<string, unknown>
}

export interface WorkbenchStoreSnapshot {
  readonly project: CoreProjectDocument
  readonly activeStage: WorkbenchStage
  readonly canUndo: boolean
  readonly canRedo: boolean
  readonly lastActionLabel: string | null
  readonly invariants: { readonly valid: boolean; readonly issues: readonly unknown[] }
  readonly progressiveEngineStatus: {
    readonly mode: 'builtin_ready' | 'external_enhanced'
    readonly externalMcpCount: number
    readonly builtinPhase2Count: number
    readonly badgeLabel: string
    readonly notice: string
    readonly coveredCapabilities: readonly string[]
  }
}

export declare class WorkbenchStore {
  constructor(
    initialProject?: CoreProjectDocument,
    options?: { readonly initialStage?: WorkbenchStage }
  )
  subscribe(listener: () => void): () => void
  getSnapshot(): WorkbenchStoreSnapshot
  setStage(stage: WorkbenchStage): void
  applyExternalProjectDocument(doc: CoreProjectDocument): void
  undo(): boolean
  redo(): boolean
}

export interface WorkbenchAppProps {
  readonly store?: WorkbenchStore
  readonly hostAdapter?: WorkbenchUiHostAdapter
  readonly initialStage?: WorkbenchStage
  readonly initialExportModalOpen?: boolean
  readonly initialTheme?: WorkbenchTheme
}

export interface MountedWorkbenchHandle {
  rerender(nextProps: WorkbenchAppProps): void
  unmount(): void
}

export declare const OVS_CORE_SCHEMA_VERSION: '1.0.0'

export declare const VENDOR_PROVENANCE: Readonly<{
  coreRepo: string
  coreCommit: string
  packageName: string
  coreSchemaVersion: '1.0.0'
}>

export declare const WORKBENCH_STAGES: ReadonlyArray<{
  readonly id: WorkbenchStage
  readonly stepNumber: 1 | 2 | 3
  readonly label: string
  readonly subtitle: string
}>

export declare const ProjectDocumentSchema: {
  parse(input: unknown): CoreProjectDocument
  safeParse(input: unknown):
    | { success: true; data: CoreProjectDocument }
    | { success: false; error: unknown }
}

export declare function createInitialProject(options?: {
  id?: string
  name?: string
  fps?: number
  width?: number
  height?: number
  timestamp?: string
}): CoreProjectDocument

export declare function createRationalTime(value: number, rate: number): CoreRationalTime
export declare function createTimeRange(
  startTime: CoreRationalTime,
  duration: CoreRationalTime
): CoreTimeRange

export declare function validateProjectInvariants(project: CoreProjectDocument): {
  valid: boolean
  issues: unknown[]
}

export declare function toBridgeV1Snapshot(project: CoreProjectDocument): Record<string, unknown>

export declare function mountWorkbenchUi(
  container: HTMLElement,
  props: WorkbenchAppProps
): MountedWorkbenchHandle

export declare function WorkbenchApp(props?: WorkbenchAppProps): unknown
