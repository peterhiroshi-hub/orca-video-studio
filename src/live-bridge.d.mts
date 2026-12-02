// Type declarations for `src/live-bridge.mjs`.
import type {
  BridgeContractError,
  BridgeStatus,
  CandidateTake,
  SelectionSnapshot,
  StudioProjectState
} from './bridge-core.mjs'

export declare function buildBridgeErrorFromHttp(
  status: number,
  body: unknown
): BridgeContractError

export declare function probeLiveBridgeHealth(
  rawWorkbenchUrl: string,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  upstreamStatus?: number
  bridge: BridgeStatus
  health?: unknown
}>

export declare function fetchLiveBridgeState(
  rawWorkbenchUrl: string,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  state?: StudioProjectState
}>

export declare function fetchLiveBridgeSelection(
  rawWorkbenchUrl: string,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  selection?: SelectionSnapshot | Record<string, unknown>
}>

export declare function postLiveBridgeRoute(
  rawWorkbenchUrl: string,
  routePath: string,
  payload: Record<string, unknown>,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  status?: number
  bridge: BridgeStatus
  body?: Record<string, unknown>
}>

export declare function postLiveProposeGeneration(
  rawWorkbenchUrl: string,
  payload: Record<string, unknown>,
  context: { batchId: string; projectId: string },
  timeoutMs?: number
): Promise<{
  reachable: boolean
  malformed?: boolean
  detail?: string
  bridge: BridgeStatus
  body?: Record<string, unknown>
  validatedTakes?: CandidateTake[]
}>

export declare function postLivePromoteTake(
  rawWorkbenchUrl: string,
  payload: Record<string, unknown>,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  body?: Record<string, unknown>
}>

export declare function postLiveUpdateGrade(
  rawWorkbenchUrl: string,
  payload: Record<string, unknown>,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  body?: Record<string, unknown>
}>

export declare function postLiveExportPlan(
  rawWorkbenchUrl: string,
  payload: Record<string, unknown>,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  body?: Record<string, unknown>
}>

export declare function postLiveUpsertAssetLock(
  rawWorkbenchUrl: string,
  payload: Record<string, unknown>,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  body?: Record<string, unknown>
}>

export declare function postLiveUpsertVoiceProfile(
  rawWorkbenchUrl: string,
  payload: Record<string, unknown>,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  body?: Record<string, unknown>
}>

export declare function postLiveProposeAvSync(
  rawWorkbenchUrl: string,
  payload: Record<string, unknown>,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  body?: Record<string, unknown>
}>

export declare function fetchLiveExternalConnectors(
  rawWorkbenchUrl: string,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  body?: Record<string, unknown>
}>

export declare function postLiveInvokeExternalConnector(
  rawWorkbenchUrl: string,
  payload: Record<string, unknown>,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  body?: Record<string, unknown>
}>

export declare function postLiveApplyBotPatch(
  rawWorkbenchUrl: string,
  payload: Record<string, unknown>,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  body?: Record<string, unknown>
}>

export declare function postLiveGitHubSyncAction(
  rawWorkbenchUrl: string,
  payload: Record<string, unknown>,
  timeoutMs?: number
): Promise<{
  reachable: boolean
  bridge: BridgeStatus
  body?: Record<string, unknown>
}>
