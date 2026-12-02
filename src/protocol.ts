// Typed panel/editor <-> trusted-worker RPC and event contract (`ovs.bridge.v1` + v1.1).
import type {
  ApplyBotPatchInput,
  ApplyBotPatchResult,
  BridgeActor,
  ExportPlanInput,
  InvokeExternalConnectorInput,
  InvokeExternalConnectorResult,
  ListExternalConnectorsInput,
  ListExternalConnectorsResult,
  OtioExportSummary,
  PromoteTakeInput,
  PromoteTakeResult,
  ProposeAvSyncInput,
  ProposeAvSyncResult,
  ProposeGenerationInput,
  ProposeGenerationResult,
  SelectionSnapshot,
  StudioProjectState,
  UpdateGradeInput,
  UpdateGradeResult,
  UpsertAssetLockInput,
  UpsertAssetLockResult,
  UpsertVoiceProfileInput,
  UpsertVoiceProfileResult
} from './bridge-contract'
import type { GitHubSyncActionInput, GitHubSyncActionResult } from './github-sync.mjs'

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
    /** v1.1: Proposes an asset consistency lock for character/product/scene/brand style (locked actor="orca-plugin"). */
    'studio.upsert_asset_lock': {
      input: UpsertAssetLockInput
      output: UpsertAssetLockResult
    }
    /** v1.1: Proposes a voice/BGM loudness & ducking profile (locked actor="orca-plugin"). */
    'studio.upsert_voice_profile': {
      input: UpsertVoiceProfileInput
      output: UpsertVoiceProfileResult
    }
    /** v1.1: Proposes a beat-grid / lip-sync / loudness AV sync anchor on a saved track/clip (locked actor="orca-plugin"). */
    'studio.propose_av_sync': {
      input: ProposeAvSyncInput
      output: ProposeAvSyncResult
    }
    /** v1.1: Lists sanitized built-in baseline + optional external enhanced connector status (zero secrets). */
    'studio.list_external_connectors': {
      input: ListExternalConnectorsInput | undefined
      output: ListExternalConnectorsResult
    }
    /** v1.1: Proposes progressive headless connector execution with silent external_enhanced -> builtin_baseline fallback. */
    'studio.invoke_external_connector': {
      input: InvokeExternalConnectorInput
      output: InvokeExternalConnectorResult
    }
    /** v1.2: Proposes a Bots-First full-parameter patch (grade/audio/timelineEdits, locked actor="orca-plugin", propose_only). */
    'studio.apply_bot_patch': {
      input: ApplyBotPatchInput
      output: ApplyBotPatchResult
    }
    /** v1.2: Executes a hardened bot-managed Git/GitHub version sync action (shell:false, strict .git/config allowlist, zero token collection). */
    'studio.github_sync_action': {
      input: GitHubSyncActionInput
      output: GitHubSyncActionResult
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
