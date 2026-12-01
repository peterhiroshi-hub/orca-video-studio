// Typed panel <-> trusted-worker RPC and event contract (`ovs.bridge.v1`).
import type {
  ExportPlanInput,
  OtioExportSummary,
  PromoteTakeInput,
  PromoteTakeResult,
  ProposeGenerationInput,
  ProposeGenerationResult,
  SelectionSnapshot,
  StudioProjectState,
  UpdateGradeInput,
  UpdateGradeResult
} from './bridge-contract'

export {}

declare module 'orca' {
  interface PluginRequests {
    /** Reads the current StudioProjectState (with optional live bridge refresh). */
    'studio.get_state': {
      input: { schemaVersion?: string; refreshBridge?: boolean } | undefined
      output: StudioProjectState
    }
    /** Reads the current playhead and selectionAnchor (`saved_clip` | `saved_range` | `candidate_take` | null). */
    'studio.get_selection': {
      input: { schemaVersion?: string } | undefined
      output: SelectionSnapshot
    }
    /** Proposes or commits a multi-model AI generation batch (default: actor="orca-plugin", applyMode="propose_only"). */
    'studio.propose_generation': {
      input: ProposeGenerationInput
      output: ProposeGenerationResult
    }
    /** Proposes or commits promotion of an unadopted candidate_take to saved_clip on V1/V2. */
    'studio.promote_take': {
      input: PromoteTakeInput
      output: PromoteTakeResult
    }
    /** Proposes or commits a primary LUT / color grade update on a saved_clip or video sequence. */
    'studio.update_grade': {
      input: UpdateGradeInput
      output: UpdateGradeResult
    }
    /** Generates an export plan / OTIO v0.16+ JSON snapshot and track/clip summary. */
    'studio.export_plan': {
      input: ExportPlanInput | undefined
      output: OtioExportSummary
    }
    /** Resets the trial project back to the clean demo commercial spot ("AI Product Launch 15s"). */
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
