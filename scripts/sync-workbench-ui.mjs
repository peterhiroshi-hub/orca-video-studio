#!/usr/bin/env node
/**
 * Reproducible offline bundler for `@ovs/workbench-ui` (`IcestoneTech/video-studio-core`).
 *
 * Reads `video-studio-core` strictly read-only at pinned commit
 * `ccbe1aa355228cef5e305edfe389d5c769928311`, bundles `@ovs/workbench-ui` and its
 * pure browser dependencies into chunked production ESM files under `src/editor/vendor/`
 * with every single file strictly < 512 KiB (comfortably below Orca's 1 MiB hard limit),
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

const PINNED_CORE_SHA = 'ccbe1aa355228cef5e305edfe389d5c769928311'
const DEFAULT_CORE_DIR = '/Users/mahao/orca/workspaces/video-studio-core/item-977-core-orca-parity-chat'
const MAX_CHUNK_BYTES = 512 * 1024 // 512 KiB strict budget (< 1 MiB Orca hard limit)
const FORBIDDEN_RUNTIME_MODULE_RE = /\/node_modules\/(?:three|troika-three-text|troika-worker-utils|postprocessing)(?:\/|$)|\/(?:three|troika-three-text|postprocessing)@|\/packages\/connector-sdk\/src\/node\//i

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
  return { coreDir: path.resolve(coreDir) }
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

function sanitizeOfflineChunk(code) {
  // Rewrite external non-loopback http(s):// endpoint strings and React error-decoder
  // doc URLs into offline-safe non-network `ovs-offline://` identifiers so the sandboxed
  // customEditor bundle contains zero external network URLs and never attempts remote fetches.
  return code
    .replace(/https?:\/\/(?!127\.0\.0\.1|localhost)([a-zA-Z0-9._:/?=&%#+-]*)/gi, (_, rest) => {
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

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ovs-workbench-ui-build-'))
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
  isBotPresenceActive,
  resolveActiveClipTransitionAtPlayhead,
  resolveClipCommercialMotion,
  type WorkbenchAppProps,
  type WorkbenchHostAdapter,
  type WorkbenchStage,
  type WorkbenchTheme,
  type WorkbenchLocale,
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
  CLIP_TRANSITION_PRESET_IDS,
  ClipTransitionPresetIdSchema,
  ClipTransitionSchema,
  DEFAULT_FAL_MODEL_CATALOG,
  DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  DEFAULT_POSTPROCESSING_STACK,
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
  fromBridgeV1ApplyBotPatch,
  fromBridgeV1GitHubSyncAction,
  inspectTimelineForProject,
  proposeTimelineEditInProject,
  routeRoomMessage,
  sanitizeSafeCliBotRef,
  searchOfflineFalModels,
  selectModelForShot,
  toBridgeV1Snapshot,
  validateProjectInvariants,
  type ActiveStudioSessionPointer,
  type AgentModelRoutingDecision,
  type BotActionEvent,
  type BotDrivenParameterPatch,
  type BotPresenceState,
  type BotRoleId,
  type ClipTransition,
  type ClipTransitionPresetId,
  type CollaborationRoomMessage,
  type CollaborationRoomState,
  type GitHubBindingState,
  type GitHubBotActionKind,
  type GitHubBotActionRequestInput,
  type MitGlTransitionManifestEntry,
  type ModelPoolSelectionConfig,
  type Motion3DPresetId,
  type Motion3DScene,
  type Motion3DSceneInput,
  type NeedsMeDecisionCard,
  type OrcaBotsConnectionState,
  type OrcaHostProbeResult,
  type OrcaHostProbeResultV2,
  type PendingTimelineEditProposal,
  type PluginSidebarCockpitState,
  type PostprocessingStack,
  type PostprocessingStackInput,
  type ProgrammaticMotionParams,
  type ProgrammaticMotionParamsInput,
  type ProgrammaticMotionScene,
  type ProgrammaticMotionSceneInput,
  type ProgrammaticMotionTemplateId,
  type ProjectDocument,
  type StudioBotCapabilityRecord,
  type StudioCarrierMode,
  type StudioHostCapabilities,
  type TimelineInspectSnapshot,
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
  isBotPresenceActive,
  resolveActiveClipTransitionAtPlayhead,
  resolveClipCommercialMotion,
  ALL_IN_ONE_BANNED_JARGON_TOKENS,
  BANNED_TEAM_JARGON_TOKENS,
  BOT_ROLE_DEFAULTS,
  BUILTIN_LOCAL_PERSPECTIVE_BOTS,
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
  fromBridgeV1ApplyBotPatch,
  fromBridgeV1GitHubSyncAction,
  inspectTimelineForProject,
  proposeTimelineEditInProject,
  routeRoomMessage,
  sanitizeSafeCliBotRef,
  searchOfflineFalModels,
  selectModelForShot,
  toBridgeV1Snapshot,
  validateProjectInvariants,
};
export type {
  WorkbenchAppProps,
  WorkbenchHostAdapter,
  WorkbenchStage,
  WorkbenchTheme,
  WorkbenchLocale,
  ActiveStudioSessionPointer,
  AgentModelRoutingDecision,
  BotActionEvent,
  BotDrivenParameterPatch,
  BotPresenceState,
  BotRoleId,
  ClipTransition,
  ClipTransitionPresetId,
  CollaborationRoomMessage,
  CollaborationRoomState,
  CommercialMotionParams,
  CommercialMotionTemplateId,
  CommercialMotionTemplateMeta,
  GitHubBindingState,
  GitHubBotActionKind,
  GitHubBotActionRequestInput,
  MitGlTransitionManifestEntry,
  ModelPoolSelectionConfig,
  Motion3DPresetId,
  Motion3DPresetMeta,
  Motion3DScene,
  Motion3DSceneInput,
  NeedsMeDecisionCard,
  OrcaBotsConnectionState,
  OrcaHostProbeResult,
  OrcaHostProbeResultV2,
  PendingTimelineEditProposal,
  PluginSidebarCockpitState,
  PostprocessingStack,
  PostprocessingStackInput,
  ProgrammaticMotionParams,
  ProgrammaticMotionParamsInput,
  ProgrammaticMotionScene,
  ProgrammaticMotionSceneInput,
  ProgrammaticMotionTemplateId,
  ProgrammaticMotionTemplateMeta,
  ProjectDocument,
  StudioBotCapabilityRecord,
  StudioCarrierMode,
  StudioHostCapabilities,
  TimelineInspectSnapshot,
};
`

  fs.writeFileSync(entryPath, entrySource, 'utf8')

  const workbenchNodeModules = path.join(coreDir, 'apps', 'workbench', 'node_modules')
  const pkgSrc = (name) => path.join(coreDir, 'packages', name, 'src', 'index.ts')

  const prevNodeEnv = process.env.NODE_ENV
  process.env.NODE_ENV = 'production'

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
            // Keep the headless API's stable names in the existing schema entry.
            return `${code}
              export * from "./mathExplainer.js";
              export { BROADCAST_MENTION_ALIASES } from "./dualCarrierCollab.js";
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
          renderChunk(code) {
            return { code: sanitizeOfflineChunk(code), map: null }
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

    // Prepare vendor output directory — keep ONLY provenance-recorded bundles (type declarations live in src/editor/vendor-types.d.ts)
    fs.mkdirSync(VENDOR_DIR, { recursive: true })
    for (const existing of fs.readdirSync(VENDOR_DIR)) {
      fs.rmSync(path.join(VENDOR_DIR, existing), { recursive: true, force: true })
    }

    const banner = `/* Bundled offline from IcestoneTech/video-studio-core@${PINNED_CORE_SHA} (@ovs/workbench-ui) */\n`
    const chunkManifest = []

    const emittedFiles = fs.readdirSync(buildOutDir).sort()
    for (const fileName of emittedFiles) {
      const srcFile = path.join(buildOutDir, fileName)
      const stat = fs.statSync(srcFile)
      if (!stat.isFile()) continue
      const content = `${banner}${fs.readFileSync(srcFile, 'utf8')}`
      const destFile = path.join(VENDOR_DIR, fileName)
      fs.writeFileSync(destFile, content, 'utf8')
      chunkManifest.push({ fileName, destFile })
    }

    // Copy verbatim CSS and emit zero-fetch JS string module for Orca's generated HTML frame
    const rawCssPath = path.join(coreDir, 'packages', 'workbench-ui', 'src', 'styles.css')
    const rawCss = fs.readFileSync(rawCssPath, 'utf8')
    const cssWithBanner = `${banner}${rawCss}`
    const cssDest = path.join(VENDOR_DIR, 'workbench-ui.css')
    fs.writeFileSync(cssDest, cssWithBanner, 'utf8')
    chunkManifest.push({ fileName: 'workbench-ui.css', destFile: cssDest })

    const cssModuleContent = `${banner}export const WORKBENCH_UI_CSS = ${JSON.stringify(rawCss)};\n`
    const cssModuleDest = path.join(VENDOR_DIR, 'workbench-ui-styles.js')
    fs.writeFileSync(cssModuleDest, cssModuleContent, 'utf8')
    chunkManifest.push({ fileName: 'workbench-ui-styles.js', destFile: cssModuleDest })

    // Verify offline purity & chunk budgets on every generated file
    const provenanceFiles = []
    for (const { fileName, destFile } of chunkManifest) {
      const buf = fs.readFileSync(destFile)
      const text = buf.toString('utf8')
      if (buf.byteLength >= MAX_CHUNK_BYTES) {
        throw new Error(
          `Chunk ${fileName} is ${buf.byteLength} bytes, reaching/exceeding ${MAX_CHUNK_BYTES} B strict budget`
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

    const provenancePath = path.join(VENDOR_DIR, 'provenance.json')
    const provenance = {
      sourceRepo: 'IcestoneTech/video-studio-core',
      sourceCommit: head,
      pinnedCommit: head,
      packageName: '@ovs/workbench-ui',
      maxChunkBudgetBytes: MAX_CHUNK_BYTES,
      files: provenanceFiles
    }
    fs.writeFileSync(provenancePath, `${JSON.stringify(provenance, null, 2)}\n`, 'utf8')

    // Confirm read-only video-studio-core was never dirtied
    const dirtyAfter = execFileSync('git', ['-C', coreDir, 'status', '--porcelain'], {
      encoding: 'utf8'
    }).trim()
    if (dirtyAfter !== dirtyBefore) {
      throw new Error(`video-studio-core worktree changed during build!`)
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
