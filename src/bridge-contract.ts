// Typed re-export facade for the shared `ovs.bridge.v1` contract (`src/bridge-core.mjs`).
// Both `src/worker.ts`, `src/panel.tsx`, and `src/mcp-server.mjs` execute the exact same
// pure reducer and validator implementation in `src/bridge-core.mjs` with zero duplication.
export {
  AI_MODEL_CATALOG,
  AI_MODEL_IDS,
  BridgeContractError,
  buildOtioSummary,
  createDefaultTrialProject,
  DEFAULT_FPS,
  DEFAULT_WORKBENCH_URL,
  dispatchBatchState,
  generateUniqueEpoch,
  GRADE_PRESET_CATALOG,
  GRADE_PRESET_IDS,
  isAiModelId,
  isGradePresetId,
  normalizeStudioState,
  OVS_BRIDGE_SCHEMA_VERSION,
  OVS_STORAGE_KEY,
  parsePreferredModels,
  promoteTakeState,
  setGradePresetState,
  TRACK_IDS,
  validateRemoteTakes
} from './bridge-core.mjs'

export type {
  AiModelId,
  BridgeErrorCode,
  BridgeStatus,
  CandidateTake,
  DispatchBatchInput,
  GenerationBatch,
  GradePresetId,
  OtioExportSummary,
  PromoteTakeInput,
  SavedClip,
  SetGradePresetInput,
  StudioBridgeMode,
  StudioProjectState,
  TimelineTrack,
  TrackId,
  TrackKind
} from './bridge-core.mjs'
