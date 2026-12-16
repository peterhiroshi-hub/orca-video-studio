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
import type { ManimConnectorProbeResult } from './manim-probe.mjs'
import type {
  ImportExistingGroupInput,
  OrcaGroupMemberSummary,
  OrcaGroupSummary,
  ProvisionTeamFromTemplateInput,
  RefreshTemplateProvisioningInput,
  TeamProvisioningMode,
  TeamProvisioningResult,
  VideoTeamTemplate
} from './dual-carrier-runtime.mjs'

export {}

declare module 'orca' {
  interface PluginRequests {
    'studio.motion.probeManimConnector': {
      input: undefined
      output: ManimConnectorProbeResult
    }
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
    /** v1.4: Read-only minimalist DaVinci timeline snapshot (<= 80ms). */
    'studio.timeline_inspect': {
      input: { schemaVersion?: string; projectPath?: string | null; actor?: BridgeActor } | undefined
      output: Record<string, unknown>
    }
    /** v1.4: Atomic multi-op timeline edit proposal (mode="propose_only", 423 TRACK_LOCKED, 409 REVISION_CONFLICT, NeedsMe on ripple_delete). */
    'studio.propose_timeline_edit': {
      input: Record<string, unknown>
      output: Record<string, unknown>
    }
    /** v1.4: Reads ~/.orca/video-studio/active-session.json atomically. */
    'studio.get_active_session': {
      input: { schemaVersion?: string; actor?: BridgeActor } | undefined
      output: Record<string, unknown>
    }
    /** v1.4: Atomically writes ~/.orca/video-studio/active-session.json. */
    'studio.sync_active_session': {
      input: {
        schemaVersion?: string
        pointer?: Record<string, unknown>
        activeProjectPath?: string | null
        carrier?: 'orca_custom_editor' | 'desktop_app'
        editorMounted?: boolean
        actor?: BridgeActor
      }
      output: { ok: true; filePath?: string; writeDurationMs?: number; pointer?: Record<string, unknown> }
    }
    /** v1.4: 3-signal Studio Bot discovery (linked_ready / capable_unbound / unrelated_hidden / offline_builtin). */
    'studio.list_studio_bots': {
      input:
        | {
            schemaVersion?: string
            forceRefresh?: boolean
            activeProjectPath?: string | null
            actor?: BridgeActor
          }
        | undefined
      output: Record<string, unknown>
    }
    /** v1.4: Bind/unbind a Studio-capable Orca Bot or assign Default Lead in studio-bots.json (never writes ~/.orca/bots/). */
    'studio.authorize_studio_bot': {
      input: {
        schemaVersion?: string
        botId: string
        displayName?: string
        projectPath?: string | null
        action?: 'bind' | 'unbind'
        setDefaultLead?: boolean
        attachVideoStudioMcp?: boolean
        actor?: BridgeActor
      }
      output: {
        ok: boolean
        botId: string
        displayName?: string
        action: 'bind' | 'unbind'
        linkedBotIds: string[]
        mcpAttached: boolean
        messageZh: string
      }
    }
    /** v1.4/Item #682: Prepares an honest bot-chat handoff payload for creating a dedicated Studio Bot (zero silent writes, zero fake card popups). */
    'studio.propose_new_studio_bot': {
      input: {
        schemaVersion?: string
        name?: string
        purpose?: string
        actor?: BridgeActor
      }
      output: {
        ok: boolean
        mode: 'bot_chat_handoff' | 'native_host_card'
        cardPoppedInOrca: boolean
        invokedOfferCli: boolean
        botPromptText: string
        targetHintZh: string
        offerCommands: string[]
        offerCommandPreview: string
        messageZh: string
      }
    }
    /** v1.4: Routes a collaboration room message (Default Lead / @mention / 409 DEFAULT_LEAD_UNAVAILABLE). */
    'studio.send_room_message': {
      input: Record<string, unknown>
      output: Record<string, unknown>
    }
    'studio.poll_room_replies': {
      input: { actor: string; targets: unknown[] }
      output: { ok: boolean; replies: { replyText?: string }[] }
    }
    'studio.sync_group_history': {
      input: { actor: string; projectId: string }
      output: { groupTitle?: string; bindingSignature?: string; messages: unknown[] }
    }
    /** v1.4: Appends a Bot/System reply + HarnessTurnTrace into the collaboration room stream. */
    'studio.post_room_message': {
      input: Record<string, unknown>
      output: Record<string, unknown>
    }
    /** v1.4: Bidirectionally syncs NeedsMeDecisionCard with project state and active-session.json. */
    'studio.sync_needs_me': {
      input: Record<string, unknown>
      output: Record<string, unknown>
    }
    /** v1.4: Shot-semantic model router ($0.00 local Motion Graphic/AE priority + user enabledModelIds fal pool). */
    'studio.select_shot_model': {
      input: Record<string, unknown>
      output: Record<string, unknown>
    }
    /** v1.4: Returns PluginSidebarCockpitState for pure Config + Display sidebar panel (TC-33). */
    'studio.get_cockpit_state': {
      input: { schemaVersion?: string; forceRefreshBots?: boolean; actor?: BridgeActor } | undefined
      output: Record<string, unknown>
    }
    /** v1.4: Updates Ask/Auto permission mode, 3-tier cost cap, or Default Lead bot. */
    'studio.update_policy_config': {
      input: {
        schemaVersion?: string
        permissionMode?: 'ask_before_generating' | 'auto_within_budget'
        singleStepCapUsd?: number
        sessionCapUsd?: number
        cycleCapUsd?: number
        defaultResponderBotId?: string | null
        actor?: BridgeActor
      }
      output: Record<string, unknown>
    }
    /** v1.4: Opens or focuses the active .ovs.json project in the de-nested multi-track custom editor. */
    'studio.open_editor': {
      input: { schemaVersion?: string; projectPath?: string | null; actor?: BridgeActor } | undefined
      output: {
        ok: boolean
        activeProjectPath: string | null
        editorOpen: boolean
        errorCode?: string
        launchPath?: 'workspace_editor_open' | 'cli_plugin_open_editor'
        messageZh: string
      }
    }
    /** v1.4: Creates a new .ovs.json project entry and updates active-session.json. */
    'studio.create_project': {
      input: { schemaVersion?: string; projectName?: string; actor?: BridgeActor } | undefined
      output: {
        ok: boolean
        activeProjectPath: string | null
        editorOpen: boolean
        errorCode?: string
        launchPath?: 'workspace_editor_open' | 'cli_plugin_open_editor'
        state: StudioProjectState
        messageZh: string
      }
    }
    /** v1.4: Focuses a specific proposal or Needs Me card inside the main multi-track custom editor. */
    'studio.focus_editor_proposal': {
      input: {
        schemaVersion?: string
        proposalId: string
        targetAnchor?: string
        actor?: BridgeActor
      }
      output: {
        ok: boolean
        proposalId: string
        targetAnchor: string
        activeProjectPath?: string | null
        editorOpen: boolean
        openedSplitCompare: boolean
        errorCode?: string
        messageZh: string
      }
    }
    /** v1.5 (OVS-25): Detects TeamProvisioningAdapter mode (Mode A native_host_cli vs Mode B safe_bridge_guided) and returns preset video team templates. */
    'studio.team.detectMode': {
      input: { schemaVersion?: string; actor?: BridgeActor } | undefined
      output: {
        mode: TeamProvisioningMode
        templates: readonly VideoTeamTemplate[]
      }
    }
    /** v1.5 (OVS-25 / Item #701): Lists real Orca Groups (via `orca bot chats --json`) or custom_bots fallback plus availableBots (zero SQLite). */
    'studio.team.listGroups': {
      input: { schemaVersion?: string; actor?: BridgeActor } | undefined
      output: {
        mode: TeamProvisioningMode
        groups: OrcaGroupSummary[]
        availableBots?: OrcaGroupMemberSummary[]
      }
    }
    /** Item #701: Writes UTF-8 text to macOS system clipboard via `/usr/bin/pbcopy` (shell:false, 2000ms timeout, strict `['text']` validation). */
    'studio.clipboard.writeText': {
      input: { text: string }
      output: { ok: boolean; error?: string }
    }
    /** v1.5 (OVS-25): Imports an existing Orca Group/bundle, attaches missing video-studio MCP, and persists studio-bots.json & active-session.json. */
    'studio.team.importGroup': {
      input: ImportExistingGroupInput & { schemaVersion?: string; actor?: BridgeActor }
      output: TeamProvisioningResult
    }
    /** v1.5 (OVS-25): Provisions a video team from one of the 3 preset PRD v1.5 templates strictly via `orca bot create --offer` (zero silent ~/.orca/bots/ writes). */
    'studio.team.provisionTemplate': {
      input: ProvisionTeamFromTemplateInput & { schemaVersion?: string; actor?: BridgeActor }
      output: TeamProvisioningResult
    }
    /** v1.5 (OVS-25): Refreshes live `--offer` approval statuses, attaches missing MCP, and finalizes Mode A/B group setup. */
    'studio.team.refreshProvisioning': {
      input: RefreshTemplateProvisioningInput & { schemaVersion?: string; actor?: BridgeActor }
      output: TeamProvisioningResult
    }
    /** Item #809: Lists pending motion/transition/AE proposals visible to the cockpit & editor. */
    'studio.list_motion_proposals': {
      input: { schemaVersion?: string; actor?: BridgeActor } | undefined
      output: {
        ok: true
        revision: number
        proposals: Array<Record<string, unknown>>
      }
    }
    /** Item #809: Approves & applies (or rejects) a pending motion/transition/AE proposal from `pendingMotionProposals` (strict RPC validation, 423 TRACK_LOCKED, 409 REVISION_CONFLICT). */
    'studio.review_motion_proposal': {
      input: {
        schemaVersion?: string
        proposalId: string
        decision: 'approve' | 'reject'
        expectedRevision?: number
        actor?: BridgeActor
      }
      output: Record<string, unknown>
    }
    /** Item #809 R2-P1-P1b: Canonical alias for `studio.review_motion_proposal` completing atomic `.ovs.json` write-back & `motion.proposal_approved` broadcast. */
    'studio.motion.resolveProposal': {
      input: {
        schemaVersion?: string
        proposalId: string
        decision: 'approve' | 'reject'
        expectedRevision?: number
        actor?: BridgeActor
      }
      output: Record<string, unknown>
    }
    /** Resets the standalone trial project to a blank project. Requires explicit confirmStandaloneReset=true and is forbidden in core-linked mode. */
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
      state?: StudioProjectState
      reason: string
      projectId?: string
      projectPath?: string | null
      revision?: number
      requiresDocumentPull?: boolean
      payloadBytes?: number
    }
    /** R2-P1-P1b / P2-R3-2: Broadcast to every open Orca Video Studio panel & custom editor after approving a motion/transition/AE/3D/Motion Canvas proposal. */
    'motion.proposal_approved': {
      proposalId: string
      operation: string
      trackId: string
      clipId: string
      revision: number
      projectPath?: string | null
      activeProjectPath?: string | null
      projectFileUpdated?: boolean
      requiresDocumentPull?: boolean
      payloadBytes?: number
      writebackBlocked?: boolean
      writebackReason?: 'SYMLINK_BLOCKED' | 'OUTSIDE_WORKSPACE_SANDBOX'
      writebackWarningZh?: string
      proposal?: Record<string, unknown>
      appliedClip?: Record<string, unknown>
      state?: StudioProjectState
    }
  }
}
