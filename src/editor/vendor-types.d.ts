// Standalone TypeScript ambient module declarations for offline-bundled `@ovs/workbench-ui` ESM chunks
// built from the version of IcestoneTech/video-studio-core pinned in vendor/provenance.json.
// Stored outside `src/editor/vendor/` so `src/editor/vendor/` contains ONLY provenance-recorded bundles (P2-1).
declare module "*/vendor/workbench-ui.js" {
  // Standalone TypeScript declarations for the offline-bundled `@ovs/workbench-ui` ESM chunks
  // Zero external package dependencies so `tsc -p . --noEmit` runs 100% offline.

  export type WorkbenchStage = 'one_click' | 'rough_cut' | 'finishing'
  export type WorkbenchTheme = 'light' | 'dark'
  export type WorkbenchLocale = 'zh-CN' | 'en-US'
  export type WorkbenchHostKind = 'orca-custom-editor' | 'desktop-electron' | 'web-standalone'
  export type StudioCarrierMode = 'orca-plugin' | 'desktop-standalone'

  export interface StudioHostCapabilities {
    readonly carrierMode: StudioCarrierMode
    readonly embedBotChat: boolean
    readonly showPluginConfigSidebar: boolean
    readonly canJumpToOrcaGroup: boolean
  }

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
    | 'studio.apply_bot_patch'
    | 'studio.github_sync_action'
    | 'studio.plan_execution'
    | 'studio.approve_execution_plan'
    | 'studio.resolve_conflict'
    | 'studio.rollback_conflict_resolution'
    | 'studio.timeline_inspect'
    | 'studio.propose_timeline_edit'
    | 'studio.get_active_session'
    | 'studio.sync_active_session'
    | 'studio.list_studio_bots'
    | 'studio.authorize_studio_bot'
    | 'studio.propose_new_studio_bot'
    | 'studio.send_room_message'
    | 'studio.post_room_message'
    | 'studio.sync_needs_me'
    | 'studio.select_shot_model'
    | 'studio.team.detectMode'
    | 'studio.team.listGroups'
    | 'studio.team.importGroup'
    | 'studio.team.provisionTemplate'
    | 'studio.team.refreshProvisioning'
    | 'studio.list_motion_proposals'
    | 'studio.review_motion_proposal'

  export type BotRoleId =
    | 'director-bot'
    | 'visual-grade-bot'
    | 'audio-beat-bot'
    | 'edit-export-bot'

  export type BotStaticTargetAnchor =
    | 'zone:preview'
    | 'zone:split_compare'
    | 'zone:pro_inspector'
    | 'track:V1'
    | 'track:T1'
    | 'track:A1'
    | 'track:S1'

  export type BotClipTargetAnchor = `clip:${string}`
  export type BotTargetAnchor = BotStaticTargetAnchor | BotClipTargetAnchor
  export type ChoreoTargetAnchor = BotTargetAnchor | 'zone:timeline_tabs'
  export type ChoreographyStepKind = 'add' | 'modify' | 'delete' | 'zone'
  export type BotPresenceStatus = 'working' | 'waiting_approval' | 'idle'

  export interface BotPresenceState {
    botId: string
    role: BotRoleId
    displayNameZh: string
    colorHex: string
    status: BotPresenceStatus
    targetAnchor: BotTargetAnchor
    relativeOffset?: { x: number; y: number }
    actionBubbleZh: string
    progressPct?: number
    updatedAtIso: string
    ttlMs: number
  }

  export interface EphemeralBotPresenceState extends Omit<BotPresenceState, 'targetAnchor'> {
    readonly targetAnchor: ChoreoTargetAnchor
  }

  export interface LiveBotToolEvent {
    readonly botId: string
    readonly displayName?: string
    readonly toolName: string
    readonly status: 'running' | 'completed' | 'failed' | 'interrupted'
    readonly argsPreview?: unknown
    readonly detail?: string
    readonly label?: string
    readonly timestampMs?: number
  }

  export interface BotActionEvent {
    id: string
    botId: string
    role: BotRoleId
    targetAnchor: BotTargetAnchor
    summaryZh: string
    timestampIso: string
    proposalId?: string
  }

  export interface BotDrivenGradeParams {
    lutId?: string | null
    lutStrength?: number
    exposure?: number
    contrast?: number
    saturation?: number
    temperature?: number
    tint?: number
    lift?: number
    gamma?: number
    gain?: number
  }

  export interface BotDrivenAudioMixParams {
    targetLufs?: -14 | -16
    duckingEnabled?: boolean
    duckingAttenuationDb?: number
    voiceSpeakingRate?: number
  }

  export type BotTimelineEditAction =
    | 'replace_clip'
    | 'trim_clip'
    | 'snap_to_beats'
    | 'upsert_subtitle'
    | 'apply_ae_template'

  export interface BotTimelineEdit {
    action: BotTimelineEditAction
    trackId: string
    clipId?: string
    payload: Record<string, unknown>
  }

  export interface BotDrivenParameterPatch {
    patchId: string
    authorBotId: string
    mode: 'propose_only' | 'human_confirmed_apply'
    expectedRevision: number
    gradeParams?: BotDrivenGradeParams
    audioMixParams?: BotDrivenAudioMixParams
    timelineEdits?: BotTimelineEdit[]
    summaryZh?: string
    targetAnchor?: BotTargetAnchor
  }

  export type OrcaLiveSyncPhase =
    | 'unbound'
    | 'watching'
    | 'bots_active'
    | 'proposals_pending'
    | 'sync_retrying'
    | 'sync_error'

  export interface OrcaBotsConnectionState {
    hostMode: WorkbenchHostKind
    orcaRuntimeDetected: boolean
    connectedBotNames: string[]
    boundProjectPath: string | null
    liveSyncPhase: OrcaLiveSyncPhase
    lastSyncAtIso?: string
    errorMessage?: string
  }

  export type OrcaHostReadinessStatus =
    | 'not_installed'
    | 'installed_not_running'
    | 'plugin_missing'
    | 'ready'

  export interface OrcaHostProbeResult {
    status: OrcaHostReadinessStatus
    orcaAppInstalled: boolean
    orcaCliPath: string | null
    runtimeReachable: boolean
    pluginInstalled: boolean
    recommendedActionZh: string
    installPluginCommand: string
    checkedAtIso: string
  }

  export type StudioBotOrigin = 'orca_real_bot' | 'builtin_local_perspective'
  export type StudioBotLinkState =
    | 'linked_ready'
    | 'capable_unbound'
    | 'needs_mcp_setup'
    | 'unrelated_hidden'
    | 'offline_builtin'

  export interface StudioBotCapabilitySignals {
    hasVideoStudioMcp: boolean
    installedOvsSkills: string[]
    soulCapabilityTag: boolean
    explicitProjectBinding: boolean
  }

  export interface OrcaBotServerInfo {
    name?: string
    on?: string
  }

  export interface StudioBotCapabilityRecord {
    botId: string
    displayName: string
    agent: string
    origin: StudioBotOrigin
    linkState: StudioBotLinkState
    paused: boolean
    isDefaultLead: boolean
    specialtySummary: string
    signals: StudioBotCapabilitySignals
    hostLabel?: string
    isRemoteHost?: boolean
    server?: OrcaBotServerInfo
  }

  export interface OrcaHostProbeResultV2 extends OrcaHostProbeResult {
    discoveredBots: StudioBotCapabilityRecord[]
    linkedCount: number
    capableUnboundCount: number
    unrelatedHiddenCount: number
    probeDurationMs: number
  }

  export type ExecutionPermissionMode =
    | 'ask_before_generating'
    | 'auto_within_budget'
    | 'generate_without_asking'
    | 'auto_execute'
    | 'plan_only'
  export type ActiveStudioSessionCarrier = 'orca_custom_editor' | 'desktop_app'

  export interface ActiveStudioSessionPointer {
    schemaVersion: 1
    activeProjectPath: string | null
    activeProjectRevision: number
    carrier: ActiveStudioSessionCarrier
    defaultResponderBotId: string | null
    linkedStudioBots: string[]
    permissionMode: ExecutionPermissionMode
    pendingNeedsMeIds: string[]
    updatedAtIso: string
  }

  export interface NeedsMeDecisionOption {
    optionId: string
    labelZh: string
    recommended?: boolean
    actionType: string
    payload?: Record<string, unknown>
  }

  export interface NeedsMeDecisionCard {
    decisionId: string
    triggerKind: string
    pausedNodeId: string
    contextSummaryZh: string
    questionZh: string
    options: NeedsMeDecisionOption[]
    allowFreeformReply: boolean
    orcaNativeNeedsYouSync: boolean
    providerBudgetRequest?: UniversalApprovalRequest
    createdAtIso?: string
    [key: string]: unknown
  }

  export type UniversalAssetModality =
    | 'image'
    | 'video'
    | '3d'
    | 'audio'
    | 'upscale'
    | 'relight'
    | 'segmentation'
    | 'any'

  export type ProviderModelSource =
    | 'live_provider_catalog'
    | 'local_runtime_introspection'
    | 'offline_featured_hint'

  export type ProviderAuthStatus = 'ok' | 'invalid_key' | 'network_error' | 'missing_key'

  export interface ProviderAuthVerifyResult {
    readonly ok: boolean
    readonly status: ProviderAuthStatus
    readonly messageZh: string
    readonly checkedAtIso?: string
  }

  export type ModelGatewayProviderId =
    | 'fal'
    | 'veo'
    | 'kling'
    | 'runway'
    | 'flux'
    | 'comfyui'

  export type SecretVaultStorageBackend =
    | 'electron_safe_storage_keychain'
    | 'env_fallback_readonly'

  export type SecretVerifyStatus =
    | 'unverified'
    | 'ok'
    | 'invalid_key'
    | 'network_error'

  export type ProviderBalanceStatus =
    | 'available'
    | 'permission_required'
    | 'unsupported'
    | 'invalid_key'
    | 'network_error'
    | 'unavailable'

  export interface ProviderBalanceSnapshot {
    providerId: ModelGatewayProviderId
    status: ProviderBalanceStatus
    amount?: number
    unit?: 'usd' | 'credits'
    currency?: string
    approxUsd?: number
    formattedLabel: string
    hintZh?: string
    checkedAtIso: string
  }

  export interface PublicSecretVaultRecord {
    providerId: ModelGatewayProviderId
    keyAlias: string
    maskedPreview: string
    storageBackend: SecretVaultStorageBackend
    lastVerifiedAtIso?: string
    verifyStatus: SecretVerifyStatus
    lastBalance?: ProviderBalanceSnapshot
  }

  export interface VaultSecretsListResult {
    readonly encryptionAvailable: boolean
    readonly records: readonly PublicSecretVaultRecord[]
  }

  export interface VaultSecretUpsertInput {
    readonly providerId: ModelGatewayProviderId
    readonly rawApiKey: string
    readonly keyAlias?: string
  }

  export interface VaultSecretUpsertResult {
    readonly ok: boolean
    readonly record?: PublicSecretVaultRecord
    readonly code?: string
    readonly messageZh: string
  }

  export interface VaultSecretDeleteResult {
    readonly ok: true
    readonly deleted: boolean
    readonly providerId: ModelGatewayProviderId
  }

  export interface VaultSecretVerifyResult {
    readonly ok: boolean
    readonly providerId: ModelGatewayProviderId
    readonly verifyStatus: 'ok' | 'invalid_key' | 'network_error'
    readonly record?: PublicSecretVaultRecord | null
    readonly lastBalance?: ProviderBalanceSnapshot
    readonly messageZh: string
    readonly checkedAtIso: string
  }

  export interface VaultSecretFetchBalanceResult {
    readonly ok: boolean
    readonly providerId: ModelGatewayProviderId
    readonly balance: ProviderBalanceSnapshot
    readonly lastBalance?: ProviderBalanceSnapshot
    readonly record?: PublicSecretVaultRecord | null
    readonly messageZh: string
    readonly checkedAtIso: string
  }

  export interface VaultBalanceUpdatedEvent {
    readonly providerId: ModelGatewayProviderId
    readonly balance: ProviderBalanceSnapshot
    readonly record?: PublicSecretVaultRecord | null
  }

  export interface UniversalProviderBudgetSnapshot {
    readonly runCostCapUsd: number
    readonly projectCostCapUsd: number
    readonly projectSpentUsd: number
    readonly remainingProjectUsd: number
    readonly effectivePerCallCapUsd: number
    readonly localOnlyMode: boolean
  }

  export interface ProviderModelDescriptor {
    readonly providerId: string
    readonly modelId: string
    readonly displayName: string
    readonly modality: UniversalAssetModality
    readonly category?: string
    readonly description: string
    readonly unitPriceUsd: number | null
    readonly pricingUnit: string | null
    readonly source: ProviderModelSource
    readonly fitsRemainingBudget?: boolean | null
  }

  export interface ProviderModelSchemaResult {
    readonly providerId: string
    readonly modelId: string
    readonly inputJsonSchema: Record<string, unknown>
    readonly outputJsonSchema?: Record<string, unknown>
    readonly requiredFields: string[]
    readonly localFileFields: string[]
    readonly unitPriceUsd: number | null
    readonly pricingUnit: string | null
    readonly pricingUnknown: boolean
    readonly fitsRemainingBudget?: boolean | null
    readonly budgetSnapshot?: UniversalProviderBudgetSnapshot
  }

  export interface UniversalProviderSearchQuery {
    readonly providerId?: string
    readonly q?: string
    readonly modality?: UniversalAssetModality
    readonly category?: string
    readonly limit?: number
    readonly cursor?: string
    readonly durationSeconds?: number
  }

  export interface UniversalProviderSearchResult {
    readonly models: readonly ProviderModelDescriptor[]
    readonly nextCursor: string | null
    readonly hasMore: boolean
    readonly source: ProviderModelSource
    readonly notice?: string
    readonly budgetSnapshot?: UniversalProviderBudgetSnapshot
  }

  export type AssetReferenceKind =
    | 'character'
    | 'product_sku'
    | 'scene'
    | 'brand_palette'
    | 'lut_preset'
    | '3d_model'
    | '3d'
    | 'audio'

  export type FramingAnchor = 'close_up' | 'medium' | 'wide' | 'product_hero'

  export interface AssetReference {
    readonly id: string
    readonly kind: AssetReferenceKind
    readonly name: string
    readonly description: string
    readonly canonicalTraitTokens: readonly string[]
    readonly referenceUris: readonly string[]
    readonly contentSha256?: string
    readonly brandHexColors?: readonly string[]
    readonly lutId?: string
    readonly seedAnchor?: number
    readonly framingAnchor?: FramingAnchor
    readonly metadata?: Readonly<Record<string, unknown>>
  }

  export interface RegisterAsAssetInput {
    readonly assetId?: string
    readonly kind: AssetReferenceKind
    readonly name: string
    readonly description?: string
    readonly canonicalTraitTokens?: readonly string[]
    readonly seedAnchor?: number
    readonly framingAnchor?: FramingAnchor
    readonly replaceExisting?: boolean
  }

  export interface ResolvedLocalAssetForInjection {
    readonly assetId: string
    readonly kind: AssetReferenceKind
    readonly localPath: string
    readonly mimeType: string
    readonly contentSha256?: string
  }

  export interface AssetInjectionSummary {
    readonly assetIds: readonly string[]
    readonly injectedFields: readonly {
      readonly field: string
      readonly assetId: string
      readonly uri: string
    }[]
  }

  export interface PlaceOnTrackInput {
    readonly enabled?: boolean
    readonly targetTrack?: string
    readonly startSec?: number
    readonly title?: string
    readonly replaceTrack?: boolean
  }

  export interface UniversalProviderInvokeRequest {
    readonly providerId?: string
    readonly modelId: string
    readonly input: Readonly<Record<string, unknown>>
    readonly outputDir?: string
    readonly projectId?: string
    readonly approvalToken?: string
    readonly maxBudgetCeilingUsd?: number
    readonly dryRunQuoteOnly?: boolean
    readonly requirePerCallApproval?: boolean
    readonly permissionMode?: string
    readonly assetIds?: readonly string[]
    readonly registerAsAsset?: RegisterAsAssetInput
    readonly placeOnTrack?: PlaceOnTrackInput
  }

  export type ProviderAssetKind = 'image' | 'video' | '3d_glb' | 'audio'

  export interface ProviderInvokeOutputAsset {
    readonly kind: ProviderAssetKind
    readonly localPath: string
    readonly mimeType: string
    readonly sizeBytes: number
    readonly sha256: string
    readonly sourceUrl?: string
  }

  export interface SchemaValidationIssue {
    readonly path: string
    readonly message: string
    readonly hint: string
  }

  export interface UniversalApprovalRequest {
    readonly providerId: string
    readonly modelId: string
    readonly modality: UniversalAssetModality
    readonly projectId: string
    readonly inputSha256: string
    readonly unitPriceUsd: number | null
    readonly pricingUnit: string | null
    readonly pricingUnknown: boolean
    readonly estimatedCostUsd: number | null
    readonly recommendedCeilingUsd: number
    readonly reasonCode: 'PRICING_UNKNOWN_CONFIRMATION' | 'EXTERNAL_PAID_CONFIRMATION'
    readonly questionZh: string
    readonly contextSummaryZh: string
  }

  export type ProviderInvokeResult =
    | {
        readonly ok: true
        readonly statusCode: 200
        readonly dryRunQuoteOnly?: false
        readonly providerId: string
        readonly modelId: string
        readonly cacheHit: boolean
        readonly assets: readonly ProviderInvokeOutputAsset[]
        readonly primaryAsset: ProviderInvokeOutputAsset
        readonly estimatedCostUsd: number
        readonly actualCostUsd: number
        readonly requestId?: string
        readonly outputPayload?: Readonly<Record<string, unknown>>
        readonly registeredAsset?: AssetReference
        readonly assetInjection?: AssetInjectionSummary
        readonly placedClipId?: string
        readonly placedTrackId?: string
      }
    | {
        readonly ok: true
        readonly statusCode: 200
        readonly dryRunQuoteOnly: true
        readonly providerId: string
        readonly modelId: string
        readonly estimatedCostUsd: number | null
        readonly pricingUnknown: boolean
        readonly unitPriceUsd: number | null
        readonly pricingUnit: string | null
        readonly recommendedCeilingUsd: number
        readonly budgetRemainingUsd: number
        readonly cacheHit: boolean
      }
    | {
        readonly ok: false
        readonly statusCode: 400
        readonly code: 'SCHEMA_VALIDATION_FAILED'
        readonly issues: readonly SchemaValidationIssue[]
        readonly hintZh: string
        readonly messageZh: string
      }
    | {
        readonly ok: false
        readonly statusCode: 402
        readonly code: 'BUDGET_CAP_EXCEEDED'
        readonly messageZh: string
        readonly estimatedCostUsd?: number | null
        readonly budgetRemainingUsd: number
      }
    | {
        readonly ok: false
        readonly statusCode: 402
        readonly code: 'NEEDS_APPROVAL'
        readonly messageZh: string
        readonly approvalRequest: UniversalApprovalRequest
        readonly needsMeCard: Record<string, unknown>
      }
    | {
        readonly ok: false
        readonly statusCode: 400 | 403 | 404 | 422 | 500 | 502
        readonly code: string
        readonly messageZh: string
        readonly missingAssetIds?: readonly string[]
        readonly hintZh?: string
      }

  export interface CollaborationAttachment {
    attachmentId: string
    kind: 'image' | 'video' | 'audio' | 'project' | 'file'
    filePath: string
    displayName: string
    mimeType?: string
    sizeBytes?: number
  }

  export interface CollaborationIntermediateMedia {
    mediaId: string
    kind: 'image' | 'video' | 'audio' | 'file'
    sourceUriOrPath: string
    playbackUrl?: string
    displayName: string
    mimeType?: string
    caption?: string
    sizeBytes?: number
    authorized: boolean
    createdAtIso?: string
  }

  export interface HarnessNeedMeOption {
    optionId: string
    label: string
    detail?: string
    recommended?: boolean
  }

  export interface HarnessNeedMeSnapshot {
    snapshotId?: string
    source:
      | 'orca_bot_item'
      | 'orca_gate'
      | 'orca_permission'
      | 'orca_waiting_reply'
      | 'local_mcp'
    itemId?: string
    version?: number
    gateId?: string
    dispatchId?: string
    approvalId?: string
    sessionId?: string
    environmentId?: string
    botId?: string
    botName?: string
    title?: string
    question: string
    context?: string
    options?: HarnessNeedMeOption[]
    multiSelect?: boolean
    status: 'pending' | 'resolved'
    selectedSummary?: string
    resolvedAtIso?: string
  }

  export interface LiveMcpIntermediateEvent {
    readonly eventId: string
    readonly projectPath?: string
    readonly projectId?: string
    readonly turnTag?: string
    readonly botId?: string
    readonly displayName?: string
    readonly toolName: string
    readonly phase: 'start' | 'progress' | 'media' | 'complete'
    readonly argsHint?: string
    readonly summary?: string
    readonly mediaPath?: string
    readonly mediaKind?: 'image' | 'video' | 'audio' | 'file'
    readonly caption?: string
    readonly timestampIso: string
  }

  export interface ResolveChatIntermediateMediaInput {
    readonly mediaPathOrUri: string
    readonly displayName?: string
    readonly caption?: string
    readonly kind?: 'image' | 'video' | 'audio' | 'file'
    readonly projectFilePath?: string | null
  }

  export interface ResolveChatIntermediateMediaResult {
    readonly ok: boolean
    readonly authorized: boolean
    readonly requiresConfirmation?: boolean
    readonly sourceUriOrPath: string
    readonly playbackUrl?: string
    readonly displayName: string
    readonly kind: 'image' | 'video' | 'audio' | 'file'
    readonly mimeType?: string
    readonly sizeBytes?: number
    readonly error?: string
  }

  export interface PollNativeNeedsMeInput {
    readonly environmentId?: string
    readonly botIds?: readonly string[]
    readonly includeOrchestration?: boolean
  }

  export interface PollNativeNeedsMeResult {
    readonly ok: boolean
    readonly items: readonly HarnessNeedMeSnapshot[]
    readonly error?: string
  }

  export interface ResolveOrcaBotItemNeedsYouInput {
    readonly environmentId?: string
    readonly itemId: string
    readonly expectedVersion: number
    readonly comment: string
    readonly selectedOptions?: readonly string[]
  }

  export interface ResolveOrcaBotItemNeedsYouResult {
    readonly ok: boolean
    readonly itemId: string
    readonly newStatus?: string
    readonly selectedSummary?: string
    readonly resolvedAtIso?: string
    readonly versionConflict?: boolean
    readonly refreshedItem?: HarnessNeedMeSnapshot
    readonly messageZh: string
    readonly error?: string
  }

  export type MediaPlaybackResolveCause =
    | 'missing_file'
    | 'unauthorized'
    | 'transcoding'
    | 'decode_failed'
    | 'expired'
    | 'unknown'

  export interface MediaPlaybackUrlUpdatedEvent {
    readonly originalUri: string
    readonly playbackUrl: string | null
    readonly reason: 'inode_rotated' | 'project_reloaded' | 'proxy_ready' | 'revoked' | 'refreshed'
    readonly cause?: MediaPlaybackResolveCause
    readonly projectScope?: string
  }

  export interface PreviewProxyStatusEvent {
    readonly originalUri: string
    readonly status: 'pending' | 'ready' | 'failed' | 'native'
    readonly proxyUrl?: string
    readonly hasAlpha?: boolean
    readonly projectScope?: string
  }

  export interface ProjectResourceItem {
    readonly id: string
    readonly filePath: string
    readonly uri: string
    readonly name: string
    readonly mediaKind: ProjectResourceMediaKind
    readonly mimeType?: string
    readonly category: ProjectResourceCategory
    readonly isRenderOutput: boolean
    readonly isReferenceAsset: boolean
    readonly canReveal: boolean
    readonly assetReferenceId?: string
    readonly assetReferenceKind?: string
    readonly brandHexColors?: readonly string[]
    readonly sourceTag: ProjectResourceSourceTag
    readonly playbackUrl: string | null
    readonly sizeBytes?: number
    readonly modifiedAtMs: number
    readonly durationSec?: number
    readonly width?: number
    readonly height?: number
    readonly usedInTimelineIds: readonly string[]
    readonly usedInTimelineNames: readonly string[]
  }

  export type ProjectResourceMediaKind = 'video' | 'image' | 'audio' | '3d' | 'motion' | 'other'
  export type ProjectResourceCategory = 'video' | 'image' | 'audio' | '3d_motion' | 'render' | 'reference'
  export type ProjectResourceSourceTag =
    | 'ai_generated'
    | 'blender'
    | 'hyperframes'
    | 'voiceover'
    | 'local_import'
    | 'render_export'
    | 'reference_asset'

  export interface ListProjectResourcesResult {
    readonly projectId: string
    readonly projectPath: string | null
    readonly indexedAtMs: number
    readonly truncated: boolean
    readonly items: readonly ProjectResourceItem[]
  }

  export interface RevealProjectResourceResult {
    readonly ok: boolean
    readonly code?: string
    readonly message?: string
  }

  export interface ProjectVisualBible {
    locked?: boolean
    palette?: string[]
    lightingAndLens?: string
    filmGrainAndLut?: string
    typographyRule?: string
    referenceAssetIds?: string[]
    antiPlasticNotes?: string
    updatedAtIso?: string
  }

  export const ProjectVisualBibleSchema: {
    parse(input: unknown): ProjectVisualBible
    safeParse(input: unknown): { success: true; data: ProjectVisualBible } | { success: false; error: unknown }
  }

  export interface MediaPlaybackResolveDetail {
    readonly uri: string
    readonly playbackUrl: string | null
    readonly cause?: MediaPlaybackResolveCause
    readonly message?: string
  }

  export interface HarnessActivityStep {
    stepId: string
    kind: 'tool' | 'assistant_note' | 'status' | 'thinking' | 'media' | 'need_me'
    label: string
    toolName?: string
    state?: 'running' | 'completed' | 'failed' | 'info' | 'interrupted'
    detail?: string
    argsPreview?: string
    outputPreview?: string
    durationMs?: number
    mediaItems?: CollaborationIntermediateMedia[]
    needMeSnapshot?: HarnessNeedMeSnapshot
    timestampIso?: string
  }

  export interface HarnessTurnTrace {
    turnId: string
    state: 'queued' | 'thinking' | 'working' | 'waiting' | 'blocked' | 'done' | 'interrupted'
    thinkingSummary?: string
    toolCalls: Array<{
      callId: string
      toolName: string
      argsPreview: string
      durationMs: number
      status: 'running' | 'succeeded' | 'failed' | 'interrupted'
      outputSummary: string
    }>
    workerLinks?: Array<{
      workerId: string
      labelZh: string
      status: 'running' | 'done' | 'blocked'
      targetAnchor?: string
    }>
    artifactLinks?: Array<{
      artifactId: string
      kind: 'video_mp4' | 'pr_diff' | 'project_ovs' | 'image_frame'
      labelZh: string
      uriOrPath: string
    }>
    orcaChatId?: string
    orcaChatTitle?: string
    orcaChatEnvironment?: string
    activitySteps?: HarnessActivityStep[]
    intermediateMedia?: CollaborationIntermediateMedia[]
    needMeSnapshots?: HarnessNeedMeSnapshot[]
    startedAtMs?: number
    completedAtMs?: number
    agentStatusDetail?: string
    actionExecution?: {
      batchKey: string
      appliedCount: number
      skippedCount: number
      proposalCount: number
      summaryZh: string
      status: 'applied' | 'proposed' | 'undone' | 'skipped'
      warnings?: string[]
      pendingActions?: Array<{ type: string; [key: string]: unknown }>
      pendingMediaAuthorizations?: Array<{
        requestId: string
        filePath: string
        fileName: string
        parentDir: string
        sizeBytes: number
        mediaKind: 'video' | 'audio' | 'image'
        targetTrack?: string
        startFrame?: number
        startSec?: number
        title?: string
        replaceTrack?: boolean
      }>
    }
  }

  export interface CollaborationRoomMessage {
    messageId: string
    roomMessageId?: string
    senderType: 'user' | 'bot' | 'system'
    senderId: string
    senderName: string
    content: string
    attachments?: CollaborationAttachment[]
    slashCommand?: string
    mentions: string[]
    routedToBotIds: string[]
    sourceCarrier: StudioCarrierMode
    orcaChatId?: string
    readOnlySideChat?: boolean
    turnTrace?: HarnessTurnTrace
    linkedProposalId?: string
    linkedDecisionId?: string
    createdAtIso: string
  }

  export interface CollaborationRoomState {
    roomMode: 'orca_linked_group' | 'local_builtin_studio'
    defaultResponderBotId: string | null
    linkedBotIds: string[]
    messages: CollaborationRoomMessage[]
    executedActionBatchKeys?: string[]
  }

  export const CollaborationRoomStateSchema: {
    safeParse(input: unknown):
      | { success: true; data: CollaborationRoomState }
      | { success: false; error: unknown }
  }

  export interface PluginSidebarProposalItem {
    proposalId: string
    titleZh: string
    authorBotName: string
    status: 'pending' | 'applied' | 'rejected' | 'rolled_back'
    createdAtIso: string
  }

  export interface PluginSidebarCockpitState {
    activeProjectPath: string | null
    editorOpen: boolean
    mcpServerStatus: 'running' | 'stopped' | 'error' | 'unknown'
    linkedGroupLabel: string | null
    defaultResponderBotId: string | null
    discoveredBots: StudioBotCapabilityRecord[]
    defaultPermissionMode: ExecutionPermissionMode
    defaultCostCapUsd: number
    recentProposals: PluginSidebarProposalItem[]
  }

  export interface BudgetGuardConfig {
    runCostCapUsd: number
    projectCostCapUsd: number
    cycleCostCapUsd: number
    cyclePeriod: 'daily' | 'weekly' | 'monthly'
    maxRetriesPerStep: number
    autoFallbackToAskOnCap: true
    requirePerCallApproval?: boolean
  }

  export interface ModelPoolSelectionConfig {
    localMotionGraphicAlwaysOn: true
    preferMotionGraphicForGraphics: boolean
    allowAllProviderModels?: boolean
    pinnedFavoriteModelIds?: string[]
    blockedModelIds?: string[]
    enabledModelIds: string[]
    defaultDispatchMode: 'single' | 'multi_model'
    maxConcurrentCompareModels: number
    customFalEndpoints: Array<{ modelId: string; [key: string]: unknown }>
  }

  export interface AgentModelRoutingDecision {
    shotId: string
    shotSemanticClass: string
    chosenChannel: 'local_motion_graphic_ae' | 'fal_single' | 'fal_multi_model_compare'
    selectedModelIds: string[]
    estimatedCostUsd: number
    rationaleZh: string
  }

  export interface PendingTimelineEditProposal {
    proposalId: string
    expectedRevision: number
    botId: string
    role: BotRoleId
    mode: 'propose_only'
    targetAnchor: BotTargetAnchor
    actionBubbleZh: string
    operations: Array<Record<string, unknown>>
    requiresNeedsMe: boolean
    needsMeDecisionId?: string
    appliedToMainTrack: boolean
    selfQc: {
      valid: boolean
      gapCount: number
      overlapCount: number
      outOfBoundsCount: number
    }
    createdAtIso: string
  }

  export type GitHubBindingStatus =
    | 'not_connected'
    | 'auth_required'
    | 'bound_clean'
    | 'dirty_changes'
    | 'syncing'
    | 'error'

  export interface GitHubBindingState {
    status: GitHubBindingStatus
    repoFullName?: string
    branch?: string
    lastCommitSha?: string
    lastCommitSummary?: string
    pendingChangeSummary?: string[]
    openPrUrl?: string
    authGuidanceText?: string
    managedByBot: boolean
    lastSyncedAtIso?: string
    aheadCount?: number
    behindCount?: number
    diverged?: boolean
    remoteHeadSha?: string
  }

  export type GitHubBotActionKind =
    | 'connect_repo'
    | 'init_backup'
    | 'commit_version'
    | 'create_variant_branch'
    | 'open_review_pr'
    | 'pull_remote'
    | 'sync_smart'

  export interface GitHubBotActionRequestInput {
    action: GitHubBotActionKind
    projectFilePath: string
    repoFullName?: string
    visibility?: 'private' | 'public'
    branchName?: string
    commitMessage?: string
    prTitle?: string
    prBody?: string
    includeExports?: boolean
    conflictPreference?: 'prefer_local' | 'prefer_remote'
    keepConflictCopyTimeline?: boolean
  }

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

  export interface LocalFfmpegExportProgress {
    readonly jobId: string
    readonly percent: number
  }

  export type LocalFfmpegExportResult =
    | {
        readonly ok: false
        readonly code: string
        readonly message: string
        readonly unboundClipIds?: readonly string[]
        readonly unboundClipNames?: readonly string[]
        readonly audioSilent?: boolean
        readonly audioMeanVolumeDb?: number
        readonly audioMaxVolumeDb?: number
      }
    | {
        readonly ok: true
        readonly outputPath: string
        readonly fileSizeBytes: number
        readonly durationSeconds: number
        readonly width: number
        readonly height: number
        readonly elapsedMs: number
        readonly hasAudio: boolean
        readonly audioSilent?: boolean
        readonly audioMeanVolumeDb?: number
        readonly audioMaxVolumeDb?: number
        readonly audioWarning?: string
      }

  export interface ProjectFileSyncEvent {
    readonly liveSession?: boolean
    readonly filePath: string
    readonly project?: CoreProjectDocument
    readonly error?: string
    readonly retriesExhausted?: boolean
  }

  export interface ApplyBotPatchHostResult {
    readonly ok: boolean
    readonly committed: boolean
    readonly code?: string
    readonly message?: string
    readonly currentRevision?: number
    readonly project?: CoreProjectDocument
  }

  export interface GitHubActionHostResult {
    readonly ok: boolean
    readonly binding: GitHubBindingState
    readonly commitSha?: string
    readonly prUrl?: string
    readonly repoUrl?: string
    readonly createdRepo?: boolean
    readonly errorCode?: string
    readonly message?: string
    readonly mergedProject?: CoreProjectDocument
    readonly smartMergeSummary?: string
  }

  export interface WorkbenchSystemDiagnostics {
    readonly platform: string
    readonly arch: string
    readonly ffmpegAvailable: boolean
    readonly localTtsAvailable: boolean
    readonly externalMcpsCount: number
    readonly boundProjectPath: string | null
  }

  export interface BindProjectFileResult {
    readonly ok: boolean
    readonly filePath: string | null
    readonly cancelled?: boolean
    readonly error?: string
  }

  export interface OpenProjectFileResult {
    readonly filePath: string
    readonly project: CoreProjectDocument
  }

  export interface GitHubAccountRepoSummary {
    readonly nameWithOwner: string
    readonly isPrivate: boolean
    readonly updatedAt?: string
    readonly url?: string
    readonly description?: string
  }

  export interface GitHubAccountContextResult {
    readonly ok: boolean
    readonly status: 'authenticated' | 'auth_required' | 'unavailable' | 'offline'
    readonly login?: string
    readonly orgs: readonly string[]
    readonly repos: readonly GitHubAccountRepoSummary[]
    readonly messageZh?: string
  }

  export interface GitVersionCommitSummary {
    readonly sha: string
    readonly shortSha: string
    readonly committedAtIso: string
    readonly authorName: string
    readonly subject: string
    readonly isHead: boolean
    readonly isAutoCheckpoint: boolean
    readonly isRollback: boolean
  }

  export interface GitVersionHistoryResult {
    readonly ok: boolean
    readonly isGitRepo: boolean
    readonly branch?: string
    readonly headSha?: string
    readonly commits: readonly GitVersionCommitSummary[]
    readonly messageZh?: string
  }

  export interface GitRollbackResult {
    readonly ok: boolean
    readonly code?: string
    readonly message: string
    readonly commitSha?: string
    readonly rolledBackToSha?: string
    readonly restoredProject?: CoreProjectDocument
    readonly binding?: GitHubBindingState
  }

  export interface CreateGitCheckpointResult {
    readonly ok: boolean
    readonly skipped?: boolean
    readonly noChanges?: boolean
    readonly commitSha?: string
    readonly code?: string
    readonly message: string
    readonly binding?: GitHubBindingState
  }

  export interface LocalProjectSummary {
    readonly filePath: string
    readonly name: string
    readonly updatedAtIso: string
    readonly timelineCount: number
  }

  export interface OpenKnownProjectResult {
    readonly filePath: string
    readonly project: CoreProjectDocument
  }

  type FalModelModality = 'image' | 'video' | 'audio' | '3d'
  type FalModelCategory =
    | 'text-to-video' | 'image-to-video' | 'video-to-video' | 'text-to-image'
    | 'image-to-image' | 'text-to-audio' | 'text-to-speech' | 'audio-to-audio'
    | 'speech-to-text' | 'image-to-3d' | 'vision' | 'llm'
  type FalModelSearchSource = 'fal_platform_api' | 'offline_preset_catalog'

  interface FalModelSearchQuery {
    q?: string
    modality?: FalModelModality
    category?: FalModelCategory
    limit?: number
    cursor?: string
    includePricing?: boolean
  }

  interface FalModelSearchResult {
    models: {
      endpointId: string
      displayName: string
      category: FalModelCategory
      modality: FalModelModality
      description: string
      status: string
      tags: string[]
      thumbnailUrl?: string
      modelUrl?: string
      licenseType?: string
      kind?: string
      unitPriceUsd?: number
      pricingUnit?: string
      source: FalModelSearchSource
    }[]
    nextCursor: string | null
    hasMore: boolean
    source: FalModelSearchSource
    pricingAvailable: boolean
    notice?: string
  }

  export function searchOfflineFalModels(query: FalModelSearchQuery): FalModelSearchResult

  export interface VirtualGroupActiveMember {
    readonly botId: string
    readonly displayName: string
    readonly displayNameZh?: string
    readonly alias?: string
    readonly mentionHandle?: string
    readonly role?: string
    readonly paused?: boolean
    readonly isDefaultLead?: boolean
  }

  export interface VirtualGroupActiveRelay {
    readonly memberId: string
    readonly memberName: string
    readonly hopIndex: number
    readonly turnTag?: string
  }

  export interface VirtualGroupRelayStatus {
    readonly projectId: string
    readonly activeChainId: string | null
    readonly hopCount: number
    readonly maxHops: number
    readonly queuedTargets: readonly string[]
    readonly activeRelays: readonly VirtualGroupActiveRelay[]
    readonly cancelled: boolean
    readonly stoppedReason?: string
    readonly updatedAtIso: string
  }

  export interface VirtualGroupRoomEntry {
    readonly seq: number
    readonly entryId: string
    readonly source: 'user' | 'virtual_group' | 'side_chat' | 'group_member_mirror'
    readonly senderId: string
    readonly senderName: string
    readonly role: 'user' | 'assistant' | 'bot' | 'system'
    readonly content: string
    readonly createdAtIso: string
    readonly rootUserMessageId?: string
    readonly hopIndex?: number
    readonly fingerprint: string
    readonly roomMessageId?: string
    readonly orcaChatId?: string
  }

  export interface VirtualGroupRoomTimeline {
    readonly schemaVersion: 1
    readonly projectId: string
    readonly nextSeq: number
    readonly entries: readonly VirtualGroupRoomEntry[]
    readonly memberCursors: Readonly<Record<string, number>>
    readonly updatedAtIso?: string
  }

  export interface VirtualGroupDispatchHostInput {
    readonly projectId: string
    readonly environmentId?: string
    readonly userMessageContent: string
    readonly userMessageId?: string
    readonly activeMembers: readonly VirtualGroupActiveMember[]
    readonly defaultResponderBotId?: string | null
    readonly mentionOnlyMode?: boolean
    readonly explicitMentions?: readonly string[]
    readonly agentId?: string
    readonly modelId?: string
    readonly effort?: 'low' | 'medium' | 'high' | 'xhigh'
  }

  export interface VirtualGroupDispatchHostResult {
    readonly ok: boolean
    readonly code?: string
    readonly messageZh: string
    readonly rootUserMessageId?: string
    readonly dispatchedMembers: readonly string[]
    readonly timeline: VirtualGroupRoomTimeline
    readonly relayStatus: VirtualGroupRelayStatus
  }

  export interface VirtualGroupStopRelayHostResult {
    readonly ok: boolean
    readonly projectId: string
    readonly cancelledChainIds: readonly string[]
    readonly droppedQueuedHops: number
    readonly cancelledActiveRelays?: number
    readonly relayStatus: VirtualGroupRelayStatus
  }

  export interface VirtualGroupStateHostResult {
    readonly timeline: VirtualGroupRoomTimeline
    readonly relayStatus: VirtualGroupRelayStatus
  }

  export interface PreviewProxyReadyEvent {
    readonly originalUri: string
    readonly proxyUrl: string
    readonly hasAlpha: boolean
    readonly projectScope?: string
  }

  export interface EnsureBotVideoStudioMcpInput {
    readonly botId: string
    readonly environmentId?: string
  }

  export interface EnsureBotVideoStudioMcpResult {
    readonly ok: boolean
    readonly botId: string
    readonly environmentId: string
    readonly status: 'installed' | 'already_installed' | 'failed'
    readonly hasVideoStudioMcp: boolean
    readonly repaired: boolean
    readonly command?: string
    readonly errorCode?: string
    readonly error?: string
    readonly messageZh: string
  }

  export interface BotMcpInstallStatus {
    readonly botId: string
    readonly displayName?: string
    readonly environmentId?: string
    readonly status: 'installed' | 'already_installed' | 'failed'
    readonly hasVideoStudioMcp: boolean
    readonly repaired?: boolean
    readonly reason?: string
  }

  export interface TeamProvisioningResult {
    readonly ok?: boolean
    readonly mode?: 'bot_chat_handoff' | 'native_host_card'
    readonly cardPoppedInOrca?: boolean
    readonly botPromptText?: string
    readonly targetHintZh?: string
    readonly offerCommands?: readonly string[]
    readonly modeUsed: 'native_host_cli' | 'safe_bridge_guided'
    readonly groupName: string
    readonly linkedBotIds: readonly string[]
    readonly defaultResponderBotId: string | null
    readonly memberStatuses: readonly Record<string, unknown>[]
    readonly guidedGroupSetupPayload?: Record<string, unknown>
    readonly messageZh?: string
    readonly autoInstalledMcpBotIds?: readonly string[]
    readonly mcpInstallStatuses?: readonly BotMcpInstallStatus[]
  }

  export interface TeamMemberLiveStatus {
    readonly botId: string
    readonly state: 'working' | 'waiting' | 'idle' | 'ready' | 'offline'
    readonly activeSummary?: string
    readonly activeChatId?: string
    readonly activeChatIds?: readonly string[]
    readonly lastActivityAtIso?: string
    readonly activeSessionCount?: number
  }

  export interface TeamLiveStatusResult {
    readonly members: readonly TeamMemberLiveStatus[]
    readonly stale?: boolean
    readonly partial?: boolean
  }

  export interface WorkbenchUiHostAdapter {
    readonly hostKind: WorkbenchHostKind
    setPermissionMode?: (mode: ExecutionPermissionMode) => Promise<unknown> | void
    searchFalModels?: (query: FalModelSearchQuery) => Promise<FalModelSearchResult>
    resolveMediaPlaybackUrl?: (filePath: string) => Promise<string>
    resolveMediaPlaybackUrlsBatch?: (filePaths: readonly string[]) => Promise<Readonly<Record<string, string>>>
    onPreviewProxyReady?: (listener: (event: PreviewProxyReadyEvent) => void) => () => void
    onPreviewProxyStatus?: (listener: (event: PreviewProxyStatusEvent) => void) => () => void
    onMediaPlaybackUrlUpdated?: (listener: (event: MediaPlaybackUrlUpdatedEvent) => void) => () => void
    resolveMediaPlaybackUrlDetail?: (
      filePath: string,
      options?: { readonly forceRefresh?: boolean }
    ) => Promise<MediaPlaybackResolveDetail>
    runLocalFfmpegExport?: (request: Record<string, unknown>) => Promise<LocalFfmpegExportResult>
    cancelLocalFfmpegExport?: (jobId: string) => Promise<boolean>
    onLocalFfmpegExportProgress?: (listener: (progress: LocalFfmpegExportProgress) => void) => () => void
    revealExportedFile?: (filePath: string) => Promise<void>
    ensureBotVideoStudioMcp?: (input: EnsureBotVideoStudioMcpInput) => Promise<EnsureBotVideoStudioMcpResult>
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
    probeOrcaHost?: () => Promise<OrcaHostProbeResult>
    probeManimConnector?: () => Promise<import('../manim-probe.mjs').ManimConnectorProbeResult>
    openOrcaApp?: () => Promise<{ readonly ok: boolean; readonly error?: string }>
    openProjectFile?: () => Promise<OpenProjectFileResult | null>
    importProjectAsTimelineDialog?: () => Promise<OpenProjectFileResult | null>
    listLocalProjects?: () => Promise<readonly LocalProjectSummary[]>
    openLocalProjectByPath?: (filePath: string) => Promise<OpenKnownProjectResult | null>
    listGitHubAccountRepos?: () => Promise<GitHubAccountContextResult>
    openExternalGitHubUrl?: (url: string) => Promise<boolean>
    listGitVersionHistory?: (input: { readonly projectFilePath: string; readonly limit?: number }) => Promise<GitVersionHistoryResult>
    rollbackGitVersion?: (input: { readonly projectFilePath: string; readonly targetSha: string; readonly reason?: string }) => Promise<GitRollbackResult>
    createGitCheckpoint?: (input: { readonly projectFilePath: string; readonly message?: string; readonly localOnly?: boolean }) => Promise<CreateGitCheckpointResult>
    saveProjectFile?: (
      project: CoreProjectDocument,
      existingPath?: string | null,
      saveAs?: boolean
    ) => Promise<BindProjectFileResult>
    bindAndWatchProjectFile?: (
      project: CoreProjectDocument,
      existingPath?: string | null
    ) => Promise<BindProjectFileResult>
    subscribeProjectFileChanges?: (
      listener: (event: ProjectFileSyncEvent) => void
    ) => () => void
    applyBotPatch?: (rawRequest: unknown) => Promise<ApplyBotPatchHostResult>
    inspectGitHubBinding?: (
      projectFilePath: string,
      options?: { readonly fetchRemote?: boolean }
    ) => Promise<GitHubBindingState>
    runGitHubAction?: (request: GitHubBotActionRequestInput) => Promise<GitHubActionHostResult>
    getSystemDiagnostics?: () => Promise<WorkbenchSystemDiagnostics>
    copyToClipboard?: (text: string) => Promise<boolean>
    syncNeedsMeDecision?: (card: NeedsMeDecisionCard) => Promise<void> | void
    listVaultSecrets?: () => Promise<VaultSecretsListResult>
    upsertVaultSecret?: (input: VaultSecretUpsertInput) => Promise<VaultSecretUpsertResult>
    deleteVaultSecret?: (providerId: ModelGatewayProviderId) => Promise<VaultSecretDeleteResult>
    verifyVaultSecret?: (
      providerId: ModelGatewayProviderId,
      probeEndpointId?: string
    ) => Promise<VaultSecretVerifyResult>
    fetchVaultProviderBalance?: (
      providerId: ModelGatewayProviderId
    ) => Promise<VaultSecretFetchBalanceResult>
    onVaultBalanceUpdated?: (
      listener: (event: VaultBalanceUpdatedEvent) => void
    ) => () => void
    selectShotModel?: (input: Record<string, unknown>) => Promise<AgentModelRoutingDecision>
    verifyUniversalProvider?: (input?: { readonly providerId?: string }) => Promise<ProviderAuthVerifyResult>
    searchUniversalProviderModels?: (query?: UniversalProviderSearchQuery) => Promise<UniversalProviderSearchResult>
    getUniversalProviderModelSchema?: (input: {
      readonly providerId?: string
      readonly modelId: string
    }) => Promise<ProviderModelSchemaResult>
    invokeUniversalProviderModel?: (input: {
      readonly providerId?: string
      readonly modelId: string
      readonly input: Readonly<Record<string, unknown>>
      readonly outputDir?: string
      readonly projectId?: string
      readonly approvalToken?: string
      readonly maxBudgetCeilingUsd?: number
      readonly dryRunQuoteOnly?: boolean
      readonly requirePerCallApproval?: boolean
      readonly permissionMode?: string
      readonly assetIds?: readonly string[]
      readonly registerAsAsset?: RegisterAsAssetInput
      readonly placeOnTrack?: PlaceOnTrackInput
    }) => Promise<ProviderInvokeResult>
    approveUniversalProviderBudget?: (input: {
      readonly providerId: string
      readonly modelId: string
      readonly projectId: string
      readonly input?: Readonly<Record<string, unknown>>
      readonly inputSha256?: string
      readonly maxBudgetCeilingUsd: number
      readonly decisionId?: string
    }) => Promise<
      | {
          readonly ok: true
          readonly approvalToken: string
          readonly projectId: string
          readonly providerId: string
          readonly modelId: string
          readonly inputSha256: string
          readonly maxBudgetCeilingUsd: number
        }
      | {
          readonly ok: false
          readonly statusCode: 400 | 402 | 403
          readonly code: string
          readonly messageZh: string
        }
    >
    rejectUniversalProviderBudget?: (input: {
      readonly decisionId: string
    }) => Promise<
      | {
          readonly ok: true
          readonly decisionId: string
          readonly status: 'rejected'
        }
      | {
          readonly ok: false
          readonly statusCode: 400 | 403 | 404
          readonly code: string
          readonly messageZh: string
        }
    >
    onProviderNeedsMeCard?: (
      listener: (card: NeedsMeDecisionCard) => void
    ) => () => void
    discoverStudioBots?: (input?: {
      readonly forceRefresh?: boolean
      readonly activeProjectPath?: string | null
    }) => Promise<OrcaHostProbeResultV2>
    authorizeStudioBot?: (input: {
      readonly botId: string
      readonly projectPath?: string | null
      readonly action?: 'bind' | 'unbind'
      readonly attachVideoStudioMcp?: boolean
    }) => Promise<{
      readonly ok: boolean
      readonly botId: string
      readonly action: 'bind' | 'unbind'
      readonly linkedBotIds: readonly string[]
      readonly mcpAttached: boolean
      readonly messageZh: string
    }>
    proposeNewStudioBot?: (input: {
      readonly name: string
      readonly purpose: string
    }) => Promise<{
      readonly ok: boolean
      readonly mode: 'bot_chat_handoff' | 'native_host_card'
      readonly cardPoppedInOrca: boolean
      readonly invokedOfferCli: boolean
      readonly botPromptText: string
      readonly targetHintZh: string
      readonly offerCommands: readonly string[]
      readonly offerCommandPreview: string
      readonly messageZh: string
    }>
    syncActiveSession?: (pointer: ActiveStudioSessionPointer) => Promise<{
      readonly ok: true
      readonly filePath?: string
      readonly writeDurationMs?: number
    }>
    getActiveSession?: () => Promise<ActiveStudioSessionPointer | null>
    syncGroupHistory?: (input: { projectId: string }) => Promise<{
      groupTitle?: string
      bindingSignature?: string
      stale?: boolean
      messages: readonly CollaborationRoomMessage[]
    }>
    getTeamLiveStatus?: (input: { projectId: string }) => Promise<TeamLiveStatusResult>
    pollRoomReplies?: (input: { targets: readonly Record<string, unknown>[] }) => Promise<{
      ok: boolean
      replies: readonly Record<string, unknown>[]
      relayedTargets?: readonly Record<string, unknown>[]
      relayStatus?: VirtualGroupRelayStatus
    }>
    dispatchVirtualGroupTurn?: (
      input: VirtualGroupDispatchHostInput
    ) => Promise<VirtualGroupDispatchHostResult>
    stopTeamCollaboration?: (input: {
      readonly projectId: string
      readonly rootUserMessageId?: string
    }) => Promise<VirtualGroupStopRelayHostResult>
    getVirtualGroupState?: (input: {
      readonly projectId: string
    }) => Promise<VirtualGroupStateHostResult>
    sendRoomMessage?: (input: {
      readonly content: string
      readonly explicitMentions?: readonly string[]
      readonly attachments?: readonly CollaborationAttachment[]
      readonly sourceCarrier?: StudioCarrierMode
      readonly requireOrca?: boolean
      readonly deliveryMode?: 'queue' | 'steer_now'
      readonly environmentId?: string
      readonly preferredSessionId?: string
      readonly preferredSessionBotId?: string
      readonly agentId?: string
      readonly modelId?: string
      readonly effort?: 'low' | 'medium' | 'high' | 'xhigh'
      readonly rotateOnModelChange?: boolean
      readonly retryRequestId?: string
      readonly selectedSkillId?: string
      readonly skillId?: string
    }) => Promise<{
      readonly ok: boolean
      readonly statusCode: 200 | 400 | 409
      readonly code?: string
      readonly messageZh: string
      readonly userMessage?: CollaborationRoomMessage
      readonly replyMessage?: CollaborationRoomMessage
      readonly dispatchedViaOrca?: boolean
    }>
    continueInOrca?: (input?: {
      readonly chatId?: string
      readonly projectPath?: string | null
    }) => Promise<{
      readonly ok: boolean
      readonly installed: boolean
      readonly chatId?: string
      readonly installPluginCommand: string
      readonly messageZh: string
    }>
    renderLottieFrame?: (input: {
      readonly lottieJson: string | Record<string, unknown>
      readonly timeSec: number
      readonly width?: number
      readonly height?: number
      readonly canvas?: HTMLCanvasElement | null
      readonly timeoutMs?: number
    }) => Promise<{
      readonly engine: string
      readonly backend: string
      readonly wasmUrl: string
    }>
    resolveChatIntermediateMedia?: (
      input: ResolveChatIntermediateMediaInput
    ) => Promise<ResolveChatIntermediateMediaResult>
    authorizeChatIntermediateMedia?: (
      input: ResolveChatIntermediateMediaInput
    ) => Promise<ResolveChatIntermediateMediaResult>
    pollNativeNeedsMe?: (input?: PollNativeNeedsMeInput) => Promise<PollNativeNeedsMeResult>
    resolveOrcaBotItemNeedsYou?: (
      input: ResolveOrcaBotItemNeedsYouInput
    ) => Promise<ResolveOrcaBotItemNeedsYouResult>
    onLiveMcpEvent?: (listener: (event: LiveMcpIntermediateEvent) => void) => () => void
    // Item #1411 Akina 2.0 Wave 4 Local Intel IPC hooks ($0.00 local)
    cutDeadAir?: (input: {
      readonly projectPath?: string | null
      readonly timelineId?: string
      readonly clipId?: string
      readonly silenceDb?: number
      readonly minSilenceDurationSec?: number
      readonly padBeforeSec?: number
      readonly padAfterSec?: number
      readonly attachWordCaptions?: boolean
    }) => Promise<{
      readonly ok: boolean
      readonly code?: string
      readonly messageZh?: string
      readonly summaryZh?: string
      readonly removedDeadAirSec?: number
      readonly resultingClipIds?: readonly string[]
      readonly playbackRate?: number
      readonly updatedProject?: CoreProjectDocument
    }>
    patchMotionElement?: (input: {
      readonly projectPath?: string | null
      readonly sourceFilePath?: string
      readonly clipId?: string
      readonly targetId: string
      readonly operation: 'set-text' | 'set-prop' | 'retime' | 'insert' | 'move' | 'remove' | 'set-const'
      readonly payload: Readonly<Record<string, unknown>>
    }) => Promise<{
      readonly ok: boolean
      readonly code?: string
      readonly messageZh?: string
      readonly elapsedMs?: number
      readonly targetId?: string
    }>
    runWave4Doctor?: (input?: {
      readonly projectPath?: string | null
    }) => Promise<{
      readonly ok: boolean
      readonly elapsedMs?: number
      readonly summaryZh?: string
      readonly checks?: Readonly<Record<string, unknown>>
    }>
    // Item #1411 Akina 2.0 Wave 5 Editing Room, Multi-Aspect Reframe & Cut-Locked SFX hooks
    surgicalEditShot?: (input: {
      readonly projectPath?: string | null
      readonly timelineId?: string
      readonly clipId: string
      readonly timestampSec: number
      readonly durationSec?: number
      readonly mode: 'prompt_brush' | 'relight' | 'camera_move' | 'change_angle' | 'clean_plate_bg' | 'swap_subject'
      readonly prompt: string
      readonly maskPath?: string
      readonly sketchImagePath?: string
      readonly regionBox?: { readonly x0: number; readonly y0: number; readonly x1: number; readonly y1: number }
      readonly provider?: 'local_ffmpeg' | 'cloud_provider'
      readonly costEstimateToken?: string
      readonly lightingPreset?: string
      readonly cameraMotionPreset?: string
    }) => Promise<{
      readonly ok: boolean
      readonly code?: string
      readonly messageZh?: string
      readonly summaryZh?: string
      readonly takeId?: string
      readonly outputPath?: string
      readonly takeCount?: number
      readonly updatedProject?: CoreProjectDocument
    }>
    reframeTimeline?: (input?: {
      readonly projectPath?: string | null
      readonly sourceTimelineId?: string
      readonly targetAspectRatios?: readonly ('9:16' | '1:1' | '4:5' | '16:9' | '21:9')[]
      readonly trackingMode?: 'subject_center' | 'rule_of_thirds' | 'safe_pad'
      readonly renderReframedMedia?: boolean
    }) => Promise<{
      readonly ok: boolean
      readonly code?: string
      readonly messageZh?: string
      readonly summaryZh?: string
      readonly createdTimelines?: readonly { readonly timelineId: string; readonly aspectRatio: string }[]
      readonly updatedProject?: CoreProjectDocument
    }>
    scoreTimelineSfx?: (input?: {
      readonly projectPath?: string | null
      readonly timelineId?: string
      readonly includeTransitions?: boolean
      readonly includeHardCuts?: boolean
      readonly includeMotionPeaks?: boolean
      readonly generateBgmBed?: boolean
      readonly duckingDb?: number
      readonly style?: 'cinematic_obsidian' | 'tech_precision' | 'commercial_punch'
    }) => Promise<{
      readonly ok: boolean
      readonly code?: string
      readonly messageZh?: string
      readonly summaryZh?: string
      readonly cuesMounted?: number
      readonly maxOnsetErrorSec?: number
      readonly updatedProject?: CoreProjectDocument
    }>
    // Item #1411 Akina 2.0 Wave 6 Shared Creative Memory, BrandKit DAG, 4K Covers & SSRF URL Import hooks
    manageCreativeMemory?: (input: {
      readonly action: 'list' | 'get' | 'upsert_soul_character' | 'upsert_product_sku' | 'delete' | 'inherit_into_project'
      readonly entityType?: 'soul_character' | 'product_sku' | 'brandkit'
      readonly id?: string
      readonly payload?: Readonly<Record<string, unknown>>
      readonly projectPath?: string | null
      readonly timelineId?: string
    }) => Promise<Readonly<Record<string, unknown>> & { readonly ok: boolean; readonly updatedProject?: CoreProjectDocument }>
    manageBrandkit?: (input: {
      readonly action: 'get_status' | 'init_or_update' | 'approve_slot' | 'generate_svg_logo_candidates' | 'export_brand_assets'
      readonly projectPath?: string | null
      readonly mode?: 'apply-existing' | 'extend-partial' | 'create-identity'
      readonly brandkitId?: string
      readonly paletteHex?: readonly string[]
      readonly typography?: Readonly<Record<string, unknown>>
      readonly logoSvg?: string
      readonly slotName?: string
      readonly persistToSharedMemory?: boolean
    }) => Promise<Readonly<Record<string, unknown>> & { readonly ok: boolean; readonly updatedProject?: CoreProjectDocument }>
    generateCoverVariants?: (input: {
      readonly projectPath?: string | null
      readonly timelineId?: string
      readonly variantCount?: number
      readonly aspectRatios?: readonly ('16:9' | '9:16' | '1:1' | '4:5')[]
      readonly resolution?: '1080p' | '4k'
      readonly titleText: string
      readonly subtitleText?: string
      readonly timestampSec?: number
      readonly brandkitId?: string
      readonly characterIds?: readonly string[]
      readonly safeZoneCheck?: boolean
    }) => Promise<Readonly<Record<string, unknown>> & { readonly ok: boolean; readonly updatedProject?: CoreProjectDocument }>
    importProductUrl?: (input: {
      readonly url: string
      readonly offlineHtmlFixture?: string
      readonly projectPath?: string | null
      readonly persistSku?: boolean
      readonly createTimelines?: boolean
      readonly timelineModes?: readonly ('tv_spot' | 'product_showcase' | 'ugc_review' | 'explainer')[]
    }) => Promise<Readonly<Record<string, unknown>> & { readonly ok: boolean; readonly updatedProject?: CoreProjectDocument }>
    // Item #1411 Akina 2.0 Wave 7 Dual-Brain Pre-Publish Virality & Attention Gate hook
    evaluateViralityAndAttention?: (input: {
      readonly projectPath?: string | null
      readonly timelineId?: string
      readonly targetPlatforms?: readonly ('tiktok' | 'instagram_reels' | 'youtube_shorts' | 'youtube_16_9')[]
      readonly analysisMode?: 'local_zero_cost' | 'cloud_brain_activity'
      readonly hookFloor?: number
      readonly aestheticFloor?: number
      readonly exportHeatmapArtifact?: boolean
      readonly costEstimateToken?: string
      readonly interactionAudit?: {
        readonly misalignedClicks?: number
        readonly acausalTransitions?: number
        readonly sliderDriftPx?: number
        readonly clickCropChecksVerified?: boolean
        readonly evidenceFindings?: readonly string[]
      }
    }) => Promise<Readonly<Record<string, unknown>> & { readonly ok: boolean; readonly updatedProject?: CoreProjectDocument }>
    listProjectResources?: (input?: { readonly projectId?: string }) => Promise<ListProjectResourcesResult>
    revealProjectResource?: (filePath: string) => Promise<RevealProjectResourceResult>
    listMemberSessions?: (input: {
      readonly environmentId: string
      readonly memberId: string
    }) => Promise<import("*/vendor/core-schema.js").MemberSessionSummary[]>
    ensureMemberSession?: (
      input: import("*/vendor/core-schema.js").EnsureSessionInput
    ) => Promise<import("*/vendor/core-schema.js").EnsureSessionResult>
    renameMemberSession?: (input: {
      readonly environmentId: string
      readonly sessionId: string
      readonly title: string
    }) => Promise<import("*/vendor/core-schema.js").RenameSessionResult>
    readMemberSessionHistory?: (
      input: import("*/vendor/core-schema.js").ReadMemberSessionHistoryInput
    ) => Promise<import("*/vendor/core-schema.js").ReadMemberSessionHistoryResult>
  }

  export type MemberSessionState = import("*/vendor/core-schema.js").MemberSessionState
  export type MemberSessionSummary = import("*/vendor/core-schema.js").MemberSessionSummary
  export type EnsureSessionInput = import("*/vendor/core-schema.js").EnsureSessionInput
  export type EnsureSessionResult = import("*/vendor/core-schema.js").EnsureSessionResult
  export type RenameSessionResult = import("*/vendor/core-schema.js").RenameSessionResult
  export type ReadMemberSessionHistoryInput = import("*/vendor/core-schema.js").ReadMemberSessionHistoryInput
  export type ReadMemberSessionHistoryResult = import("*/vendor/core-schema.js").ReadMemberSessionHistoryResult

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
      metadata?: Record<string, unknown>
      [key: string]: unknown
    }
    prompt?: string
    mode?: string
    timestampSec?: number
    outputPath?: string
    createdAtIso?: string
    seed?: number
    score?: number
    createdAt: string
    [key: string]: unknown
  }

  export type MathExplainerScene = {
    templateId: 'formula_derivation' | 'vector_coordinate_transform' | 'architecture_data_flow' | 'algorithm_matrix_steps'
    title: string
    subtitle: string
    equations: string[]
    steps: string[]
    nodes: Array<{ id: string; label: string; layer?: number }>
    edges: Array<{ from: string; to: string; label?: string }>
    matrixValues: number[][]
    accentColor: string
    durationSec: number
    preferManim?: boolean
  }

  export const MathExplainerSceneSchema: {
    safeParse(value: unknown): { success: true; data: MathExplainerScene } | { success: false }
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
      metadata?: Record<string, unknown>
      [key: string]: unknown
    }
    activeTakeId: string | null
    takes: CoreTakeCandidate[]
    nodeGraphId: string | null
    markers: Array<{ id: string; [key: string]: unknown }>
    subtitleCues: Array<{ id: string; [key: string]: unknown }>
    beatMarkers: Array<{ id: string; [key: string]: unknown }>
    motion3D?: Motion3DScene
    postprocessing?: PostprocessingStack
    mathExplainer?: MathExplainerScene
    enabled: boolean
    [key: string]: unknown
  }

  export interface CoreTrack {
    id: string
    name: string
    kind: 'video' | 'audio' | 'subtitle' | 'take-candidates'
    muted: boolean
    hidden?: boolean
    enabled?: boolean
    solo: boolean
    locked: boolean
    volumeDb?: number
    metadata?: Record<string, unknown>
    markers: Array<{ id: string; [key: string]: unknown }>
    clips: CoreClip[]
    [key: string]: unknown
  }

  export interface TimelineSequence {
    id: string
    name: string
    settings: CoreProjectSettings
    tracks: CoreTrack[]
    playhead: CoreRationalTime
    selectedClipId?: string | null
    createdAt: string
    updatedAt: string
    metadata?: Record<string, unknown>
  }

  export interface CoreProjectDocument {
    schemaVersion: '1.0.0'
    id: string
    name: string
    revision: number
    settings: CoreProjectSettings
    tracks: CoreTrack[]
    timelines?: TimelineSequence[]
    activeTimelineId?: string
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
    assetReferences?: Array<AssetReference & { [key: string]: unknown }>
    consistencyLocks?: Array<{ id: string; [key: string]: unknown }>
    voiceProfiles?: Array<{ id: string; [key: string]: unknown }>
    audioMixSpec?: Record<string, unknown>
    avSyncAnchors?: Array<{ id: string; [key: string]: unknown }>
    referenceBreakdown?: Record<string, unknown>
    brandReplicationBrief?: Record<string, unknown>
    botPresence?: BotPresenceState[]
    botActions?: BotActionEvent[]
    pendingBotPatches?: BotDrivenParameterPatch[]
    orcaConnection?: OrcaBotsConnectionState
    githubBinding?: GitHubBindingState
    autoApprovePolicy?: Record<string, unknown>
    conflictSessions?: Array<{ sessionId: string; [key: string]: unknown }>
    conflictAuditLog?: Array<{ auditId: string; [key: string]: unknown }>
    conflictSnapshots?: Array<{ snapshotId: string; [key: string]: unknown }>
    rolledBackAuditIds?: string[]
    permissionMode?: ExecutionPermissionMode
    budgetGuard?: BudgetGuardConfig
    costLedger?: Array<{ entryId: string; [key: string]: unknown }>
    stepFingerprintCache?: Array<{ fingerprint: string; [key: string]: unknown }>
    pendingNeedsMeCards?: NeedsMeDecisionCard[]
    pendingTimelineProposals?: PendingTimelineEditProposal[]
    pendingMotionProposals?: Array<Record<string, unknown>>
    modelPoolConfig?: ModelPoolSelectionConfig
    cycleSpentUsd?: number
    linkedBotIds?: string[]
    defaultResponderBotId?: string | null
    linkedGroupLabel?: string | null
    collaborationRoom?: CollaborationRoomState
    visualBible?: ProjectVisualBible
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
    readonly ephemeralBotPresence?: readonly EphemeralBotPresenceState[]
    readonly choreoEnteringTargets?: Readonly<Record<string, number>>
    readonly choreoPendingTargetIds?: readonly string[]
    readonly choreoActiveTargetId?: string | null
    readonly choreoRevealedTargetIds?: readonly string[]
    readonly pendingNeedsMeCards?: readonly NeedsMeDecisionCard[]
  }

  export interface FourBotDemoResult {
    readonly ok: boolean
    readonly elapsedMs: number
    readonly patchIds: readonly string[]
    readonly activeBotRoles: readonly BotRoleId[]
    readonly messageZh: string
  }

  export interface SetExecutionPermissionModeOptions {
    readonly syncPermissionMode?: (mode: ExecutionPermissionMode) => Promise<unknown> | void
    readonly prepareMedia?: unknown
    readonly probeMedia?: unknown
    readonly confirmMedia?: unknown
    readonly importMedia?: unknown
  }

  export class WorkbenchStore {
    constructor(
      initialProject?: CoreProjectDocument,
      options?: { readonly initialStage?: WorkbenchStage }
    )
    subscribe(listener: () => void): () => void
    subscribePlayhead(listener: () => void): () => void
    getPlayhead(): CoreRationalTime
    scrubPlayhead(time: CoreRationalTime): void
    getSnapshot(): WorkbenchStoreSnapshot
    findConvergedCollaborationMessage(messageId: string, turnId?: string): CollaborationRoomMessage | undefined
    mergeOrcaGroupHistory(messages: readonly CollaborationRoomMessage[]): void
    setStage(stage: WorkbenchStage): void
    updateVisualBible(patch: Partial<ProjectVisualBible> | ProjectVisualBible): boolean
    setExecutionPermissionMode(
      mode: ExecutionPermissionMode,
      options?: SetExecutionPermissionModeOptions
    ): Promise<void>
    applyExternalProjectDocument(doc: CoreProjectDocument): void
    mergeExternalProjectDocument(doc: CoreProjectDocument): void
    setBotPresence(presenceList: readonly BotPresenceState[], actionEvent?: BotActionEvent): void
    setOrcaConnection(patch: Partial<OrcaBotsConnectionState>): void
    setGitHubBinding(bindingInput: GitHubBindingState): void
    runFourBotDemoPipeline(options?: {
      readonly templateId?: string
      readonly promptZh?: string
    }): Promise<FourBotDemoResult>
    proposeBotPatch(rawRequest: unknown): {
      readonly ok: boolean
      readonly committed: boolean
      readonly code?: string
      readonly message?: string
      readonly currentRevision?: number
      readonly proposal?: unknown
    }
    acceptBotPatch(patchId: string): { readonly ok: boolean; readonly error?: string }
    upsertPendingNeedsMeCard(card: NeedsMeDecisionCard): void
    removePendingNeedsMeCard(decisionId: string): void
    dismissNeedsMeCard(decisionId: string): void
    confirmAllChatMedia?(
      messageId: string,
      authorizeDirectory: boolean,
      confirm?: unknown,
      prepare?: unknown,
      probe?: unknown,
      importMedia?: unknown
    ): Promise<void>
    applyMotion3DScene(clipId: string, sceneInput: Motion3DSceneInput): boolean
    clearMotion3DScene(clipId: string): boolean
    applyProgrammaticMotionTemplate(
      clipId: string,
      templateId: ProgrammaticMotionTemplateId,
      params?: ProgrammaticMotionParamsInput
    ): boolean
    clearProgrammaticMotionTemplate(clipId: string): boolean
    createTimeline(input: {
      readonly id?: string
      readonly name: string
      readonly settings?: Partial<CoreProjectSettings>
      readonly switchTo?: boolean
    }): boolean
    duplicateTimeline(
      timelineId?: string,
      input?: { readonly id?: string; readonly name?: string; readonly switchTo?: boolean }
    ): boolean
    switchTimeline(timelineId: string): boolean
    renameTimeline(timelineId: string, name: string): boolean
    deleteTimeline(timelineId: string): boolean
    importProjectAsTimeline(
      importedProject: CoreProjectDocument,
      options?: { readonly switchTo?: boolean; readonly namePrefix?: string }
    ): boolean
    setProjectAspectRatio(width: number, height: number): boolean
    setActivePendingMessageIds(ids: ReadonlySet<string>): void
    setTeamLiveStatus(members: readonly TeamMemberLiveStatus[]): void
    sanitizeProjectForSave(project: CoreProjectDocument, nowMs?: number): CoreProjectDocument
    reconcileOrphanedWorkingTurns(options: {
      readonly activePendingMessageIds: ReadonlySet<string>
      readonly activeWorkingChatIds?: ReadonlySet<string>
      readonly idleBotIds?: ReadonlySet<string>
      readonly nowMs?: number
      readonly staleThresholdMs?: number
    }): number
    undo(): boolean
    redo(): boolean
    cancelChoreography?(): void
    flushBotChoreography?(): void
    ingestLiveBotToolEvent?(event: LiveBotToolEvent): void
    ingestLiveMcpEventToChatAndCursors?(
      event: LiveMcpIntermediateEvent,
      resolvedMedia?: CollaborationIntermediateMedia
    ): void
    updateMessageIntermediateMedia?(
      messageId: string,
      updatedMedia: CollaborationIntermediateMedia
    ): void
    resolveNativeNeedMeInProject?(
      snapshot: HarnessNeedMeSnapshot,
      selectedSummary: string,
      resolvedAtIso: string
    ): void
    updateClipInspectParam(
      clipId: string,
      paramName: string,
      nextValue: string | number | boolean
    ): boolean
    applyWave4Project(nextProject: CoreProjectDocument, label?: string): void
    toggleTrackHidden(trackId: string): boolean
    isolateTrackVisibility(trackId: string): boolean
    showAllHiddenTracks(): boolean
    toggleClipEnabled(clipId: string): boolean
    dispose?(): void
  }

  export interface WorkbenchAppProps {
    readonly store?: WorkbenchStore
    readonly hostAdapter?: WorkbenchUiHostAdapter
    readonly carrierMode?: StudioCarrierMode
    readonly initialStage?: WorkbenchStage
    readonly initialLocale?: WorkbenchLocale
    readonly initialExportModalOpen?: boolean
    readonly initialModelSettingsOpen?: boolean
    readonly initialProInspectorOpen?: boolean
    readonly initialOrcaPopoverOpen?: boolean
    readonly initialGitHubPopoverOpen?: boolean
    readonly initialSplitCompareOpen?: boolean
    readonly initialManageBotsDrawerOpen?: boolean
    readonly initialPluginProposalsPopoverOpen?: boolean
    readonly initialOrcaHostProbe?: OrcaHostProbeResult | null
    readonly initialDiscoveredBots?: readonly StudioBotCapabilityRecord[] | null
    readonly initialRoomMessages?: readonly CollaborationRoomMessage[]
    readonly initialTheme?: WorkbenchTheme
    readonly botClockNowMs?: number
  }

  export interface MountedWorkbenchHandle {
    rerender(nextProps: WorkbenchAppProps): void
    unmount(): void
  }

  export const ClipTransitionSchema: {
    safeParse(value: unknown): { success: true; data: Record<string, unknown> } | { success: false; error: unknown }
  }
  export type Motion3DPresetId =
    | 'hero_kinetic_3d_bloom'
    | 'product_showcase_orbit_dof'
    | 'glitch_tech_bumper_grain'
    | 'metric_wall_vignette'

  export interface PostprocessingStack {
    bloom: { enabled: boolean; intensity: number; luminanceThreshold: number; radius: number }
    glitch: { enabled: boolean; intensity: number; delayMinSec: number; delayMaxSec: number }
    noise: { enabled: boolean; opacity: number; premultiply: boolean }
    depthOfField: { enabled: boolean; focusDistance: number; focalLength: number; bokehScale: number }
    vignette: { enabled: boolean; offset: number; darkness: number }
    godRays: { enabled: boolean; density: number; decay: number; weight: number; exposure: number }
  }

  export type PostprocessingStackInput = {
    [K in keyof PostprocessingStack]?: Partial<PostprocessingStack[K]>
  }

  export interface Motion3DScene {
    presetId: Motion3DPresetId
    headline: string
    subtitle: string
    accentColor: string
    cameraOrbitDeg: number
    fov: number
    fontScale: number
    postprocessing: PostprocessingStack
    durationSec: number
  }

  export interface Motion3DSceneInput {
    presetId: Motion3DPresetId
    headline?: string
    subtitle?: string
    accentColor?: string
    cameraOrbitDeg?: number
    fov?: number
    fontScale?: number
    postprocessing?: PostprocessingStackInput
    durationSec?: number
  }

  export type ProgrammaticMotionTemplateId =
    | 'beat_explainer_sequence'
    | 'animated_kpi_chart'
    | 'workflow_step_flow'
    | 'code_terminal_reveal'

  export interface ProgrammaticMotionParams {
    title: string
    subtitle: string
    accentColor: string
    secondaryColor: string
    textColor: string
    bpm: number
    beatTimesSec: number[]
    steps: string[]
    series: Array<{ label: string; value: number }>
    codeLines: string[]
    chartStyle: 'bar' | 'line'
    durationSec: number
    transparentBg: boolean
  }

  export type ProgrammaticMotionParamsInput = Partial<ProgrammaticMotionParams>

  export interface ProgrammaticMotionScene {
    templateId: ProgrammaticMotionTemplateId
    params: ProgrammaticMotionParams
  }

  export interface ProgrammaticMotionSceneInput {
    templateId: ProgrammaticMotionTemplateId
    params?: ProgrammaticMotionParamsInput
  }

  export const MOTION_3D_PRESET_IDS: readonly Motion3DPresetId[]
  export const MOTION_3D_PRESETS: readonly Record<string, unknown>[]
  export const DEFAULT_POSTPROCESSING_STACK: PostprocessingStack
  export const PROGRAMMATIC_MOTION_TEMPLATE_IDS: readonly ProgrammaticMotionTemplateId[]
  export const PROGRAMMATIC_MOTION_TEMPLATES: readonly Record<string, unknown>[]
  export const Motion3DSceneSchema: {
    parse(value: unknown): Motion3DScene
    safeParse(value: unknown): { success: true; data: Motion3DScene } | { success: false; error: unknown }
  }
  export const PostprocessingStackSchema: {
    parse(value: unknown): PostprocessingStack
    safeParse(value: unknown): { success: true; data: PostprocessingStack } | { success: false; error: unknown }
  }
  export const ProgrammaticMotionParamsSchema: {
    parse(value: unknown): ProgrammaticMotionParams
    safeParse(value: unknown): { success: true; data: ProgrammaticMotionParams } | { success: false; error: unknown }
  }
  export const ProgrammaticMotionSceneSchema: {
    parse(value: unknown): ProgrammaticMotionScene
    safeParse(value: unknown): { success: true; data: ProgrammaticMotionScene } | { success: false; error: unknown }
  }
  export function createDefaultPostprocessingStack(overrides?: PostprocessingStackInput): PostprocessingStack
  export function listMotion3DPresets(): readonly Record<string, unknown>[]
  export function getMotion3DPreset(id: Motion3DPresetId): Record<string, unknown>
  export function listProgrammaticMotionTemplates(): readonly Record<string, unknown>[]
  export function getProgrammaticMotionTemplate(id: ProgrammaticMotionTemplateId): Record<string, unknown>
  export type ClipTransitionPresetId =
    | 'fade'
    | 'fadeblack'
    | 'fadewhite'
    | 'wipeleft'
    | 'wiperight'
    | 'wipeup'
    | 'wipedown'
    | 'slideleft'
    | 'slideright'
    | 'circleopen'
    | 'circleclose'
    | 'pixelize'
    | 'radial'
    | 'crosszoom'

  export interface ClipTransition {
    id: string
    presetId: ClipTransitionPresetId
    durationSec: number
    durationFrames?: number
    easing: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut'
    params?: {
      smoothness?: number
      strength?: number
      squaresX?: number
      squaresY?: number
      colorHex?: string
    }
  }

  export interface MitGlTransitionManifestEntry {
    readonly presetId: ClipTransitionPresetId
    readonly wgslIndex: number
    readonly displayNameZh: string
    readonly displayNameEn: string
    readonly glTransitionsSource: string
    readonly author: string
    readonly license: 'MIT'
    readonly ffmpegXfadeName: string
    readonly defaultDurationSec: number
  }

  export type CommercialMotionTemplateId =
    | 'kinetic_title'
    | 'glass_lower_third'
    | 'product_callout_pin'
    | 'kpi_counter_bar'
    | 'social_hook_badge'
    | 'geometric_wipe_card'
    | 'bold_cta_endcard'
    | 'beat_caption_highlight'

  export interface CommercialMotionParams {
    title: string
    subtitle: string
    accentColor: string
    textColor: string
    backdropColor: string
    kpiValue: number
    kpiSuffix: string
    progress: number
    badgeLabel: string
    ctaText: string
    anchorX: number
    anchorY: number
    captionWords: string[]
    durationSec: number
    transparentBg: boolean
  }

  export interface CommercialMotionTemplateMeta {
    readonly id: CommercialMotionTemplateId
    readonly nameZh: string
    readonly nameEn: string
    readonly category: string
    readonly descriptionZh: string
    readonly descriptionEn: string
    readonly defaultParams: CommercialMotionParams
  }

  export const CLIP_TRANSITION_PRESET_IDS: readonly ClipTransitionPresetId[]
  export const MIT_GL_TRANSITION_MANIFEST: readonly MitGlTransitionManifestEntry[]
  export const COMMERCIAL_MOTION_TEMPLATE_IDS: readonly CommercialMotionTemplateId[]
  export const COMMERCIAL_MOTION_TEMPLATES: readonly CommercialMotionTemplateMeta[]
  export function listMitTransitionPresets(): readonly MitGlTransitionManifestEntry[]
  export function getMitTransitionManifestEntry(presetId: ClipTransitionPresetId): MitGlTransitionManifestEntry
  export function listCommercialMotionTemplates(): readonly CommercialMotionTemplateMeta[]
  export function resolveActiveClipTransitionAtPlayhead(
    project: CoreProjectDocument,
    clip: CoreClip | null | undefined,
    playhead: CoreRationalTime
  ): Record<string, unknown> | null
  export function resolveClipCommercialMotion(
    clip: CoreClip | null | undefined
  ): Record<string, unknown> | null

  export const OVS_CORE_SCHEMA_VERSION: '1.0.0'
  export const ORCA_PLUGIN_INSTALL_COMMAND: string
  export const ALL_IN_ONE_BANNED_JARGON_TOKENS: readonly string[]
  export const BANNED_TEAM_JARGON_TOKENS: readonly string[]
  export const TEAM_CREATION_HANDOFF_HINT_ZH: string
  export const BUILTIN_LOCAL_PERSPECTIVE_BOTS: readonly StudioBotCapabilityRecord[]
  export const DEFAULT_FAL_MODEL_CATALOG: readonly Record<string, unknown>[]
  export const DEFAULT_MODEL_POOL_SELECTION_CONFIG: ModelPoolSelectionConfig
  export const PRESET_VIDEO_TEAM_TEMPLATES: readonly Record<string, unknown>[]

  export const BOT_ROLE_DEFAULTS: Readonly<
    Record<
      BotRoleId,
      Readonly<{
        role: BotRoleId
        displayNameZh: string
        colorHex: string
        defaultAnchor: BotTargetAnchor
        responsibilityZh: string
      }>
    >
  >

  export type BuiltinDirectorSkillId =
    | 'seedance-motion-studio'
    | 'cinematic-asset-prompts'
    | 'action-fight-prompt'
    | 'emotion-performance-director'
    | 'travel-skill'
    | 'travel-photo-to-video'

  export type KnownSelectableSkillId =
    | BuiltinDirectorSkillId
    | 'ovs-studio-operator'
    | 'ovs-cinematic-taste'
    | 'ovs-brand-15s'
    | 'ovs-beat-tighten'
    | 'ovs-caption-polish'

  export interface DirectorSkillCatalogEntry {
    readonly skillId: BuiltinDirectorSkillId
    readonly labelZh: string
    readonly descriptionZh: string
    readonly category: 'director'
    readonly triggerPromptZh: string
    readonly recommendedRoles: readonly string[]
    readonly upstreamSource: {
      readonly repo: 'ovs-offline://github.com/kangarooking/director-skills'
      readonly commit: '301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5'
      readonly license: 'MIT'
    }
  }

  export const DIRECTOR_SKILLS_UPSTREAM_SOURCE: Readonly<{
    repo: 'ovs-offline://github.com/kangarooking/director-skills'
    commit: '301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5'
    license: 'MIT'
  }>
  export const BUILTIN_DIRECTOR_SKILL_IDS: readonly BuiltinDirectorSkillId[]
  export const DIRECTOR_SKILLS_CATALOG: readonly DirectorSkillCatalogEntry[]
  export const BuiltinDirectorSkillIdSchema: {
    parse(input: unknown): BuiltinDirectorSkillId
    safeParse(input: unknown): { success: true; data: BuiltinDirectorSkillId } | { success: false; error: unknown }
  }
  export const DirectorSkillUpstreamSourceSchema: {
    parse(input: unknown): DirectorSkillCatalogEntry['upstreamSource']
    safeParse(input: unknown): { success: true; data: DirectorSkillCatalogEntry['upstreamSource'] } | { success: false; error: unknown }
  }
  export const DirectorSkillCatalogEntrySchema: {
    parse(input: unknown): DirectorSkillCatalogEntry
    safeParse(input: unknown): { success: true; data: DirectorSkillCatalogEntry } | { success: false; error: unknown }
  }
  export function isBuiltinDirectorSkillId(skillId: string): skillId is BuiltinDirectorSkillId
  export function getDirectorSkillById(skillId: string): DirectorSkillCatalogEntry | undefined
  export function getDirectorSkillsForRole(roleKey: string): readonly DirectorSkillCatalogEntry[]
  export function matchExplicitDirectorSkillIdInText(text: string): BuiltinDirectorSkillId | undefined

  export const VENDOR_PROVENANCE: Readonly<{
    coreRepo: string
    coreCommit: string
    packageName: string
    coreSchemaVersion: '1.0.0'
  }>

  export const ProjectDocumentSchema: {
    parse(input: unknown): CoreProjectDocument
    safeParse(input: unknown):
      | { success: true; data: CoreProjectDocument }
      | { success: false; error: unknown }
  }

  export const TimelineSequenceSchema: {
    parse(input: unknown): TimelineSequence
    safeParse(input: unknown):
      | { success: true; data: TimelineSequence }
      | { success: false; error: unknown }
  }

  export const ActiveStudioSessionPointerSchema: {
    parse(input: unknown): ActiveStudioSessionPointer
    safeParse(input: unknown):
      | { success: true; data: ActiveStudioSessionPointer }
      | { success: false; error: unknown }
  }

  export const StudioHostCapabilitiesSchema: {
    parse(input: unknown): StudioHostCapabilities
    safeParse(input: unknown):
      | { success: true; data: StudioHostCapabilities }
      | { success: false; error: unknown }
  }

  export const StudioBotCapabilityRecordSchema: {
    parse(input: unknown): StudioBotCapabilityRecord
    safeParse(input: unknown):
      | { success: true; data: StudioBotCapabilityRecord }
      | { success: false; error: unknown }
  }

  export const PluginSidebarCockpitStateSchema: {
    parse(input: unknown): PluginSidebarCockpitState
    safeParse(input: unknown):
      | { success: true; data: PluginSidebarCockpitState }
      | { success: false; error: unknown }
  }

  export const NeedsMeDecisionCardSchema: {
    parse(input: unknown): NeedsMeDecisionCard
    safeParse(input: unknown):
      | { success: true; data: NeedsMeDecisionCard }
      | { success: false; error: unknown }
  }

  export const BotPresenceStateSchema: {
    parse(input: unknown): BotPresenceState
    safeParse(input: unknown): { success: true; data: BotPresenceState } | { success: false; error: unknown }
  }

  export const BotActionEventSchema: {
    parse(input: unknown): BotActionEvent
    safeParse(input: unknown): { success: true; data: BotActionEvent } | { success: false; error: unknown }
  }

  export const BotDrivenParameterPatchSchema: {
    parse(input: unknown): BotDrivenParameterPatch
    safeParse(input: unknown):
      | { success: true; data: BotDrivenParameterPatch }
      | { success: false; error: unknown }
  }

  export const OrcaHostProbeResultSchema: {
    parse(input: unknown): OrcaHostProbeResult
    safeParse(input: unknown):
      | { success: true; data: OrcaHostProbeResult }
      | { success: false; error: unknown }
  }

  export const OrcaHostProbeResultV2Schema: {
    parse(input: unknown): OrcaHostProbeResultV2
    safeParse(input: unknown):
      | { success: true; data: OrcaHostProbeResultV2 }
      | { success: false; error: unknown }
  }

  export const GitHubBindingStateSchema: {
    parse(input: unknown): GitHubBindingState
    safeParse(input: unknown):
      | { success: true; data: GitHubBindingState }
      | { success: false; error: unknown }
  }

  export const GitHubBotActionRequestSchema: {
    parse(input: unknown): GitHubBotActionRequestInput
    safeParse(input: unknown):
      | { success: true; data: GitHubBotActionRequestInput }
      | { success: false; error: unknown }
  }

  export const TeamProvisioningResultSchema: {
    parse(input: unknown): TeamProvisioningResult
    safeParse(input: unknown):
      | { success: true; data: TeamProvisioningResult }
      | { success: false; error: unknown }
  }

  export function createStudioHostCapabilities(
    carrierMode: StudioCarrierMode,
    options?: { readonly canJumpToOrcaGroup?: boolean }
  ): StudioHostCapabilities

  export function createBuiltinLocalPerspectiveBots(
    defaultResponderBotId?: string | null
  ): StudioBotCapabilityRecord[]

  export function classifyStudioBotLinkState(
    signals: StudioBotCapabilitySignals
  ): Exclude<StudioBotLinkState, 'offline_builtin'>

  export function createDefaultCollaborationRoomState(
    discoveredBots?: readonly StudioBotCapabilityRecord[],
    existingMessages?: readonly CollaborationRoomMessage[],
    preferredDefaultLeadId?: string | null
  ): CollaborationRoomState

  export function createInitialProject(options?: {
    id?: string
    name?: string
    fps?: number
    width?: number
    height?: number
    timestamp?: string
  }): CoreProjectDocument

  export function createRationalTime(value: number, rate: number): CoreRationalTime
  export function createTimeRange(
    startTime: CoreRationalTime,
    duration: CoreRationalTime
  ): CoreTimeRange

  export function getActiveTimelineId(project: CoreProjectDocument): string
  export function getProjectTimelines(project: CoreProjectDocument): readonly TimelineSequence[]
  export function syncActiveTimelineSnapshot(project: CoreProjectDocument): CoreProjectDocument
  export function createTimelineInProject(
    project: CoreProjectDocument,
    input: {
      readonly id?: string
      readonly name: string
      readonly settings?: Partial<CoreProjectSettings>
      readonly tracks?: CoreTrack[]
      readonly switchTo?: boolean
      readonly nowIso?: string
    }
  ): CoreProjectDocument
  export function duplicateTimelineInProject(
    project: CoreProjectDocument,
    timelineId: string,
    input?: { readonly id?: string; readonly name?: string; readonly switchTo?: boolean; readonly nowIso?: string }
  ): CoreProjectDocument
  export function switchTimelineInProject(project: CoreProjectDocument, timelineId: string): CoreProjectDocument
  export function renameTimelineInProject(project: CoreProjectDocument, timelineId: string, name: string): CoreProjectDocument
  export function deleteTimelineInProject(project: CoreProjectDocument, timelineId: string): CoreProjectDocument
  export function importTimelinesIntoProject(
    project: CoreProjectDocument,
    importedProject: CoreProjectDocument,
    options?: { readonly switchTo?: boolean; readonly namePrefix?: string; readonly nowIso?: string }
  ): CoreProjectDocument

  export function validateProjectInvariants(project: CoreProjectDocument): {
    valid: boolean
    issues: unknown[]
  }

  export function toBridgeV1Snapshot(project: CoreProjectDocument): Record<string, unknown>

  export function applyConfirmedBotPatchToProject(
    project: CoreProjectDocument,
    patch: BotDrivenParameterPatch
  ): CoreProjectDocument

  export function fromBridgeV1ApplyBotPatch(
    project: CoreProjectDocument,
    rawReq: unknown
  ): {
    readonly ok: boolean
    readonly committed: boolean
    readonly code?: string
    readonly message?: string
    readonly currentRevision?: number
    readonly proposal?: unknown
  }

  export function fromBridgeV1GitHubSyncAction(
    project: CoreProjectDocument,
    rawReq: unknown
  ): {
    readonly ok: boolean
    readonly committed: boolean
    readonly code?: string
    readonly message?: string
    readonly currentRevision?: number
    readonly proposal?: unknown
  }

  export function inspectTimelineForProject(
    project: CoreProjectDocument,
    options?: { readonly projectPath?: string | null }
  ): Record<string, unknown>

  export function proposeTimelineEditInProject(
    project: CoreProjectDocument,
    rawRequest: unknown
  ): Record<string, unknown>

  export function applyTimelineEditProposalInProject(
    project: CoreProjectDocument,
    input: Record<string, unknown>
  ): Record<string, unknown>

  export function selectModelForShot(
    rawInput: Record<string, unknown>
  ): AgentModelRoutingDecision

  export function routeRoomMessage(
    roomState: CollaborationRoomState,
    discoveredBots: readonly StudioBotCapabilityRecord[],
    input: {
      readonly content: string
      readonly explicitMentions?: readonly string[]
      readonly attachments?: readonly CollaborationAttachment[]
    }
  ): Record<string, unknown>

  export function buildMultiBotCollabPrompt(input: {
    readonly projectFilePath: string
    readonly userIntentZh: string
    readonly projectName?: string
    readonly roles?: readonly BotRoleId[]
  }): string

  export function isBotPresenceActive(bot: BotPresenceState, nowMs?: number): boolean

  export function MultiBotCursorLayer(props: {
    readonly presence: readonly EphemeralBotPresenceState[]
    readonly containerRef?: { current: HTMLElement | null }
    readonly hidden?: boolean
    readonly nowMs?: number
    readonly reducedMotion?: boolean
    readonly activeTargetId?: string | null
  }): unknown

  export function mountWorkbenchUi(
    container: HTMLElement,
    props: WorkbenchAppProps
  ): MountedWorkbenchHandle

  export function WorkbenchApp(props?: WorkbenchAppProps): unknown

  export class TeamProvisioningError extends Error {
    readonly statusCode: 400 | 404 | 409 | 500
    readonly code: string
    readonly messageZh: string
    readonly details?: string
  }

  export function sanitizeSafeCliBotRef(raw: unknown):
    | { readonly ok: true; readonly value: string }
    | {
        readonly ok: false
        readonly statusCode: 400
        readonly code: 'INVALID_CLI_BOT_REF'
        readonly messageZh: string
      }

  export function assertSafeCliBotRef(raw: unknown): string

  export function buildGuidedGroupSetupPayload(
    groupName: string,
    memberDisplayNames: readonly string[],
    projectPath?: string | null
  ): {
    suggestedGroupName: string
    memberDisplayNames: string[]
  }

}

declare module "*/vendor/workbench-ui-styles.js" {
  export const WORKBENCH_UI_CSS: string
}

declare module "*/vendor/core-schema.js" {
  export const OvsChatActionSchema: { safeParse(input: unknown): { success: boolean } }
  export const ImportLocalMediaActionSchema: {
    parse(input: unknown): ImportLocalMediaAction
    safeParse(input: unknown): { success: true; data: ImportLocalMediaAction } | { success: false; error: unknown }
  }
  export type NeedsMeDecisionCard = import("*/vendor/workbench-ui.js").NeedsMeDecisionCard
  export interface ExtractFallbackLocalMediaOptions {
    readonly permissionMode?: string
    readonly existingUris?: ReadonlySet<string> | readonly string[]
  }
  export function extractFallbackLocalMediaActionsFromReply(
    displayText: string,
    options?: ExtractFallbackLocalMediaOptions
  ): ImportLocalMediaAction[]
  export function parseOvsActionsFromReply(reply: string): {
    displayText: string
    actions: unknown[]
    warnings: string[]
  }
  export function orcaHistoryFingerprint(role: string, sender: string, content: string): string
  export function createBlankStudioProject(options?: {
    name?: string
    fps?: number
    width?: number
    height?: number
    permissionMode?: import("*/vendor/workbench-ui.js").ExecutionPermissionMode
  }): import("*/vendor/workbench-ui.js").CoreProjectDocument

  export type ReasoningEffortLevel = 'low' | 'medium' | 'high' | 'xhigh'
  export interface OrchestrationHostEnvironment {
    id: string
    label: string
    isLocal: boolean
    reachable: boolean
    appVersion?: string
  }
  export interface InstalledAgentEngine {
    agentId: string
    displayName: string
    isDefault: boolean
    supportsExplicitModelFlag: boolean
  }
  export interface AgentModelOption {
    modelId: string
    label: string
    isDefault: boolean
    efforts: ReasoningEffortLevel[]
    defaultEffort?: ReasoningEffortLevel
    effortsKnown?: boolean
  }
  export type MemberSessionState = 'working' | 'waiting' | 'blocked' | 'idle' | 'done' | 'closed'
  export interface MemberSessionSummary {
    sessionId: string
    title: string
    isHome: boolean
    isGroupReadonlyProxy: boolean
    agentId?: string
    modelId?: string
    effort?: ReasoningEffortLevel
    state: MemberSessionState
    lastActivityAtIso: string
  }
  export interface EnsureSessionInput {
    environmentId: string
    memberId: string
    preferredSessionId?: string
    agentId?: string
    modelId?: string
    effort?: ReasoningEffortLevel
    rotateOnModelChange?: boolean
    forceNewSession?: boolean
    sessionTitle?: string
    projectContextHeader?: string
  }
  export type EnsureSessionResult =
    | {
        ok: true
        session: MemberSessionSummary
        coldStarted: boolean
        rotatedForModelChange: boolean
        contextHeaderToInject?: string
      }
    | {
        ok: false
        errorCode: string
        error: string
        recoverableActions?: Array<{
          kind: 'retry' | 'cold_launch' | 'switch_fallback_model'
          labelZh: string
          agentId?: string
          modelId?: string
          effort?: ReasoningEffortLevel
        }>
      }
  export interface RenameSessionResult {
    ok: boolean
    sessionId: string
    title: string
    error?: string
  }
  export interface ReadMemberSessionHistoryInput {
    environmentId?: string
    memberId: string
    sessionId: string
    limit?: number
  }
  export interface ReadMemberSessionHistoryResult {
    ok: boolean
    environmentId: string
    memberId: string
    sessionId: string
    sessionTitle?: string
    sessionState?: MemberSessionState
    messages: import("*/vendor/workbench-ui.js").CollaborationRoomMessage[]
    error?: string
  }
  export const ReadMemberSessionHistoryInputSchema: {
    parse(input: unknown): ReadMemberSessionHistoryInput
    safeParse(input: unknown): { success: true; data: ReadMemberSessionHistoryInput } | { success: false; error: unknown }
  }
  export const ReadMemberSessionHistoryResultSchema: {
    parse(input: unknown): ReadMemberSessionHistoryResult
    safeParse(input: unknown): { success: true; data: ReadMemberSessionHistoryResult } | { success: false; error: unknown }
  }
  export interface HostSkillDescriptor {
    skillId: string
    name: string
    description?: string
    source: 'orca_host' | 'builtin' | 'project'
  }
  export interface AgentOrchestrationProvider {
    readonly providerId: 'orca' | 'standalone'
    listEnvironments(): Promise<OrchestrationHostEnvironment[]>
    listInstalledEngines(environmentId: string): Promise<InstalledAgentEngine[]>
    listEngineModels(environmentId: string, agentId: string): Promise<AgentModelOption[]>
    listMemberSessions(environmentId: string, memberId: string): Promise<MemberSessionSummary[]>
    ensureMemberSession(input: Record<string, unknown>): Promise<Record<string, unknown>>
    renameSession(environmentId: string, sessionId: string, title: string): Promise<Record<string, unknown>>
    readMemberSessionHistory?(input: ReadMemberSessionHistoryInput): Promise<ReadMemberSessionHistoryResult>
    sendTurn(input: Record<string, unknown>): Promise<Record<string, unknown>>
    resolveRuntimeApproval(input: Record<string, unknown>): Promise<Record<string, unknown>>
    listSkills(environmentId: string): Promise<HostSkillDescriptor[]>
  }
  export interface StandaloneProviderOptions {
    readonly environments?: readonly OrchestrationHostEnvironment[]
    readonly engines?: readonly InstalledAgentEngine[]
    readonly modelsByAgent?: Readonly<Record<string, readonly AgentModelOption[]>>
    readonly skills?: readonly HostSkillDescriptor[]
    readonly knownApprovalIds?: readonly string[]
    readonly onSendTurn?: (input: {
      readonly session: MemberSessionSummary
      readonly text: string
      readonly deliveryMode: 'queue' | 'steer_now'
    }) => Promise<{ readonly replyText?: string }> | { readonly replyText?: string }
  }
  export const DEFAULT_BUILTIN_OVS_SKILLS: readonly HostSkillDescriptor[]
  export function createStandaloneProvider(options?: StandaloneProviderOptions): AgentOrchestrationProvider
  export function buildOvsContextHeader(input: {
    readonly projectPath?: string | null
    readonly projectId?: string | null
    readonly revision: number
    readonly carrier?: string
    readonly visualBible?: import("*/vendor/workbench-ui.js").ProjectVisualBible | null
    readonly activeLutId?: string | null
    readonly assetReferences?: readonly Pick<import("*/vendor/workbench-ui.js").AssetReference, 'id' | 'kind' | 'name'>[]
  }): string
  export function splitRoleSoulSections(markdown: string): {
    readonly editableBody: string
    readonly lockedRedLines: string
    readonly redLinesSha256: string
  }

  export type BuiltinDirectorSkillId = import("*/vendor/workbench-ui.js").BuiltinDirectorSkillId
  export type KnownSelectableSkillId = import("*/vendor/workbench-ui.js").KnownSelectableSkillId
  export type DirectorSkillCatalogEntry = import("*/vendor/workbench-ui.js").DirectorSkillCatalogEntry
  export const DIRECTOR_SKILLS_UPSTREAM_SOURCE: typeof import("*/vendor/workbench-ui.js").DIRECTOR_SKILLS_UPSTREAM_SOURCE
  export const BUILTIN_DIRECTOR_SKILL_IDS: typeof import("*/vendor/workbench-ui.js").BUILTIN_DIRECTOR_SKILL_IDS
  export const DIRECTOR_SKILLS_CATALOG: typeof import("*/vendor/workbench-ui.js").DIRECTOR_SKILLS_CATALOG
  export const BuiltinDirectorSkillIdSchema: typeof import("*/vendor/workbench-ui.js").BuiltinDirectorSkillIdSchema
  export const DirectorSkillUpstreamSourceSchema: typeof import("*/vendor/workbench-ui.js").DirectorSkillUpstreamSourceSchema
  export const DirectorSkillCatalogEntrySchema: typeof import("*/vendor/workbench-ui.js").DirectorSkillCatalogEntrySchema
  export const isBuiltinDirectorSkillId: typeof import("*/vendor/workbench-ui.js").isBuiltinDirectorSkillId
  export const getDirectorSkillById: typeof import("*/vendor/workbench-ui.js").getDirectorSkillById
  export const getDirectorSkillsForRole: typeof import("*/vendor/workbench-ui.js").getDirectorSkillsForRole
  export const matchExplicitDirectorSkillIdInText: typeof import("*/vendor/workbench-ui.js").matchExplicitDirectorSkillIdInText
  export const DEFAULT_UNKNOWN_PRICING_CEILING_USD: 0.5
  export const OVS_UNIVERSAL_PROVIDER_TOOL_NAMES: {
    readonly SEARCH_PROVIDER_MODELS: 'ovs_search_provider_models'
    readonly GET_PROVIDER_MODEL_SCHEMA: 'ovs_get_provider_model_schema'
    readonly INVOKE_PROVIDER_MODEL: 'ovs_invoke_provider_model'
  }
  export type UniversalProviderBudgetSnapshot = import("*/vendor/workbench-ui.js").UniversalProviderBudgetSnapshot
  export function buildUniversalProviderBudgetSnapshot(params: {
    readonly budgetGuard?: { readonly runCostCapUsd: number; readonly projectCostCapUsd: number }
    readonly projectSpentUsd?: number
  }): UniversalProviderBudgetSnapshot
  export function computeFitsRemainingBudget(
    unitPriceUsd: number | null,
    snapshot: UniversalProviderBudgetSnapshot
  ): boolean | null
  export const AssetReferenceKindSchema: { safeParse(input: unknown): { success: boolean; data?: import("*/vendor/workbench-ui.js").AssetReferenceKind } }
  export const ASSET_KIND_SUBDIR_MAP: Readonly<Record<import("*/vendor/workbench-ui.js").AssetReferenceKind, string>>
  export function getAssetSubdirForKind(kind: import("*/vendor/workbench-ui.js").AssetReferenceKind): string
  export const AssetReferenceSchema: { parse(input: unknown): import("*/vendor/workbench-ui.js").AssetReference; safeParse(input: unknown): { success: boolean; data?: import("*/vendor/workbench-ui.js").AssetReference } }
  export const RegisterAsAssetInputSchema: { parse(input: unknown): import("*/vendor/workbench-ui.js").RegisterAsAssetInput; safeParse(input: unknown): { success: boolean; data?: import("*/vendor/workbench-ui.js").RegisterAsAssetInput } }
  export type PlaceOnTrackInput = import("*/vendor/workbench-ui.js").PlaceOnTrackInput
  export const PlaceOnTrackInputSchema: {
    parse(input: unknown): PlaceOnTrackInput
    safeParse(input: unknown): { success: true; data: PlaceOnTrackInput } | { success: false; error: unknown }
  }
  export const SafeAssetIdSchema: { safeParse(input: unknown): { success: boolean; data?: string } }
  export const SafeAssetIdsSchema: { safeParse(input: unknown): { success: boolean; data?: readonly string[] } }
  export const UniversalProviderInvokeRequestSchema: { parse(input: unknown): import("*/vendor/workbench-ui.js").UniversalProviderInvokeRequest; safeParse(input: unknown): { success: boolean; data?: import("*/vendor/workbench-ui.js").UniversalProviderInvokeRequest } }
  export const UniversalProviderInvokeResponseSchema: {
    parse(input: unknown): import("*/vendor/workbench-ui.js").ProviderInvokeResult
    safeParse(input: unknown): { success: true; data: import("*/vendor/workbench-ui.js").ProviderInvokeResult } | { success: false; error: unknown }
  }
  export interface ImportLocalMediaAction {
    readonly type: 'import_local_media'
    readonly filePath: string
    readonly targetTrack?: string
    readonly startFrame?: number
    readonly startSec?: number
    readonly title?: string
    readonly replaceTrack?: boolean
  }

  export const OVS_CINEMA_QUALITY_INVARIANT_ZH: string
  export function formatOvsChatContext(input: {
    project: import("*/vendor/workbench-ui.js").CoreProjectDocument
    playheadFrame?: number
    filePath?: string
    outputDir?: string
  }): string

  export type ModelGatewayProviderId = import("*/vendor/workbench-ui.js").ModelGatewayProviderId
  export type ProviderBalanceStatus = import("*/vendor/workbench-ui.js").ProviderBalanceStatus
  export type ProviderBalanceSnapshot = import("*/vendor/workbench-ui.js").ProviderBalanceSnapshot
  export const ProviderBalanceStatusSchema: {
    parse(input: unknown): ProviderBalanceStatus
    safeParse(input: unknown): { success: true; data: ProviderBalanceStatus } | { success: false; error: unknown }
  }
  export const ProviderBalanceSnapshotSchema: {
    parse(input: unknown): ProviderBalanceSnapshot
    safeParse(input: unknown): { success: true; data: ProviderBalanceSnapshot } | { success: false; error: unknown }
  }

  export type TimelineSequence = import("*/vendor/workbench-ui.js").TimelineSequence
  export const TimelineSequenceSchema: typeof import("*/vendor/workbench-ui.js").TimelineSequenceSchema
  export const getActiveTimelineId: typeof import("*/vendor/workbench-ui.js").getActiveTimelineId
  export const getProjectTimelines: typeof import("*/vendor/workbench-ui.js").getProjectTimelines
  export const syncActiveTimelineSnapshot: typeof import("*/vendor/workbench-ui.js").syncActiveTimelineSnapshot
  export const createTimelineInProject: typeof import("*/vendor/workbench-ui.js").createTimelineInProject
  export const duplicateTimelineInProject: typeof import("*/vendor/workbench-ui.js").duplicateTimelineInProject
  export const switchTimelineInProject: typeof import("*/vendor/workbench-ui.js").switchTimelineInProject
  export const renameTimelineInProject: typeof import("*/vendor/workbench-ui.js").renameTimelineInProject
  export const deleteTimelineInProject: typeof import("*/vendor/workbench-ui.js").deleteTimelineInProject
  export const importTimelinesIntoProject: typeof import("*/vendor/workbench-ui.js").importTimelinesIntoProject

  export type SmartMergeConflictPreference = 'prefer_local' | 'prefer_remote'
  export interface SmartMergeConflictEntry {
    readonly scope: string
    readonly field: string
    readonly localValue: unknown
    readonly remoteValue: unknown
    readonly resolution: 'local' | 'remote'
    readonly reason: string
  }
  export interface SmartMergeProjectDocumentsInput {
    readonly base?: import("*/vendor/workbench-ui.js").CoreProjectDocument | null
    readonly local: import("*/vendor/workbench-ui.js").CoreProjectDocument
    readonly remote: import("*/vendor/workbench-ui.js").CoreProjectDocument
    readonly prefer?: SmartMergeConflictPreference
    readonly importConflictingRemoteTimelinesAsCopy?: boolean
    readonly nowIso?: string
  }
  export interface SmartMergeProjectDocumentsResult {
    readonly merged: import("*/vendor/workbench-ui.js").CoreProjectDocument
    readonly mode: 'shared_history_3way' | 'same_project_2way' | 'unrelated_projects'
    readonly conflicts: readonly SmartMergeConflictEntry[]
    readonly backupTimelineIds: readonly string[]
    readonly summaryZh: string
    readonly summaryEn: string
  }
  export function smartMergeProjectDocuments(
    input: SmartMergeProjectDocumentsInput
  ): SmartMergeProjectDocumentsResult

  export type ProjectVisualBible = import("*/vendor/workbench-ui.js").ProjectVisualBible
  export const ProjectVisualBibleSchema: typeof import("*/vendor/workbench-ui.js").ProjectVisualBibleSchema

  export const AESTHETIC_RELEASE_GATE_SCORE: 85
  export const MAX_AESTHETIC_REFINEMENT_ROUNDS: 2
  export const CROSS_SHOT_LUMINANCE_JUMP_WARN_THRESHOLD: 45
  export const CROSS_SHOT_CHROMA_JUMP_WARN_THRESHOLD: 35
  export type AestheticDimensionKey =
    | 'D1_composition'
    | 'D2_color_lut'
    | 'D3_kinetic_type'
    | 'D4_rhythm_av'
    | 'D5_hook_arc'
    | 'D6_visual_purity'
  export const AESTHETIC_DIMENSION_KEYS: readonly AestheticDimensionKey[]
  export const AestheticDimensionKeySchema: {
    parse(input: unknown): AestheticDimensionKey
    safeParse(input: unknown): { success: true; data: AestheticDimensionKey } | { success: false; error: unknown }
  }
  export interface AestheticDimensionSpec {
    readonly key: AestheticDimensionKey
    readonly labelZh: string
    readonly maxPoints: number
    readonly floorPoints: number
    readonly isHardGate: boolean
  }
  export const AESTHETIC_DIMENSION_SPECS: Readonly<Record<AestheticDimensionKey, AestheticDimensionSpec>>
  export interface ObjectiveLumaStats {
    meanYavg: number
    clipHighRatio: number
    maxSceneLumaJump: number
  }
  export const ObjectiveLumaStatsSchema: {
    parse(input: unknown): ObjectiveLumaStats
    safeParse(input: unknown): { success: true; data: ObjectiveLumaStats } | { success: false; error: unknown }
  }
  export interface ObjectiveAudioStats {
    integratedLufs: number
    truePeakDbtp: number
    meanBeatOffsetFrames: number
    midFilmSilenceGapCount: number
    maxMidFilmSilenceGapSec: number
  }
  export const ObjectiveAudioStatsSchema: {
    parse(input: unknown): ObjectiveAudioStats
    safeParse(input: unknown): { success: true; data: ObjectiveAudioStats } | { success: false; error: unknown }
  }
  export interface ObjectiveFrameTelemetry {
    blackFrameRatio: number
    colorbarOrSyntheticDetected: boolean
    overlayCollisionCount: number
    rawPromptLeakDetected: boolean
    missingClipDetected: boolean
    testsrc2Detected: boolean
    primitiveCgDetected: boolean
    faceOrAnatomyArtifactDetected: boolean
    aiSlopMgDetected: boolean
    plasticAiLookDetected: boolean
    collageStyleMismatchDetected: boolean
    crossShotLuminanceJumpMax?: number
    crossShotChromaJumpMax?: number
    lumaStats: ObjectiveLumaStats
    audioStats: ObjectiveAudioStats
  }
  export type ObjectiveFrameTelemetryInput = Omit<
    ObjectiveFrameTelemetry,
    | 'missingClipDetected'
    | 'testsrc2Detected'
    | 'primitiveCgDetected'
    | 'faceOrAnatomyArtifactDetected'
    | 'aiSlopMgDetected'
    | 'plasticAiLookDetected'
    | 'collageStyleMismatchDetected'
    | 'audioStats'
  > & {
    missingClipDetected?: boolean
    testsrc2Detected?: boolean
    primitiveCgDetected?: boolean
    faceOrAnatomyArtifactDetected?: boolean
    aiSlopMgDetected?: boolean
    plasticAiLookDetected?: boolean
    collageStyleMismatchDetected?: boolean
    audioStats: Omit<ObjectiveAudioStats, 'midFilmSilenceGapCount' | 'maxMidFilmSilenceGapSec'> & {
      midFilmSilenceGapCount?: number
      maxMidFilmSilenceGapSec?: number
    }
  }
  export const ObjectiveFrameTelemetrySchema: {
    parse(input: unknown): ObjectiveFrameTelemetry
    safeParse(input: unknown): { success: true; data: ObjectiveFrameTelemetry } | { success: false; error: unknown }
  }
  export interface AestheticDimensionScore {
    maxPoints: number
    floorPoints: number
    earnedPoints: number
    passedFloor: boolean
    notesZh?: string
  }
  export const AestheticDimensionScoreSchema: {
    parse(input: unknown): AestheticDimensionScore
    safeParse(input: unknown): { success: true; data: AestheticDimensionScore } | { success: false; error: unknown }
  }
  export type AestheticDimensionsMap = Record<AestheticDimensionKey, AestheticDimensionScore>
  export const AestheticDimensionsMapSchema: {
    parse(input: unknown): AestheticDimensionsMap
    safeParse(input: unknown): { success: true; data: AestheticDimensionsMap } | { success: false; error: unknown }
  }
  export type AestheticGradeTier = 'S' | 'A' | 'B' | 'REJECT'
  export const AestheticGradeTierSchema: {
    parse(input: unknown): AestheticGradeTier
    safeParse(input: unknown): { success: true; data: AestheticGradeTier } | { success: false; error: unknown }
  }
  export type AestheticRefinementRound = 0 | 1 | 2
  export const AestheticRefinementRoundSchema: {
    parse(input: unknown): AestheticRefinementRound
    safeParse(input: unknown): { success: true; data: AestheticRefinementRound } | { success: false; error: unknown }
  }
  export interface SurgicalCritique {
    clipId: string
    timecodeRange: string
    timecode?: string
    atSec?: number
    violationCode?: string
    preservePassingShots?: boolean
    ownerRoleKey: string
    dimensionKey?: AestheticDimensionKey
    issueZh: string
    exactFixPrescriptionZh: string
  }
  export const SurgicalCritiqueSchema: {
    parse(input: unknown): SurgicalCritique
    safeParse(input: unknown): { success: true; data: SurgicalCritique } | { success: false; error: unknown }
  }
  export interface AestheticEvaluationReport {
    round: AestheticRefinementRound
    totalScore: number
    gradeTier: AestheticGradeTier
    purityHardGatePassed: boolean
    passedReleaseGate: boolean
    purityViolationReasonsZh: string[]
    continuityWarningsZh?: string[]
    dimensions: AestheticDimensionsMap
    telemetry: ObjectiveFrameTelemetry
    surgicalCritiques: SurgicalCritique[]
    summaryZh?: string
  }
  export const AestheticEvaluationReportSchema: {
    parse(input: unknown): AestheticEvaluationReport
    safeParse(input: unknown): { success: true; data: AestheticEvaluationReport } | { success: false; error: unknown }
  }
  export interface PurityHardGateEvaluation {
    readonly passed: boolean
    readonly violationCodes: readonly string[]
    readonly reasonsZh: readonly string[]
  }
  export interface PrimitiveHeroAbuseCheckResult {
    readonly abused: boolean
    readonly matchedPrimitives: readonly string[]
    readonly reasonZh: string
    readonly violationCode?: 'PRIMITIVE_TOY_CG_VETO'
  }
  export interface AiSlopMotionGraphicCheckResult {
    readonly abused: boolean
    readonly matchedPatterns: readonly string[]
    readonly reasonZh: string
    readonly violationCode?: 'AI_SLOP_MG_VETO'
  }
  export interface ViolatingShotSpec {
    readonly clipId: string
    readonly timecode?: string
    readonly timecodeRange?: string
    readonly atSec?: number
    readonly violationCode?: string
    readonly ownerRoleKey?: string
    readonly issueZh?: string
    readonly exactFixPrescriptionZh?: string
  }
  export interface EvaluateAestheticReportInput {
    readonly round: AestheticRefinementRound
    readonly telemetry: ObjectiveFrameTelemetryInput
    readonly dimensionScores: {
      readonly D1_composition: number
      readonly D2_color_lut: number
      readonly D3_kinetic_type: number
      readonly D4_rhythm_av: number
      readonly D5_hook_arc: number
      readonly D6_visual_purity?: number
    }
    readonly dimensionNotesZh?: Partial<Record<AestheticDimensionKey, string>>
    readonly surgicalCritiques?: readonly SurgicalCritique[]
    readonly violatingShots?: readonly ViolatingShotSpec[]
    readonly summaryZh?: string
  }
  export type EvaluateAestheticRubricInput = Omit<EvaluateAestheticReportInput, 'round' | 'dimensionScores'> & {
    readonly round?: AestheticRefinementRound
    readonly dimensionScores?: EvaluateAestheticReportInput['dimensionScores']
  }
  export interface AestheticRefinementDecision {
    readonly shouldAutoRefine: boolean
    readonly nextRound: 1 | 2 | null
    readonly decision: 'PASS_RELEASE_GATE' | 'AUTO_REFINE_TARGETED_CLIPS' | 'CIRCUIT_BREAKER_HUMAN_HANDOFF'
    readonly targetClipIds: readonly string[]
    readonly reasonZh: string
  }
  export function evaluatePurityHardGate(rawTelemetry: ObjectiveFrameTelemetryInput): PurityHardGateEvaluation
  export function detectPrimitiveHeroAbuse(sourceCode: string, shotIntent?: string): PrimitiveHeroAbuseCheckResult
  export function detectAiSlopMotionGraphic(sourceCode: string): AiSlopMotionGraphicCheckResult
  export function evaluateAestheticReport(input: EvaluateAestheticReportInput): AestheticEvaluationReport
  export function evaluateAestheticRubric(input: EvaluateAestheticRubricInput): AestheticEvaluationReport
  export function decideAestheticRefinement(rawReport: AestheticEvaluationReport): AestheticRefinementDecision

  export const MAX_SIM_MUTATIONS_PER_CYCLE: 3
  export const SIM_ACTIVE_RULE_SOFT_PRUNE_THRESHOLD: 20
  export const SIM_ACTIVE_RULE_HARD_CAP: 50
  export const SIM_RETRIEVAL_TOP_K: 5
  export type CreativeSimRuleStatus = 'ADOPTED' | 'ROLLED_BACK'
  export const CreativeSimRuleStatusSchema: {
    parse(input: unknown): CreativeSimRuleStatus
    safeParse(input: unknown): { success: true; data: CreativeSimRuleStatus } | { success: false; error: unknown }
  }
  export interface CreativeSimRule {
    ruleId: string
    createdAtIso: string
    scopeTag: string
    problemClass: string
    hypothesisZh: string
    actionableDirectiveZh: string
    beforeScore: number
    afterScore: number
    rollbackSnapshotHash: string
    status: CreativeSimRuleStatus
  }
  export const CreativeSimRuleSchema: {
    parse(input: unknown): CreativeSimRule
    safeParse(input: unknown): { success: true; data: CreativeSimRule } | { success: false; error: unknown }
  }
  export interface CreativeSimStoreSnapshot {
    schemaVersion: 1
    updatedAtIso: string
    snapshotHash: string
    rules: CreativeSimRule[]
  }
  export const CreativeSimStoreSnapshotSchema: {
    parse(input: unknown): CreativeSimStoreSnapshot
    safeParse(input: unknown): { success: true; data: CreativeSimStoreSnapshot } | { success: false; error: unknown }
  }
  export interface PruneCreativeSimRulesResult {
    readonly rules: readonly CreativeSimRule[]
    readonly activeCount: number
    readonly prunedRuleIds: readonly string[]
    readonly mergedDuplicateCount: number
  }
  export function normalizeSimDirective(directive: string): string
  export function computeSimRuleDedupKey(
    rule: Pick<CreativeSimRule, 'scopeTag' | 'problemClass' | 'actionableDirectiveZh'>
  ): string
  export function computeSimRuleWeight(rule: CreativeSimRule): number
  export function computeSimSnapshotHash(rules: readonly CreativeSimRule[]): string
  export function assertSimCycleMutationBudget<T>(mutations: readonly T[], maxMutations?: number): void
  export function pruneActiveCreativeSimRules(
    rules: readonly CreativeSimRule[],
    options?: { readonly softThreshold?: number; readonly hardCap?: number }
  ): PruneCreativeSimRulesResult
  export function retrieveTopCreativeSimRules(
    rules: readonly CreativeSimRule[],
    scopeTag: string,
    topK?: number
  ): readonly CreativeSimRule[]

  export const TrackSchema: {
    parse(input: unknown): import("*/vendor/workbench-ui.js").CoreTrack
    safeParse(input: unknown): { success: true; data: import("*/vendor/workbench-ui.js").CoreTrack } | { success: false; error: unknown }
  }
  export function isTrackHidden(
    track: Pick<import("*/vendor/workbench-ui.js").CoreTrack, 'hidden' | 'enabled' | 'metadata'>
  ): boolean
  export function trackParticipates(track: import("*/vendor/workbench-ui.js").CoreTrack): boolean
  export type TeamMemberLiveStatus = import("*/vendor/workbench-ui.js").TeamMemberLiveStatus
  export type TeamLiveStatusResult = import("*/vendor/workbench-ui.js").TeamLiveStatusResult
  export function normalizeSessionChatId(raw: string | undefined | null): string
}
