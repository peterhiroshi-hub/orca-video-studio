// Typed panel <-> trusted-worker RPC and event contract (`ovs.bridge.v1`).
import type {
  BridgeActor,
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
      input: { schemaVersion?: string; refreshBridge?: boolean; actor?: BridgeActor } | undefined
      output: StudioProjectState
    }
    /** Reads the current playhead and selectionAnchor (`saved_clip` | `saved_range` | `candidate_take` | null). */
    'studio.get_selection': {
      input: { schemaVersion?: string; actor?: BridgeActor } | undefined
      output: SelectionSnapshot
    }
    /** Proposes a multi-model AI generation batch (host actor locked to "orca-plugin", applyMode="propose_only"). */
    'studio.propose_generation': {
      input: ProposeGenerationInput
      output: ProposeGenerationResult
    }
    /** Proposes promotion of an unadopted candidate_take to saved_clip on V1/V2 (host actor locked to "orca-plugin"). */
    'studio.promote_take': {
      input: PromoteTakeInput
      output: PromoteTakeResult
    }
    /** Proposes a primary LUT / color grade update on a saved_clip or video sequence (host actor locked to "orca-plugin"). */
    'studio.update_grade': {
      input: UpdateGradeInput
      output: UpdateGradeResult
    }
    /** Generates an export plan / OTIO v0.16+ JSON snapshot and track/clip summary. */
    'studio.export_plan': {
      input: ExportPlanInput | undefined
      output: OtioExportSummary
    }
    /** Resets the standalone trial project back to the clean demo commercial spot ("AI Product Launch 15s"). Requires explicit confirmStandaloneReset=true and is forbidden in core-linked mode. */
    'studio.resetTrialProject': {
      input:
        | { schemaVersion?: string; actor?: BridgeActor; confirmStandaloneReset?: boolean }
        | undefined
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
