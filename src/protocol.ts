// Typed panel <-> trusted-worker RPC and event contract (`ovs.bridge.v1`).
import type {
  DispatchBatchInput,
  GenerationBatch,
  OtioExportSummary,
  PromoteTakeInput,
  SavedClip,
  SetGradePresetInput,
  StudioProjectState
} from './bridge-contract'

export {}

declare module 'orca' {
  interface PluginRequests {
    /** Reads the current StudioProjectState (with optional bridge status probe). */
    'studio.getState': {
      input: { refreshBridge?: boolean } | undefined
      output: StudioProjectState
    }
    /** Dispatches a multi-model AI generation batch (Standalone Trial or Live Core Bridge). */
    'studio.dispatchBatch': {
      input: DispatchBatchInput
      output: { state: StudioProjectState; batch: GenerationBatch }
    }
    /** Promotes an unadopted candidate_take to a saved_clip on V1/V2 with expectedRevision guard. */
    'studio.promoteTake': {
      input: PromoteTakeInput
      output: { state: StudioProjectState; clip: SavedClip }
    }
    /** Updates primary grade / 3D LUT preset on a clip or across video tracks with expectedRevision guard. */
    'studio.setGradePreset': {
      input: SetGradePresetInput
      output: { state: StudioProjectState }
    }
    /** Generates an OTIO v0.16+ JSON snapshot and track/clip summary. */
    'studio.exportOtioSummary': {
      output: OtioExportSummary
    }
    /** Resets the project back to the clean demo commercial spot ("AI Product Launch 15s"). */
    'studio.resetTrialProject': {
      output: StudioProjectState
    }
  }

  interface PluginPanelEvents {
    /** Broadcast to every open Orca Video Studio panel after any committed state mutation. */
    'studio.stateChanged': {
      state: StudioProjectState
      reason: string
    }
  }
}
