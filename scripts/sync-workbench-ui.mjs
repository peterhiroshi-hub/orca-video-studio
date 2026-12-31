#!/usr/bin/env node
/**
 * Reproducible offline bundler for `@ovs/workbench-ui` (`IcestoneTech/video-studio-core`).
 *
 * Reads `video-studio-core` strictly read-only at pinned commit
 * `dbb6451a1917b8a95235d883d67fcd4cd4a276af`, bundles `@ovs/workbench-ui` and its
 * pure browser dependencies into chunked production ESM files under `src/editor/vendor/`
 * with every single file strictly < 505 KiB (target < 500 KiB for UI component/modal chunks,
 * comfortably below the 512 KiB strict cap and Orca's 1 MiB hard limit),
 * zero `three` / `troika-three-text` / `postprocessing` library bytes,
 * zero `node:*` imports, zero `eval(` / `new Function(`, zero `orca.` globals,
 * zero external `https://` URLs, and 100% MIT / Apache-2.0 / Zlib / OFL-1.1 compliance
 * (no external video engine packages).
 *
 * Usage:
 *   node scripts/sync-workbench-ui.mjs [--core-dir /path/to/video-studio-core]
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { findForbiddenVendorPackage, forbiddenPackageModulePath, forbiddenPackageSpecifier } from './offline-vendor-license.mjs'

const PINNED_CORE_SHA = 'dbb6451a1917b8a95235d883d67fcd4cd4a276af'
const DEFAULT_CORE_DIR = '/Users/mahao/orca/workspaces/video-studio-core/item-1532-akina-v27-core'
const MAX_CHUNK_BYTES = 512 * 1024 // 512 KiB strict budget (< 1 MiB Orca hard limit)
const PROACTIVE_CHUNK_BYTES = 505 * 1024 // 517,120 B proactive safety ceiling for every vendor file
const COMPONENT_CHUNK_TARGET_BYTES = 500 * 1024 // 512,000 B target for workbench-components & workbench-modals
const SECONDARY_MODAL_COMPONENTS = new Set([
  'ViralityAndAttentionModal.tsx',
  'AestheticTasteFeedbackPopover.tsx',
  'TeamSetupWizardModal.tsx',
  'TeamRoleSoulEditorModal.tsx',
  'ModelGatewaySettingsModal.tsx',
  'ExportModal.tsx',
  'ManageStudioBotsDrawer.tsx',
  'ComposerGuardrailPopover.tsx',
  'ComposerModelPopover.tsx',
  'ComposerPlusPopover.tsx',
  'ComposerRepliesPopover.tsx',
  'MemberSessionPopover.tsx',
  'GitHubSyncPopover.tsx',
  'OrcaBotsPopover.tsx',
  'PluginProposalsPopover.tsx',
  'SystemStatusPopover.tsx',
  'ExternalCodeVideoSettings.tsx',
  'FalModelSearchSection.tsx'
])
const SECONDARY_MODAL_COMPONENT_RE = /(?:Modal|Drawer|Popover)\.tsx$/i
const FORBIDDEN_RUNTIME_MODULE_RE = /\/node_modules\/(?:three|troika-three-text|troika-worker-utils|postprocessing)(?:\/|$)|\/(?:three|troika-three-text|postprocessing)@|\/packages\/connector-sdk\/src\/node\//i
const REQUIRED_HEADLESS_EXPORTS = [
  'BROADCAST_MENTION_ALIASES',
  'MATH_EXPLAINER_TEMPLATE_IDS',
  'MATH_EXPLAINER_TEMPLATES',
  'MathExplainerSceneSchema',
  'OvsChatActionSchema',
  'formatOvsChatContext',
  'parseOvsActionsFromReply',
  'extractFallbackLocalMediaActionsFromReply',
  'orcaHistoryFingerprint',
  'parseOrcaCreatorTurn',
  'createBlankStudioProject',
  'createInitialProject',
  'routeRoomMessage',
  'extractRawMentionHandles',
  'createStandaloneProvider',
  'DEFAULT_BUILTIN_OVS_SKILLS',
  'BUILTIN_DIRECTOR_SKILL_IDS',
  'DIRECTOR_SKILLS_CATALOG',
  'DIRECTOR_SKILLS_UPSTREAM_SOURCE',
  'getDirectorSkillById',
  'getDirectorSkillsForRole',
  'isBuiltinDirectorSkillId',
  'matchExplicitDirectorSkillIdInText',
  'buildOvsContextHeader',
  'splitRoleSoulSections',
  'AssetReferenceKindSchema',
  'ASSET_KIND_SUBDIR_MAP',
  'getAssetSubdirForKind',
  'AssetReferenceSchema',
  'RegisterAsAssetInputSchema',
  'PlaceOnTrackInputSchema',
  'SafeAssetIdSchema',
  'SafeAssetIdsSchema',
  'UniversalProviderInvokeRequestSchema',
  'UniversalProviderInvokeResponseSchema',
  'OVS_CINEMA_QUALITY_INVARIANT_ZH',
  'ProviderBalanceStatusSchema',
  'ProviderBalanceSnapshotSchema',
  'TimelineSequenceSchema',
  'getActiveTimelineId',
  'getProjectTimelines',
  'syncActiveTimelineSnapshot',
  'createTimelineInProject',
  'duplicateTimelineInProject',
  'switchTimelineInProject',
  'renameTimelineInProject',
  'deleteTimelineInProject',
  'importTimelinesIntoProject',
  'ProjectVisualBibleSchema',
  'evaluatePurityHardGate',
  'evaluateAestheticReport',
  'evaluateAestheticRubric',
  'CROSS_SHOT_LUMINANCE_JUMP_WARN_THRESHOLD',
  'CROSS_SHOT_CHROMA_JUMP_WARN_THRESHOLD',
  'smartMergeProjectDocuments',
  'validateProjectInvariants',
  'ReadMemberSessionHistoryInputSchema',
  'ReadMemberSessionHistoryResultSchema',
  'TrackSchema',
  'isTrackHidden',
  'trackParticipates',
  'normalizeSessionChatId'
]

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const REPO_ROOT = path.resolve(__dirname, '..')
const VENDOR_DIR = path.join(REPO_ROOT, 'src', 'editor', 'vendor')

function parseArgs(argv) {
  let coreDir = process.env.OVS_CORE_DIR || DEFAULT_CORE_DIR
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--core-dir' && argv[i + 1]) {
      coreDir = argv[i + 1]
      i += 1
    }
  }
  return { coreDir: fs.realpathSync(path.resolve(coreDir)) }
}

function assertPinnedCoreRepo(coreDir) {
  if (!fs.existsSync(coreDir)) {
    throw new Error(`video-studio-core directory not found: ${coreDir}`)
  }
  const head = execFileSync('git', ['-C', coreDir, 'rev-parse', 'HEAD'], {
    encoding: 'utf8'
  }).trim()
  if (head !== PINNED_CORE_SHA) {
    throw new Error(
      `video-studio-core HEAD mismatch: expected pinned ${PINNED_CORE_SHA}, got ${head}`
    )
  }
  const dirtyBefore = execFileSync('git', ['-C', coreDir, 'status', '--porcelain'], {
    encoding: 'utf8'
  }).trim()
  if (dirtyBefore) throw new Error('Pinned video-studio-core worktree must be clean')
  return { head, dirtyBefore }
}

function isObjectPropertyKey(src, startIdx, endIdx) {
  let left = startIdx - 1
  while (left >= 0 && /\s/.test(src[left])) left -= 1
  if (left < 0 || (src[left] !== '{' && src[left] !== ',')) return false

  let right = endIdx
  while (right < src.length && /\s/.test(src[right])) right += 1
  return right < src.length && src[right] === ':'
}

function sanitizeOfflineChunk(code, { isJsChunk = true } = {}) {
  let out = code
  if (isJsChunk) {
    // 1. Preserve React DOM's 5 built-in W3C XML namespace constants as runtime string
    // concatenations before generic `https?://` -> `ovs-offline://` rewriting, so
    // `createElementNS` still creates genuine SVGSVGElement/MathML/XHTML nodes.
    out = out.replace(
      /(?<!\\)(["'])http:\/\/(www\.w3\.org\/(?:2000\/svg|1999\/xhtml|1998\/Math\/MathML|1999\/xlink|XML\/1998\/namespace))\1/g,
      (full, _quote, nsPath, offset, src) => {
        if (isObjectPropertyKey(src, offset, offset + full.length)) return full
        return `("http:"+"//${nsPath}")`
      }
    )
    // 2. Preserve bare quoted protocol prefix checks (e.g., `startsWith("https://")` / `"http://"`)
    // without touching non-bare URLs or object property keys.
    out = out.replace(
      /(?<!\\)(["'])(https?:)\/\/\1/g,
      (full, _quote, scheme, offset, src) => {
        if (isObjectPropertyKey(src, offset, offset + full.length)) return full
        return `("${scheme}"+"//")`
      }
    )
  }
  // Rewrite external non-loopback http(s):// endpoint strings and React error-decoder
  // doc URLs into offline-safe non-network `ovs-offline://` identifiers so the sandboxed
  // customEditor bundle contains zero external network URLs and never attempts remote fetches.
  return out.replace(/https?:\/\/(?!127\.0\.0\.1|localhost)([a-zA-Z0-9._:/?=&%#+-]*)/gi, (_, rest) => {
    return `ovs-offline://${rest}`
  })
}

function sha256(buf) {
  return createHash('sha256').update(buf).digest('hex')
}

async function main() {
  const { coreDir } = parseArgs(process.argv.slice(2))
  const { head, dirtyBefore } = assertPinnedCoreRepo(coreDir)

  const viteModulePath = path.join(
    coreDir,
    'apps',
    'workbench',
    'node_modules',
    'vite',
    'dist',
    'node',
    'index.js'
  )
  const reactPluginPath = path.join(
    coreDir,
    'apps',
    'workbench',
    'node_modules',
    '@vitejs',
    'plugin-react',
    'dist',
    'index.js'
  )
  if (!fs.existsSync(viteModulePath)) {
    throw new Error(`Vite not found in video-studio-core workbench node_modules: ${viteModulePath}`)
  }

  const { build } = await import(pathToFileURL(viteModulePath).href)
  const reactPluginMod = await import(pathToFileURL(reactPluginPath).href)
  const reactPlugin = reactPluginMod.default ?? reactPluginMod

  const tmpRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-workbench-ui-build-')))
  const entryPath = path.join(tmpRoot, 'entry.tsx')
  const schemaEntryPath = path.join(coreDir, 'packages/core-schema/src/project.ts')
  const buildOutDir = path.join(tmpRoot, 'dist')

  const entrySource = `
import React from "react";
import { createRoot, type Root } from "react-dom/client";
import {
  WorkbenchApp,
  WorkbenchStore,
  MultiBotCursorLayer,
  VisualTreatmentCard,
  AestheticScoreBadge,
  AestheticTasteFeedbackPopover,
  isBotPresenceActive,
  resolveActiveClipTransitionAtPlayhead,
  resolveClipCommercialMotion,
  type WorkbenchAppProps,
  type WorkbenchHostAdapter,
  type WorkbenchStage,
  type WorkbenchTheme,
  type WorkbenchLocale,
  type ProjectResourceMediaKind,
  type ProjectResourceCategory,
  type ProjectResourceSourceTag,
  type ProjectResourceItem,
  type ListProjectResourcesResult,
  type RevealProjectResourceResult,
  type VaultSecretsListResult,
  type VaultSecretUpsertInput,
  type VaultSecretUpsertResult,
  type VaultSecretDeleteResult,
  type VaultSecretVerifyResult,
  type VaultSecretFetchBalanceResult,
} from "@ovs/workbench-ui";
import {
  COMMERCIAL_MOTION_TEMPLATE_IDS,
  COMMERCIAL_MOTION_TEMPLATES,
  CommercialMotionBaseParamsSchema,
  CommercialMotionTemplateIdSchema,
  MOTION_3D_PRESETS,
  PROGRAMMATIC_MOTION_TEMPLATES,
  getMotion3DPreset,
  getProgrammaticMotionTemplate,
  listCommercialMotionTemplates,
  listMotion3DPresets,
  listProgrammaticMotionTemplates,
  type CommercialMotionParams,
  type CommercialMotionTemplateId,
  type CommercialMotionTemplateMeta,
  type Motion3DPresetMeta,
  type ProgrammaticMotionTemplateMeta,
} from "@ovs/ae-bridge";
import {
  ALL_IN_ONE_BANNED_JARGON_TOKENS,
  BANNED_TEAM_JARGON_TOKENS,
  BOT_ROLE_DEFAULTS,
  BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  BUILTIN_DIRECTOR_SKILL_IDS,
  BuiltinDirectorSkillIdSchema,
  CLIP_TRANSITION_PRESET_IDS,
  ClipTransitionPresetIdSchema,
  ClipTransitionSchema,
  DEFAULT_FAL_MODEL_CATALOG,
  DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  DEFAULT_POSTPROCESSING_STACK,
  DIRECTOR_SKILLS_CATALOG,
  DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  DirectorSkillCatalogEntrySchema,
  DirectorSkillUpstreamSourceSchema,
  MIT_GL_TRANSITION_MANIFEST,
  MATH_EXPLAINER_TEMPLATE_IDS,
  MATH_EXPLAINER_TEMPLATES,
  MathExplainerSceneSchema,
  MOTION_3D_PRESET_IDS,
  Motion3DPresetIdSchema,
  Motion3DSceneSchema,
  ORCA_PLUGIN_INSTALL_COMMAND,
  OVS_CORE_SCHEMA_VERSION,
  PRESET_VIDEO_TEAM_TEMPLATES,
  PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  PostprocessingStackSchema,
  ProgrammaticMotionParamsSchema,
  ProgrammaticMotionSceneSchema,
  ProgrammaticMotionTemplateIdSchema,
  TEAM_CREATION_HANDOFF_HINT_ZH,
  createDefaultPostprocessingStack,
  getMitTransitionManifestEntry,
  listMitTransitionPresets,
  ActiveStudioSessionPointerSchema,
  BotActionEventSchema,
  BotDrivenParameterPatchSchema,
  BotPresenceStateSchema,
  CollaborationRoomStateSchema,
  GitHubBindingStateSchema,
  GitHubBotActionRequestSchema,
  NeedsMeDecisionCardSchema,
  OrcaBotServerInfoSchema,
  OrcaHostProbeResultSchema,
  OrcaHostProbeResultV2Schema,
  PluginSidebarCockpitStateSchema,
  ProjectDocumentSchema,
  ProposeNewStudioBotResultSchema,
  ProjectVisualBibleSchema,
  ReadMemberSessionHistoryInputSchema,
  ReadMemberSessionHistoryResultSchema,
  TimelineSequenceSchema,
  StudioBotCapabilityRecordSchema,
  StudioCarrierModeSchema,
  StudioHostCapabilitiesSchema,
  TeamProvisioningError,
  TeamProvisioningResultSchema,
  applyConfirmedBotPatchToProject,
  applyTimelineEditProposalInProject,
  assertSafeCliBotRef,
  buildGuidedGroupSetupPayload,
  buildMultiBotCollabPrompt,
  buildSanitizedOfferCommand,
  buildSingleBotCreationPromptZh,
  buildSingleBotCreationTargetHintZh,
  buildTeamCreationBotPromptZh,
  classifyStudioBotLinkState,
  createBuiltinLocalPerspectiveBots,
  createDefaultCollaborationRoomState,
  createDefaultHarnessManifest,
  createInitialProject,
  createRationalTime,
  createStudioHostCapabilities,
  createTimeRange,
  createTimelineInProject,
  deleteTimelineInProject,
  duplicateTimelineInProject,
  fromBridgeV1ApplyBotPatch,
  fromBridgeV1GitHubSyncAction,
  getActiveTimelineId,
  getDirectorSkillById,
  getDirectorSkillsForRole,
  getProjectTimelines,
  importTimelinesIntoProject,
  inspectTimelineForProject,
  isBuiltinDirectorSkillId,
  matchExplicitDirectorSkillIdInText,
  proposeTimelineEditInProject,
  renameTimelineInProject,
  routeRoomMessage,
  sanitizeSafeCliBotRef,
  searchOfflineFalModels,
  selectModelForShot,
  switchTimelineInProject,
  syncActiveTimelineSnapshot,
  toBridgeV1Snapshot,
  validateProjectInvariants,
  type ActiveStudioSessionPointer,
  type AgentModelRoutingDecision,
  type BotActionEvent,
  type BotDrivenParameterPatch,
  type BotMcpInstallStatus,
  type BotPresenceState,
  type BotRoleId,
  type BuiltinDirectorSkillId,
  type ClipTransition,
  type ClipTransitionPresetId,
  type CollaborationRoomMessage,
  type CollaborationRoomState,
  type CreateGitCheckpointResult,
  type DirectorSkillCatalogEntry,
  type EnsureBotVideoStudioMcpInput,
  type EnsureBotVideoStudioMcpResult,
  type EnsureSessionInput,
  type EnsureSessionResult,
  type GitHubAccountContextResult,
  type GitHubAccountRepoSummary,
  type GitHubBindingState,
  type GitHubBotActionKind,
  type GitHubBotActionRequestInput,
  type GitRollbackResult,
  type GitVersionCommitSummary,
  type GitVersionHistoryResult,
  type LocalProjectSummary,
  type MemberSessionState,
  type MemberSessionSummary,
  type MitGlTransitionManifestEntry,
  type ModelGatewayProviderId,
  type ModelPoolSelectionConfig,
  type Motion3DPresetId,
  type Motion3DScene,
  type Motion3DSceneInput,
  type NeedsMeDecisionCard,
  type OpenKnownProjectResult,
  type OrcaBotsConnectionState,
  type OrcaHostProbeResult,
  type OrcaHostProbeResultV2,
  type PendingTimelineEditProposal,
  type PluginSidebarCockpitState,
  type PostprocessingStack,
  type PostprocessingStackInput,
  type PreviewProxyReadyEvent,
  type ProjectVisualBible,
  type ProgrammaticMotionParams,
  type ProgrammaticMotionParamsInput,
  type ProgrammaticMotionScene,
  type ProgrammaticMotionSceneInput,
  type ProgrammaticMotionTemplateId,
  type ProjectDocument,
  type ProviderBalanceSnapshot,
  type ProviderBalanceStatus,
  type PublicSecretVaultRecord,
  type ReadMemberSessionHistoryInput,
  type ReadMemberSessionHistoryResult,
  type RenameSessionResult,
  type SecretVaultStorageBackend,
  type SecretVerifyStatus,
  type StudioBotCapabilityRecord,
  type StudioCarrierMode,
  type StudioHostCapabilities,
  type TeamProvisioningResult,
  type TimelineInspectSnapshot,
  type TimelineSequence,
} from "@ovs/core-schema";

export const VENDOR_PROVENANCE = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: ${JSON.stringify(PINNED_CORE_SHA)},
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: OVS_CORE_SCHEMA_VERSION,
});

export interface MountedWorkbenchHandle {
  rerender(nextProps: WorkbenchAppProps): void;
  unmount(): void;
}

export function mountWorkbenchUi(
  container: HTMLElement,
  props: WorkbenchAppProps,
): MountedWorkbenchHandle {
  const root: Root = createRoot(container);
  root.render(React.createElement(WorkbenchApp, props));
  return {
    rerender(nextProps: WorkbenchAppProps) {
      root.render(React.createElement(WorkbenchApp, nextProps));
    },
    unmount() {
      root.unmount();
    },
  };
}

export {
  WorkbenchApp,
  WorkbenchStore,
  MultiBotCursorLayer,
  VisualTreatmentCard,
  AestheticScoreBadge,
  AestheticTasteFeedbackPopover,
  isBotPresenceActive,
  resolveActiveClipTransitionAtPlayhead,
  resolveClipCommercialMotion,
  ALL_IN_ONE_BANNED_JARGON_TOKENS,
  BANNED_TEAM_JARGON_TOKENS,
  BOT_ROLE_DEFAULTS,
  BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  BUILTIN_DIRECTOR_SKILL_IDS,
  BuiltinDirectorSkillIdSchema,
  CLIP_TRANSITION_PRESET_IDS,
  ClipTransitionPresetIdSchema,
  ClipTransitionSchema,
  COMMERCIAL_MOTION_TEMPLATE_IDS,
  COMMERCIAL_MOTION_TEMPLATES,
  CommercialMotionBaseParamsSchema,
  CommercialMotionTemplateIdSchema,
  DEFAULT_FAL_MODEL_CATALOG,
  DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  DEFAULT_POSTPROCESSING_STACK,
  DIRECTOR_SKILLS_CATALOG,
  DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  DirectorSkillCatalogEntrySchema,
  DirectorSkillUpstreamSourceSchema,
  MIT_GL_TRANSITION_MANIFEST,
  MATH_EXPLAINER_TEMPLATE_IDS,
  MATH_EXPLAINER_TEMPLATES,
  MathExplainerSceneSchema,
  MOTION_3D_PRESET_IDS,
  MOTION_3D_PRESETS,
  Motion3DPresetIdSchema,
  Motion3DSceneSchema,
  ORCA_PLUGIN_INSTALL_COMMAND,
  OVS_CORE_SCHEMA_VERSION,
  PRESET_VIDEO_TEAM_TEMPLATES,
  PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  PROGRAMMATIC_MOTION_TEMPLATES,
  PostprocessingStackSchema,
  ProgrammaticMotionParamsSchema,
  ProgrammaticMotionSceneSchema,
  ProgrammaticMotionTemplateIdSchema,
  TEAM_CREATION_HANDOFF_HINT_ZH,
  createDefaultPostprocessingStack,
  getMitTransitionManifestEntry,
  getMotion3DPreset,
  getProgrammaticMotionTemplate,
  listCommercialMotionTemplates,
  listMitTransitionPresets,
  listMotion3DPresets,
  listProgrammaticMotionTemplates,
  ActiveStudioSessionPointerSchema,
  BotActionEventSchema,
  BotDrivenParameterPatchSchema,
  BotPresenceStateSchema,
  CollaborationRoomStateSchema,
  GitHubBindingStateSchema,
  GitHubBotActionRequestSchema,
  NeedsMeDecisionCardSchema,
  OrcaBotServerInfoSchema,
  OrcaHostProbeResultSchema,
  OrcaHostProbeResultV2Schema,
  PluginSidebarCockpitStateSchema,
  ProjectDocumentSchema,
  ProposeNewStudioBotResultSchema,
  ProjectVisualBibleSchema,
  ReadMemberSessionHistoryInputSchema,
  ReadMemberSessionHistoryResultSchema,
  TimelineSequenceSchema,
  StudioBotCapabilityRecordSchema,
  StudioCarrierModeSchema,
  StudioHostCapabilitiesSchema,
  TeamProvisioningError,
  TeamProvisioningResultSchema,
  applyConfirmedBotPatchToProject,
  applyTimelineEditProposalInProject,
  assertSafeCliBotRef,
  buildGuidedGroupSetupPayload,
  buildMultiBotCollabPrompt,
  buildSanitizedOfferCommand,
  buildSingleBotCreationPromptZh,
  buildSingleBotCreationTargetHintZh,
  buildTeamCreationBotPromptZh,
  classifyStudioBotLinkState,
  createBuiltinLocalPerspectiveBots,
  createDefaultCollaborationRoomState,
  createDefaultHarnessManifest,
  createInitialProject,
  createRationalTime,
  createStudioHostCapabilities,
  createTimeRange,
  createTimelineInProject,
  deleteTimelineInProject,
  duplicateTimelineInProject,
  fromBridgeV1ApplyBotPatch,
  fromBridgeV1GitHubSyncAction,
  getActiveTimelineId,
  getDirectorSkillById,
  getDirectorSkillsForRole,
  getProjectTimelines,
  importTimelinesIntoProject,
  inspectTimelineForProject,
  isBuiltinDirectorSkillId,
  matchExplicitDirectorSkillIdInText,
  proposeTimelineEditInProject,
  renameTimelineInProject,
  routeRoomMessage,
  sanitizeSafeCliBotRef,
  searchOfflineFalModels,
  selectModelForShot,
  switchTimelineInProject,
  syncActiveTimelineSnapshot,
  toBridgeV1Snapshot,
  validateProjectInvariants,
};
export type {
  WorkbenchAppProps,
  WorkbenchHostAdapter,
  WorkbenchStage,
  WorkbenchTheme,
  WorkbenchLocale,
  ProjectResourceMediaKind,
  ProjectResourceCategory,
  ProjectResourceSourceTag,
  ProjectResourceItem,
  ListProjectResourcesResult,
  RevealProjectResourceResult,
  VaultSecretsListResult,
  VaultSecretUpsertInput,
  VaultSecretUpsertResult,
  VaultSecretDeleteResult,
  VaultSecretVerifyResult,
  VaultSecretFetchBalanceResult,
  ActiveStudioSessionPointer,
  AgentModelRoutingDecision,
  BotActionEvent,
  BotDrivenParameterPatch,
  BotMcpInstallStatus,
  BotPresenceState,
  BotRoleId,
  BuiltinDirectorSkillId,
  ClipTransition,
  ClipTransitionPresetId,
  CollaborationRoomMessage,
  CollaborationRoomState,
  CommercialMotionParams,
  CommercialMotionTemplateId,
  CommercialMotionTemplateMeta,
  CreateGitCheckpointResult,
  DirectorSkillCatalogEntry,
  EnsureBotVideoStudioMcpInput,
  EnsureBotVideoStudioMcpResult,
  EnsureSessionInput,
  EnsureSessionResult,
  GitHubAccountContextResult,
  GitHubAccountRepoSummary,
  GitHubBindingState,
  GitHubBotActionKind,
  GitHubBotActionRequestInput,
  GitRollbackResult,
  GitVersionCommitSummary,
  GitVersionHistoryResult,
  LocalProjectSummary,
  MemberSessionState,
  MemberSessionSummary,
  MitGlTransitionManifestEntry,
  ModelGatewayProviderId,
  ModelPoolSelectionConfig,
  Motion3DPresetId,
  Motion3DPresetMeta,
  Motion3DScene,
  Motion3DSceneInput,
  NeedsMeDecisionCard,
  OpenKnownProjectResult,
  OrcaBotsConnectionState,
  OrcaHostProbeResult,
  OrcaHostProbeResultV2,
  PendingTimelineEditProposal,
  PluginSidebarCockpitState,
  PostprocessingStack,
  PostprocessingStackInput,
  PreviewProxyReadyEvent,
  ProjectVisualBible,
  ProgrammaticMotionParams,
  ProgrammaticMotionParamsInput,
  ProgrammaticMotionScene,
  ProgrammaticMotionSceneInput,
  ProgrammaticMotionTemplateId,
  ProgrammaticMotionTemplateMeta,
  ProjectDocument,
  ProviderBalanceSnapshot,
  ProviderBalanceStatus,
  PublicSecretVaultRecord,
  ReadMemberSessionHistoryInput,
  ReadMemberSessionHistoryResult,
  RenameSessionResult,
  SecretVaultStorageBackend,
  SecretVerifyStatus,
  StudioBotCapabilityRecord,
  StudioCarrierMode,
  StudioHostCapabilities,
  TeamProvisioningResult,
  TimelineInspectSnapshot,
  TimelineSequence,
};
`

  fs.writeFileSync(entryPath, entrySource, 'utf8')

  const workbenchNodeModules = path.join(coreDir, 'apps', 'workbench', 'node_modules')
  const pkgSrc = (name) => path.join(coreDir, 'packages', name, 'src', 'index.ts')

  const prevNodeEnv = process.env.NODE_ENV
  process.env.NODE_ENV = 'production'

  let transformedHeadlessSchema = false
  try {
    await build({
      root: tmpRoot,
      configFile: false,
      logLevel: 'warn',
      plugins: [
        reactPlugin(),
        {
          name: 'ovs-headless-schema-exports',
          transform(code, id) {
            if (id !== schemaEntryPath) return null
            transformedHeadlessSchema = true
            // Keep the headless API's stable names in the existing schema entry.
            return `${code}
              export * from "./mathExplainer.js";
              export { OvsChatActionSchema, ImportLocalMediaActionSchema, formatOvsChatContext, parseOvsActionsFromReply, extractFallbackLocalMediaActionsFromReply } from "./ovsChatActions.js";
              export { orcaHistoryFingerprint, parseOrcaCreatorTurn, normalizeSessionChatId } from "./orcaGroupHistory.js";
              export { BROADCAST_MENTION_ALIASES, routeRoomMessage, extractRawMentionHandles } from "./dualCarrierCollab.js";
              export * from "./orchestrationProvider.js";
              export * from "./directorSkillsCatalog.js";
              export * from "./universalProviderContracts.js";
              export {
                AssetReferenceKindSchema,
                ASSET_KIND_SUBDIR_MAP,
                getAssetSubdirForKind,
                AssetReferenceSchema,
                FramingAnchorSchema,
              } from "./consistency.js";
              export { OVS_CINEMA_QUALITY_INVARIANT_ZH } from "./ovsChatActions.js";
              export { createRationalTime, createTimeRange } from "./rationalTime.js";
              export { ClipSchema, TrackSchema, isTrackHidden, trackParticipates } from "./timeline.js";
              export { ProviderBalanceStatusSchema, ProviderBalanceSnapshotSchema } from "./modelGatewayContracts.js";
              export * from "./multiTimeline.js";
              export * from "./aestheticRubric.js";
              export * from "./projectSmartMerge.js";
              export { validateProjectInvariants } from "./invariants.js";
            `
          }
        },
        {
          name: 'ovs-offline-purity-sanitize',
          resolveId(source) {
            if (forbiddenPackageSpecifier.test(source)) {
              throw new Error(`Forbidden external engine package import: ${source}`)
            }
            if (/^(?:three|troika-three-text|postprocessing)(?:\/|$)/.test(source)) {
              throw new Error(`Forbidden heavy 3D package import in plugin vendor bundle: ${source}`)
            }
            return null
          },
          load(id) {
            const normalized = id.replace(/\\/g, '/')
            if (FORBIDDEN_RUNTIME_MODULE_RE.test(normalized) || forbiddenPackageModulePath.test(normalized) || /\.py$/i.test(normalized)) {
              throw new Error(`Forbidden runtime module loaded into plugin vendor bundle: ${id}`)
            }
            return null
          },
          generateBundle(_options, bundle) {
            for (const [fileName, output] of Object.entries(bundle)) {
              if (output.type === 'chunk') {
                const isJsChunk = /\.(?:[cm]?js)$/i.test(fileName)
                output.code = sanitizeOfflineChunk(output.code, { isJsChunk })
              }
            }
          }
        }
      ],
      define: {
        'process.env.NODE_ENV': JSON.stringify('production')
      },
      resolve: {
        dedupe: ['react', 'react-dom', 'zod'],
        alias: [
          { find: /^@ovs\/workbench-ui$/, replacement: pkgSrc('workbench-ui') },
          { find: /^@ovs\/core-schema$/, replacement: pkgSrc('core-schema') },
          { find: /^@ovs\/connector-sdk$/, replacement: pkgSrc('connector-sdk') },
          { find: /^@ovs\/timeline-engine$/, replacement: pkgSrc('timeline-engine') },
          { find: /^@ovs\/ai-providers$/, replacement: pkgSrc('ai-providers') },
          { find: /^@ovs\/webgpu-compositor$/, replacement: pkgSrc('webgpu-compositor') },
          { find: /^@ovs\/export-interop$/, replacement: pkgSrc('export-interop') },
          { find: /^@ovs\/ae-bridge$/, replacement: pkgSrc('ae-bridge') },
          { find: /^@ovs\/consistency-engine$/, replacement: pkgSrc('consistency-engine') },
          { find: /^@ovs\/audio-consistency$/, replacement: pkgSrc('audio-consistency') },
          { find: /^react\/jsx-runtime$/, replacement: path.join(workbenchNodeModules, 'react', 'jsx-runtime.js') },
          { find: /^react\/jsx-dev-runtime$/, replacement: path.join(workbenchNodeModules, 'react', 'jsx-runtime.js') },
          { find: /^react-dom\/client$/, replacement: path.join(workbenchNodeModules, 'react-dom', 'client.js') },
          { find: /^react-dom$/, replacement: path.join(workbenchNodeModules, 'react-dom', 'index.js') },
          { find: /^react$/, replacement: path.join(workbenchNodeModules, 'react', 'index.js') },
          {
            find: /^zod$/,
            replacement: path.join(
              coreDir,
              'packages',
              'workbench-ui',
              'node_modules',
              'zod',
              'index.js'
            )
          },
          {
            find: /^animejs$/,
            replacement: path.join(
              coreDir,
              'packages',
              'ae-bridge',
              'node_modules',
              'animejs',
              'dist',
              'modules',
              'index.js'
            )
          }
        ]
      },
      build: {
        outDir: buildOutDir,
        emptyOutDir: true,
        target: 'es2022',
        minify: 'esbuild',
        sourcemap: false,
        cssCodeSplit: false,
        lib: {
          entry: {
            'workbench-ui': entryPath,
            'core-schema': schemaEntryPath
          },
          formats: ['es'],
          fileName: (_, entryName) => `${entryName}.js`
        },
        rollupOptions: {
          external: [],
          // Keep the Node-facing names while allowing browser internals to share
          // the same schema chunk instead of generating an extra entry facade.
          preserveEntrySignatures: 'allow-extension',
          output: {
            format: 'es',
            entryFileNames: '[name].js',
            chunkFileNames: '[name].js',
            manualChunks(id) {
              const normalized = id.replace(/\\/g, '/')
              if (
                normalized.includes('/node_modules/react/') ||
                normalized.includes('/node_modules/react-dom/') ||
                normalized.includes('/node_modules/scheduler/') ||
                normalized.includes('/react@') ||
                normalized.includes('/react-dom@') ||
                normalized.includes('/scheduler@')
              ) {
                return 'react-vendor'
              }
              if (
                normalized.includes('/node_modules/zod/') ||
                normalized.includes('/zod@')
              ) {
                return 'zod-vendor'
              }
              if (
                normalized.includes('/node_modules/animejs/') ||
                normalized.includes('/animejs@')
              ) {
                return 'anime-vendor'
              }
              if (normalized.includes('/packages/core-schema/')) {
                return 'core-schema'
              }
              if (
                normalized.includes('/packages/workbench-ui/src/components/') &&
                !normalized.endsWith('/WorkbenchApp.tsx')
              ) {
                const base = path.posix.basename(normalized)
                if (SECONDARY_MODAL_COMPONENTS.has(base) || SECONDARY_MODAL_COMPONENT_RE.test(base)) {
                  return 'workbench-modals'
                }
                return 'workbench-components'
              }
              if (
                normalized.includes('/packages/connector-sdk/') ||
                normalized.includes('/packages/timeline-engine/') ||
                normalized.includes('/packages/ai-providers/') ||
                normalized.includes('/packages/webgpu-compositor/') ||
                normalized.includes('/packages/export-interop/') ||
                normalized.includes('/packages/ae-bridge/') ||
                normalized.includes('/packages/consistency-engine/') ||
                normalized.includes('/packages/audio-consistency/')
              ) {
                return 'ovs-engines'
              }
              return undefined
            }
          }
        }
      }
    })

    if (!transformedHeadlessSchema) {
      throw new Error(`Headless schema export transform did not run for ${schemaEntryPath}`)
    }
    fs.writeFileSync(path.join(tmpRoot, 'package.json'), '{"type":"module"}\n')
    const headless = await import(pathToFileURL(path.join(buildOutDir, 'core-schema.js')).href)
    const missingHeadlessExports = REQUIRED_HEADLESS_EXPORTS.filter((name) => !Object.hasOwn(headless, name))
    if (missingHeadlessExports.length > 0) {
      throw new Error(`core-schema.js missing required headless exports: ${missingHeadlessExports.join(', ')}`)
    }

    const banner = `/* Bundled offline from IcestoneTech/video-studio-core@${PINNED_CORE_SHA} (@ovs/workbench-ui) */\n`
    const chunks = new Map()

    const emittedFiles = fs.readdirSync(buildOutDir).sort()
    for (const fileName of emittedFiles) {
      const srcFile = path.join(buildOutDir, fileName)
      const stat = fs.statSync(srcFile)
      if (!stat.isFile()) continue
      chunks.set(fileName, `${banner}${fs.readFileSync(srcFile, 'utf8')}`)
    }

    // Keep the receipt button at one text line even when a neighboring proposal wraps.
    // Emit the same CSS for the standalone stylesheet and Orca's zero-fetch frame.
    const rawCssPath = path.join(coreDir, 'packages', 'workbench-ui', 'src', 'styles.css')
    const css = `${fs.readFileSync(rawCssPath, 'utf8')}\n.ovs-chat-action-receipt > button { align-self: center; }\n`
    chunks.set('workbench-ui.css', `${banner}${css}`)
    chunks.set('workbench-ui-styles.js', `${banner}export const WORKBENCH_UI_CSS = ${JSON.stringify(css)};\n`)

    // Verify offline purity & chunk budgets on every generated file
    const provenanceFiles = []
    for (const [fileName, text] of chunks) {
      const buf = Buffer.from(text)
      if (buf.byteLength >= MAX_CHUNK_BYTES) {
        throw new Error(
          `Chunk ${fileName} is ${buf.byteLength} bytes, reaching/exceeding ${MAX_CHUNK_BYTES} B strict budget`
        )
      }
      if (buf.byteLength >= PROACTIVE_CHUNK_BYTES) {
        throw new Error(
          `Chunk ${fileName} is ${buf.byteLength} bytes, reaching/exceeding ${PROACTIVE_CHUNK_BYTES} B (< 505 KiB) proactive budget`
        )
      }
      if (
        (fileName === 'workbench-components.js' || fileName === 'workbench-modals.js') &&
        buf.byteLength >= COMPONENT_CHUNK_TARGET_BYTES
      ) {
        throw new Error(
          `Chunk ${fileName} is ${buf.byteLength} bytes, reaching/exceeding ${COMPONENT_CHUNK_TARGET_BYTES} B (< 500 KiB) component/modal target`
        )
      }
      if (fileName.endsWith('.d.ts')) {
        throw new Error(`Forbidden .d.ts file found in vendor output: ${fileName}`)
      }
      if (/\bfrom\s*["']node:|import\s*\(\s*["']node:|require\s*\(\s*["']node:/.test(text)) {
        throw new Error(`Forbidden node:* import found in ${fileName}`)
      }
      if (/\beval\s*\(|\bnew\s+Function\s*\(/.test(text)) {
        throw new Error(`Forbidden eval()/new Function() found in ${fileName}`)
      }
      if (/\bfetch\s*\(|\.\s*fetch\b|\bXMLHttpRequest\b|\bWebSocket\b/.test(text)) {
        throw new Error(`Forbidden runtime network API (fetch/XMLHttpRequest/WebSocket) found in ${fileName}`)
      }
      if (/\borca\s*\./.test(text)) {
        throw new Error(`Forbidden direct orca.* global reference found in ${fileName}`)
      }
      if (findForbiddenVendorPackage(text, fileName)) {
        throw new Error(`Forbidden external engine package reference found in ${fileName}`)
      }
      if (/\b(?:WebGLRenderer|troika-three-text|EffectComposer|RenderPass|EffectPass|BloomEffect|GlitchEffect|GodRaysEffect)\b/.test(text)) {
        throw new Error(`Forbidden heavy Three.js / troika-three-text / postprocessing runtime symbol found in ${fileName}`)
      }
      const urlMatch = text.match(/https?:\/\/(?!127\.0\.0\.1|localhost)[^\s"'`)]+/i)
      if (urlMatch) {
        throw new Error(`Forbidden external URL found in ${fileName}: ${urlMatch[0]}`)
      }
      provenanceFiles.push({
        file: fileName,
        bytes: buf.byteLength,
        sha256: sha256(buf)
      })
    }

    const provenance = {
      sourceRepo: 'IcestoneTech/video-studio-core',
      sourceCommit: head,
      pinnedCommit: head,
      packageName: '@ovs/workbench-ui',
      maxChunkBudgetBytes: MAX_CHUNK_BYTES,
      files: provenanceFiles
    }
    // Confirm read-only video-studio-core was never dirtied
    const dirtyAfter = execFileSync('git', ['-C', coreDir, 'status', '--porcelain'], {
      encoding: 'utf8'
    }).trim()
    if (dirtyAfter !== dirtyBefore) {
      throw new Error(`video-studio-core worktree changed during build!`)
    }

    // Publish only after the schema, offline purity, and size checks have passed.
    chunks.set('provenance.json', `${JSON.stringify(provenance, null, 2)}\n`)
    fs.mkdirSync(VENDOR_DIR, { recursive: true })
    for (const [fileName, content] of chunks) {
      fs.writeFileSync(path.join(VENDOR_DIR, fileName), content, 'utf8')
    }
    for (const existing of fs.readdirSync(VENDOR_DIR)) {
      if (!chunks.has(existing)) fs.unlinkSync(path.join(VENDOR_DIR, existing))
    }

    console.log(JSON.stringify({ ok: true, ...provenance }, null, 2))
  } finally {
    if (prevNodeEnv === undefined) {
      delete process.env.NODE_ENV
    } else {
      process.env.NODE_ENV = prevNodeEnv
    }
    fs.rmSync(tmpRoot, { recursive: true, force: true })
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.stack || err.message : String(err))
  process.exit(1)
})
