#!/usr/bin/env node
// Zero-dependency stdio MCP server for Orca Video Studio (`ovs.bridge.v1`).
// Speaks JSON-RPC 2.0 over newline-delimited stdio; reuses the exact pure contract in
// `src/bridge-core.mjs` (zero duplicated domain logic), supports loopback-guarded live
// HTTP proxying to `video-studio-core` (`http://127.0.0.1:5178/api/bridge/v1/*`), and
// wraps standalone read-modify-atomic-rename persistence in an atomic `linkSync`
// PID-checked, token-fenced inter-process exclusive file lock.

import crypto from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import readline from 'node:readline'
import { fileURLToPath } from 'node:url'
import {
  AI_MODEL_IDS,
  applyBotPatchState,
  ASSET_LOCK_KINDS,
  assertLockedHostActor,
  assertProtocolVersion,
  assertSafeRevision,
  BOT_PATCH_MODES,
  BOT_TIMELINE_EDIT_ACTIONS,
  BRIDGE_APPLY_MODES,
  BridgeContractError,
  buildExportPlan,
  CONNECTOR_TIERS,
  createBlankTrialProject,
  DEFAULT_WORKBENCH_URL,
  EXPORT_FORMATS,
  formatUntrustedValue,
  getSelectionState,
  GITHUB_BOT_ACTION_KINDS,
  GRADE_PRESET_IDS,
  invokeExternalConnectorState,
  isLoopbackWorkbenchUrl,
  LIP_SYNC_MODES,
  listExternalConnectorsState,
  LOCKED_HOST_ACTOR,
  normalizeStudioState,
  OVS_BRIDGE_SCHEMA_VERSION,
  promoteTakeState,
  proposeAvSyncState,
  proposeGenerationState,
  redactSensitiveText,
  redactSensitiveValue,
  resolveActorAndApplyMode,
  updateGradeState,
  upsertAssetLockState,
  upsertVoiceProfileState,
  EXECUTION_PERMISSION_MODES,
  SHOT_SEMANTIC_CLASSES,
  STUDIO_BOT_ROLES,
  TIMELINE_EDIT_OP_TYPES,
  buildActiveSessionPointerFromState,
  inspectTimelineState,
  isSafeRevision,
  normalizeAndValidateSandboxFilePath,
  postRoomMessageState,
  proposeTimelineEditState,
  selectModelForShotState,
  sendRoomMessageState,
  syncNeedsMeState
} from './bridge-core.mjs'
import { parseDotLottieArchiveSafe } from './dotlottie-guard.mjs'
import { probeManimConnector } from './manim-probe.mjs'
import { probeExternalCodeVideoEngines, verifyRenderedMedia } from './external-code-video.mjs'
import {
  AestheticMcpError,
  extractAestheticContactSheet,
  manageAestheticSim,
  MAX_SIM_MUTATIONS_PER_CYCLE,
  SIM_RETRIEVAL_TOP_K
} from './aesthetic-mcp-core.mjs'
import {
  ASSET_REFERENCE_KINDS,
  createUniversalProviderRuntime,
  FRAMING_ANCHORS,
  scrubProviderSecrets,
  scrubProviderValue,
  UNIVERSAL_ASSET_MODALITIES,
  UNIVERSAL_PROVIDER_TOOL_NAMES,
  UniversalProviderError
} from './universal-providers-mcp-core.mjs'
import {
  applyAeTemplateState,
  applyMathExplainerState,
  applyMotion3DState,
  applyMotionGraphicState,
  applyProgrammaticMotionState,
  applyTransitionState,
  checkRenderedClipProposal,
  proposeRenderedClipState,
  assertNoReservedKeysRecursive,
  checkRevisionAndProject,
  CLIP_TRANSITION_EASINGS,
  CLIP_TRANSITION_EDGES,
  CLIP_TRANSITION_PRESET_IDS,
  COMMERCIAL_MOTION_TEMPLATE_IDS,
  DOTLOTTIE_SECURITY_LIMITS,
  isPlainObjectStrict,
  listMotion3DState,
  listMathExplainerTemplatesState,
  listMotionAndTransitionsState,
  listProgrammaticMotionState,
  MAX_INLINE_LOTTIE_PAYLOAD_BYTES,
  MATH_EXPLAINER_PARAM_SCHEMA,
  MATH_EXPLAINER_TEMPLATE_IDS,
  mathExplainerCostRouting,
  MOTION_3D_PRESET_IDS,
  parseJsonRejectingReservedKeys,
  PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  validateLottieDocumentStrict
} from './motion-transitions-core.mjs'
import {
  handleWave4ToolCall,
  resolveHealthyTmpDir,
  WAVE4_TOOL_NAMES,
  WAVE4_TOOLS
} from './akina-wave4-local-intel.mjs'
import {
  handleWave5ToolCall,
  WAVE5_TOOL_NAMES,
  WAVE5_TOOLS
} from './akina-wave5-editing-workflows.mjs'
import {
  getHiggsfieldModelSchema,
  getHiggsfieldProviderStatus,
  handleWave6ToolCall,
  invokeHiggsfieldModel,
  searchHiggsfieldModels,
  WAVE6_TOOL_NAMES,
  WAVE6_TOOLS
} from './akina-wave6-creative-memory-brandkit.mjs'
import {
  handleWave7ToolCall,
  WAVE7_TOOL_NAMES,
  WAVE7_TOOLS
} from './akina-wave7-virality-attention.mjs'
import {
  discoverStudioCapableBots,
  emitLiveMcpEvent,
  readActiveRenderedClipProject,
  readActiveStudioSessionPointer,
  resolveVideoStudioStateDir,
  StateStoreSecurityError,
  writeActiveStudioSessionPointer
} from './dual-carrier-runtime.mjs'
import {
  createTimelineInProject,
  deleteTimelineInProject,
  duplicateTimelineInProject,
  getActiveTimelineId,
  getProjectTimelines,
  renameTimelineInProject,
  switchTimelineInProject,
  syncActiveTimelineSnapshot
} from './editor/vendor/core-schema.js'
import {
  createLocalGitCheckpoint,
  executeGitHubSyncAction,
  listGitVersionHistory,
  resolveSandboxPathStrict,
  rollbackGitVersion
} from './github-sync.mjs'
import {
  fetchLiveBridgeSelection,
  fetchLiveBridgeState,
  fetchLiveExternalConnectors,
  postLiveApplyBotPatch,
  postLiveExportPlan,
  postLiveGitHubSyncAction,
  postLiveInvokeExternalConnector,
  postLivePromoteTake,
  postLiveProposeAvSync,
  postLiveProposeGeneration,
  postLiveUpdateGrade,
  postLiveUpsertAssetLock,
  postLiveUpsertVoiceProfile,
  probeLiveBridgeHealth
} from './live-bridge.mjs'

const MCP_GITHUB_ACTION_KINDS = Object.freeze([
  ...GITHUB_BOT_ACTION_KINDS,
  'pull_remote',
  'sync_smart'
])

const SERVER_INFO = { name: 'video-studio', version: '0.1.0' }
const PROTOCOL_VERSION = '2024-11-05'
const MODULE_DIR = path.dirname(fileURLToPath(import.meta.url))
const MAX_MANUAL_FILE_BYTES = 256 * 1024

const MANUAL_RESOURCES = Object.freeze([
  Object.freeze({
    uri: 'ovs://manuals/studio-operator',
    name: 'OVS Studio Operator Index',
    description:
      'Studio onboarding index, active-session targeting, quick-action decision tree, and safety redlines.',
    mimeType: 'text/markdown',
    relativeSegments: Object.freeze(['SKILL.md'])
  }),
  Object.freeze({
    uri: 'ovs://manuals/media-library',
    name: 'OVS Media Library & Asset Placement Manual',
    description:
      'Querying project media/assetReferences, structured registerAsAsset registration, cross-shot assetIds reuse, and placeOnTrack placement.',
    mimeType: 'text/markdown',
    relativeSegments: Object.freeze(['references', 'media-library.md'])
  }),
  Object.freeze({
    uri: 'ovs://manuals/multi-timeline',
    name: 'OVS Multi-Timeline Manual',
    description:
      'DaVinci multi-timeline management (ovs_manage_timelines), CN/INTL cuts, activeTimelineId checks, and anti-overwrite export.',
    mimeType: 'text/markdown',
    relativeSegments: Object.freeze(['references', 'multi-timeline.md'])
  }),
  Object.freeze({
    uri: 'ovs://manuals/git-version-control',
    name: 'OVS Git Version Control & Lossless Rollback Manual',
    description:
      'Local Git checkpoints and linear-forward lossless rollback (ovs_git_version_control) with media and secret safety redlines.',
    mimeType: 'text/markdown',
    relativeSegments: Object.freeze(['references', 'git-version-control.md'])
  }),
  Object.freeze({
    uri: 'ovs://manuals/mcp-workflow',
    name: 'OVS MCP & Dynamic Model Selection Manual',
    description:
      '3-primitive AI model workflow (ovs_search_provider_models -> ovs_get_provider_model_schema -> ovs_invoke_provider_model), budget checks, and Need Me boundaries.',
    mimeType: 'text/markdown',
    relativeSegments: Object.freeze(['references', 'mcp-workflow.md'])
  })
])

const MANUAL_BY_URI = new Map(MANUAL_RESOURCES.map((entry) => [entry.uri, entry]))

const SERVER_INSTRUCTIONS =
  'Orca Video Studio MCP server (ovs-studio-operator). Read the 5 read-only ovs://manuals/* resources (bundled from skills/ovs-studio-operator) via resources/list and resources/read before operating on projects (ovs://manuals/studio-operator, ovs://manuals/media-library, ovs://manuals/multi-timeline, ovs://manuals/git-version-control, ovs://manuals/mcp-workflow). Core workflows: target active-session.json via ovs_get_active_session and ovs_timeline_inspect; manage CN/INTL/variant timelines via ovs_manage_timelines; checkpoint and losslessly roll back via ovs_git_version_control; discover and invoke AI models via ovs_search_provider_models -> ovs_get_provider_model_schema -> ovs_invoke_provider_model; run $0.00 Wave 4 local intel via ovs_doctor, ovs_analyze_audio_waveform, ovs_transcribe_word_timestamps, ovs_cut_dead_air, ovs_decompose_image_layers, ovs_track_object_mask, ovs_outline_motion_scene, ovs_patch_motion_element, and ovs_verify_motion_determinism; run Wave 5 Editing Room & first-class workflows via ovs_surgical_edit_shot, ovs_list_workflows, ovs_get_workflow_schema, ovs_estimate_workflow_cost, ovs_run_workflow, ovs_reframe_timeline, and ovs_score_timeline_sfx; run Wave 6 Shared Creative Memory, SVG BrandKit DAG, 4K/1080p Cover Variants & SSRF-hardened URL-to-Campaign via ovs_manage_shared_creative_memory, ovs_manage_brandkit, ovs_generate_cover_variants, and ovs_import_product_url; run Wave 7 Dual-Brain Pre-Publish Virality & Attention Gate via ovs_evaluate_virality_and_attention (Brain A 6D Aesthetic x Brain B 0-3s Hook, Retention Curve, Attention Heatmap & TikTok/Reels/Shorts/YouTube Safe-Zone Collision Gate). Mandatory Aesthetic DNA: (1) Visual Bible First — lock unified palette, optical lighting/lens/film grain, master 3D LUT, max 2 font weights + 4-zone safe grid, and assetReferences reuse anchors before generating shots; (2) Anti-Plastic — reject waxy skin, cheap cyan/magenta neon glare, shadowless plastic materials, over-saturated AI highlights, and linear easing; (3) Anti-Collage — enforce cross-shot luminance/chroma/motion/eyeline continuity + J/L-cut/room-tone audio stitching (zero blank gaps); (4) 12-panel 4x3 Contact-Sheet Gate — always inspect ovs_extract_aesthetic_contact_sheet before delivery and only locally remake failing clipIds (preserving passing shots).'

function isStrictlyInsideDir(candidate, rootDir) {
  const rel = path.relative(rootDir, candidate)
  return Boolean(rel) && rel !== '..' && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel)
}

function readManualMarkdownSafe(uri) {
  const spec = MANUAL_BY_URI.get(uri)
  if (!spec) {
    return { ok: false, code: -32602, message: `Resource not found: ${String(uri)}` }
  }
  const candidateSkillsParents = [
    path.resolve(MODULE_DIR, '..', 'skills'),
    path.resolve(MODULE_DIR, '../../../..', 'skills')
  ]
  let skillDirCandidate = null
  for (const skillsParentCandidate of candidateSkillsParents) {
    let skillsParentSt
    try {
      skillsParentSt = fs.lstatSync(skillsParentCandidate)
    } catch (err) {
      if (err && err.code === 'ENOENT') continue
      return { ok: false, code: -32603, message: 'Bundled ovs-studio-operator skill directory not found.' }
    }
    if (skillsParentSt.isSymbolicLink() || !skillsParentSt.isDirectory()) {
      return { ok: false, code: -32602, message: 'Refusing symlink or non-directory skills root.' }
    }
    const candidate = path.join(skillsParentCandidate, 'ovs-studio-operator')
    let skillDirSt
    try {
      skillDirSt = fs.lstatSync(candidate)
    } catch (err) {
      if (err && err.code === 'ENOENT') continue
      return { ok: false, code: -32603, message: 'Bundled ovs-studio-operator skill directory not found.' }
    }
    if (skillDirSt.isSymbolicLink() || !skillDirSt.isDirectory()) {
      return { ok: false, code: -32602, message: 'Refusing symlink or non-directory ovs-studio-operator skill root.' }
    }
    skillDirCandidate = candidate
    break
  }
  if (!skillDirCandidate) {
    return { ok: false, code: -32603, message: 'Bundled ovs-studio-operator skill directory not found.' }
  }
  const canonicalSkillDir = fs.realpathSync(skillDirCandidate)
  let cur = canonicalSkillDir
  for (const seg of spec.relativeSegments) {
    cur = path.join(cur, seg)
    let st
    try {
      st = fs.lstatSync(cur)
    } catch {
      return { ok: false, code: -32603, message: `Manual resource file missing: ${spec.uri}` }
    }
    if (st.isSymbolicLink()) {
      return { ok: false, code: -32602, message: `Refusing symlink manual path for ${spec.uri}` }
    }
  }
  let stFile
  try {
    stFile = fs.lstatSync(cur)
  } catch {
    return { ok: false, code: -32603, message: `Manual resource file missing: ${spec.uri}` }
  }
  if (stFile.isSymbolicLink() || !stFile.isFile()) {
    return { ok: false, code: -32602, message: `Manual resource is not a regular file: ${spec.uri}` }
  }
  if (stFile.size > MAX_MANUAL_FILE_BYTES) {
    return { ok: false, code: -32603, message: `Manual resource exceeds size limit: ${spec.uri}` }
  }
  const canonicalFile = fs.realpathSync(cur)
  if (!isStrictlyInsideDir(canonicalFile, canonicalSkillDir)) {
    return { ok: false, code: -32602, message: `Manual resource escaped skill directory: ${spec.uri}` }
  }
  const openFlags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0)
  let fd
  try {
    fd = fs.openSync(canonicalFile, openFlags)
  } catch (err) {
    if (err && (err.code === 'ELOOP' || err.code === 'ENOTDIR' || err.code === 'EISDIR')) {
      return { ok: false, code: -32602, message: `Refusing unsafe manual path for ${spec.uri}` }
    }
    return { ok: false, code: -32603, message: `Failed to open manual resource: ${spec.uri}` }
  }
  try {
    const fdStat = fs.fstatSync(fd)
    if (!fdStat.isFile()) {
      return { ok: false, code: -32602, message: `Manual resource is not a regular file: ${spec.uri}` }
    }
    if (fdStat.size > MAX_MANUAL_FILE_BYTES) {
      return { ok: false, code: -32603, message: `Manual resource exceeds size limit: ${spec.uri}` }
    }
    const buf = fs.readFileSync(fd)
    if (buf.length > MAX_MANUAL_FILE_BYTES) {
      return { ok: false, code: -32603, message: `Manual resource exceeds size limit: ${spec.uri}` }
    }
    return { ok: true, text: buf.toString('utf8') }
  } finally {
    fs.closeSync(fd)
  }
}

function envPositiveMs(name, fallback) {
  const raw = process.env[name]
  if (!raw) return fallback
  const parsed = Number(raw)
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback
}

function getLockTimeoutMs() {
  return envPositiveMs('OVS_LOCK_TIMEOUT_MS', 5000)
}

function getStaleLockMs() {
  return envPositiveMs('OVS_STALE_LOCK_MS', 10000)
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function resolveWorkspaceRoot() {
  return path.resolve(process.env.OVS_WORKSPACE_ROOT?.trim() || process.cwd())
}

function isBroadSystemRoot(dirPath) {
  const resolved = path.resolve(dirPath)
  let canonical = resolved
  try {
    canonical = fs.realpathSync(resolved)
  } catch {
    // Keep lexical path if realpath fails
  }
  if (resolved === path.parse(resolved).root || canonical === path.parse(canonical).root) {
    return true
  }

  const homeDir = os.homedir()
  const exactProtectedRoots = [
    resolveHealthyTmpDir(),
    os.tmpdir(),
    '/tmp',
    '/private',
    '/private/tmp',
    '/var',
    '/private/var',
    '/var/tmp',
    '/private/var/tmp',
    '/Users',
    '/home'
  ]
  if (homeDir) {
    const resolvedHome = path.resolve(homeDir)
    exactProtectedRoots.push(resolvedHome)
    try {
      const canonicalHome = fs.realpathSync(resolvedHome)
      exactProtectedRoots.push(canonicalHome)
    } catch {
      // Ignore unresolvable homeDir
    }
    exactProtectedRoots.push(
      path.join(resolvedHome, 'Documents'),
      path.join(resolvedHome, 'Desktop'),
      path.join(resolvedHome, 'Downloads')
    )
  }
  for (const candidate of exactProtectedRoots) {
    if (!candidate) continue
    const resolvedCand = path.resolve(candidate)
    let canonicalCand = resolvedCand
    try {
      canonicalCand = fs.realpathSync(resolvedCand)
    } catch {
      // Ignore unresolvable candidate
    }
    if (
      resolved === resolvedCand ||
      resolved === canonicalCand ||
      canonical === resolvedCand ||
      canonical === canonicalCand
    ) {
      return true
    }
  }

  const protectedSystemSubtrees = [
    '/etc',
    '/private/etc',
    '/System',
    '/Library',
    '/Applications',
    '/usr',
    '/bin',
    '/sbin',
    '/opt',
    '/dev',
    '/var/db',
    '/private/var/db',
    '/var/root',
    '/private/var/root',
    '/var/log',
    '/private/var/log'
  ]
  for (const subtree of protectedSystemSubtrees) {
    const resolvedSub = path.resolve(subtree)
    let canonicalSub = resolvedSub
    try {
      canonicalSub = fs.realpathSync(resolvedSub)
    } catch {
      // Ignore unresolvable subtree
    }
    for (const target of [resolved, canonical]) {
      for (const base of [resolvedSub, canonicalSub]) {
        if (target === base) return true
        const rel = path.relative(base, target)
        if (rel && rel !== '..' && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel)) {
          return true
        }
      }
    }
  }
  return false
}

function resolveAuthorizedWorkspaceProjectRoots() {
  const workspaceRoot = resolveWorkspaceRoot()
  if (isBroadSystemRoot(workspaceRoot)) {
    throw new UniversalProviderError(
      'UNAUTHORIZED_LOCAL_PATH',
      `Refusing broad or protected system root as authorized workspace root: "${workspaceRoot}"`,
      403
    )
  }
  return [workspaceRoot]
}

function resolveStateFilePath() {
  const rawEnv = typeof process.env.OVS_STATE_FILE === 'string' ? process.env.OVS_STATE_FILE.trim() : ''
  const baseDir = resolveWorkspaceRoot()
  if (rawEnv) {
    return path.isAbsolute(rawEnv) ? path.resolve(rawEnv) : path.resolve(baseDir, rawEnv)
  }
  return path.resolve(path.join(baseDir, '.ovs', 'studio-state.json'))
}

function resolveLiveBridgeConfig() {
  const rawEnable = (process.env.OVS_ENABLE_LIVE_BRIDGE || '').trim().toLowerCase()
  const rawUrl = (process.env.OVS_WORKBENCH_URL || '').trim()
  const workbenchUrl = (rawUrl || DEFAULT_WORKBENCH_URL).replace(/\/+$/, '')

  if (rawEnable === '0' || rawEnable === 'false') {
    return { mode: 'disabled', workbenchUrl }
  }
  if (rawEnable === '1' || rawEnable === 'true' || rawUrl.length > 0) {
    return { mode: 'enabled', workbenchUrl }
  }
  return { mode: 'auto', workbenchUrl }
}

async function shouldUseLiveBridge(config) {
  if (config.mode === 'disabled') return false
  if (!isLoopbackWorkbenchUrl(config.workbenchUrl)) return false
  if (config.mode === 'enabled') return true
  const probe = await probeLiveBridgeHealth(config.workbenchUrl, 250)
  return probe.reachable
}

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false
  try {
    process.kill(pid, 0)
    return true
  } catch (err) {
    if (err && err.code === 'EPERM') return true
    return false
  }
}

function readLockRecord(lockPath) {
  try {
    const raw = fs.readFileSync(lockPath, 'utf8')
    if (!raw.trim()) return null
    const parsed = JSON.parse(raw)
    if (
      parsed &&
      typeof parsed === 'object' &&
      typeof parsed.token === 'string' &&
      parsed.token.length > 0 &&
      typeof parsed.pid === 'number' &&
      Number.isInteger(parsed.pid)
    ) {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

function verifyLockOwnership(lockPath, myToken) {
  const record = readLockRecord(lockPath)
  return Boolean(record && record.token === myToken && record.pid === process.pid)
}

function createExclusiveLock(targetPath, record) {
  const tmpPath = `${targetPath}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`
  fs.writeFileSync(tmpPath, `${JSON.stringify(record)}\n`, { encoding: 'utf8', flag: 'wx' })
  try {
    fs.linkSync(tmpPath, targetPath)
    return true
  } catch (err) {
    if (err && err.code === 'EEXIST') {
      return false
    }
    throw err
  } finally {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // Ignore cleanup error if already removed.
    }
  }
}

async function tryReclaimDeadLock(lockPath, staleLockMs) {
  const reclaimLockPath = `${lockPath}.reclaim.lock`
  const reclaimToken = crypto.randomUUID()
  const reclaimAcquired = createExclusiveLock(reclaimLockPath, {
    pid: process.pid,
    token: reclaimToken,
    acquiredAt: Date.now()
  })

  if (!reclaimAcquired) {
    try {
      const reclaimStat = fs.lstatSync(reclaimLockPath)
      const reclaimRec = readLockRecord(reclaimLockPath)
      if (reclaimRec) {
        if (isPidAlive(reclaimRec.pid)) {
          return false
        }
        const recheckStat = fs.lstatSync(reclaimLockPath)
        const recheckRec = readLockRecord(reclaimLockPath)
        if (
          recheckStat.ino === reclaimStat.ino &&
          recheckRec &&
          recheckRec.token === reclaimRec.token &&
          !isPidAlive(recheckRec.pid)
        ) {
          fs.unlinkSync(reclaimLockPath)
        }
      } else if (Date.now() - reclaimStat.mtimeMs > staleLockMs) {
        const recheckStat = fs.lstatSync(reclaimLockPath)
        if (recheckStat.ino === reclaimStat.ino && !readLockRecord(reclaimLockPath)) {
          fs.unlinkSync(reclaimLockPath)
        }
      }
    } catch {
      // Ignore concurrent reclaim release.
    }
    return false
  }

  try {
    let holderStat
    try {
      holderStat = fs.lstatSync(lockPath)
    } catch (err) {
      if (err && err.code === 'ENOENT') return true
      throw err
    }

    const holderIno = holderStat.ino
    const holder = readLockRecord(lockPath)
    if (holder && isPidAlive(holder.pid)) {
      return false
    }
    if (!holder && Date.now() - holderStat.mtimeMs <= staleLockMs) {
      return false
    }

    const testReclaimDelayMs = envPositiveMs('OVS_TEST_DELAY_BEFORE_RECLAIM_UNLINK_MS', 0)
    if (testReclaimDelayMs > 0) {
      await sleep(testReclaimDelayMs)
    }

    if (!verifyLockOwnership(reclaimLockPath, reclaimToken)) {
      return false
    }

    let currentStat
    try {
      currentStat = fs.lstatSync(lockPath)
    } catch (err) {
      if (err && err.code === 'ENOENT') return true
      throw err
    }
    if (currentStat.ino !== holderIno) {
      return false
    }

    const recheck = readLockRecord(lockPath)
    if (holder) {
      if (!recheck || recheck.token !== holder.token || isPidAlive(recheck.pid)) {
        return false
      }
    } else if (recheck || Date.now() - currentStat.mtimeMs <= staleLockMs) {
      return false
    }

    try {
      fs.unlinkSync(lockPath)
      return true
    } catch (unlinkErr) {
      if (unlinkErr && unlinkErr.code === 'ENOENT') return true
      throw unlinkErr
    }
  } finally {
    if (verifyLockOwnership(reclaimLockPath, reclaimToken)) {
      try {
        fs.unlinkSync(reclaimLockPath)
      } catch (err) {
        if (err && err.code !== 'ENOENT') {
          process.stderr.write(`[ovs-mcp] Failed releasing reclaim lock: ${err.message}\n`)
        }
      }
    }
  }
}

function readCurrentRevisionFromDisk(filePath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8')
    const parsed = JSON.parse(raw)
    if (typeof parsed?.revision === 'number' && Number.isSafeInteger(parsed.revision)) {
      return parsed.revision
    }
  } catch {
    // Ignore read errors.
  }
  return undefined
}

async function writeStateAtomic(filePath, state, lockContext) {
  const dir = path.dirname(filePath)
  fs.mkdirSync(dir, { recursive: true })
  const tmpPath = `${filePath}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`
  fs.writeFileSync(tmpPath, `${JSON.stringify(state, null, 2)}\n`, 'utf8')

  const testDelayMs = envPositiveMs('OVS_TEST_DELAY_BEFORE_RENAME_MS', 0)
  if (testDelayMs > 0) {
    await sleep(testDelayMs)
  }

  if (lockContext && !verifyLockOwnership(lockContext.lockPath, lockContext.token)) {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // Ignore cleanup error if already removed.
    }
    throw new BridgeContractError(
      'REVISION_CONFLICT',
      'lock_lost: Lock ownership lost before commit; aborted atomic rename to preserve successor state.',
      {
        reason: 'lock_lost',
        currentRevision: readCurrentRevisionFromDisk(filePath)
      }
    )
  }

  try {
    fs.renameSync(tmpPath, filePath)
  } catch (err) {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // Ignore cleanup error.
    }
    throw err
  }
}

async function withStateFileLock(filePath, fn) {
  const dir = path.dirname(filePath)
  fs.mkdirSync(dir, { recursive: true })
  const lockPath = `${filePath}.lock`
  const myToken = crypto.randomUUID()
  const lockTimeoutMs = getLockTimeoutMs()
  const staleLockMs = getStaleLockMs()
  const deadline = Date.now() + lockTimeoutMs
  let acquired = false

  while (!acquired) {
    acquired = createExclusiveLock(lockPath, {
      pid: process.pid,
      token: myToken,
      acquiredAt: Date.now()
    })
    if (acquired) break

    const holder = readLockRecord(lockPath)
    if (holder) {
      if (!isPidAlive(holder.pid)) {
        if (await tryReclaimDeadLock(lockPath, staleLockMs)) {
          continue
        }
      }
    } else {
      try {
        const stat = fs.lstatSync(lockPath)
        if (Date.now() - stat.mtimeMs > staleLockMs) {
          if (await tryReclaimDeadLock(lockPath, staleLockMs)) {
            continue
          }
        }
      } catch (statErr) {
        if (statErr && statErr.code === 'ENOENT') continue
      }
    }

    if (Date.now() >= deadline) {
      throw new BridgeContractError(
        'REVISION_CONFLICT',
        `Timed out acquiring state lock for ${filePath}`,
        {
          reason: 'lock_timeout',
          currentRevision: readCurrentRevisionFromDisk(filePath)
        }
      )
    }
    await sleep(8 + Math.floor(Math.random() * 14))
  }

  const lockContext = { lockPath, token: myToken }
  try {
    return await fn(lockContext)
  } finally {
    if (verifyLockOwnership(lockPath, myToken)) {
      try {
        fs.unlinkSync(lockPath)
      } catch (err) {
        if (err && err.code !== 'ENOENT') {
          process.stderr.write(`[ovs-mcp] Failed releasing lock ${lockPath}: ${err.message}\n`)
        }
      }
    }
  }
}

function standaloneStateOptions(workbenchUrl = DEFAULT_WORKBENCH_URL) {
  const bridgeNote = !isLoopbackWorkbenchUrl(workbenchUrl)
    ? 'Refused non-loopback workbenchUrl; MCP standalone state store'
    : 'MCP standalone state store'
  return { workbenchUrl, bridgeNote }
}

function readStateSnapshot(filePath, options) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8')
    const parsed = JSON.parse(raw)
    if (
      parsed &&
      typeof parsed === 'object' &&
      parsed.schemaVersion === OVS_BRIDGE_SCHEMA_VERSION &&
      typeof parsed.projectId === 'string' &&
      typeof parsed.revision === 'number' &&
      Array.isArray(parsed.tracks) &&
      Array.isArray(parsed.batches)
    ) {
      return normalizeStudioState(parsed, options)
    }
  } catch (err) {
    if (err && err.code !== 'ENOENT') {
      process.stderr.write(
        `[ovs-mcp] Failed reading ${filePath}, reinitializing: ${err.message}\n`
      )
    }
  }
}

async function readOrInitializeStateLocked(filePath, lockContext, workbenchUrl) {
  const options = standaloneStateOptions(workbenchUrl)
  const current = readStateSnapshot(filePath, options)
  // A successor may have published its own snapshot between linkSync and
  // readStateSnapshot. The read-only path would otherwise bypass the rename fence.
  if (current) {
    if (!verifyLockOwnership(lockContext.lockPath, lockContext.token)) {
      throw new BridgeContractError('REVISION_CONFLICT', 'lock_lost: displaced while reading state.', {
        reason: 'lock_lost',
        currentRevision: readCurrentRevisionFromDisk(filePath)
      })
    }
    return current
  }
  const fresh = createBlankTrialProject(options)
  await writeStateAtomic(filePath, fresh, lockContext)
  return fresh
}

const MAX_SAFE_REVISION_SCHEMA = Number.MAX_SAFE_INTEGER - 1

const MATH_TOOL_COMMON_PROPERTIES = {
  schemaVersion: { type: 'string' },
  bridgeProtocolVersion: { type: 'string' },
  actor: { type: 'string', enum: [LOCKED_HOST_ACTOR] }
}
const MATH_TEMPLATE_PROPERTY = { type: 'string', enum: MATH_EXPLAINER_TEMPLATE_IDS }

export const ANTI_AI_SLOP_MG_DESCRIPTION_NOTE =
  'Anti-AI-Slop MG Rules: use neutral editorial palette (#F4F2EE / #141416 / 1px hairline), no purple/cyan neon glow or heavy glass black cards, max 2 info layers, 0 emoji, precisionQuartOut/cinematicExpoOut baseline mask reveal, Swiss asymmetric grid + tabular-nums, and Alpha seamless blend.'

export const TOOLS = [
  {
    name: 'ovs_get_state',
    description:
      'Read the current Orca Video Studio project state (ovs.bridge.v1), including coreSchemaVersion, revision, playhead, selectionAnchor, tracks, saved_clips, batches, candidate_takes, assetLocks, voiceProfiles, syncAnchors, and activeTakes.',
    inputSchema: {
      type: 'object',
      properties: {
        schemaVersion: { type: 'string' },
        refreshBridge: { type: 'boolean' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_get_selection',
    description:
      'Read the current playhead and selectionAnchor (saved_clip, saved_range, candidate_take, or null) from the project state.',
    inputSchema: {
      type: 'object',
      properties: {
        schemaVersion: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_propose_generation',
    description:
      'Propose a multi-model AI generation batch producing unadopted candidate_take entries across selected models (veo, kling, runway, flux, comfyui). Host actor is hard-locked to "orca-plugin" with applyMode="propose_only"; actor impersonation or direct commit rejects with UNAUTHORIZED_APPLY.',
    inputSchema: {
      type: 'object',
      required: ['prompt'],
      properties: {
        schemaVersion: { type: 'string' },
        prompt: { type: 'string', description: 'Shot prompt to generate across models.' },
        models: {
          type: 'array',
          items: { type: 'string', enum: AI_MODEL_IDS },
          description: 'Models to invoke (defaults to veo, kling, runway).'
        },
        durationSec: { type: 'number', minimum: 1, maximum: 30 },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        targetTrackId: { type: 'string' },
        targetClipId: { type: 'string' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_promote_take',
    description:
      'Propose promotion of an unadopted candidate_take into a saved_clip on V1 or V2. Host actor is hard-locked to "orca-plugin" with applyMode="propose_only"; rejects actor impersonation or applyMode="commit" (UNAUTHORIZED_APPLY), enforces expectedRevision (REVISION_CONFLICT), and rejects already promoted/discarded takes (ANCHOR_KIND_MISMATCH).',
    inputSchema: {
      type: 'object',
      required: ['batchId', 'takeId', 'expectedRevision'],
      properties: {
        schemaVersion: { type: 'string' },
        batchId: { type: 'string' },
        takeId: { type: 'string' },
        variantId: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        targetTrackId: { type: 'string' },
        targetAnchor: { type: 'object' },
        clipName: { type: 'string' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_update_grade',
    description:
      'Propose a primary LUT / grade preset update (rec709, teal_orange, kodak_2383, bw_contrast) on a saved_clip or across video tracks. Host actor is hard-locked to "orca-plugin" with applyMode="propose_only"; rejects actor impersonation or direct commit (UNAUTHORIZED_APPLY).',
    inputSchema: {
      type: 'object',
      required: ['gradePreset', 'expectedRevision'],
      properties: {
        schemaVersion: { type: 'string' },
        gradePreset: { type: 'string', enum: GRADE_PRESET_IDS },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        targetClipId: { type: 'string' },
        clipId: { type: 'string' },
        targetAnchor: { type: 'object' },
        lutIntensity: { type: 'number', minimum: 0, maximum: 1 },
        gradeParams: { type: 'object' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_export_plan',
    description:
      'Generate an export plan and OpenTimelineIO (OTIO v0.16.0) JSON snapshot of the current committed timeline.',
    inputSchema: {
      type: 'object',
      properties: {
        schemaVersion: { type: 'string' },
        format: { type: 'string', enum: EXPORT_FORMATS },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_upsert_asset_lock',
    description:
      'Propose an Asset Consistency Lock (character, product, scene, or brand_style) for multi-shot identity & brand visual locking. Host actor is hard-locked to "orca-plugin" with applyMode="propose_only" and expectedRevision conflict protection.',
    inputSchema: {
      type: 'object',
      required: ['assetId', 'name', 'expectedRevision'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        lockId: { type: 'string' },
        assetId: { type: 'string' },
        assetKind: { type: 'string', enum: ASSET_LOCK_KINDS },
        name: { type: 'string' },
        referenceUris: { type: 'array', items: { type: 'string' } },
        colorPalette: { type: 'array', items: { type: 'string' } },
        stylePrompt: { type: 'string' },
        negativePrompt: { type: 'string' },
        seed: { type: 'integer' },
        strength: { type: 'number', minimum: 0, maximum: 1 },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_upsert_voice_profile',
    description:
      'Propose a Voice & BGM loudness/ducking profile (builtin_baseline default with optional external_enhanced voice upgrade). Host actor is hard-locked to "orca-plugin" with applyMode="propose_only" and expectedRevision protection.',
    inputSchema: {
      type: 'object',
      required: ['name', 'voiceId', 'expectedRevision'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        profileId: { type: 'string' },
        name: { type: 'string' },
        provider: { type: 'string', enum: CONNECTOR_TIERS },
        voiceId: { type: 'string' },
        language: { type: 'string' },
        emotionStyle: { type: 'string' },
        speakingRate: { type: 'number', minimum: 0.5, maximum: 2.0 },
        targetLufs: { type: 'number', minimum: -24, maximum: -6 },
        duckingDb: { type: 'number', minimum: -30, maximum: 0 },
        bgmStyle: { type: 'string' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_propose_av_sync',
    description:
      'Propose a beat-grid cut, VAD/phoneme lip-sync, and EBU R128 loudness anchor on a saved track or saved_clip. Host actor is hard-locked to "orca-plugin" with applyMode="propose_only", expectedRevision checks, and ANCHOR_KIND_MISMATCH protection.',
    inputSchema: {
      type: 'object',
      required: ['expectedRevision'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        syncAnchorId: { type: 'string' },
        trackId: { type: 'string' },
        clipId: { type: 'string' },
        beatBpm: { type: 'number', minimum: 40, maximum: 240 },
        beatOffsetSec: { type: 'number', minimum: 0 },
        snapToleranceMs: { type: 'number', minimum: 5, maximum: 250 },
        cutPointsSec: { type: 'array', items: { type: 'number', minimum: 0 } },
        lipSyncMode: { type: 'string', enum: LIP_SYNC_MODES },
        targetLufs: { type: 'number', minimum: -24, maximum: -6 },
        truePeakMaxDbtp: { type: 'number', minimum: -6, maximum: 0 },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_list_external_connectors',
    description:
      'List sanitized builtin_baseline (0 external MCPs required) and optional external_enhanced connector availability with zero secrets exposed.',
    inputSchema: {
      type: 'object',
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        capability: { type: 'string' },
        tier: { type: 'string', enum: CONNECTOR_TIERS },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_invoke_external_connector',
    description:
      'Propose headless connector execution with progressive routing (external_enhanced -> silent builtin_baseline fallback), secret redaction, headlessOnly=true, and forbidMockForProductionOutput=true. Host actor is hard-locked to "orca-plugin" with applyMode="propose_only".',
    inputSchema: {
      type: 'object',
      required: ['connectorId', 'operation', 'expectedRevision'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        connectorId: { type: 'string' },
        operation: { type: 'string' },
        params: { type: 'object' },
        forbidMockForProductionOutput: { type: 'boolean' },
        headlessOnly: { type: 'boolean' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_apply_bot_patch',
    description:
      'Propose a Bots-First full-parameter patch (gradeParams, audioMixParams, and timelineEdits: replace_clip, trim_clip, snap_to_beats, upsert_subtitle, apply_ae_template). Host actor is hard-locked to "orca-plugin" with applyMode="propose_only" and patch.mode="propose_only"; direct commit or human_confirmed_apply rejects with UNAUTHORIZED_APPLY and stale expectedRevision rejects with REVISION_CONFLICT.',
    inputSchema: {
      type: 'object',
      required: ['expectedRevision', 'patch'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        patch: {
          type: 'object',
          required: ['patchId', 'authorBotId', 'mode', 'expectedRevision'],
          properties: {
            patchId: { type: 'string' },
            authorBotId: { type: 'string' },
            mode: { type: 'string', enum: BOT_PATCH_MODES },
            expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
            gradeParams: { type: 'object' },
            audioMixParams: { type: 'object' },
            timelineEdits: {
              type: 'array',
              items: {
                type: 'object',
                required: ['action', 'trackId', 'payload'],
                properties: {
                  action: { type: 'string', enum: BOT_TIMELINE_EDIT_ACTIONS },
                  trackId: { type: 'string' },
                  clipId: { type: 'string' },
                  payload: { type: 'object' }
                },
                additionalProperties: false
              }
            },
            summaryZh: { type: 'string' },
            targetAnchor: { type: 'string' }
          },
          additionalProperties: false
        },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_github_sync_action',
    description:
      'Execute a hardened bot-managed Git/GitHub version sync action (connect_repo, init_backup, commit_version, pull_remote, sync_smart, create_variant_branch, open_review_pr, inspect_binding) with shell:false, strict repo-local .git/config allowlist, remote tree pre-audit, schema-aware ProjectDocument 3-way smart merge, >5 MiB media binary guard, and zero plaintext token collection.',
    inputSchema: {
      type: 'object',
      required: ['action', 'projectFilePath'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        action: { type: 'string', enum: MCP_GITHUB_ACTION_KINDS },
        projectFilePath: { type: 'string' },
        repoFullName: { type: 'string' },
        visibility: { type: 'string', enum: ['private', 'public'] },
        branchName: { type: 'string' },
        commitMessage: { type: 'string' },
        prTitle: { type: 'string' },
        prBody: { type: 'string' },
        includeExports: { type: 'boolean' },
        conflictPreference: { type: 'string', enum: ['prefer_local', 'prefer_remote'] },
        keepConflictCopyTimeline: { type: 'boolean' },
        fetchRemote: { type: 'boolean' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_timeline_inspect',
    description:
      'Read-only minimalist DaVinci timeline snapshot (<= 80ms): returns revision, fps, durationFrames, playheadFrame, selectedClipIds, tracks (solo/mute/locked + clip frame bounds), subtitles, beatMarkers, availableMedia, and gapsDetected.',
    inputSchema: {
      type: 'object',
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        projectPath: { type: ['string', 'null'] },
        projectFilePath: { type: ['string', 'null'] },
        timelineId: { type: 'string' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_propose_timeline_edit',
    description:
      'Atomically propose multi-op minimalist DaVinci timeline edits (split_clip, move_clip, trim_clip, ripple_delete_clip, insert_clip, close_gaps, snap_to_beats, upsert_subtitle_cue, toggle_track). Anti-Collage & Aesthetic DNA: enforce cross-shot luminance/chroma/eyeline continuity and J/L-cut/room-tone audio stitching with zero blank gaps, and only replace failing clips on localized remake. Enforces mode="propose_only" (403 UNAUTHORIZED_APPLY), expectedRevision (409 REVISION_CONFLICT), 423 TRACK_LOCKED, 400 INVALID_FRAME_RANGE all-or-nothing rollback, min 6-frame invariant, cross-track kind guard, 4-color targetAnchor presence, and requiresNeedsMe=true + NeedsMeDecisionCard on ripple_delete_clip.',
    inputSchema: {
      type: 'object',
      required: ['expectedRevision', 'mode', 'operations'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        projectPath: { type: ['string', 'null'] },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        botId: { type: 'string' },
        role: { type: 'string', enum: STUDIO_BOT_ROLES },
        mode: { type: 'string', enum: ['propose_only', 'commit', 'human_confirmed_apply'] },
        targetAnchor: { type: 'string' },
        actionBubbleZh: { type: 'string' },
        operations: {
          type: 'array',
          minItems: 1,
          items: {
            type: 'object',
            required: ['op'],
            properties: {
              op: { type: 'string', enum: TIMELINE_EDIT_OP_TYPES },
              trackId: { type: 'string' },
              targetTrackId: { type: 'string' },
              clipId: { type: 'string' },
              clipIds: { type: 'array', items: { type: 'string' } },
              atFrame: { type: 'integer' },
              newStartFrame: { type: 'integer' },
              edge: { type: 'string', enum: ['in', 'out'] },
              newFrame: { type: 'integer' },
              mediaAssetId: { type: 'string' },
              durationFrames: { type: 'integer' },
              mode: { type: 'string', enum: ['insert', 'append'] },
              beatKind: { type: 'string', enum: ['downbeat', 'all'] },
              cueId: { type: 'string' },
              startFrame: { type: 'integer' },
              endFrame: { type: 'integer' },
              text: { type: 'string' },
              flag: { type: 'string', enum: ['solo', 'mute', 'locked', 'hidden'] },
              value: { type: 'boolean' }
            },
            additionalProperties: false
          }
        },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_get_active_session',
    description:
      'Atomically read ~/.orca/video-studio/active-session.json returning the active Video Studio project path, revision, carrier (orca_custom_editor | desktop_app), defaultResponderBotId, linkedStudioBots, permissionMode, and pendingNeedsMeIds (zero copy-paste path lookup).',
    inputSchema: {
      type: 'object',
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_list_studio_bots',
    description:
      '3-signal Studio Bot discovery (orca bot list --json + bounded concurrency <= 4 orca bot tools --bot <name> --json + 2s cache + <= 1.2s budget, shell:false) classifying linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.',
    inputSchema: {
      type: 'object',
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        forceRefresh: { type: 'boolean' },
        activeProjectPath: { type: ['string', 'null'] },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_send_room_message',
    description:
      'Route a collaboration room message with Default Lead fallback, @mention peer routing (preserving defaultResponderBotId unchanged), strict 409 DEFAULT_LEAD_UNAVAILABLE, bot-only senderType enforcement, <= 16 KiB payload cap, SAFE_BOT_ID_REGEX validation, and sandboxed file path verification.',
    inputSchema: {
      type: 'object',
      required: ['content'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        content: { type: 'string', maxLength: 16384 },
        senderType: { type: 'string', enum: ['bot'] },
        senderId: { type: 'string' },
        senderName: { type: 'string' },
        explicitMentions: { type: 'array', items: { type: 'string' } },
        attachments: { type: 'array', items: { type: 'object' } },
        extractedFilePaths: { type: 'array', items: { type: 'string' } },
        sourceCarrier: { type: 'string', enum: ['orca-plugin', 'desktop-standalone'] },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_post_room_message',
    description:
      'Append a Bot reply message with optional HarnessTurnTrace, linkedProposalId, and linkedDecisionId back into the active project collaborationRoom stream (enforces senderType="bot", <= 16 KiB cap, SAFE_BOT_ID_REGEX, and sandboxed file paths).',
    inputSchema: {
      type: 'object',
      required: ['senderId', 'senderName', 'content'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        messageId: { type: 'string' },
        senderType: { type: 'string', enum: ['bot'] },
        senderId: { type: 'string' },
        senderName: { type: 'string' },
        content: { type: 'string', maxLength: 16384 },
        attachments: { type: 'array', items: { type: 'object' } },
        extractedFilePaths: { type: 'array', items: { type: 'string' } },
        mentions: { type: 'array', items: { type: 'string' } },
        routedToBotIds: { type: 'array', items: { type: 'string' } },
        sourceCarrier: { type: 'string', enum: ['orca-plugin', 'desktop-standalone'] },
        turnTrace: { type: 'object' },
        linkedProposalId: { type: 'string' },
        linkedDecisionId: { type: 'string' },
        createdAtIso: { type: 'string' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_sync_needs_me',
    description:
      'Bidirectionally synchronize NeedsMeDecisionCard items (with orcaNativeNeedsYouSync=true) into the project document and atomically update ~/.orca/video-studio/active-session.json.',
    inputSchema: {
      type: 'object',
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        card: { type: 'object' },
        dismissDecisionId: { type: 'string' },
        activeProjectPath: { type: ['string', 'null'] },
        carrier: { type: 'string', enum: ['orca_custom_editor', 'desktop_app'] },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_select_shot_model',
    description:
      'Shot-semantic model router enforcing $0.00 local Motion Graphic / AE priority for title_typography, infographic_motion, and brand_endcard shots, controlled model allowlist, and non-negative finite cost/budget guards. The five opt-in alibaba/happy-wan/{text-to-video,image-to-video,reference-to-video,edit-video,extend-video} presets in offline model settings are Core Model Gateway routes outside the plugin’s built-in generation enum; use only user-enabled endpoints. HappyWan 4.0 offers up to 45s shots on supported operations, up to 70-way multimodal reference, and native audio at $0.05/$0.10/$0.20 per second (480p/720p/1080p).',
    inputSchema: {
      type: 'object',
      required: ['shotId'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        shotId: { type: 'string' },
        shotTitle: { type: 'string' },
        prompt: { type: 'string' },
        shotSemanticClass: { type: 'string', enum: SHOT_SEMANTIC_CLASSES },
        requiresImageToVideo: { type: 'boolean' },
        preferredStrengthTags: { type: 'array', items: { type: 'string' } },
        dispatchMode: { type: 'string', enum: ['single_model', 'multi_model'] },
        modelPool: { type: 'object' },
        hasConfiguredFalKey: { type: 'boolean' },
        offlineMode: { type: 'boolean' },
        remainingBudgetUsd: { type: 'number', minimum: 0 },
        estimatedCostUsd: { type: 'number', minimum: 0 },
        explicitForceExternalAi: { type: 'boolean' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_list_transitions',
    description:
      'List all 14 curated MIT gl-transitions presets (with 1:1 native FFmpeg xfade/acrossfade parity & attribution), all 8 commercial Anime.js v4 (MIT, $0.00 local) Motion Graphic templates, and AE/Lottie (.json + .lottie) security guard capabilities.',
    inputSchema: {
      type: 'object',
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        presetId: { type: 'string', enum: CLIP_TRANSITION_PRESET_IDS },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_apply_transition',
    description:
      'Propose applying or clearing one of the 14 curated MIT gl-transitions presets (fade, fadeblack, fadewhite, wipeleft, wiperight, wipeup, wipedown, slideleft, slideright, circleopen, circleclose, pixelize, radial, crosszoom) on a clip in/out edge with native FFmpeg xfade parity, validated durationSec bounds, 423 TRACK_LOCKED guard, and strict expectedRevision conflict protection.',
    inputSchema: {
      type: 'object',
      required: ['clipId', 'edge', 'expectedRevision'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        trackId: { type: 'string' },
        clipId: { type: 'string' },
        edge: { type: 'string', enum: CLIP_TRANSITION_EDGES },
        presetId: { type: 'string', enum: CLIP_TRANSITION_PRESET_IDS },
        durationSec: { type: 'number', exclusiveMinimum: 0, maximum: 30 },
        easing: { type: 'string', enum: CLIP_TRANSITION_EASINGS },
        params: {
          type: 'object',
          properties: {
            smoothness: { type: 'number', minimum: 0, maximum: 1 },
            strength: { type: 'number', minimum: 0, maximum: 1 },
            squaresX: { type: 'integer', minimum: 2, maximum: 64 },
            squaresY: { type: 'integer', minimum: 2, maximum: 64 },
            colorHex: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' }
          },
          additionalProperties: false
        },
        clear: { type: 'boolean' },
        botId: { type: 'string' },
        role: { type: 'string', enum: STUDIO_BOT_ROLES },
        targetAnchor: { type: 'string' },
        actionBubbleZh: { type: 'string' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_apply_motion_graphic',
    description:
      `Propose applying or clearing one of the 8 commercial Anime.js v4 (MIT) Straight-Alpha Motion Graphic templates (kinetic_title, glass_lower_third, product_callout_pin, kpi_counter_bar, social_hook_badge, geometric_wipe_card, bold_cta_endcard, beat_caption_highlight) with strict declarative param validation (zero arbitrary JS/HTML), $0.00 local cost routing metadata, 423 TRACK_LOCKED guard, and expectedRevision conflict protection. ${ANTI_AI_SLOP_MG_DESCRIPTION_NOTE}`,
    inputSchema: {
      type: 'object',
      required: ['clipId', 'expectedRevision'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        trackId: { type: 'string' },
        clipId: { type: 'string' },
        templateId: { type: 'string', enum: COMMERCIAL_MOTION_TEMPLATE_IDS },
        params: {
          type: 'object',
          properties: {
            title: { type: 'string', minLength: 1, maxLength: 120 },
            subtitle: { type: 'string', maxLength: 160 },
            accentColor: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' },
            textColor: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' },
            backdropColor: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' },
            kpiValue: { type: 'number', minimum: 0, maximum: 1000000 },
            kpiSuffix: { type: 'string', maxLength: 24 },
            progress: { type: 'number', minimum: 0, maximum: 1 },
            badgeLabel: { type: 'string', maxLength: 40 },
            ctaText: { type: 'string', maxLength: 64 },
            anchorX: { type: 'number', minimum: 0.08, maximum: 0.92 },
            anchorY: { type: 'number', minimum: 0.12, maximum: 0.88 },
            captionWords: {
              type: 'array',
              minItems: 1,
              maxItems: 12,
              items: { type: 'string', minLength: 1, maxLength: 32 }
            },
            durationSec: { type: 'number', minimum: 0.5, maximum: 30 },
            transparentBg: { type: 'boolean' }
          },
          additionalProperties: false
        },
        clear: { type: 'boolean' },
        botId: { type: 'string' },
        role: { type: 'string', enum: STUDIO_BOT_ROLES },
        targetAnchor: { type: 'string' },
        actionBubbleZh: { type: 'string' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_apply_ae_template',
    description:
      'Propose applying an upgraded Bodymovin Lottie JSON or hardened .lottie ZIP archive template onto a clip with strict zip-slip/symlink/zip-bomb guards (<=10 MiB archive, <=128 entries, <=32 MiB total, <=100:1 ratio), text/param overrides, $0.00 local ThorVG/Straight-Alpha rendering metadata, 423 TRACK_LOCKED guard, and expectedRevision conflict protection.',
    inputSchema: {
      type: 'object',
      required: ['clipId', 'expectedRevision'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        trackId: { type: 'string' },
        clipId: { type: 'string' },
        templateId: { type: 'string' },
        animationId: { type: 'string' },
        lottieJson: { type: ['object', 'string'] },
        dotLottieBase64: { type: 'string' },
        templatePath: { type: 'string' },
        textOverrides: { type: 'object' },
        paramOverrides: {
          type: 'object',
          properties: {
            speed: { type: 'number', exclusiveMinimum: 0, maximum: 8 },
            loop: { type: 'boolean' },
            opacity: { type: 'number', minimum: 0, maximum: 1 },
            scale: { type: 'number', exclusiveMinimum: 0, maximum: 4 },
            offsetX: { type: 'number', minimum: -4096, maximum: 4096 },
            offsetY: { type: 'number', minimum: -4096, maximum: 4096 },
            accentColor: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' },
            startSec: { type: 'number', minimum: 0, maximum: 3600 },
            durationSec: { type: 'number', exclusiveMinimum: 0, maximum: 120 }
          },
          additionalProperties: false
        },
        botId: { type: 'string' },
        role: { type: 'string', enum: STUDIO_BOT_ROLES },
        targetAnchor: { type: 'string' },
        actionBubbleZh: { type: 'string' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_list_3d_motion',
    description:
      'List all 4 commercial MIT/Zlib/OFL-1.1 3D motion & postprocessing presets (hero_kinetic_3d_bloom, product_showcase_orbit_dof, glitch_tech_bumper_grain, metric_wall_vignette) and the 6 pmndrs/postprocessing effects (bloom, glitch, noise, depthOfField, vignette, godRays) with $0.00 local rendering metadata.',
    inputSchema: {
      type: 'object',
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        presetId: { type: 'string', enum: MOTION_3D_PRESET_IDS },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_apply_3d_motion',
    description:
      'Propose applying or clearing a commercial 3D Motion + pmndrs/postprocessing stack (bloom, glitch, noise, depthOfField, vignette, godRays) on a clip with strict declarative validation (zero arbitrary GLSL/JS/HTML), $0.00 local cost routing, 423 TRACK_LOCKED guard, and expectedRevision conflict protection.',
    inputSchema: {
      type: 'object',
      required: ['clipId', 'expectedRevision'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        trackId: { type: 'string' },
        clipId: { type: 'string' },
        presetId: { type: 'string', enum: MOTION_3D_PRESET_IDS },
        headline: { type: 'string', minLength: 1, maxLength: 120 },
        subtitle: { type: 'string', maxLength: 160 },
        accentColor: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' },
        cameraOrbitDeg: { type: 'number', minimum: -180, maximum: 180 },
        fov: { type: 'number', minimum: 20, maximum: 110 },
        fontScale: { type: 'number', minimum: 0.4, maximum: 3.0 },
        durationSec: { type: 'number', minimum: 0.5, maximum: 30 },
        scene: {
          type: 'object',
          properties: {
            presetId: { type: 'string', enum: MOTION_3D_PRESET_IDS },
            headline: { type: 'string', minLength: 1, maxLength: 120 },
            subtitle: { type: 'string', maxLength: 160 },
            accentColor: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' },
            cameraOrbitDeg: { type: 'number', minimum: -180, maximum: 180 },
            fov: { type: 'number', minimum: 20, maximum: 110 },
            fontScale: { type: 'number', minimum: 0.4, maximum: 3.0 },
            durationSec: { type: 'number', minimum: 0.5, maximum: 30 },
            postprocessing: { type: 'object' }
          },
          additionalProperties: false
        },
        postprocessing: {
          type: 'object',
          properties: {
            bloom: {
              type: 'object',
              properties: {
                enabled: { type: 'boolean' },
                intensity: { type: 'number', minimum: 0, maximum: 5 },
                luminanceThreshold: { type: 'number', minimum: 0, maximum: 1 },
                radius: { type: 'number', minimum: 0, maximum: 2 }
              },
              additionalProperties: false
            },
            glitch: {
              type: 'object',
              properties: {
                enabled: { type: 'boolean' },
                intensity: { type: 'number', minimum: 0, maximum: 1 },
                delayMinSec: { type: 'number', minimum: 0, maximum: 10 },
                delayMaxSec: { type: 'number', minimum: 0, maximum: 10 }
              },
              additionalProperties: false
            },
            noise: {
              type: 'object',
              properties: {
                enabled: { type: 'boolean' },
                opacity: { type: 'number', minimum: 0, maximum: 1 },
                premultiply: { type: 'boolean' }
              },
              additionalProperties: false
            },
            depthOfField: {
              type: 'object',
              properties: {
                enabled: { type: 'boolean' },
                focusDistance: { type: 'number', minimum: 0, maximum: 1 },
                focalLength: { type: 'number', minimum: 0.001, maximum: 1 },
                bokehScale: { type: 'number', minimum: 0, maximum: 12 }
              },
              additionalProperties: false
            },
            vignette: {
              type: 'object',
              properties: {
                enabled: { type: 'boolean' },
                offset: { type: 'number', minimum: 0, maximum: 1 },
                darkness: { type: 'number', minimum: 0, maximum: 1 }
              },
              additionalProperties: false
            },
            godRays: {
              type: 'object',
              properties: {
                enabled: { type: 'boolean' },
                density: { type: 'number', minimum: 0, maximum: 1 },
                decay: { type: 'number', minimum: 0, maximum: 1 },
                weight: { type: 'number', minimum: 0, maximum: 1 },
                exposure: { type: 'number', minimum: 0, maximum: 2 }
              },
              additionalProperties: false
            }
          },
          additionalProperties: false
        },
        clear: { type: 'boolean' },
        botId: { type: 'string' },
        role: { type: 'string', enum: STUDIO_BOT_ROLES },
        targetAnchor: { type: 'string' },
        actionBubbleZh: { type: 'string' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_list_programmatic_motion',
    description:
      'List all 4 commercial MIT Motion Canvas programmatic generator motion templates (beat_explainer_sequence, animated_kpi_chart, workflow_step_flow, code_terminal_reveal) with validated declarative params only (zero eval / new Function) and $0.00 local rendering metadata.',
    inputSchema: {
      type: 'object',
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        templateId: { type: 'string', enum: PROGRAMMATIC_MOTION_TEMPLATE_IDS },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_apply_programmatic_motion',
    description:
      `Propose applying or clearing one of the 4 commercial MIT Motion Canvas programmatic generator templates (beat_explainer_sequence, animated_kpi_chart, workflow_step_flow, code_terminal_reveal) with strict declarative params ONLY (zero eval / new Function / arbitrary JS/HTML), $0.00 local priority, 423 TRACK_LOCKED guard, and expectedRevision conflict protection. ${ANTI_AI_SLOP_MG_DESCRIPTION_NOTE}`,
    inputSchema: {
      type: 'object',
      required: ['clipId', 'expectedRevision'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        trackId: { type: 'string' },
        clipId: { type: 'string' },
        templateId: { type: 'string', enum: PROGRAMMATIC_MOTION_TEMPLATE_IDS },
        params: {
          type: 'object',
          properties: {
            title: { type: 'string', minLength: 1, maxLength: 120 },
            subtitle: { type: 'string', maxLength: 160 },
            accentColor: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' },
            secondaryColor: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' },
            textColor: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' },
            bpm: { type: 'number', minimum: 40, maximum: 240 },
            beatTimesSec: {
              type: 'array',
              maxItems: 64,
              items: { type: 'number', minimum: 0, maximum: 60 }
            },
            steps: {
              type: 'array',
              minItems: 1,
              maxItems: 6,
              items: { type: 'string', minLength: 1, maxLength: 48 }
            },
            series: {
              type: 'array',
              minItems: 1,
              maxItems: 8,
              items: {
                type: 'object',
                required: ['label', 'value'],
                properties: {
                  label: { type: 'string', minLength: 1, maxLength: 24 },
                  value: { type: 'number', minimum: 0, maximum: 1000000 }
                },
                additionalProperties: false
              }
            },
            codeLines: {
              type: 'array',
              minItems: 1,
              maxItems: 8,
              items: { type: 'string', maxLength: 96 }
            },
            chartStyle: { type: 'string', enum: ['bar', 'line'] },
            durationSec: { type: 'number', minimum: 0.5, maximum: 30 },
            transparentBg: { type: 'boolean' }
          },
          additionalProperties: false
        },
        clear: { type: 'boolean' },
        botId: { type: 'string' },
        role: { type: 'string', enum: STUDIO_BOT_ROLES },
        targetAnchor: { type: 'string' },
        actionBubbleZh: { type: 'string' },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_probe_manim_connector',
    description: 'Check optional host Manim readiness without rendering. The plugin editor uses the $0.00 built-in offline engine.',
    inputSchema: { type: 'object', properties: MATH_TOOL_COMMON_PROPERTIES, additionalProperties: false }
  },
  {
    name: 'ovs_list_math_explainer_templates',
    description: 'List the four Core math and architecture templates, localized descriptions, declarative parameters and $0.00 builtin fallback.',
    inputSchema: {
      type: 'object',
      properties: { ...MATH_TOOL_COMMON_PROPERTIES, templateId: MATH_TEMPLATE_PROPERTY },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_apply_math_explainer',
    description: 'Propose applying or clearing a standalone math explainer on a saved clip, at the expected revision. Only declarative Core parameters are accepted. A human approves via the sidebar. Core Live Bridge v1 does not expose this write.',
    inputSchema: {
      type: 'object',
      required: ['clipId', 'expectedRevision'],
      properties: {
        ...MATH_TOOL_COMMON_PROPERTIES,
        clipId: { type: 'string' },
        trackId: { type: 'string' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        expectedProjectId: { type: 'string' },
        templateId: MATH_TEMPLATE_PROPERTY,
        params: MATH_EXPLAINER_PARAM_SCHEMA,
        clear: { type: 'boolean' },
        botId: { type: 'string' },
        role: { type: 'string', enum: STUDIO_BOT_ROLES },
        targetAnchor: { type: 'string' },
        actionBubbleZh: { type: 'string' },
        applyMode: { type: 'string', enum: ['propose_only'] },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_probe_external_video_engines',
    description: `Read-only local HyperFrames and Remotion Skill/CLI discovery. Never installs or renders; includes $0.00 offline fallback guidance. ${ANTI_AI_SLOP_MG_DESCRIPTION_NOTE}`,
    inputSchema: { type: 'object', properties: {}, additionalProperties: false }
  },
  {
    name: 'ovs_import_rendered_clip',
    description: `Verify workspace-local rendered media and queue it for human approval on T1 (candidate) or V1 (main video). ${ANTI_AI_SLOP_MG_DESCRIPTION_NOTE}`,
    inputSchema: {
      type: 'object',
      required: ['filePath', 'engineId', 'expectedRevision'],
      properties: {
        filePath: { type: 'string' },
        engineId: { type: 'string', enum: ['hyperframes', 'remotion', 'external'] },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        targetTrack: { type: 'string', enum: ['T1', 'V1'], default: 'T1' },
        clipId: { type: 'string' },
        label: { type: 'string' },
        botId: { type: 'string' },
        role: { type: 'string', enum: STUDIO_BOT_ROLES },
        applyMode: { type: 'string', enum: ['propose_only'], default: 'propose_only' },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_extract_aesthetic_contact_sheet',
    description: 'Mandatory 12-panel 4x3 (1920x1080) Contact-Sheet Gate before final delivery. Extracts 12-tile PNG contact sheet and deterministic blackdetect/signalstats/ebur128 telemetry via local FFmpeg/FFprobe ($0.00, shell: false), enforcing PLASTIC_AI_LOOK_VETO, COLLAGE_STYLE_MISMATCH_VETO, and cross-shot luminance/chroma continuity checks.',
    inputSchema: {
      type: 'object',
      required: ['videoPath'],
      properties: {
        videoPath: { type: 'string' },
        outputPngPath: { type: 'string' },
        includePreviewDataUrl: { type: 'boolean' },
        timeoutMs: { type: 'integer', minimum: 1000, maximum: 60000 },
        metadata: {
          type: 'object',
          additionalProperties: false,
          properties: {
            clips: {
              type: 'array',
              maxItems: 500,
              items: {
                type: 'object',
                required: ['clipId', 'startSec', 'endSec'],
                additionalProperties: false,
                properties: {
                  clipId: { type: 'string' },
                  startSec: { type: 'number', minimum: 0 },
                  endSec: { type: 'number', minimum: 0 },
                  isSyntheticOrColorbar: { type: 'boolean' },
                  isTestsrc2: { type: 'boolean' },
                  isMissing: { type: 'boolean' },
                  isPlasticAiLook: { type: 'boolean' },
                  isCollageMismatch: { type: 'boolean' }
                }
              }
            },
            subtitleTimestampsSec: { type: 'array', items: { type: 'number', minimum: 0 } },
            overlayTimestampsSec: { type: 'array', items: { type: 'number', minimum: 0 } },
            beatTimesSec: { type: 'array', items: { type: 'number', minimum: 0 } },
            cutTimesSec: { type: 'array', items: { type: 'number', minimum: 0 } },
            visibleCaptions: { type: 'array', items: { type: 'string' } },
            colorbarOrSyntheticDetected: { type: 'boolean' },
            testsrc2Detected: { type: 'boolean' },
            missingClipDetected: { type: 'boolean' },
            overlayCollisionCount: { type: 'integer', minimum: 0 },
            rawPromptLeakDetected: { type: 'boolean' },
            plasticAiLookDetected: { type: 'boolean' },
            collageStyleMismatchDetected: { type: 'boolean' },
            crossShotLuminanceJumpMax: { type: 'number', minimum: 0 },
            crossShotChromaJumpMax: { type: 'number', minimum: 0 },
            meanBeatOffsetFrames: { type: 'number', minimum: 0 }
          }
        }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_manage_aesthetic_sim',
    description: 'Query, adopt (<= 3 rules/cycle, RRSI soft 20 / hard 50, secret-rejected), or deterministically rollback bounded creative taste rules in ~/.orca/video-studio/aesthetic-sim.json. Supports optional interactionAudit to enforce UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE hard veto (score <= 74, REJECT).',
    inputSchema: {
      type: 'object',
      required: ['action'],
      properties: {
        action: { type: 'string', enum: ['query', 'adopt', 'rollback'] },
        scopeTag: { type: 'string' },
        limit: { type: 'integer', minimum: 1, maximum: SIM_RETRIEVAL_TOP_K, default: SIM_RETRIEVAL_TOP_K },
        rules: {
          type: 'array',
          minItems: 1,
          maxItems: MAX_SIM_MUTATIONS_PER_CYCLE,
          items: {
            type: 'object',
            required: [
              'ruleId',
              'scopeTag',
              'problemClass',
              'hypothesisZh',
              'actionableDirectiveZh',
              'beforeScore',
              'afterScore'
            ],
            additionalProperties: false,
            properties: {
              ruleId: { type: 'string' },
              createdAtIso: { type: 'string' },
              scopeTag: { type: 'string' },
              problemClass: { type: 'string' },
              hypothesisZh: { type: 'string' },
              actionableDirectiveZh: { type: 'string', maxLength: 140 },
              beforeScore: { type: 'number', minimum: 0, maximum: 100 },
              afterScore: { type: 'number', minimum: 0, maximum: 100 }
            }
          }
        },
        rollbackSnapshotHash: { type: 'string', pattern: '^[a-f0-9]{64}$' },
        ruleId: { type: 'string' },
        interactionAudit: {
          type: 'object',
          additionalProperties: false,
          properties: {
            misalignedClicks: { type: 'integer', minimum: 0 },
            acausalTransitions: { type: 'integer', minimum: 0 },
            sliderDriftPx: { type: 'number', minimum: 0 },
            clickCropChecksVerified: { type: 'boolean' },
            evidenceFindings: {
              type: 'array',
              maxItems: 32,
              items: { type: 'string', maxLength: 240 }
            }
          }
        }
      },
      additionalProperties: false
    }
  },
  {
    name: UNIVERSAL_PROVIDER_TOOL_NAMES.SEARCH_PROVIDER_MODELS,
    description:
      'Read-only ($0.00) dynamic search across AI media provider catalogs (fal.ai live catalog, local ComfyUI /object_info nodes, or offline featured hints) without static allowlist blocking. Read budgetSnapshot & fitsRemainingBudget before selecting model tiers ($0 localOnlyMode -> Blender/local only; low budget -> lightweight models + Blender; mid/high -> hero I2V & core SFX). External models augment/fallback without restricting native Agent video/media capabilities.',
    inputSchema: {
      type: 'object',
      properties: {
        providerId: { type: 'string', enum: ['fal', 'comfyui', 'higgsfield'], default: 'fal' },
        q: { type: 'string', maxLength: 256 },
        modality: { type: 'string', enum: UNIVERSAL_ASSET_MODALITIES },
        category: { type: 'string', maxLength: 80 },
        limit: { type: 'integer', minimum: 1, maximum: 100 },
        cursor: { type: 'string', maxLength: 2048 },
        durationSeconds: { type: 'number', exclusiveMinimum: 0, maximum: 3600 },
        projectDir: { type: 'string' },
        projectId: { type: 'string' },
        desktopBridgeUrl: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: UNIVERSAL_PROVIDER_TOOL_NAMES.GET_PROVIDER_MODEL_SCHEMA,
    description:
      'Read-only ($0.00, 15-minute LRU cached). Before calling any unfamiliar modelId, ALWAYS call ovs_get_provider_model_schema first to inspect required fields, types, enums, localFileFields, real-time pricing, budgetSnapshot, and fitsRemainingBudget ($0 localOnlyMode -> Blender/local; low budget -> lightweight models + Blender; mid/high -> hero I2V & core SFX).',
    inputSchema: {
      type: 'object',
      required: ['providerId', 'modelId'],
      properties: {
        providerId: { type: 'string', enum: ['fal', 'comfyui', 'higgsfield'] },
        modelId: { type: 'string', minLength: 1, maxLength: 200 },
        durationSeconds: { type: 'number', exclusiveMinimum: 0, maximum: 3600 },
        projectDir: { type: 'string' },
        projectId: { type: 'string' },
        desktopBridgeUrl: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: UNIVERSAL_PROVIDER_TOOL_NAMES.INVOKE_PROVIDER_MODEL,
    description:
      'Invokes a media provider model after Visual Bible First checks (lock palette, optical lighting/lens/film grain, master 3D LUT, and reuse assetIds; Anti-Plastic: reject waxy skin, cheap cyan/magenta neon glare, shadowless plastic surfaces, and over-saturated AI highlights; Anti-Collage: maintain cross-shot tone/eyeline continuity), $0.00 local OpenAPI 3.0 / JSON Schema preflight, dryRunQuoteOnly support, BudgetGuardConfig cap check (autonomous atomic pre-deduction within outer run/project/cycle caps unless requirePerCallApproval=true), mandatory NEEDS_APPROVAL pause on pricingUnknown (regardless of permissionMode, recommended $0.50 ceiling), bound single-use approvalToken verification, SHA-256 cache reuse, and .glb magic verification. Supports assetIds for automatic OpenAPI 3.0 reference asset injection (evaluated strictly after preflight/budget/approval, never overwriting explicit caller fields), registerAsAsset for structured <project>/assets/ persistence & idempotent .ovs.json upsert on success, and optional placeOnTrack for direct semantic track placement after media persistence.',
    inputSchema: {
      type: 'object',
      required: ['providerId', 'modelId', 'input'],
      properties: {
        providerId: { type: 'string', enum: ['fal', 'comfyui', 'higgsfield'] },
        modelId: { type: 'string', minLength: 1, maxLength: 200 },
        input: { type: 'object' },
        expectedModality: { type: 'string', enum: UNIVERSAL_ASSET_MODALITIES },
        dryRunQuoteOnly: { type: 'boolean' },
        requirePerCallApproval: { type: 'boolean' },
        maxBudgetCeilingUsd: { type: 'number', exclusiveMinimum: 0, maximum: 1000 },
        approvalToken: { type: 'string' },
        outputDir: { type: 'string' },
        permissionMode: { type: 'string' },
        projectDir: { type: 'string' },
        projectId: { type: 'string' },
        desktopBridgeUrl: { type: 'string' },
        assetIds: {
          type: 'array',
          maxItems: 32,
          items: { type: 'string', minLength: 1, maxLength: 128 }
        },
        registerAsAsset: {
          type: 'object',
          required: ['kind', 'name'],
          properties: {
            assetId: { type: 'string', minLength: 1, maxLength: 128 },
            kind: { type: 'string', enum: ASSET_REFERENCE_KINDS },
            name: { type: 'string', minLength: 1, maxLength: 160 },
            description: { type: 'string', maxLength: 1000 },
            canonicalTraitTokens: {
              type: 'array',
              maxItems: 32,
              items: { type: 'string', minLength: 1, maxLength: 120 }
            },
            seedAnchor: { type: 'integer' },
            framingAnchor: { type: 'string', enum: FRAMING_ANCHORS },
            replaceExisting: { type: 'boolean' }
          },
          additionalProperties: false
        },
        placeOnTrack: {
          type: 'object',
          properties: {
            enabled: { type: 'boolean' },
            targetTrack: { type: 'string', minLength: 1, maxLength: 160 },
            startSec: { type: 'number', minimum: 0, maximum: 86400 },
            title: { type: 'string', minLength: 1, maxLength: 200 },
            replaceTrack: { type: 'boolean' }
          },
          additionalProperties: false
        }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_manage_timelines',
    description:
      'List, create, switch, duplicate, rename, or delete timelines inside the active or specified DaVinci multi-timeline .ovs.json project. Maintains bidirectional top-level projection, auto-promotes legacy single-timeline projects, protects the last remaining timeline, rejects ambiguous duplicate names, and enforces atomic lock-fenced persistence with actor="orca-plugin".',
    inputSchema: {
      type: 'object',
      required: ['action'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        action: {
          type: 'string',
          enum: ['list', 'create', 'switch', 'duplicate', 'rename', 'delete']
        },
        timelineId: { type: 'string' },
        name: { type: 'string' },
        width: { type: 'integer', minimum: 16, maximum: 16384 },
        height: { type: 'integer', minimum: 16, maximum: 16384 },
        fps: { type: 'number', exclusiveMinimum: 0, maximum: 240 },
        switchTo: { type: 'boolean' },
        projectPath: { type: ['string', 'null'] },
        projectFilePath: { type: ['string', 'null'] },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_git_version_control',
    description:
      'Inspect local Git version history, create local lightweight Git checkpoints (<= 5 MiB, obeying .gitignore, skipping clean trees), or execute lossless linear-forward Git rollback with pre-rollback protective checkpoint, mode 120000/160000 symlink/gitlink rejection, shell:false, and zero plaintext secrets.',
    inputSchema: {
      type: 'object',
      required: ['action'],
      properties: {
        schemaVersion: { type: 'string' },
        bridgeProtocolVersion: { type: 'string' },
        action: {
          type: 'string',
          enum: ['history', 'checkpoint', 'rollback']
        },
        projectPath: { type: ['string', 'null'] },
        projectFilePath: { type: ['string', 'null'] },
        message: { type: 'string' },
        targetSha: { type: 'string' },
        limit: { type: 'number' },
        includeExports: { type: 'boolean' },
        expectedRevision: { type: 'integer', minimum: 0, maximum: MAX_SAFE_REVISION_SCHEMA },
        actor: {
          type: 'string',
          enum: [LOCKED_HOST_ACTOR],
          description: 'Host actor identity (hard-locked to "orca-plugin").'
        },
        applyMode: { type: 'string', enum: BRIDGE_APPLY_MODES },
        reason: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  ...WAVE4_TOOLS,
  ...WAVE5_TOOLS,
  ...WAVE6_TOOLS,
  ...WAVE7_TOOLS
]

const WAVE4_TOOL_SET = new Set(WAVE4_TOOL_NAMES)
const WAVE5_TOOL_SET = new Set(WAVE5_TOOL_NAMES)
const WAVE6_TOOL_SET = new Set(WAVE6_TOOL_NAMES)
const WAVE7_TOOL_SET = new Set(WAVE7_TOOL_NAMES)

const MATH_TOOL_NAMES = new Set(['ovs_probe_manim_connector', 'ovs_list_math_explainer_templates', 'ovs_apply_math_explainer'])
const MATH_TOOLS = new Map(TOOLS.filter((tool) => MATH_TOOL_NAMES.has(tool.name)).map((tool) => [
  tool.name, new Set(Object.keys(tool.inputSchema.properties))
]))
const EXTERNAL_VIDEO_SCHEMAS = new Map(TOOLS.filter((tool) =>
  tool.name === 'ovs_probe_external_video_engines' || tool.name === 'ovs_import_rendered_clip'
).map((tool) => [tool.name, tool.inputSchema]))
export const MCP_TOOL_NAMES = TOOLS.map((t) => t.name)

function validateExternalVideoArgs(schema, args) {
  const invalid = (messageZh) => ({ ok: false, statusCode: 400, code: 'INVALID_SCHEMA', messageZh })
  if (!isPlainObjectStrict(args)) return invalid('请求参数必须为 JSON 对象。')
  for (const field of schema.required ?? []) {
    if (!Object.hasOwn(args, field)) return invalid(`缺少必填字段 ${field}。`)
  }
  for (const [field, value] of Object.entries(args)) {
    if (!Object.hasOwn(schema.properties, field)) return invalid(`拒绝未声明字段 ${field}。`)
    const rule = schema.properties[field]
    if (rule.type === 'integer') {
      if (!Number.isSafeInteger(value) || value < rule.minimum || value > rule.maximum) {
        return invalid(`${field} 必须为安全非负整数。`)
      }
    } else if (typeof value !== 'string' || (rule.enum && !rule.enum.includes(value))) {
      return invalid(`${field} 参数不符合要求。`)
    }
  }
  return null
}

const AESTHETIC_CONTACT_SHEET_ALLOWED_KEYS = new Set([
  'videoPath',
  'outputPngPath',
  'includePreviewDataUrl',
  'timeoutMs',
  'metadata'
])
const AESTHETIC_METADATA_ALLOWED_KEYS = new Set([
  'clips',
  'subtitleTimestampsSec',
  'overlayTimestampsSec',
  'beatTimesSec',
  'cutTimesSec',
  'visibleCaptions',
  'colorbarOrSyntheticDetected',
  'testsrc2Detected',
  'missingClipDetected',
  'overlayCollisionCount',
  'rawPromptLeakDetected',
  'plasticAiLookDetected',
  'collageStyleMismatchDetected',
  'crossShotLuminanceJumpMax',
  'crossShotChromaJumpMax',
  'meanBeatOffsetFrames'
])
const AESTHETIC_CLIP_ALLOWED_KEYS = new Set([
  'clipId',
  'startSec',
  'endSec',
  'isSyntheticOrColorbar',
  'isTestsrc2',
  'isMissing',
  'isPlasticAiLook',
  'isCollageMismatch'
])

const UNIVERSAL_PROVIDER_SCHEMAS = new Map(
  TOOLS.filter((tool) => Object.values(UNIVERSAL_PROVIDER_TOOL_NAMES).includes(tool.name)).map((tool) => [
    tool.name,
    new Set(Object.keys(tool.inputSchema.properties))
  ])
)
const sessionCostLedgerEntries = []

function sumCostLedgerEntries(entries) {
  let total = 0
  for (const entry of entries) {
    if (!entry || typeof entry !== 'object') continue
    const amount = entry.actualCostUsd ?? entry.estimatedCostUsd
    if (typeof amount === 'number' && Number.isFinite(amount) && amount >= 0) {
      total += amount
    }
  }
  return Math.round(total * 1_000_000) / 1_000_000
}

function readActiveStudioBudgetState() {
  try {
    const bridgeConfig = resolveLiveBridgeConfig()
    const stateOptions = standaloneStateOptions(bridgeConfig.workbenchUrl)
    const state = readStateSnapshot(resolveStateFilePath(), stateOptions)
    let activeProject
    let activeProjectPath
    if (state?.activeProjectPath) {
      activeProject = readActiveRenderedClipProject(state.activeProjectPath, resolveWorkspaceRoot())
      if (activeProject) {
        activeProjectPath = state.activeProjectPath
      }
    }
    const budgetGuard = activeProject?.budgetGuard ?? state?.budgetGuard
    const diskLedger = Array.isArray(activeProject?.costLedger)
      ? activeProject.costLedger
      : Array.isArray(state?.costLedger)
        ? state.costLedger
        : []
    const seenIds = new Set(diskLedger.map((e) => e?.entryId).filter(Boolean))
    const costLedger = [
      ...diskLedger,
      ...sessionCostLedgerEntries.filter((e) => e?.entryId && !seenIds.has(e.entryId))
    ]
    const cycleSpentUsd =
      typeof activeProject?.cycleSpentUsd === 'number' && Number.isFinite(activeProject.cycleSpentUsd)
        ? activeProject.cycleSpentUsd
        : typeof state?.cycleSpentUsd === 'number' && Number.isFinite(state.cycleSpentUsd)
          ? state.cycleSpentUsd
          : 0
    const assetReferences = Array.isArray(activeProject?.assetReferences) ? activeProject.assetReferences : []
    const modelPoolConfig = activeProject?.modelPoolConfig ?? state?.modelPoolConfig
    return { budgetGuard, costLedger, cycleSpentUsd, activeProjectPath, assetReferences, modelPoolConfig }
  } catch {
    return {
      budgetGuard: undefined,
      costLedger: [...sessionCostLedgerEntries],
      cycleSpentUsd: 0,
      activeProjectPath: undefined,
      assetReferences: [],
      modelPoolConfig: undefined
    }
  }
}

const universalProviderRuntime = createUniversalProviderRuntime({
  resolveDefaultOutputRoot: () =>
    process.env.OVS_WORKSPACE_ROOT?.trim()
      ? resolveAuthorizedWorkspaceProjectRoots()[0]
      : path.join(resolveHealthyTmpDir(), 'ovs-provider-outputs'),
  resolveAuthorizedProjectRoots: () => resolveAuthorizedWorkspaceProjectRoots(),
  getBudgetGuard: () => readActiveStudioBudgetState().budgetGuard,
  getModelPoolConfig: () => readActiveStudioBudgetState().modelPoolConfig,
  getProjectFilePath: () => readActiveStudioBudgetState().activeProjectPath,
  getProjectDir: () => {
    const p = readActiveStudioBudgetState().activeProjectPath
    return p ? path.dirname(p) : undefined
  },
  getProjectAssetReferences: () => readActiveStudioBudgetState().assetReferences,
  getProjectSpentUsd: () => sumCostLedgerEntries(readActiveStudioBudgetState().costLedger),
  getCycleSpentUsd: () => {
    const st = readActiveStudioBudgetState()
    return Math.round(Math.max(st.cycleSpentUsd ?? 0, sumCostLedgerEntries(st.costLedger)) * 1_000_000) / 1_000_000
  },
  recordCostLedgerEntry: async (entry) => {
    if (!entry || typeof entry !== 'object') return
    sessionCostLedgerEntries.push(entry)
    try {
      const stateFile = resolveStateFilePath()
      if (!fs.existsSync(stateFile)) return
      const bridgeConfig = resolveLiveBridgeConfig()
      await withStateFileLock(stateFile, async (lockContext) => {
        const cur = readStateSnapshot(stateFile, standaloneStateOptions(bridgeConfig.workbenchUrl))
        if (!cur) return
        const prevLedger = Array.isArray(cur.costLedger) ? cur.costLedger : []
        if (prevLedger.some((e) => e?.entryId === entry.entryId)) return
        const nextLedger = [...prevLedger, entry]
        const nextCycleSpent =
          Math.round(
            (Math.max(cur.cycleSpentUsd ?? 0, sumCostLedgerEntries(prevLedger)) +
              (entry.actualCostUsd ?? entry.estimatedCostUsd ?? 0)) *
              1_000_000
          ) / 1_000_000
        await writeStateAtomic(
          stateFile,
          { ...cur, costLedger: nextLedger, cycleSpentUsd: nextCycleSpent },
          lockContext
        )
      })
    } catch {
      // Non-fatal persistence failure; sessionCostLedgerEntries retains the spend in-process
    }
  }
})

function validateUniversalProviderArgs(toolName, args) {
  const allowed = UNIVERSAL_PROVIDER_SCHEMAS.get(toolName)
  if (!allowed) return null
  const invalid = (messageZh) => ({ ok: false, statusCode: 400, code: 'INVALID_SCHEMA', messageZh })
  if (!isPlainObjectStrict(args)) return invalid('请求参数必须为 JSON 对象。')
  const reservedErr = assertNoReservedKeysRecursive(args, toolName, 'INVALID_SCHEMA')
  if (reservedErr) return reservedErr
  for (const key of Object.keys(args)) {
    if (!allowed.has(key)) {
      return invalid(`拒绝未声明字段 ${key}。`)
    }
  }
  if (
    args.durationSeconds !== undefined &&
    (typeof args.durationSeconds !== 'number' ||
      !Number.isFinite(args.durationSeconds) ||
      args.durationSeconds <= 0 ||
      args.durationSeconds > 3600)
  ) {
    return invalid('durationSeconds 必须为 (0, 3600] 范围内的有限正数。')
  }
  if (toolName === UNIVERSAL_PROVIDER_TOOL_NAMES.GET_PROVIDER_MODEL_SCHEMA) {
    if (typeof args.providerId !== 'string' || !args.providerId.trim()) {
      return invalid('缺少必填字段 providerId。')
    }
    if (typeof args.modelId !== 'string' || !args.modelId.trim()) {
      return invalid('缺少必填字段 modelId。')
    }
  }
  if (toolName === UNIVERSAL_PROVIDER_TOOL_NAMES.INVOKE_PROVIDER_MODEL) {
    if (typeof args.providerId !== 'string' || !args.providerId.trim()) {
      return invalid('缺少必填字段 providerId。')
    }
    if (typeof args.modelId !== 'string' || !args.modelId.trim()) {
      return invalid('缺少必填字段 modelId。')
    }
    if (!isPlainObjectStrict(args.input)) {
      return invalid('缺少必填对象字段 input。')
    }
    if (args.requirePerCallApproval !== undefined && typeof args.requirePerCallApproval !== 'boolean') {
      return invalid('requirePerCallApproval 必须为布尔值。')
    }
    if (args.assetIds !== undefined && (!Array.isArray(args.assetIds) || args.assetIds.length > 32)) {
      return invalid('assetIds 必须为长度 <= 32 的数组。')
    }
    if (args.registerAsAsset !== undefined && !isPlainObjectStrict(args.registerAsAsset)) {
      return { ok: false, statusCode: 400, code: 'INVALID_REGISTER_AS_ASSET', messageZh: 'registerAsAsset 必须为 JSON 对象。' }
    }
    if (args.placeOnTrack !== undefined && !isPlainObjectStrict(args.placeOnTrack)) {
      return { ok: false, statusCode: 400, code: 'INVALID_PLACE_ON_TRACK', messageZh: 'placeOnTrack 必须为 JSON 对象。' }
    }
  }
  return null
}

function validateAestheticContactSheetArgs(args) {
  const invalid = (messageZh) => ({ ok: false, statusCode: 400, code: 'INVALID_SCHEMA', messageZh })
  if (!isPlainObjectStrict(args)) return invalid('请求参数必须为 JSON 对象。')
  const reservedErr = assertNoReservedKeysRecursive(args, 'ovs_extract_aesthetic_contact_sheet', 'INVALID_SCHEMA')
  if (reservedErr) return reservedErr
  for (const key of Object.keys(args)) {
    if (!AESTHETIC_CONTACT_SHEET_ALLOWED_KEYS.has(key)) {
      return invalid(`拒绝未声明字段 ${key}。`)
    }
  }
  if (typeof args.videoPath !== 'string' || !args.videoPath.trim()) {
    return invalid('缺少必填字段 videoPath。')
  }
  if (args.outputPngPath !== undefined && (typeof args.outputPngPath !== 'string' || !args.outputPngPath.trim())) {
    return invalid('outputPngPath 必须为非空字符串。')
  }
  if (args.includePreviewDataUrl !== undefined && typeof args.includePreviewDataUrl !== 'boolean') {
    return invalid('includePreviewDataUrl 必须为布尔值。')
  }
  if (
    args.timeoutMs !== undefined &&
    (!Number.isInteger(args.timeoutMs) || args.timeoutMs < 1000 || args.timeoutMs > 60000)
  ) {
    return invalid('timeoutMs 必须为 1000..60000 之间的整数。')
  }
  if (args.metadata !== undefined) {
    if (!isPlainObjectStrict(args.metadata)) return invalid('metadata 必须为 JSON 对象。')
    for (const key of Object.keys(args.metadata)) {
      if (!AESTHETIC_METADATA_ALLOWED_KEYS.has(key)) {
        return invalid(`metadata 拒绝未声明字段 ${key}。`)
      }
    }
    if (args.metadata.clips !== undefined) {
      if (!Array.isArray(args.metadata.clips) || args.metadata.clips.length > 500) {
        return invalid('metadata.clips 必须为长度 <= 500 的数组。')
      }
      for (const clip of args.metadata.clips) {
        if (!isPlainObjectStrict(clip)) return invalid('metadata.clips 元素必须为对象。')
        for (const ck of Object.keys(clip)) {
          if (!AESTHETIC_CLIP_ALLOWED_KEYS.has(ck)) {
            return invalid(`metadata.clips 拒绝未声明字段 ${ck}。`)
          }
        }
        if (
          typeof clip.clipId !== 'string' ||
          !clip.clipId.trim() ||
          typeof clip.startSec !== 'number' ||
          !Number.isFinite(clip.startSec) ||
          clip.startSec < 0 ||
          typeof clip.endSec !== 'number' ||
          !Number.isFinite(clip.endSec) ||
          clip.endSec < 0
        ) {
          return invalid('metadata.clips 元素缺少合法的 clipId/startSec/endSec。')
        }
        for (const clipBool of [
          'isSyntheticOrColorbar',
          'isTestsrc2',
          'isMissing',
          'isPlasticAiLook',
          'isCollageMismatch'
        ]) {
          if (clip[clipBool] !== undefined && typeof clip[clipBool] !== 'boolean') {
            return invalid(`metadata.clips[].${clipBool} 必须为布尔值。`)
          }
        }
      }
    }
    for (const numField of ['crossShotLuminanceJumpMax', 'crossShotChromaJumpMax', 'meanBeatOffsetFrames']) {
      const val = args.metadata[numField]
      if (val !== undefined && (typeof val !== 'number' || !Number.isFinite(val) || val < 0)) {
        return invalid(`metadata.${numField} 必须为非负有限数字。`)
      }
    }
    if (
      args.metadata.overlayCollisionCount !== undefined &&
      (typeof args.metadata.overlayCollisionCount !== 'number' ||
        !Number.isInteger(args.metadata.overlayCollisionCount) ||
        args.metadata.overlayCollisionCount < 0)
    ) {
      return invalid('metadata.overlayCollisionCount 必须为非负整数。')
    }
    for (const boolField of [
      'colorbarOrSyntheticDetected',
      'testsrc2Detected',
      'missingClipDetected',
      'rawPromptLeakDetected',
      'plasticAiLookDetected',
      'collageStyleMismatchDetected'
    ]) {
      const val = args.metadata[boolField]
      if (val !== undefined && typeof val !== 'boolean') {
        return invalid(`metadata.${boolField} 必须为布尔值。`)
      }
    }
    for (const arrField of ['subtitleTimestampsSec', 'overlayTimestampsSec', 'beatTimesSec', 'cutTimesSec']) {
      const arr = args.metadata[arrField]
      if (arr !== undefined) {
        if (!Array.isArray(arr) || arr.some((n) => typeof n !== 'number' || !Number.isFinite(n) || n < 0)) {
          return invalid(`metadata.${arrField} 必须为非负有限数字数组。`)
        }
      }
    }
    if (args.metadata.visibleCaptions !== undefined) {
      if (
        !Array.isArray(args.metadata.visibleCaptions) ||
        args.metadata.visibleCaptions.some((cap) => typeof cap !== 'string')
      ) {
        return invalid('metadata.visibleCaptions 必须为字符串数组。')
      }
    }
  }
  return null
}

function writeJsonRpc(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`)
}

function sendResult(id, result) {
  writeJsonRpc({ jsonrpc: '2.0', id, result })
}

function sendError(id, code, message, data) {
  const error = {
    code,
    message: redactSensitiveText(
      scrubProviderSecrets(typeof message === 'string' ? message : formatUntrustedValue(message))
    )
  }
  if (data !== undefined) error.data = redactSensitiveValue(scrubProviderValue(data))
  writeJsonRpc({ jsonrpc: '2.0', id, error })
}

function sanitizeToolResult(result) {
  if (
    result &&
    typeof result === 'object' &&
    result.proposal &&
    typeof result.proposal === 'object' &&
    typeof result.proposal.reason === 'string'
  ) {
    return {
      ...result,
      proposal: {
        ...result.proposal,
        reason: redactSensitiveText(result.proposal.reason)
      }
    }
  }
  return result
}

async function tryLiveBridgeToolCall(name, args, workbenchUrl) {
  assertProtocolVersion(args)
  // Host identity is hard-locked to "orca-plugin" and applyMode to "propose_only";
  // reject impersonation, direct commits, or invalid applyMode BEFORE any HTTP request.
  const actor = assertLockedHostActor(args, { surface: 'MCP' })
  const { applyMode } = resolveActorAndApplyMode(
    { actor: LOCKED_HOST_ACTOR, applyMode: args?.applyMode },
    { surface: 'MCP' }
  )
  const sanitizedReason =
    typeof args?.reason === 'string' ? redactSensitiveText(args.reason) : undefined

  switch (name) {
    case 'ovs_get_state': {
      const live = await fetchLiveBridgeState(workbenchUrl, 1200)
      if (live.reachable && live.state) {
        return { handled: true, result: live.state }
      }
      return { handled: false }
    }

    case 'ovs_get_selection': {
      const live = await fetchLiveBridgeSelection(workbenchUrl, 1200)
      if (live.reachable && live.selection) {
        return { handled: true, result: live.selection }
      }
      return { handled: false }
    }

    // These writes have no route on Core Bridge v1. Validate the live revision
    // through the same endpoint as ovs_get_state; never fall back to a local write.
    case 'ovs_apply_transition':
    case 'ovs_apply_motion_graphic':
    case 'ovs_apply_ae_template':
    case 'ovs_apply_3d_motion':
    case 'ovs_apply_programmatic_motion':
    case 'ovs_import_rendered_clip':
    case 'ovs_apply_math_explainer': {
      const { state } = await fetchLiveBridgeState(workbenchUrl, 1200)
      const result = state
        ? checkRevisionAndProject(state, args) ?? {
            ok: false,
            statusCode: 501,
            code: 'LIVE_BRIDGE_CAPABILITY_UNAVAILABLE',
            committed: false,
            currentRevision: state.revision,
            ...(name === 'ovs_import_rendered_clip'
              ? { messageZh: '当前 Core Live Bridge 不支持提交外部渲染素材导入提案，请在工作台编辑器中导入。' }
              : { message: `Core Live Bridge v1 does not support ${name}; use the workbench editor.` })
          }
        : {
            ok: false,
            statusCode: 503,
            code: 'LIVE_BRIDGE_UNAVAILABLE',
            committed: false,
            message: 'Could not read the authoritative Core Live Bridge state; retry when the workbench is reachable.'
          }
      return { handled: true, isToolError: true, result }
    }

    case 'ovs_propose_generation': {
      const models =
        Array.isArray(args?.models) && args.models.length > 0
          ? args.models
          : ['veo', 'kling', 'runway']
      const payload = {
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        ...(args?.expectedRevision !== undefined
          ? { expectedRevision: args.expectedRevision }
          : {}),
        ...(args?.expectedProjectId ? { expectedProjectId: args.expectedProjectId } : {}),
        actor,
        applyMode,
        prompt: args?.prompt,
        models,
        ...(args?.durationSec !== undefined ? { durationSec: args.durationSec } : {}),
        ...(args?.targetTrackId ? { targetTrackId: args.targetTrackId } : {}),
        ...(args?.targetClipId ? { targetClipId: args.targetClipId } : {}),
        ...(sanitizedReason !== undefined ? { reason: sanitizedReason } : {})
      }
      const live = await postLiveProposeGeneration(
        workbenchUrl,
        payload,
        { batchId: `batch_live_${Date.now()}`, projectId: args?.expectedProjectId || 'proj_live' },
        1500
      )
      if (live.reachable && live.body) {
        return { handled: true, result: sanitizeToolResult(live.body) }
      }
      return { handled: false }
    }

    case 'ovs_promote_take': {
      const payload = {
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        expectedRevision: args?.expectedRevision,
        ...(args?.expectedProjectId ? { expectedProjectId: args.expectedProjectId } : {}),
        actor,
        applyMode,
        batchId: args?.batchId,
        takeId: args?.takeId,
        ...(args?.variantId ? { variantId: args.variantId } : {}),
        targetTrackId: args?.targetTrackId ?? 'V1',
        ...(args?.targetAnchor !== undefined ? { targetAnchor: args.targetAnchor } : {}),
        ...(args?.clipName ? { clipName: args.clipName } : {}),
        ...(sanitizedReason !== undefined ? { reason: sanitizedReason } : {})
      }
      const live = await postLivePromoteTake(workbenchUrl, payload, 1500)
      if (live.reachable && live.body) {
        return { handled: true, result: sanitizeToolResult(live.body) }
      }
      return { handled: false }
    }

    case 'ovs_update_grade': {
      const targetClipId = args?.targetClipId ?? args?.clipId ?? undefined
      const payload = {
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        expectedRevision: args?.expectedRevision,
        ...(args?.expectedProjectId ? { expectedProjectId: args.expectedProjectId } : {}),
        actor,
        applyMode,
        gradePreset: args?.gradePreset,
        ...(args?.lutIntensity !== undefined ? { lutIntensity: args.lutIntensity } : {}),
        ...(targetClipId ? { targetClipId } : {}),
        ...(args?.gradeParams !== undefined ? { gradeParams: args.gradeParams } : {}),
        ...(sanitizedReason !== undefined ? { reason: sanitizedReason } : {})
      }
      const live = await postLiveUpdateGrade(workbenchUrl, payload, 1500)
      if (live.reachable && live.body) {
        return { handled: true, result: sanitizeToolResult(live.body) }
      }
      return { handled: false }
    }

    case 'ovs_export_plan': {
      const payload = {
        schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
        format: args?.format ?? 'otio',
        ...(args?.expectedRevision !== undefined
          ? { expectedRevision: args.expectedRevision }
          : {}),
        actor
      }
      const live = await postLiveExportPlan(workbenchUrl, payload, 1500)
      if (live.reachable && live.body) {
        return { handled: true, result: live.body }
      }
      return { handled: false }
    }

    case 'ovs_upsert_asset_lock': {
      const live = await postLiveUpsertAssetLock(
        workbenchUrl,
        {
          ...args,
          schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
          actor,
          applyMode,
          ...(sanitizedReason !== undefined ? { reason: sanitizedReason } : {})
        },
        1500
      )
      if (live.reachable && live.body) {
        return { handled: true, result: sanitizeToolResult(live.body) }
      }
      return { handled: false }
    }

    case 'ovs_upsert_voice_profile': {
      const live = await postLiveUpsertVoiceProfile(
        workbenchUrl,
        {
          ...args,
          schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
          actor,
          applyMode,
          ...(sanitizedReason !== undefined ? { reason: sanitizedReason } : {})
        },
        1500
      )
      if (live.reachable && live.body) {
        return { handled: true, result: sanitizeToolResult(live.body) }
      }
      return { handled: false }
    }

    case 'ovs_propose_av_sync': {
      const live = await postLiveProposeAvSync(
        workbenchUrl,
        {
          ...args,
          schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
          actor,
          applyMode,
          ...(sanitizedReason !== undefined ? { reason: sanitizedReason } : {})
        },
        1500
      )
      if (live.reachable && live.body) {
        return { handled: true, result: sanitizeToolResult(live.body) }
      }
      return { handled: false }
    }

    case 'ovs_list_external_connectors': {
      const live = await fetchLiveExternalConnectors(workbenchUrl, 1200)
      if (live.reachable && live.body) {
        return { handled: true, result: live.body }
      }
      return { handled: false }
    }

    case 'ovs_invoke_external_connector': {
      const live = await postLiveInvokeExternalConnector(
        workbenchUrl,
        {
          ...args,
          schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
          actor,
          applyMode,
          ...(sanitizedReason !== undefined ? { reason: sanitizedReason } : {})
        },
        1500
      )
      if (live.reachable && live.body) {
        return { handled: true, result: sanitizeToolResult(live.body) }
      }
      return { handled: false }
    }

    case 'ovs_apply_bot_patch': {
      const rawPatch = args?.patch && typeof args.patch === 'object' ? args.patch : args
      if (rawPatch?.mode === 'human_confirmed_apply') {
        throw new BridgeContractError(
          'UNAUTHORIZED_APPLY',
          'Actor "orca-plugin" cannot send patch.mode="human_confirmed_apply" for ovs_apply_bot_patch; use mode="propose_only".',
          { committed: false, reason: 'unauthorized_direct_commit' }
        )
      }
      const live = await postLiveApplyBotPatch(
        workbenchUrl,
        {
          ...args,
          schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
          actor,
          applyMode,
          ...(sanitizedReason !== undefined ? { reason: sanitizedReason } : {})
        },
        1500
      )
      if (live.reachable && live.body) {
        return { handled: true, result: sanitizeToolResult(live.body) }
      }
      return { handled: false }
    }

    case 'ovs_github_sync_action': {
      const live = await postLiveGitHubSyncAction(
        workbenchUrl,
        {
          ...args,
          schemaVersion: OVS_BRIDGE_SCHEMA_VERSION,
          actor,
          applyMode,
          ...(sanitizedReason !== undefined ? { reason: sanitizedReason } : {})
        },
        1500
      )
      if (live.reachable && live.body) {
        return { handled: true, result: sanitizeToolResult(live.body) }
      }
      return { handled: false }
    }

    default:
      return { handled: false, unknownTool: true }
  }
}

const WAVE3_STRICT_ALLOWED_KEYS = Object.freeze({
  ovs_timeline_inspect: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'projectPath',
    'projectFilePath',
    'timelineId',
    'actor'
  ]),
  ovs_manage_timelines: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'action',
    'timelineId',
    'name',
    'width',
    'height',
    'fps',
    'switchTo',
    'projectPath',
    'projectFilePath',
    'expectedRevision',
    'actor',
    'applyMode',
    'reason'
  ]),
  ovs_git_version_control: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'action',
    'projectPath',
    'projectFilePath',
    'message',
    'targetSha',
    'limit',
    'includeExports',
    'expectedRevision',
    'actor',
    'applyMode',
    'reason'
  ]),
  ovs_propose_timeline_edit: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'projectPath',
    'expectedRevision',
    'botId',
    'role',
    'mode',
    'targetAnchor',
    'actionBubbleZh',
    'operations',
    'actor',
    'applyMode',
    'reason'
  ]),
  ovs_get_active_session: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'actor'
  ]),
  ovs_list_studio_bots: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'forceRefresh',
    'activeProjectPath',
    'actor'
  ]),
  ovs_send_room_message: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'content',
    'senderType',
    'senderId',
    'senderName',
    'explicitMentions',
    'attachments',
    'extractedFilePaths',
    'sourceCarrier',
    'actor',
    'applyMode'
  ]),
  ovs_post_room_message: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'messageId',
    'senderType',
    'senderId',
    'senderName',
    'content',
    'attachments',
    'extractedFilePaths',
    'mentions',
    'routedToBotIds',
    'sourceCarrier',
    'turnTrace',
    'linkedProposalId',
    'linkedDecisionId',
    'createdAtIso',
    'actor',
    'applyMode'
  ]),
  ovs_sync_needs_me: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'card',
    'dismissDecisionId',
    'activeProjectPath',
    'carrier',
    'actor',
    'applyMode'
  ]),
  ovs_select_shot_model: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'shotId',
    'shotTitle',
    'prompt',
    'shotSemanticClass',
    'requiresImageToVideo',
    'preferredStrengthTags',
    'dispatchMode',
    'modelPool',
    'hasConfiguredFalKey',
    'offlineMode',
    'remainingBudgetUsd',
    'estimatedCostUsd',
    'explicitForceExternalAi',
    'actor'
  ]),
  ovs_list_transitions: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'presetId',
    'actor'
  ]),
  ovs_apply_transition: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'expectedRevision',
    'expectedProjectId',
    'trackId',
    'clipId',
    'edge',
    'presetId',
    'durationSec',
    'easing',
    'params',
    'clear',
    'botId',
    'role',
    'targetAnchor',
    'actionBubbleZh',
    'actor',
    'applyMode',
    'reason'
  ]),
  ovs_apply_motion_graphic: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'expectedRevision',
    'expectedProjectId',
    'trackId',
    'clipId',
    'templateId',
    'params',
    'clear',
    'botId',
    'role',
    'targetAnchor',
    'actionBubbleZh',
    'actor',
    'applyMode',
    'reason'
  ]),
  ovs_apply_ae_template: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'expectedRevision',
    'expectedProjectId',
    'trackId',
    'clipId',
    'templateId',
    'animationId',
    'lottieJson',
    'dotLottieBase64',
    'templatePath',
    'textOverrides',
    'paramOverrides',
    'botId',
    'role',
    'targetAnchor',
    'actionBubbleZh',
    'actor',
    'applyMode',
    'reason'
  ]),
  ovs_list_3d_motion: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'presetId',
    'actor'
  ]),
  ovs_apply_3d_motion: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'expectedRevision',
    'expectedProjectId',
    'trackId',
    'clipId',
    'presetId',
    'headline',
    'subtitle',
    'accentColor',
    'cameraOrbitDeg',
    'fov',
    'fontScale',
    'durationSec',
    'scene',
    'postprocessing',
    'clear',
    'botId',
    'role',
    'targetAnchor',
    'actionBubbleZh',
    'actor',
    'applyMode',
    'reason'
  ]),
  ovs_list_programmatic_motion: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'templateId',
    'actor'
  ]),
  ovs_apply_programmatic_motion: new Set([
    'schemaVersion',
    'bridgeProtocolVersion',
    'expectedRevision',
    'expectedProjectId',
    'trackId',
    'clipId',
    'templateId',
    'params',
    'clear',
    'botId',
    'role',
    'targetAnchor',
    'actionBubbleZh',
    'actor',
    'applyMode',
    'reason'
  ])
})

const TIMELINE_OP_ALLOWED_KEYS = new Set([
  'op',
  'trackId',
  'targetTrackId',
  'clipId',
  'clipIds',
  'atFrame',
  'newStartFrame',
  'edge',
  'newFrame',
  'mediaAssetId',
  'durationFrames',
  'mode',
  'beatKind',
  'cueId',
  'startFrame',
  'endFrame',
  'text',
  'flag',
  'value'
])

const NEEDS_ME_CARD_ALLOWED_KEYS = new Set([
  'decisionId',
  'triggerKind',
  'pausedNodeId',
  'contextSummaryZh',
  'questionZh',
  'options',
  'allowFreeformReply',
  'orcaNativeNeedsYouSync',
  'createdAtIso'
])

const MODEL_POOL_ALLOWED_KEYS = new Set([
  'localMotionGraphicAlwaysOn',
  'preferMotionGraphicForGraphics',
  'enabledModelIds',
  'defaultDispatchMode',
  'maxConcurrentCompareModels',
  'customFalEndpoints'
])

function validateWave3ToolArgsStrict(toolName, args) {
  const allowed = MATH_TOOLS.get(toolName) ?? WAVE3_STRICT_ALLOWED_KEYS[toolName]
  if (!allowed) return null
  if (!isPlainObjectStrict(args)) {
    return {
      ok: false,
      statusCode: 400,
      code: 'INVALID_SCHEMA',
      messageZh: `工具 ${toolName} 的请求参数必须为 JSON 对象。`
    }
  }
  const reservedErr = assertNoReservedKeysRecursive(args, toolName, 'INVALID_SCHEMA')
  if (reservedErr) return reservedErr

  const unknownKeys = Object.getOwnPropertyNames(args).filter((k) => !allowed.has(k))
  if (unknownKeys.length > 0) {
    return {
      ok: false,
      statusCode: 400,
      code: 'INVALID_SCHEMA',
      unknownKeys,
      messageZh: `工具 ${toolName} 拒绝未声明字段：${unknownKeys.join(', ')}。`
    }
  }
  if (toolName === 'ovs_propose_timeline_edit' && Array.isArray(args.operations)) {
    for (let i = 0; i < args.operations.length; i += 1) {
      const op = args.operations[i]
      if (!op || typeof op !== 'object' || Array.isArray(op)) {
        return {
          ok: false,
          statusCode: 400,
          code: 'INVALID_SCHEMA',
          messageZh: `operations[${i}] 必须为对象。`
        }
      }
      const badOpKeys = Object.keys(op).filter((k) => !TIMELINE_OP_ALLOWED_KEYS.has(k))
      if (badOpKeys.length > 0) {
        return {
          ok: false,
          statusCode: 400,
          code: 'INVALID_SCHEMA',
          unknownKeys: badOpKeys,
          messageZh: `operations[${i}] 包含未声明字段：${badOpKeys.join(', ')}。`
        }
      }
    }
  }
  if (toolName === 'ovs_sync_needs_me' && args.card !== undefined) {
    if (!args.card || typeof args.card !== 'object' || Array.isArray(args.card)) {
      return {
        ok: false,
        statusCode: 400,
        code: 'INVALID_SCHEMA',
        messageZh: 'card 必须为对象。'
      }
    }
    const badCardKeys = Object.keys(args.card).filter((k) => !NEEDS_ME_CARD_ALLOWED_KEYS.has(k))
    if (badCardKeys.length > 0) {
      return {
        ok: false,
        statusCode: 400,
        code: 'INVALID_SCHEMA',
        unknownKeys: badCardKeys,
        messageZh: `card 包含未声明字段：${badCardKeys.join(', ')}。`
      }
    }
  }
  if (toolName === 'ovs_select_shot_model' && args.modelPool !== undefined) {
    if (!args.modelPool || typeof args.modelPool !== 'object' || Array.isArray(args.modelPool)) {
      return {
        ok: false,
        statusCode: 400,
        code: 'INVALID_SCHEMA',
        messageZh: 'modelPool 必须为对象。'
      }
    }
    const badPoolKeys = Object.keys(args.modelPool).filter((k) => !MODEL_POOL_ALLOWED_KEYS.has(k))
    if (badPoolKeys.length > 0) {
      return {
        ok: false,
        statusCode: 400,
        code: 'INVALID_SCHEMA',
        unknownKeys: badPoolKeys,
        messageZh: `modelPool 包含未声明字段：${badPoolKeys.join(', ')}。`
      }
    }
  }
  return null
}

function buildCanonicalSandboxPathValidator(allowedRoot) {
  let canonicalRoot = null
  if (allowedRoot) {
    try {
      canonicalRoot = fs.realpathSync(allowedRoot)
    } catch {
      canonicalRoot = path.resolve(allowedRoot)
    }
  }
  return (normalizedPath) => {
    if (!canonicalRoot) return { ok: true }
    const candidate = path.isAbsolute(normalizedPath)
      ? path.resolve(normalizedPath)
      : path.resolve(canonicalRoot, normalizedPath)
    const rootCmp =
      process.platform === 'darwin' || process.platform === 'win32'
        ? canonicalRoot.toLowerCase()
        : canonicalRoot
    const rootPrefix = rootCmp.endsWith(path.sep) ? rootCmp : `${rootCmp}${path.sep}`

    let resolvedCandidate = candidate
    try {
      resolvedCandidate = fs.realpathSync(candidate)
    } catch {
      // File may not exist yet; check closest existing parent directory
      let parent = path.dirname(candidate)
      while (parent && parent !== path.dirname(parent)) {
        try {
          const realParent = fs.realpathSync(parent)
          resolvedCandidate = path.join(realParent, path.relative(parent, candidate))
          break
        } catch {
          parent = path.dirname(parent)
        }
      }
    }
    const candCmp =
      process.platform === 'darwin' || process.platform === 'win32'
        ? resolvedCandidate.toLowerCase()
        : resolvedCandidate
    if (candCmp !== rootCmp && !candCmp.startsWith(rootPrefix)) {
      return {
        ok: false,
        messageZh: `路径 "${normalizedPath}" 解析后超出授权工程根目录，已拦截。`
      }
    }
    return { ok: true }
  }
}

const MAX_PROJECT_JSON_BYTES = 16 * 1024 * 1024

function resolveGitAndProjectAllowedRoots(stateFile) {
  const envRoots = (process.env.OVS_GITHUB_ALLOWED_ROOTS || '')
    .split(path.delimiter)
    .map((s) => s.trim())
    .filter(Boolean)
  if (envRoots.length > 0) return envRoots

  const roots = []
  const workspaceRoot = resolveWorkspaceRoot()
  if (!isBroadSystemRoot(workspaceRoot)) {
    roots.push(workspaceRoot)
  }
  if (stateFile) {
    const stateParent = path.dirname(path.resolve(stateFile))
    if (!isBroadSystemRoot(stateParent)) {
      roots.push(stateParent)
    }
  }
  const projectsDir = path.join(resolveVideoStudioStateDir(), 'projects')
  if (!isBroadSystemRoot(projectsDir)) {
    roots.push(projectsDir)
  }
  if (roots.length === 0) {
    throw new BridgeContractError(
      'SANDBOX_VIOLATION',
      `Refusing broad or protected system root as authorized workspace root: "${workspaceRoot}"`
    )
  }
  return [...new Set(roots)]
}

function readRegularProjectJsonNoFollow(filePath) {
  const resolved = path.resolve(filePath)
  let st
  try {
    st = fs.lstatSync(resolved)
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      throw new BridgeContractError('INVARIANT_VIOLATION', `Project file not found: ${resolved}`)
    }
    throw new BridgeContractError('SANDBOX_VIOLATION', `Failed to inspect project file: ${resolved}`)
  }
  if (st.isSymbolicLink() || !st.isFile()) {
    throw new BridgeContractError(
      'SANDBOX_VIOLATION',
      `Refusing symlink or non-regular project file: ${resolved}`
    )
  }
  if (st.size > MAX_PROJECT_JSON_BYTES) {
    throw new BridgeContractError(
      'INVARIANT_VIOLATION',
      `Project file exceeds max allowed size (${MAX_PROJECT_JSON_BYTES} bytes): ${resolved}`
    )
  }
  const noFollow = typeof fs.constants?.O_NOFOLLOW === 'number' ? fs.constants.O_NOFOLLOW : 0
  const fd = fs.openSync(resolved, (fs.constants?.O_RDONLY ?? 0) | noFollow)
  try {
    const fdStat = fs.fstatSync(fd)
    if (!fdStat.isFile()) {
      throw new BridgeContractError('SANDBOX_VIOLATION', `Refusing non-regular project file: ${resolved}`)
    }
    return JSON.parse(fs.readFileSync(fd, 'utf8'))
  } finally {
    fs.closeSync(fd)
  }
}

async function writeRegularProjectJsonAtomicLocked(filePath, value, lockContext) {
  const resolved = path.resolve(filePath)
  const dir = path.dirname(resolved)
  const stDir = fs.lstatSync(dir)
  if (stDir.isSymbolicLink() || !stDir.isDirectory()) {
    throw new BridgeContractError('SANDBOX_VIOLATION', `Refusing symlink directory: ${dir}`)
  }
  if (fs.existsSync(resolved)) {
    const stFile = fs.lstatSync(resolved)
    if (stFile.isSymbolicLink() || !stFile.isFile()) {
      throw new BridgeContractError('SANDBOX_VIOLATION', `Refusing symlink target: ${resolved}`)
    }
  }
  const tmpPath = path.join(
    dir,
    `.${path.basename(resolved)}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`
  )
  const flags =
    fs.constants.O_WRONLY |
    fs.constants.O_CREAT |
    fs.constants.O_EXCL |
    (fs.constants.O_NOFOLLOW ?? 0)
  const fd = fs.openSync(tmpPath, flags, 0o600)
  try {
    fs.writeFileSync(fd, `${JSON.stringify(value, null, 2)}\n`, 'utf8')
  } finally {
    fs.closeSync(fd)
  }

  const testDelayMs = envPositiveMs('OVS_TEST_DELAY_BEFORE_RENAME_MS', 0)
  if (testDelayMs > 0) {
    await sleep(testDelayMs)
  }

  if (lockContext && !verifyLockOwnership(lockContext.lockPath, lockContext.token)) {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // Ignore cleanup error
    }
    throw new BridgeContractError(
      'REVISION_CONFLICT',
      'lock_lost: Lock ownership lost before project commit; aborted atomic rename.',
      { reason: 'lock_lost' }
    )
  }

  try {
    fs.renameSync(tmpPath, resolved)
  } catch (err) {
    try {
      fs.unlinkSync(tmpPath)
    } catch {
      // Ignore cleanup error
    }
    throw err
  }
}

async function resolveTargetProjectFilePath(args, stateFile, allowedRoots, bridgeConfig) {
  let candidate =
    typeof args?.projectFilePath === 'string' && args.projectFilePath.trim()
      ? args.projectFilePath.trim()
      : typeof args?.projectPath === 'string' && args.projectPath.trim()
        ? args.projectPath.trim()
        : null

  if (!candidate) {
    let pointer = null
    try {
      pointer = readActiveStudioSessionPointer()
    } catch (err) {
      if (err instanceof StateStoreSecurityError || err?.code === 'STATE_SYMLINK_BLOCKED') {
        return {
          ok: false,
          statusCode: 403,
          code: 'STATE_SYMLINK_BLOCKED',
          message: err.message,
          messageZh: '检测到符号链接或目录越界风险，已拦截读取 active-session.json。'
        }
      }
      throw err
    }
    if (typeof pointer?.activeProjectPath === 'string' && pointer.activeProjectPath.trim()) {
      candidate = pointer.activeProjectPath.trim()
    }
  }

  if (!candidate) {
    const state = readStateSnapshot(stateFile, standaloneStateOptions(bridgeConfig.workbenchUrl))
    const fallbackPath = state?.activeProjectPath ?? state?.orcaConnection?.boundProjectPath
    if (typeof fallbackPath === 'string' && fallbackPath.trim()) {
      candidate = fallbackPath.trim()
    }
  }

  if (!candidate && (await shouldUseLiveBridge(bridgeConfig))) {
    const live = await fetchLiveBridgeState(bridgeConfig.workbenchUrl, 400)
    const livePath = live?.body?.activeProjectPath ?? live?.body?.orcaConnection?.boundProjectPath
    if (typeof livePath === 'string' && livePath.trim()) {
      candidate = livePath.trim()
    }
  }

  if (!candidate) {
    return {
      ok: false,
      statusCode: 404,
      code: 'NO_ACTIVE_PROJECT',
      message: 'No active Video Studio project path found in active-session.json.',
      messageZh: '未找到活跃工程路径，请在 active-session.json 或参数中指定 projectPath。'
    }
  }

  const rawResolved = path.isAbsolute(candidate)
    ? candidate
    : path.resolve(allowedRoots[0], candidate)
  let st
  try {
    st = fs.lstatSync(path.resolve(rawResolved))
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      // Still enforce sandbox path rules even when file is absent
      resolveSandboxPathStrict(rawResolved, allowedRoots, 'projectPath')
      return {
        ok: false,
        statusCode: 404,
        code: 'PROJECT_NOT_FOUND',
        message: `Project file not found: ${rawResolved}`,
        messageZh: `工程文件不存在：${rawResolved}`
      }
    }
    throw new BridgeContractError('SANDBOX_VIOLATION', `Failed to inspect projectPath: ${rawResolved}`)
  }
  if (st.isSymbolicLink() || !st.isFile()) {
    throw new BridgeContractError(
      'SANDBOX_VIOLATION',
      `Refusing symlink or non-regular projectPath: ${rawResolved}`
    )
  }

  const canonicalProjectPath = resolveSandboxPathStrict(rawResolved, allowedRoots, 'projectPath')
  return { ok: true, projectFilePath: canonicalProjectPath }
}

function syncActiveSessionRevisionIfMatch(canonicalProjectPath, nextRevision) {
  try {
    const pointer = readActiveStudioSessionPointer()
    if (!pointer || !pointer.activeProjectPath) return
    let pointerReal = path.resolve(pointer.activeProjectPath)
    try {
      pointerReal = fs.realpathSync(pointerReal)
    } catch {
      // Keep lexical path if unresolvable
    }
    if (pointerReal === canonicalProjectPath && Number.isSafeInteger(nextRevision)) {
      writeActiveStudioSessionPointer({
        ...pointer,
        activeProjectRevision: nextRevision,
        updatedAtIso: new Date().toISOString()
      })
    }
  } catch {
    // Best-effort revision sync on active-session.json
  }
}

function resolveTargetTimelineFromList(timelines, args) {
  const hasId = typeof args?.timelineId === 'string' && args.timelineId.trim().length > 0
  const hasName = typeof args?.name === 'string' && args.name.trim().length > 0
  if (hasId) {
    const id = args.timelineId.trim()
    const match = timelines.find((t) => t.id === id)
    if (!match) {
      return {
        ok: false,
        statusCode: 404,
        code: 'TIMELINE_NOT_FOUND',
        message: `Timeline not found: ${id}`,
        messageZh: `未找到时间轴 ${id}。`
      }
    }
    return { ok: true, timeline: match }
  }
  if (hasName) {
    const name = args.name.trim()
    const matches = timelines.filter((t) => t.name === name)
    if (matches.length === 0) {
      return {
        ok: false,
        statusCode: 404,
        code: 'TIMELINE_NOT_FOUND',
        message: `Timeline not found: ${name}`,
        messageZh: `未找到名为 "${name}" 的时间轴。`
      }
    }
    if (matches.length > 1) {
      return {
        ok: false,
        statusCode: 409,
        code: 'AMBIGUOUS_TIMELINE_NAME',
        message: `Multiple timelines share name "${name}"; specify timelineId.`,
        messageZh: `存在 ${matches.length} 条同名时间轴 "${name}"，请改用 timelineId 指定。`,
        matchingTimelineIds: matches.map((t) => t.id)
      }
    }
    return { ok: true, timeline: matches[0] }
  }
  return {
    ok: false,
    statusCode: 400,
    code: 'MISSING_TIMELINE_ID',
    message: 'timelineId or name is required.',
    messageZh: '请提供 timelineId 或 name。'
  }
}

async function tryLoadActiveProjectTimelineContext(args, stateFile, state, bridgeConfig) {
  const explicit =
    typeof args?.projectFilePath === 'string' && args.projectFilePath.trim()
      ? args.projectFilePath.trim()
      : typeof args?.projectPath === 'string' && args.projectPath.trim()
        ? args.projectPath.trim()
        : null

  let pointer = null
  try {
    pointer = readActiveStudioSessionPointer()
  } catch (err) {
    if (err instanceof StateStoreSecurityError || err?.code === 'STATE_SYMLINK_BLOCKED') {
      return {
        isToolError: true,
        result: {
          ok: false,
          statusCode: 403,
          code: 'STATE_SYMLINK_BLOCKED',
          message: err.message,
          messageZh: '检测到符号链接或目录越界风险，已拦截读取 active-session.json。'
        }
      }
    }
    throw err
  }

  const candidate =
    explicit ??
    (typeof pointer?.activeProjectPath === 'string' && pointer.activeProjectPath.trim()
      ? pointer.activeProjectPath.trim()
      : null)

  if (!candidate) return null

  const allowedRoots = resolveGitAndProjectAllowedRoots(stateFile)
  const rawResolved = path.isAbsolute(candidate)
    ? candidate
    : path.resolve(allowedRoots[0], candidate)
  const canonicalProjectPath = resolveSandboxPathStrict(rawResolved, allowedRoots, 'projectPath')
  if (!fs.existsSync(canonicalProjectPath)) {
    if (explicit) {
      return {
        isToolError: true,
        result: {
          ok: false,
          statusCode: 404,
          code: 'PROJECT_NOT_FOUND',
          message: `Project file not found: ${canonicalProjectPath}`,
          messageZh: `工程文件不存在：${canonicalProjectPath}`
        }
      }
    }
    return null
  }

  const project = readRegularProjectJsonNoFollow(canonicalProjectPath)
  const timelines = getProjectTimelines(project)
  const activeTimelineId = getActiveTimelineId(project)
  const requestedId =
    typeof args?.timelineId === 'string' && args.timelineId.trim()
      ? args.timelineId.trim()
      : activeTimelineId
  const targetTimeline = timelines.find((t) => t.id === requestedId) ?? timelines[0]
  if (args?.timelineId && targetTimeline?.id !== requestedId) {
    return {
      isToolError: true,
      result: {
        ok: false,
        statusCode: 404,
        code: 'TIMELINE_NOT_FOUND',
        message: `Timeline not found: ${requestedId}`
      }
    }
  }

  const activeSettings = targetTimeline?.settings ?? project.settings ?? { width: 1920, height: 1080, fps: 24 }
  const timelineState = {
    ...state,
    revision: Number.isSafeInteger(project.revision) ? project.revision : state.revision,
    fps: typeof activeSettings.fps === 'number' ? activeSettings.fps : 24,
    tracks: Array.isArray(targetTimeline?.tracks) ? targetTimeline.tracks : (project.tracks ?? []),
    playhead: targetTimeline?.playhead ?? project.playhead,
    selectedClipId: targetTimeline?.selectedClipId ?? project.selectedClipId ?? null,
    activeProjectPath: canonicalProjectPath
  }

  return {
    isToolError: false,
    canonicalProjectPath,
    project,
    timelines,
    activeTimelineId,
    targetTimeline,
    activeSettings,
    timelineState
  }
}

async function tryInspectActiveProjectFile(args, stateFile, state, bridgeConfig) {
  const ctx = await tryLoadActiveProjectTimelineContext(args, stateFile, state, bridgeConfig)
  if (!ctx || ctx.isToolError) return ctx

  const snapshot = inspectTimelineState(ctx.timelineState, {
    projectPath: ctx.canonicalProjectPath
  })

  return {
    isToolError: false,
    result: {
      ok: true,
      ...snapshot,
      projectFilePath: ctx.canonicalProjectPath,
      projectId: ctx.project.id,
      name: ctx.project.name,
      activeTimelineId: ctx.targetTimeline?.id ?? ctx.activeTimelineId,
      timelineCount: ctx.timelines.length,
      settings: ctx.activeSettings
    }
  }
}

async function handleManageTimelinesTool(args) {
  const filePath = resolveStateFilePath()
  const bridgeConfig = resolveLiveBridgeConfig()
  const allowedRoots = resolveGitAndProjectAllowedRoots(filePath)
  const resolved = await resolveTargetProjectFilePath(args, filePath, allowedRoots, bridgeConfig)
  if (!resolved.ok) {
    return { ok: true, isToolError: true, result: redactSensitiveValue(resolved) }
  }
  const canonicalProjectPath = resolved.projectFilePath

  return withStateFileLock(canonicalProjectPath, async (lockContext) => {
    const project = readRegularProjectJsonNoFollow(canonicalProjectPath)
    if (args?.expectedRevision !== undefined) {
      assertSafeRevision(args.expectedRevision, 'expectedRevision')
      if (project.revision !== args.expectedRevision) {
        throw new BridgeContractError(
          'REVISION_CONFLICT',
          `Expected revision ${args.expectedRevision} does not match current project revision ${project.revision}.`,
          {
            committed: false,
            currentRevision: project.revision,
            expectedRevision: args.expectedRevision
          }
        )
      }
    }

    const action = args?.action
    const synced = syncActiveTimelineSnapshot(project)
    const timelines = getProjectTimelines(synced)
    const activeTimelineId = getActiveTimelineId(synced)

    if (action === 'list') {
      return {
        ok: true,
        result: redactSensitiveValue({
          ok: true,
          action: 'list',
          projectFilePath: canonicalProjectPath,
          projectId: project.id,
          revision: project.revision,
          activeTimelineId,
          timelineCount: timelines.length,
          timelines: timelines.map((tl) => ({
            id: tl.id,
            name: tl.name,
            trackCount: Array.isArray(tl.tracks) ? tl.tracks.length : 0,
            settings: tl.settings,
            playhead: tl.playhead,
            selectedClipId: tl.selectedClipId ?? null
          }))
        })
      }
    }

    if (action === 'create') {
      if (args?.name !== undefined && (typeof args.name !== 'string' || !args.name.trim())) {
        return {
          ok: true,
          isToolError: true,
          result: { ok: false, statusCode: 400, code: 'INVALID_NAME', message: 'Timeline name must be non-empty.' }
        }
      }
      const nextName =
        typeof args?.name === 'string' && args.name.trim()
          ? args.name.trim()
          : `Timeline ${timelines.length + 1}`
      if (nextName.length > 160) {
        return {
          ok: true,
          isToolError: true,
          result: { ok: false, statusCode: 400, code: 'INVALID_NAME', message: 'Timeline name must be <= 160 chars.' }
        }
      }
      if (args?.timelineId !== undefined && (typeof args.timelineId !== 'string' || !args.timelineId.trim())) {
        return {
          ok: true,
          isToolError: true,
          result: { ok: false, statusCode: 400, code: 'INVALID_TIMELINE_ID', message: 'timelineId must be a non-empty string.' }
        }
      }
      const settingsPatch = {}
      if (args?.width !== undefined) {
        if (
          typeof args.width !== 'number' ||
          !Number.isSafeInteger(args.width) ||
          args.width < 16 ||
          args.width > 16384
        ) {
          return {
            ok: true,
            isToolError: true,
            result: {
              ok: false,
              statusCode: 400,
              code: 'INVALID_SETTINGS',
              message: 'Timeline width must be an integer in [16, 16384].'
            }
          }
        }
        settingsPatch.width = args.width
      }
      if (args?.height !== undefined) {
        if (
          typeof args.height !== 'number' ||
          !Number.isSafeInteger(args.height) ||
          args.height < 16 ||
          args.height > 16384
        ) {
          return {
            ok: true,
            isToolError: true,
            result: {
              ok: false,
              statusCode: 400,
              code: 'INVALID_SETTINGS',
              message: 'Timeline height must be an integer in [16, 16384].'
            }
          }
        }
        settingsPatch.height = args.height
      }
      if (args?.fps !== undefined) {
        if (
          typeof args.fps !== 'number' ||
          !Number.isFinite(args.fps) ||
          args.fps <= 0 ||
          args.fps > 240
        ) {
          return {
            ok: true,
            isToolError: true,
            result: {
              ok: false,
              statusCode: 400,
              code: 'INVALID_SETTINGS',
              message: 'Timeline fps must be a finite number > 0 and <= 240.'
            }
          }
        }
        settingsPatch.fps = args.fps
      }
      const existingIds = new Set(timelines.map((t) => t.id))
      const requestedTimelineId =
        typeof args?.timelineId === 'string' && args.timelineId.trim()
          ? args.timelineId.trim()
          : `tl_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`
      const switchTo = args?.switchTo !== false
      const updated = createTimelineInProject(synced, {
        id: requestedTimelineId,
        name: nextName,
        ...(Object.keys(settingsPatch).length > 0 ? { settings: settingsPatch } : {}),
        switchTo
      })
      const created = updated.timelines.find((t) => !existingIds.has(t.id)) ?? updated.timelines[updated.timelines.length - 1]
      const nextProject = {
        ...updated,
        revision: (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1,
        updatedAt: new Date().toISOString()
      }
      await writeRegularProjectJsonAtomicLocked(canonicalProjectPath, nextProject, lockContext)
      syncActiveSessionRevisionIfMatch(canonicalProjectPath, nextProject.revision)
      return {
        ok: true,
        result: redactSensitiveValue({
          ok: true,
          action: 'create',
          projectFilePath: canonicalProjectPath,
          createdTimelineId: created.id,
          activeTimelineId: nextProject.activeTimelineId,
          timelineCount: nextProject.timelines.length,
          revision: nextProject.revision,
          settings: nextProject.settings
        })
      }
    }

    if (action === 'switch') {
      const targetRes = resolveTargetTimelineFromList(timelines, args)
      if (!targetRes.ok) {
        return { ok: true, isToolError: true, result: redactSensitiveValue(targetRes) }
      }
      const updated = switchTimelineInProject(synced, targetRes.timeline.id)
      const nextProject = {
        ...updated,
        revision: (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1,
        updatedAt: new Date().toISOString()
      }
      await writeRegularProjectJsonAtomicLocked(canonicalProjectPath, nextProject, lockContext)
      syncActiveSessionRevisionIfMatch(canonicalProjectPath, nextProject.revision)
      return {
        ok: true,
        result: redactSensitiveValue({
          ok: true,
          action: 'switch',
          projectFilePath: canonicalProjectPath,
          activeTimelineId: nextProject.activeTimelineId,
          timelineCount: nextProject.timelines?.length ?? 1,
          revision: nextProject.revision,
          settings: nextProject.settings,
          trackCount: Array.isArray(nextProject.tracks) ? nextProject.tracks.length : 0
        })
      }
    }

    if (action === 'duplicate') {
      const srcId =
        typeof args?.timelineId === 'string' && args.timelineId.trim()
          ? args.timelineId.trim()
          : activeTimelineId
      const src = timelines.find((t) => t.id === srcId)
      if (!src) {
        return {
          ok: true,
          isToolError: true,
          result: { ok: false, statusCode: 404, code: 'TIMELINE_NOT_FOUND', message: `Source timeline not found: ${srcId}` }
        }
      }
      if (args?.name !== undefined && (typeof args.name !== 'string' || !args.name.trim())) {
        return {
          ok: true,
          isToolError: true,
          result: { ok: false, statusCode: 400, code: 'INVALID_NAME', message: 'Timeline name must be non-empty.' }
        }
      }
      if (typeof args?.name === 'string' && args.name.trim().length > 160) {
        return {
          ok: true,
          isToolError: true,
          result: { ok: false, statusCode: 400, code: 'INVALID_NAME', message: 'Timeline name must be <= 160 chars.' }
        }
      }
      const copyName =
        typeof args?.name === 'string' && args.name.trim()
          ? args.name.trim()
          : `${src.name} 副本`.slice(0, 160)
      const existingIds = new Set(timelines.map((t) => t.id))
      const switchTo = Boolean(args?.switchTo)
      const updated = duplicateTimelineInProject(synced, src.id, {
        id: `tl_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`,
        name: copyName,
        switchTo
      })
      const created = updated.timelines.find((t) => !existingIds.has(t.id)) ?? updated.timelines[updated.timelines.length - 1]
      const nextProject = {
        ...updated,
        revision: (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1,
        updatedAt: new Date().toISOString()
      }
      await writeRegularProjectJsonAtomicLocked(canonicalProjectPath, nextProject, lockContext)
      syncActiveSessionRevisionIfMatch(canonicalProjectPath, nextProject.revision)
      return {
        ok: true,
        result: redactSensitiveValue({
          ok: true,
          action: 'duplicate',
          projectFilePath: canonicalProjectPath,
          sourceTimelineId: src.id,
          duplicatedTimelineId: created.id,
          activeTimelineId: nextProject.activeTimelineId,
          timelineCount: nextProject.timelines.length,
          revision: nextProject.revision
        })
      }
    }

    if (action === 'rename') {
      const targetId =
        typeof args?.timelineId === 'string' && args.timelineId.trim()
          ? args.timelineId.trim()
          : activeTimelineId
      if (!timelines.some((t) => t.id === targetId)) {
        return {
          ok: true,
          isToolError: true,
          result: { ok: false, statusCode: 404, code: 'TIMELINE_NOT_FOUND', message: `Timeline not found: ${targetId}` }
        }
      }
      const nextName = typeof args?.name === 'string' ? args.name.trim() : ''
      if (!nextName || nextName.length > 160) {
        return {
          ok: true,
          isToolError: true,
          result: { ok: false, statusCode: 400, code: 'INVALID_NAME', message: 'Timeline name must be 1..160 chars.' }
        }
      }
      const updated = renameTimelineInProject(synced, targetId, nextName)
      const nextProject = {
        ...updated,
        revision: (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1,
        updatedAt: new Date().toISOString()
      }
      await writeRegularProjectJsonAtomicLocked(canonicalProjectPath, nextProject, lockContext)
      syncActiveSessionRevisionIfMatch(canonicalProjectPath, nextProject.revision)
      return {
        ok: true,
        result: redactSensitiveValue({
          ok: true,
          action: 'rename',
          projectFilePath: canonicalProjectPath,
          timelineId: targetId,
          name: nextName,
          activeTimelineId: nextProject.activeTimelineId,
          timelineCount: nextProject.timelines.length,
          revision: nextProject.revision
        })
      }
    }

    if (action === 'delete') {
      if (timelines.length <= 1) {
        return {
          ok: true,
          isToolError: true,
          result: {
            ok: false,
            statusCode: 400,
            code: 'LAST_TIMELINE_PROTECTED',
            message: 'Cannot delete the last remaining timeline.',
            messageZh: '至少保留一条时间轴，无法删除最后一条时间轴。'
          }
        }
      }
      const targetRes = resolveTargetTimelineFromList(timelines, args)
      if (!targetRes.ok) {
        return { ok: true, isToolError: true, result: redactSensitiveValue(targetRes) }
      }
      const updated = deleteTimelineInProject(synced, targetRes.timeline.id)
      const nextProject = {
        ...updated,
        revision: (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1,
        updatedAt: new Date().toISOString()
      }
      await writeRegularProjectJsonAtomicLocked(canonicalProjectPath, nextProject, lockContext)
      syncActiveSessionRevisionIfMatch(canonicalProjectPath, nextProject.revision)
      return {
        ok: true,
        result: redactSensitiveValue({
          ok: true,
          action: 'delete',
          projectFilePath: canonicalProjectPath,
          deletedTimelineId: targetRes.timeline.id,
          activeTimelineId: nextProject.activeTimelineId,
          timelineCount: nextProject.timelines.length,
          revision: nextProject.revision
        })
      }
    }

    return {
      ok: true,
      isToolError: true,
      result: {
        ok: false,
        statusCode: 400,
        code: 'INVALID_ACTION',
        message: `Unsupported timeline action: ${redactSensitiveText(String(action))}`
      }
    }
  })
}

const STRICT_CREDENTIAL_KEY_RE =
  /^(?:api[_-]?key|fal[_-]?key|ovs[_-]?fal[_-]?key|comfyui[_-]?api[_-]?key|access[_-]?token|refresh[_-]?token|auth[_-]?token|secret|password|passwd|authorization|cookie|credential|private[_-]?key|apiKey|falKey|accessToken|refreshToken|authToken|privateKey)$/i

function sanitizeRestoredProjectPayload(value, depth = 0) {
  if (depth > 32) return '[TRUNCATED]'
  if (typeof value === 'string') {
    return redactSensitiveText(scrubProviderSecrets(value))
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeRestoredProjectPayload(item, depth + 1))
  }
  if (value && typeof value === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(value)) {
      if (STRICT_CREDENTIAL_KEY_RE.test(k)) {
        out[k] = '[REDACTED]'
      } else {
        out[k] = sanitizeRestoredProjectPayload(v, depth + 1)
      }
    }
    return out
  }
  return value
}

async function handleGitVersionControlTool(args) {
  const filePath = resolveStateFilePath()
  const bridgeConfig = resolveLiveBridgeConfig()
  const allowedRoots = resolveGitAndProjectAllowedRoots(filePath)
  const resolved = await resolveTargetProjectFilePath(args, filePath, allowedRoots, bridgeConfig)
  if (!resolved.ok) {
    return { ok: true, isToolError: true, result: redactSensitiveValue(resolved) }
  }
  const canonicalProjectPath = resolved.projectFilePath

  if (args?.expectedRevision !== undefined) {
    assertSafeRevision(args.expectedRevision, 'expectedRevision')
    const project = readRegularProjectJsonNoFollow(canonicalProjectPath)
    if (project.revision !== args.expectedRevision) {
      throw new BridgeContractError(
        'REVISION_CONFLICT',
        `Expected revision ${args.expectedRevision} does not match current project revision ${project.revision}.`,
        {
          committed: false,
          currentRevision: project.revision,
          expectedRevision: args.expectedRevision
        }
      )
    }
  }

  const gitOpts = {
    projectFilePath: canonicalProjectPath,
    allowedRoots,
    ...(process.env.OVS_GIT_BINARY ? { gitBinary: process.env.OVS_GIT_BINARY } : {}),
    ...(process.env.OVS_GH_BINARY ? { ghBinary: process.env.OVS_GH_BINARY } : {})
  }

  const action = args?.action
  if (action === 'history') {
    const res = await listGitVersionHistory({
      ...gitOpts,
      ...(args?.limit !== undefined ? { limit: args.limit } : {})
    })
    return { ok: true, isToolError: res.ok === false, result: redactSensitiveValue(res) }
  }

  if (action === 'checkpoint') {
    const res = await createLocalGitCheckpoint({
      ...gitOpts,
      ...(typeof args?.message === 'string' && args.message.trim()
        ? { message: args.message.trim() }
        : {}),
      ...(args?.includeExports !== undefined ? { includeExports: Boolean(args.includeExports) } : {})
    })
    return {
      ok: true,
      isToolError: res.ok === false,
      result: redactSensitiveValue({ action: 'checkpoint', ...res })
    }
  }

  if (action === 'rollback') {
    const targetSha = typeof args?.targetSha === 'string' ? args.targetSha : ''
    const res = await rollbackGitVersion({
      ...gitOpts,
      targetSha,
      ...(typeof args?.reason === 'string' ? { reason: args.reason } : {}),
      ...(args?.includeExports !== undefined ? { includeExports: Boolean(args.includeExports) } : {})
    })
    if (res.ok && res.restoredProject && Number.isSafeInteger(res.restoredProject.revision)) {
      syncActiveSessionRevisionIfMatch(canonicalProjectPath, res.restoredProject.revision)
    }
    const { restoredProject, ...restRes } = res
    const safeResult = {
      action: 'rollback',
      ...redactSensitiveValue(restRes),
      ...(restoredProject !== undefined
        ? { restoredProject: sanitizeRestoredProjectPayload(restoredProject) }
        : {})
    }
    return {
      ok: true,
      isToolError: res.ok === false,
      result: safeResult
    }
  }

  return {
    ok: true,
    isToolError: true,
    result: {
      ok: false,
      statusCode: 400,
      code: 'INVALID_ACTION',
      message: `Unsupported git action: ${redactSensitiveText(String(action))}`
    }
  }
}

async function handleToolCall(name, args) {
  const known = TOOLS.some((t) => t.name === name)
  if (!known) {
    return { ok: false, unknownTool: true }
  }

  const externalSchema = EXTERNAL_VIDEO_SCHEMAS.get(name)
  // Preserve the protected-write 403 for explicit direct-apply attempts.
  if (externalSchema) {
    if (name === 'ovs_import_rendered_clip' &&
        ['commit', 'human_confirmed_apply', 'apply', 'direct_apply'].includes(args?.applyMode)) {
      resolveActorAndApplyMode({ actor: LOCKED_HOST_ACTOR, applyMode: args.applyMode }, { surface: 'MCP' })
    }
    const schemaError = validateExternalVideoArgs(externalSchema, args)
    if (schemaError) return { ok: true, isToolError: true, result: schemaError }
  }
  // Enforce protocol version, locked host identity ("orca-plugin"), and applyMode ("propose_only")
  // across MCP tools before any live-bridge request or local disk I/O.
  assertProtocolVersion(args)
  assertLockedHostActor(args, { surface: 'MCP' })
  resolveActorAndApplyMode(
    { actor: LOCKED_HOST_ACTOR, applyMode: args?.applyMode },
    { surface: 'MCP' }
  )
  if (WAVE4_TOOL_SET.has(name) || WAVE5_TOOL_SET.has(name) || WAVE6_TOOL_SET.has(name) || WAVE7_TOOL_SET.has(name)) {
    let activeProjPath = null
    try {
      const pointer = readActiveStudioSessionPointer()
      if (typeof pointer?.activeProjectPath === 'string' && pointer.activeProjectPath.trim()) {
        const cand = pointer.activeProjectPath.trim()
        if (fs.existsSync(cand)) {
          const st = fs.lstatSync(cand)
          if (!st.isSymbolicLink() && st.isFile() && st.nlink === 1) {
            activeProjPath = cand
          }
        }
      }
    } catch {
      // Let Wave 4/5/6/7 tool use explicit projectPath or return structured error
    }
    const waveContext = {
      workspaceRoot: resolveWorkspaceRoot(),
      projectPath: activeProjPath,
      readActiveSessionPointer: readActiveStudioSessionPointer,
      emitEvent: emitSafeLiveMcpEvent,
      syncSessionRevision: syncActiveSessionRevisionIfMatch
    }
    const outcome = WAVE7_TOOL_SET.has(name)
      ? await handleWave7ToolCall(name, args, waveContext)
      : WAVE6_TOOL_SET.has(name)
        ? await handleWave6ToolCall(name, args, waveContext)
        : WAVE5_TOOL_SET.has(name)
          ? await handleWave5ToolCall(name, args, waveContext)
          : await handleWave4ToolCall(name, args, waveContext)
    if (outcome.unknownTool) return outcome
    if (name === 'ovs_doctor' && outcome.result && typeof outcome.result === 'object') {
      outcome.result = {
        ...outcome.result,
        checks: {
          ...(outcome.result.checks ?? {}),
          optionalProviders: {
            higgsfield: getHiggsfieldProviderStatus()
          }
        }
      }
    }
    const sanitized = redactSensitiveValue(scrubProviderValue(outcome.result))
    if (
      name === 'ovs_estimate_workflow_cost' &&
      sanitized &&
      typeof sanitized === 'object' &&
      typeof outcome.result?.costEstimateToken === 'string' &&
      /^ovsw5\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(outcome.result.costEstimateToken)
    ) {
      sanitized.costEstimateToken = outcome.result.costEstimateToken
    }
    return {
      ok: true,
      isToolError: Boolean(outcome.isToolError),
      result: sanitized
    }
  }
  if (name === 'ovs_extract_aesthetic_contact_sheet') {
    const schemaErr = validateAestheticContactSheetArgs(args)
    if (schemaErr) return { ok: true, isToolError: true, result: schemaErr }
    try {
      const result = await extractAestheticContactSheet(args)
      return { ok: true, result }
    } catch (err) {
      if (err instanceof AestheticMcpError) {
        return { ok: true, isToolError: true, result: err.toPayload() }
      }
      throw err
    }
  }
  if (name === 'ovs_manage_aesthetic_sim') {
    try {
      const result = redactSensitiveValue(scrubProviderValue(manageAestheticSim(args)))
      return { ok: true, result }
    } catch (err) {
      if (err instanceof AestheticMcpError) {
        return {
          ok: true,
          isToolError: true,
          result: redactSensitiveValue(scrubProviderValue(err.toPayload()))
        }
      }
      throw err
    }
  }
  if (UNIVERSAL_PROVIDER_SCHEMAS.has(name)) {
    if (args && typeof args === 'object' && args.providerId === 'higgsfield') {
      const reservedErr = assertNoReservedKeysRecursive(args, name, 'INVALID_SCHEMA')
      if (reservedErr) return { ok: true, isToolError: true, result: reservedErr }
      let hfResult
      if (name === UNIVERSAL_PROVIDER_TOOL_NAMES.SEARCH_PROVIDER_MODELS) {
        hfResult = searchHiggsfieldModels(args)
      } else if (name === UNIVERSAL_PROVIDER_TOOL_NAMES.GET_PROVIDER_MODEL_SCHEMA) {
        hfResult = getHiggsfieldModelSchema(args)
      } else {
        const baseFromInput =
          args.input && typeof args.input === 'object' && typeof args.input.baseUrl === 'string'
            ? args.input.baseUrl
            : undefined
        hfResult = await invokeHiggsfieldModel({
          ...args,
          ...(typeof args.baseUrl === 'string' ? { baseUrl: args.baseUrl } : baseFromInput ? { baseUrl: baseFromInput } : {})
        })
      }
      const safeHf = redactSensitiveValue(scrubProviderValue(hfResult))
      if (safeHf && typeof safeHf === 'object') {
        const w6TokenRe = /^ovsw6hf\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/
        if (typeof hfResult?.costEstimateToken === 'string' && w6TokenRe.test(hfResult.costEstimateToken)) {
          safeHf.costEstimateToken = hfResult.costEstimateToken
        }
        if (
          safeHf.quote &&
          typeof safeHf.quote === 'object' &&
          typeof hfResult?.quote?.costEstimateToken === 'string' &&
          w6TokenRe.test(hfResult.quote.costEstimateToken)
        ) {
          safeHf.quote.costEstimateToken = hfResult.quote.costEstimateToken
        }
      }
      return { ok: true, isToolError: safeHf?.ok === false, result: safeHf }
    }
    const schemaErr = validateUniversalProviderArgs(name, args)
    if (schemaErr) return { ok: true, isToolError: true, result: schemaErr }
    try {
      let result
      if (name === UNIVERSAL_PROVIDER_TOOL_NAMES.SEARCH_PROVIDER_MODELS) {
        result = await universalProviderRuntime.searchProviderModels(args)
      } else if (name === UNIVERSAL_PROVIDER_TOOL_NAMES.GET_PROVIDER_MODEL_SCHEMA) {
        result = await universalProviderRuntime.getProviderModelSchema(args)
      } else {
        result = await universalProviderRuntime.invokeProviderModel(args)
      }
      const safeResult = redactSensitiveValue(scrubProviderValue(result))
      return { ok: true, isToolError: safeResult?.ok === false, result: safeResult }
    } catch (err) {
      if (err instanceof UniversalProviderError) {
        return { ok: true, isToolError: true, result: redactSensitiveValue(scrubProviderValue(err.toPayload())) }
      }
      const rawMsg = err instanceof Error ? err.message : String(err)
      throw new Error(redactSensitiveText(scrubProviderSecrets(rawMsg)))
    }
  }
  if (externalSchema) {
    const workspaceRoot = resolveWorkspaceRoot()
    if (name === 'ovs_probe_external_video_engines') {
      return { ok: true, result: { ok: true, ...(await probeExternalCodeVideoEngines(workspaceRoot)) } }
    }
    const bridgeConfig = resolveLiveBridgeConfig()
    if (await shouldUseLiveBridge(bridgeConfig)) {
      const live = await tryLiveBridgeToolCall(name, args, bridgeConfig.workbenchUrl)
      return { ok: true, isToolError: live.isToolError, result: live.result }
    }

    const stateFile = resolveStateFilePath()
    const proposalId = `renderprop_${crypto.randomUUID()}`
    const input = {
      ...args,
      ...(args.reason !== undefined ? { reason: redactSensitiveText(args.reason) } : {}),
      trackId: args.targetTrack ?? 'T1',
      clipId: args.clipId ?? `clip_${proposalId}`
    }
    // Reuse the same unsaved project identity on both reads of a cold workspace.
    const stateOptions = standaloneStateOptions(bridgeConfig.workbenchUrl)
    let freshState
    const readTarget = () => {
      let state = readStateSnapshot(stateFile, stateOptions) ??
        (freshState ??= createBlankTrialProject(stateOptions))
      let activeProject
      if (state.activeProjectPath) {
        activeProject = readActiveRenderedClipProject(state.activeProjectPath, workspaceRoot)
        if (!activeProject) {
          return { failure: { ok: false, statusCode: 422, code: 'INVALID_ACTIVE_PROJECT',
            messageZh: '无法安全读取活跃工程，请在当前工作区内保存工程后重试。' } }
        }
        if ((activeProject.projectId ?? activeProject.id) !== state.projectId ||
            !isSafeRevision(activeProject.revision) || activeProject.revision < state.revision) {
          return { failure: { ok: false, statusCode: 409, code: 'REVISION_CONFLICT',
            messageZh: '活跃工程与当前会话不同步，请重新打开工程并读取最新状态。' } }
        }
        state = { ...state, revision: activeProject.revision }
      }
      return { state, failure: checkRenderedClipProposal(state, input, activeProject) }
    }
    const target = readTarget()
    if (target.failure) return { ok: true, isToolError: true, result: target.failure }
    const media = await verifyRenderedMedia(args.filePath, workspaceRoot)
    if (!media.ok) return { ok: true, isToolError: true, result: media }

    return withStateFileLock(stateFile, async (lockContext) => {
      const latest = readTarget()
      if (latest.failure) return { ok: true, isToolError: true, result: latest.failure }
      if (latest.state.projectId !== target.state.projectId ||
          latest.state.activeProjectPath !== target.state.activeProjectPath) {
        return { ok: true, isToolError: true, result: {
          ok: false, statusCode: 409, code: 'REVISION_CONFLICT', messageZh: '探测期间活跃工程已切换，请重新提交提案。'
        } }
      }
      const { state: nextState, ...result } = proposeRenderedClipState(latest.state, input, proposalId, media)
      await writeStateAtomic(stateFile, nextState, lockContext)
      return { ok: true, result }
    })
  }
  const strictSchemaError = validateWave3ToolArgsStrict(name, args)
  if (strictSchemaError) {
    return { ok: true, isToolError: true, result: strictSchemaError }
  }
  args ??= {}
  if (name === 'ovs_manage_timelines') {
    return handleManageTimelinesTool(args)
  }
  if (name === 'ovs_git_version_control') {
    return handleGitVersionControlTool(args)
  }
  if (name === 'ovs_probe_manim_connector') {
    return { ok: true, result: { ok: true, ...(await probeManimConnector()) } }
  }
  if (name === 'ovs_list_math_explainer_templates') {
    const result = listMathExplainerTemplatesState(args)
    return { ok: true, isToolError: !result.ok, result }
  }
  if (name === 'ovs_apply_bot_patch') {
    const rawPatch = args?.patch && typeof args.patch === 'object' ? args.patch : args
    if (rawPatch?.mode === 'human_confirmed_apply') {
      throw new BridgeContractError(
        'UNAUTHORIZED_APPLY',
        'Actor "orca-plugin" cannot directly commit or send patch.mode="human_confirmed_apply" for ovs_apply_bot_patch; use applyMode="propose_only" and patch.mode="propose_only".',
        { committed: false, reason: 'unauthorized_direct_commit' }
      )
    }
  }

  const bridgeConfig = resolveLiveBridgeConfig()
  if (await shouldUseLiveBridge(bridgeConfig)) {
    // Propagates HTTP 400/403/409/422, 5xx, and malformed-JSON BridgeContractErrors directly without silent fallback!
    const liveOutcome = await tryLiveBridgeToolCall(name, args, bridgeConfig.workbenchUrl)
    if (liveOutcome.handled) {
      return {
        ok: true,
        isToolError: liveOutcome.isToolError,
        result: sanitizeToolResult(liveOutcome.result)
      }
    }
  }

  const filePath = resolveStateFilePath()

  return withStateFileLock(filePath, async (lockContext) => {
    const state = await readOrInitializeStateLocked(
      filePath,
      lockContext,
      bridgeConfig.workbenchUrl
    )

    switch (name) {
      case 'ovs_get_state':
        return { ok: true, result: state }

      case 'ovs_get_selection':
        return { ok: true, result: getSelectionState(state, args, { surface: 'MCP' }) }

      case 'ovs_propose_generation': {
        const models =
          Array.isArray(args?.models) && args.models.length > 0
            ? args.models
            : ['veo', 'kling', 'runway']
        const outcome = proposeGenerationState(
          state,
          {
            ...args,
            actor: LOCKED_HOST_ACTOR,
            models
          },
          { surface: 'MCP' }
        )
        if (outcome.committed) {
          await writeStateAtomic(filePath, outcome.state, lockContext)
        }
        return { ok: true, result: outcome }
      }

      case 'ovs_promote_take': {
        const outcome = promoteTakeState(
          state,
          { ...args, actor: LOCKED_HOST_ACTOR },
          { surface: 'MCP' }
        )
        if (outcome.committed) {
          await writeStateAtomic(filePath, outcome.state, lockContext)
        }
        return { ok: true, result: outcome }
      }

      case 'ovs_update_grade': {
        const outcome = updateGradeState(
          state,
          { ...args, actor: LOCKED_HOST_ACTOR },
          { surface: 'MCP' }
        )
        if (outcome.committed) {
          await writeStateAtomic(filePath, outcome.state, lockContext)
        }
        return { ok: true, result: outcome }
      }

      case 'ovs_export_plan':
        return {
          ok: true,
          result: buildExportPlan(
            state,
            { ...args, actor: LOCKED_HOST_ACTOR },
            { surface: 'MCP' }
          )
        }

      case 'ovs_upsert_asset_lock': {
        const outcome = upsertAssetLockState(
          state,
          { ...args, actor: LOCKED_HOST_ACTOR },
          { surface: 'MCP' }
        )
        if (outcome.committed) {
          await writeStateAtomic(filePath, outcome.state, lockContext)
        }
        return { ok: true, result: outcome }
      }

      case 'ovs_upsert_voice_profile': {
        const outcome = upsertVoiceProfileState(
          state,
          { ...args, actor: LOCKED_HOST_ACTOR },
          { surface: 'MCP' }
        )
        if (outcome.committed) {
          await writeStateAtomic(filePath, outcome.state, lockContext)
        }
        return { ok: true, result: outcome }
      }

      case 'ovs_propose_av_sync': {
        const outcome = proposeAvSyncState(
          state,
          { ...args, actor: LOCKED_HOST_ACTOR },
          { surface: 'MCP' }
        )
        if (outcome.committed) {
          await writeStateAtomic(filePath, outcome.state, lockContext)
        }
        return { ok: true, result: outcome }
      }

      case 'ovs_list_external_connectors':
        return {
          ok: true,
          result: listExternalConnectorsState(
            state,
            { ...args, actor: LOCKED_HOST_ACTOR },
            { surface: 'MCP' }
          )
        }

      case 'ovs_invoke_external_connector': {
        const outcome = invokeExternalConnectorState(
          state,
          { ...args, actor: LOCKED_HOST_ACTOR },
          { surface: 'MCP' }
        )
        if (outcome.committed) {
          await writeStateAtomic(filePath, outcome.state, lockContext)
        }
        return { ok: true, result: outcome }
      }

      case 'ovs_apply_bot_patch': {
        const outcome = applyBotPatchState(
          state,
          { ...args, actor: LOCKED_HOST_ACTOR },
          { surface: 'MCP' }
        )
        if (outcome.committed) {
          await writeStateAtomic(filePath, outcome.state, lockContext)
        }
        return { ok: true, result: outcome }
      }

      case 'ovs_github_sync_action': {
        if (args?.expectedRevision !== undefined) {
          assertSafeRevision(args.expectedRevision, 'expectedRevision')
          if (args.expectedRevision !== state.revision) {
            throw new BridgeContractError(
              'REVISION_CONFLICT',
              `Expected revision ${args.expectedRevision} does not match current project revision ${state.revision}.`,
              {
                committed: false,
                currentRevision: state.revision,
                expectedRevision: args.expectedRevision
              }
            )
          }
        }
        if (
          typeof args?.expectedProjectId === 'string' &&
          args.expectedProjectId.trim() &&
          args.expectedProjectId.trim() !== state.projectId
        ) {
          throw new BridgeContractError(
            'INVARIANT_VIOLATION',
            `Project ID mismatch: expected "${state.projectId}", received "${args.expectedProjectId}".`
          )
        }
        const envRoots = (process.env.OVS_GITHUB_ALLOWED_ROOTS || '')
          .split(path.delimiter)
          .map((s) => s.trim())
          .filter(Boolean)
        const allowedRoots =
          envRoots.length > 0 ? envRoots : [process.cwd(), path.dirname(filePath)]
        const outcome = await executeGitHubSyncAction(
          { ...args, actor: LOCKED_HOST_ACTOR },
          {
            allowedRoots,
            allowNetworkPush: process.env.OVS_GITHUB_ALLOW_NETWORK_PUSH === '1',
            ...(process.env.OVS_GIT_BINARY ? { gitBinary: process.env.OVS_GIT_BINARY } : {}),
            ...(process.env.OVS_GH_BINARY ? { ghBinary: process.env.OVS_GH_BINARY } : {})
          }
        )
        return { ok: true, result: outcome }
      }

      case 'ovs_timeline_inspect': {
        const diskInspect = await tryInspectActiveProjectFile(args, filePath, state, bridgeConfig)
        if (diskInspect) {
          if (diskInspect.isToolError) {
            return { ok: true, isToolError: true, result: diskInspect.result }
          }
          return { ok: true, result: diskInspect.result }
        }
        const snapshot = inspectTimelineState(state, {
          projectPath: args?.projectPath
        })
        return { ok: true, result: snapshot }
      }

      case 'ovs_propose_timeline_edit': {
        const diskCtx = await tryLoadActiveProjectTimelineContext(args, filePath, state, bridgeConfig)
        if (diskCtx?.isToolError) {
          return { ok: true, isToolError: true, result: diskCtx.result }
        }
        const proposeState = diskCtx ? diskCtx.timelineState : state
        const outcome = proposeTimelineEditState(proposeState, args, {
          projectPath: diskCtx?.canonicalProjectPath ?? args?.projectPath
        })
        if (!outcome.ok) {
          return { ok: true, isToolError: true, result: outcome }
        }
        const persistedState = diskCtx
          ? {
              ...state,
              botPresence: outcome.state.botPresence,
              botActions: outcome.state.botActions,
              pendingTimelineProposals: outcome.state.pendingTimelineProposals,
              pendingNeedsMeCards: outcome.state.pendingNeedsMeCards
            }
          : outcome.state
        // Persist proposal, 4-color presence & NeedsMe card WITHOUT mutating committed tracks or revision.
        await writeStateAtomic(filePath, persistedState, lockContext)
        if (outcome.requiresNeedsMe) {
          const pointer = buildActiveSessionPointerFromState(persistedState, {
            activeProjectPath: diskCtx?.canonicalProjectPath ?? args?.projectPath ?? persistedState.activeProjectPath ?? null,
            carrier: 'orca_custom_editor'
          })
          writeActiveStudioSessionPointer(pointer)
        }
        return { ok: true, result: outcome }
      }

      case 'ovs_get_active_session': {
        let existing
        try {
          existing = readActiveStudioSessionPointer()
        } catch (err) {
          if (err instanceof StateStoreSecurityError || err?.code === 'STATE_SYMLINK_BLOCKED') {
            return {
              ok: true,
              isToolError: true,
              result: {
                ok: false,
                statusCode: 403,
                code: 'STATE_SYMLINK_BLOCKED',
                message: err.message,
                messageZh: '检测到符号链接或目录越界风险，已拦截读取 active-session.json。'
              }
            }
          }
          throw err
        }
        if (existing) {
          return { ok: true, result: existing }
        }
        const fallbackPointer = buildActiveSessionPointerFromState(state, {
          carrier: 'orca_custom_editor'
        })
        return { ok: true, result: fallbackPointer }
      }

      case 'ovs_list_studio_bots': {
        const discovery = await discoverStudioCapableBots({
          forceRefresh: Boolean(args?.forceRefresh),
          activeProjectPath:
            args?.activeProjectPath ?? state.activeProjectPath ?? state.orcaConnection?.boundProjectPath ?? null,
          projectLinkedBotIds: state.collaborationRoom?.linkedBotIds ?? state.linkedBotIds ?? [],
          projectDefaultResponderBotId:
            state.collaborationRoom?.defaultResponderBotId ?? state.defaultResponderBotId ?? null
        })
        return { ok: true, result: discovery }
      }

      case 'ovs_send_room_message': {
        const activeProjPath =
          state.activeProjectPath ?? state.orcaConnection?.boundProjectPath ?? null
        const allowedProjectRoot = activeProjPath
          ? path.dirname(path.resolve(activeProjPath))
          : path.dirname(path.dirname(filePath))
        const discovery = await discoverStudioCapableBots({
          forceRefresh: true,
          forRoomRouting: true,
          activeProjectPath: activeProjPath,
          projectLinkedBotIds:
            state.collaborationRoom?.linkedBotIds ?? state.linkedBotIds ?? [],
          projectDefaultResponderBotId:
            state.collaborationRoom?.defaultResponderBotId ??
            state.defaultResponderBotId ??
            null
        })
        const outcome = sendRoomMessageState(state, discovery.discoveredBots, args, {
          enforceBotSender: true,
          allowedProjectRoot,
          validateCanonicalPath: buildCanonicalSandboxPathValidator(allowedProjectRoot)
        })
        if (!outcome.ok) {
          return { ok: true, isToolError: true, result: outcome }
        }
        await writeStateAtomic(filePath, outcome.state, lockContext)
        return { ok: true, result: outcome }
      }

      case 'ovs_post_room_message': {
        const activeProjPath =
          state.activeProjectPath ?? state.orcaConnection?.boundProjectPath ?? null
        const allowedProjectRoot = activeProjPath
          ? path.dirname(path.resolve(activeProjPath))
          : path.dirname(path.dirname(filePath))
        const outcome = postRoomMessageState(state, args, {
          enforceBotSender: true,
          allowedProjectRoot,
          validateCanonicalPath: buildCanonicalSandboxPathValidator(allowedProjectRoot)
        })
        if (!outcome.ok) {
          return { ok: true, isToolError: true, result: outcome }
        }
        await writeStateAtomic(filePath, outcome.state, lockContext)
        return { ok: true, result: outcome }
      }

      case 'ovs_sync_needs_me': {
        const outcome = syncNeedsMeState(state, args)
        if (!outcome.ok) {
          return { ok: true, isToolError: true, result: outcome }
        }
        await writeStateAtomic(filePath, outcome.state, lockContext)
        const written = writeActiveStudioSessionPointer(outcome.sessionPointer)
        return {
          ok: true,
          result: {
            ...outcome,
            activeSessionPath: written.filePath,
            writeDurationMs: written.writeDurationMs
          }
        }
      }

      case 'ovs_select_shot_model': {
        const effectivePool =
          args?.modelPool && typeof args.modelPool === 'object'
            ? args.modelPool
            : state.modelPoolConfig
        const decision = selectModelForShotState(
          {
            ...args,
            ...(effectivePool ? { modelPool: effectivePool } : {})
          },
          { trustedProjectModelPool: state.modelPoolConfig }
        )
        if (!decision.ok) {
          return { ok: true, isToolError: true, result: decision }
        }
        return { ok: true, result: decision }
      }

      case 'ovs_list_transitions': {
        const listing = listMotionAndTransitionsState(args)
        if (!listing.ok) {
          return { ok: true, isToolError: true, result: listing }
        }
        return { ok: true, result: listing }
      }

      case 'ovs_apply_transition': {
        const outcome = applyTransitionState(state, args)
        if (!outcome.ok) {
          return { ok: true, isToolError: true, result: outcome }
        }
        await writeStateAtomic(filePath, outcome.state, lockContext)
        return { ok: true, result: outcome }
      }

      case 'ovs_apply_motion_graphic': {
        const outcome = applyMotionGraphicState(state, args)
        if (!outcome.ok) {
          return { ok: true, isToolError: true, result: outcome }
        }
        await writeStateAtomic(filePath, outcome.state, lockContext)
        return { ok: true, result: outcome }
      }

      case 'ovs_apply_ae_template': {
        const activeProjPath =
          state.activeProjectPath ?? state.orcaConnection?.boundProjectPath ?? null
        const allowedProjectRoot = activeProjPath
          ? path.dirname(path.resolve(activeProjPath))
          : path.dirname(path.dirname(filePath))
        const validateCanonicalPath = buildCanonicalSandboxPathValidator(allowedProjectRoot)

        const resolveParsedTemplate = () => {
          if (
            args?.dotLottieBase64 !== undefined &&
            (typeof args.dotLottieBase64 !== 'string' || args.dotLottieBase64.trim().length === 0)
          ) {
            return {
              ok: false,
              committed: false,
              statusCode: 400,
              code: 'INVALID_REQUEST',
              messageZh: 'dotLottieBase64 必须为非空 Base64 字符串。'
            }
          }
          if (
            args?.templatePath !== undefined &&
            (typeof args.templatePath !== 'string' || args.templatePath.trim().length === 0)
          ) {
            return {
              ok: false,
              committed: false,
              statusCode: 400,
              code: 'INVALID_REQUEST',
              messageZh: 'templatePath 必须为非空字符串。'
            }
          }
          if (
            args?.lottieJson !== undefined &&
            (args.lottieJson === null ||
              Array.isArray(args.lottieJson) ||
              (typeof args.lottieJson !== 'object' &&
                (typeof args.lottieJson !== 'string' || args.lottieJson.trim().length === 0)))
          ) {
            return {
              ok: false,
              committed: false,
              statusCode: 400,
              code: 'INVALID_LOTTIE_JSON',
              messageZh: 'lottieJson 必须为非空 JSON 字符串或对象。'
            }
          }

          const providedSources = [
            args?.lottieJson !== undefined,
            args?.dotLottieBase64 !== undefined,
            args?.templatePath !== undefined
          ].filter(Boolean).length
          if (providedSources === 0) {
            return {
              ok: false,
              committed: false,
              statusCode: 400,
              code: 'INVALID_REQUEST',
              messageZh: '请提供 lottieJson、dotLottieBase64 或 templatePath 之一。'
            }
          }
          if (providedSources > 1) {
            return {
              ok: false,
              committed: false,
              statusCode: 400,
              code: 'INVALID_REQUEST',
              messageZh: 'lottieJson、dotLottieBase64 与 templatePath 仅允许每次提供一种来源。'
            }
          }

          if (typeof args?.dotLottieBase64 === 'string' && args.dotLottieBase64.trim().length > 0) {
            const rawB64 = args.dotLottieBase64.trim().replace(/\s+/g, '')
            // Pre-decode base64 size cap (~1.34x binary size) before allocating buffer
            const maxBase64Chars = Math.ceil((DOTLOTTIE_SECURITY_LIMITS.maxArchiveBytes * 4) / 3) + 16
            if (rawB64.length > maxBase64Chars) {
              return {
                ok: false,
                committed: false,
                statusCode: 400,
                code: 'ARCHIVE_SIZE_EXCEEDED',
                messageZh: '.lottie base64 归档体积超出 10 MiB 安全上限。'
              }
            }
            if (!/^[A-Za-z0-9+/]*={0,2}$/.test(rawB64) || rawB64.length % 4 !== 0) {
              return {
                ok: false,
                committed: false,
                statusCode: 400,
                code: 'INVALID_ARCHIVE',
                messageZh: 'dotLottieBase64 不是合法的 Base64 编码。'
              }
            }
            const archiveBuf = Buffer.from(rawB64, 'base64')
            return parseDotLottieArchiveSafe(archiveBuf, {
              animationId: args?.animationId,
              allowExternalSourceRef: false
            })
          }

          if (args?.lottieJson !== undefined) {
            let parsedObj = args.lottieJson
            if (typeof parsedObj === 'string') {
              const rawBytes = Buffer.byteLength(parsedObj, 'utf8')
              if (rawBytes > MAX_INLINE_LOTTIE_PAYLOAD_BYTES) {
                return {
                  ok: false,
                  committed: false,
                  statusCode: 400,
                  code: 'PAYLOAD_TOO_LARGE',
                  messageZh: `内联 lottieJson 体积 ${rawBytes} 字节超出 2 MiB（${MAX_INLINE_LOTTIE_PAYLOAD_BYTES} 字节）上限，请将模板保存至工作区内并通过 templatePath（workspace-relative sourceRef）传入。`,
                  details: {
                    bytes: rawBytes,
                    maxInlineBytes: MAX_INLINE_LOTTIE_PAYLOAD_BYTES,
                    recommendedField: 'templatePath'
                  }
                }
              }
              const safeParsed = parseJsonRejectingReservedKeys(
                parsedObj,
                'INVALID_LOTTIE_JSON',
                'lottieJson'
              )
              if (!safeParsed.ok) return safeParsed
              parsedObj = safeParsed.value
            }
            const validation = validateLottieDocumentStrict(parsedObj, {
              allowExternalSourceRef: false
            })
            if (!validation.ok) return validation
            return {
              ok: true,
              format: 'lottie_json',
              activeAnimationId: null,
              archiveEntries: null,
              lottieDocument: validation.document,
              summary: validation.summary
            }
          }

          // templatePath mode (sandboxed local file inside authorized project root)
          const pathCheck = normalizeAndValidateSandboxFilePath(args.templatePath, {
            allowedProjectRoot,
            validateCanonicalPath
          })
          if (!pathCheck.ok) {
            return {
              ok: false,
              committed: false,
              statusCode: pathCheck.statusCode || 403,
              code: pathCheck.code || 'SANDBOX_VIOLATION',
              messageZh: pathCheck.messageZh
            }
          }
          const resolvedFile = path.isAbsolute(pathCheck.normalizedPath)
            ? pathCheck.normalizedPath
            : path.resolve(allowedProjectRoot, pathCheck.normalizedPath)
          let stat
          try {
            stat = fs.lstatSync(resolvedFile)
          } catch {
            return {
              ok: false,
              committed: false,
              statusCode: 404,
              code: 'TEMPLATE_NOT_FOUND',
              messageZh: `未找到模板文件 "${args.templatePath}"。`
            }
          }
          if (stat.isSymbolicLink() || !stat.isFile()) {
            return {
              ok: false,
              committed: false,
              statusCode: 403,
              code: 'SANDBOX_VIOLATION',
              messageZh: 'templatePath 必须为普通文件，禁止符号链接。'
            }
          }
          if (stat.size > DOTLOTTIE_SECURITY_LIMITS.maxArchiveBytes) {
            return {
              ok: false,
              committed: false,
              statusCode: 400,
              code: 'ARCHIVE_SIZE_EXCEEDED',
              messageZh: `模板文件体积 ${stat.size} 字节超出 10 MiB 安全上限。`
            }
          }
          const safeRelativePath = path
            .relative(allowedProjectRoot, resolvedFile)
            .split(path.sep)
            .join('/')
          const lower = resolvedFile.toLowerCase()
          if (lower.endsWith('.lottie') || lower.endsWith('.zip')) {
            const archiveBuf = fs.readFileSync(resolvedFile)
            const parsedArchive = parseDotLottieArchiveSafe(archiveBuf, {
              animationId: args?.animationId,
              allowExternalSourceRef: true
            })
            if (!parsedArchive.ok) return parsedArchive
            return {
              ...parsedArchive,
              sourceRef: {
                kind: 'workspace_relative_path',
                relativePath: safeRelativePath,
                format: 'dotlottie_zip',
                sha256: crypto.createHash('sha256').update(archiveBuf).digest('hex')
              }
            }
          }
          if (!lower.endsWith('.json')) {
            return {
              ok: false,
              committed: false,
              statusCode: 400,
              code: 'INVALID_ARCHIVE',
              messageZh: 'templatePath 仅支持 .json 或 .lottie 模板文件。'
            }
          }
          const rawFileBuf = fs.readFileSync(resolvedFile)
          const parsedJsonRes = parseJsonRejectingReservedKeys(
            rawFileBuf.toString('utf8'),
            'INVALID_LOTTIE_JSON',
            `模板文件 "${args.templatePath}"`
          )
          if (!parsedJsonRes.ok) return parsedJsonRes
          const validation = validateLottieDocumentStrict(parsedJsonRes.value, {
            allowExternalSourceRef: true
          })
          if (!validation.ok) return validation
          return {
            ok: true,
            format: 'lottie_json',
            activeAnimationId: null,
            archiveEntries: null,
            lottieDocument: validation.document,
            sourceRef: {
              kind: 'workspace_relative_path',
              relativePath: safeRelativePath,
              format: 'lottie_json',
              sha256: crypto.createHash('sha256').update(rawFileBuf).digest('hex')
            },
            summary: validation.summary
          }
        }

        const outcome = applyAeTemplateState(state, args, resolveParsedTemplate)
        if (!outcome.ok) {
          return { ok: true, isToolError: true, result: outcome }
        }
        await writeStateAtomic(filePath, outcome.state, lockContext)
        return { ok: true, result: outcome }
      }

      case 'ovs_list_3d_motion': {
        const listing = listMotion3DState(args)
        if (!listing.ok) {
          return { ok: true, isToolError: true, result: listing }
        }
        return { ok: true, result: listing }
      }

      case 'ovs_apply_3d_motion': {
        const outcome = applyMotion3DState(state, args)
        if (!outcome.ok) {
          return { ok: true, isToolError: true, result: outcome }
        }
        await writeStateAtomic(filePath, outcome.state, lockContext)
        return { ok: true, result: outcome }
      }

      case 'ovs_list_programmatic_motion': {
        const listing = listProgrammaticMotionState(args)
        if (!listing.ok) {
          return { ok: true, isToolError: true, result: listing }
        }
        return { ok: true, result: listing }
      }

      case 'ovs_apply_programmatic_motion': {
        const outcome = applyProgrammaticMotionState(state, args)
        if (!outcome.ok) {
          return { ok: true, isToolError: true, result: outcome }
        }
        await writeStateAtomic(filePath, outcome.state, lockContext)
        return { ok: true, result: outcome }
      }

      case 'ovs_apply_math_explainer': {
        const outcome = applyMathExplainerState(state, args)
        if (!outcome.ok) return { ok: true, isToolError: true, result: outcome }
        const { probeReady, renderEngine, actualRenderEngine } = await probeManimConnector()
        await writeStateAtomic(filePath, outcome.state, lockContext)
        return {
          ok: true,
          result: {
            ...outcome,
            probeReady,
            renderEngine,
            actualRenderEngine,
            costRouting: mathExplainerCostRouting()
          }
        }
      }

      default:
        return { ok: false, unknownTool: true }
    }
  })
}

function safeInferLiveMediaKind(filePath) {
  const lower = String(filePath || '').toLowerCase()
  if (/\.(png|jpg|jpeg|webp|gif)(?:$|[?#])/i.test(lower)) return 'image'
  if (/\.(mp4|mov|webm|mkv)(?:$|[?#])/i.test(lower)) return 'video'
  if (/\.(mp3|wav|m4a|aac)(?:$|[?#])/i.test(lower)) return 'audio'
  return 'file'
}

function resolveLiveEventContext(args) {
  try {
    const pointer = readActiveStudioSessionPointer()
    const botId =
      (typeof args?.botId === 'string' && args.botId.trim()) ||
      (typeof args?.senderId === 'string' && args.senderId.trim()) ||
      pointer?.defaultResponderBotId ||
      undefined
    return {
      ...(pointer?.activeProjectPath ? { projectPath: pointer.activeProjectPath } : {}),
      ...(botId ? { botId } : {}),
      ...(typeof args?.turnTag === 'string' && args.turnTag.trim() ? { turnTag: args.turnTag.trim() } : {})
    }
  } catch {
    return {}
  }
}

function buildLiveArgsHint(toolName, args) {
  if (!args || typeof args !== 'object' || Array.isArray(args)) return undefined
  const hint = {}
  for (const key of ['targetAnchor', 'anchor', 'zone', 'timelineId', 'trackId', 'trackCode', 'trackKind', 'clipId', 'cueId', 'action', 'operation', 'op', 'presetId', 'templateId', 'lutId', 'modelId', 'providerId']) {
    if (args[key] !== undefined && args[key] !== null) {
      hint[key] = args[key]
    }
  }
  if (Object.keys(hint).length === 0) return undefined
  return JSON.stringify(hint)
}

function emitSafeLiveMcpEvent(payload) {
  try {
    emitLiveMcpEvent(payload)
  } catch (err) {
    if (err instanceof StateStoreSecurityError && err.code === 'STATE_SYMLINK_BLOCKED') {
      process.stderr.write(`[ovs-mcp] Blocked unsafe live event store write: ${err.code}\n`)
    }
  }
}

function emitMediaEventsFromToolOutcome(context, toolName, args, result) {
  if (!result || typeof result !== 'object') return
  const seen = new Set()
  const emitPath = (candidate, caption) => {
    if (typeof candidate !== 'string' || !candidate.trim() || seen.has(candidate.trim())) return
    seen.add(candidate.trim())
    emitSafeLiveMcpEvent({
      ...context,
      toolName,
      phase: 'media',
      mediaPath: candidate.trim(),
      mediaKind: safeInferLiveMediaKind(candidate.trim()),
      ...(caption ? { caption } : {})
    })
  }
  for (const key of ['contactSheetPngPath', 'outputPath', 'filePath', 'mediaPath', 'videoPath', 'imagePath', 'audioPath']) {
    if (typeof result[key] === 'string') emitPath(result[key], result.summaryZh || result.messageZh)
    if (typeof args?.[key] === 'string' && toolName === 'ovs_import_rendered_clip') emitPath(args[key], args.title)
  }
  if (Array.isArray(result.takes)) {
    for (const take of result.takes) {
      if (take && typeof take === 'object') {
        emitPath(take.outputPath || take.filePath || take.uri || take.url, take.label || take.modelId)
      }
    }
  }
  if (Array.isArray(result.outputFiles)) {
    for (const item of result.outputFiles) {
      if (typeof item === 'string') emitPath(item)
      else if (item && typeof item === 'object') emitPath(item.filePath || item.path || item.url, item.caption)
    }
  }
}

async function handleToolCallWithLiveEvents(toolName, toolArgs) {
  const known = TOOLS.some((t) => t.name === toolName)
  if (!known) {
    return { ok: false, unknownTool: true }
  }
  const context = resolveLiveEventContext(toolArgs)
  const argsHint = buildLiveArgsHint(toolName, toolArgs)
  emitSafeLiveMcpEvent({
    ...context,
    toolName,
    phase: 'start',
    ...(argsHint ? { argsHint } : {})
  })
  try {
    const outcome = await handleToolCall(toolName, toolArgs)
    if (!outcome.unknownTool) {
      if (!outcome.isToolError && outcome.result?.ok !== false) {
        emitMediaEventsFromToolOutcome(context, toolName, toolArgs, outcome.result)
      }
      const summary =
        typeof outcome.result?.summaryZh === 'string'
          ? outcome.result.summaryZh
          : typeof outcome.result?.messageZh === 'string'
            ? outcome.result.messageZh
            : typeof outcome.result?.message === 'string'
              ? outcome.result.message
              : outcome.isToolError
                ? '执行返回错误'
                : '已完成工具调用'
      emitSafeLiveMcpEvent({
        ...context,
        toolName,
        phase: 'complete',
        ...(argsHint ? { argsHint } : {}),
        summary
      })
    }
    return outcome
  } catch (err) {
    emitSafeLiveMcpEvent({
      ...context,
      toolName,
      phase: 'complete',
      ...(argsHint ? { argsHint } : {}),
      summary: err instanceof Error ? err.message : '执行失败'
    })
    throw err
  }
}

async function handleRequest(msg) {
  const hasId = Object.prototype.hasOwnProperty.call(msg, 'id') && msg.id !== undefined
  const id = msg.id

  if (msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    if (hasId) sendError(id, -32600, 'Invalid Request')
    return
  }

  switch (msg.method) {
    case 'initialize':
      if (hasId) {
        sendResult(id, {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: {}, resources: {} },
          serverInfo: SERVER_INFO,
          instructions: SERVER_INSTRUCTIONS
        })
      }
      return

    case 'notifications/initialized':
      return

    case 'ping':
      if (hasId) sendResult(id, {})
      return

    case 'tools/list':
      if (hasId) sendResult(id, { tools: TOOLS })
      return

    case 'resources/list':
      if (hasId) {
        sendResult(id, {
          resources: MANUAL_RESOURCES.map(({ uri, name, description, mimeType }) => ({
            uri,
            name,
            description,
            mimeType
          }))
        })
      }
      return

    case 'resources/read': {
      const uri = msg.params?.uri
      if (typeof uri !== 'string' || !uri.trim()) {
        if (hasId) sendError(id, -32602, 'Invalid params: missing resource uri')
        return
      }
      const outcome = readManualMarkdownSafe(uri)
      if (!outcome.ok) {
        if (hasId) sendError(id, outcome.code, outcome.message)
        return
      }
      if (hasId) {
        sendResult(id, {
          contents: [
            {
              uri,
              mimeType: 'text/markdown',
              text: outcome.text
            }
          ]
        })
      }
      return
    }

    case 'tools/call': {
      const toolName = msg.params?.name
      const { arguments: toolArgs = {} } = msg.params ?? {}
      if (typeof toolName !== 'string') {
        if (hasId) sendError(id, -32602, 'Invalid params: missing tool name')
        return
      }
      try {
        const outcome = await handleToolCallWithLiveEvents(toolName, toolArgs)
        if (outcome.unknownTool) {
          if (hasId) sendError(id, -32602, `Unknown tool: ${toolName}`)
          return
        }
        if (hasId) {
          sendResult(id, {
            isError: Boolean(outcome.isToolError),
            content: [{ type: 'text', text: JSON.stringify(outcome.result, null, 2) }],
            structuredContent: outcome.result
          })
        }
      } catch (err) {
        if (err instanceof BridgeContractError) {
          const errorPayload = redactSensitiveValue(scrubProviderValue(err.toPayload()))
          if (hasId) {
            sendResult(id, {
              isError: true,
              content: [{ type: 'text', text: JSON.stringify(errorPayload, null, 2) }],
              structuredContent: errorPayload
            })
          }
          return
        }
        if (hasId) {
          sendError(
            id,
            -32603,
            err instanceof Error ? redactSensitiveText(scrubProviderSecrets(err.message)) : 'Internal server error'
          )
        }
      }
      return
    }

    default:
      if (hasId) sendError(id, -32601, `Method not found: ${msg.method}`)
  }
}

function startStdioServer() {
  // Serialize stdin message handling per process so pipelined requests execute in order.
  let requestChain = Promise.resolve()

  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity
  })

  rl.on('line', (line) => {
    const trimmed = line.trim()
    if (!trimmed) return
    requestChain = requestChain
      .then(async () => {
        let parsed
        try {
          parsed = JSON.parse(trimmed)
        } catch {
          sendError(null, -32700, 'Parse error')
          return
        }
        await handleRequest(parsed)
      })
      .catch((err) => {
        process.stderr.write(
          `[ovs-mcp] Unhandled error: ${redactSensitiveText(scrubProviderSecrets(String(err?.message || err)))}\n`
        )
      })
  })

  // Let Node drain queued stdout writes after stdin closes.
}

const isDirectMain = (() => {
  if (!process.argv[1]) return false
  const selfPath = fileURLToPath(import.meta.url)
  try {
    return fs.realpathSync(path.resolve(process.argv[1])) === fs.realpathSync(path.resolve(selfPath))
  } catch {
    return path.resolve(process.argv[1]) === path.resolve(selfPath)
  }
})()

if (isDirectMain) {
  startStdioServer()
}
