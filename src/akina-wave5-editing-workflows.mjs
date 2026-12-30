// Pure-Node ESM Wave 5 Editing Room, Workflows, Reframe & Cut-Locked SFX Tools for Project Akina 2.0 (`Item #1411`).
// Zero external npm dependencies (`node:*` built-ins only), strictly `$0.00` default local execution.
// Designed to be byte-identically mirrored between `video-studio-core` and `orca-video-studio` Plugin.
// NEVER import this module into any browser or renderer package.

import { execFile } from 'node:child_process'
import { createHash, createHmac, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import {
  buildExecOptions,
  canonicalizeOrNull,
  fail,
  findClipInProject,
  findReservedKeyRecursive,
  findTrustedExecutable,
  invalidSchema,
  isFiniteNumber,
  isNonEmptyString,
  isPlainObjectStrict,
  rationalToSeconds,
  readFileNoFollowStrict,
  readJsonStrictNoFollow,
  resolveAuthorizedContextRoots,
  resolveAuthorizedExistingFile,
  resolveAuthorizedOutputPath,
  resolveOptionalProjectContext,
  resolveProjectFileForTool,
  secondsToRational,
  syncProjectTracksToTimeline,
  upsertAssetReferenceOnProject,
  writeFileAtomicStrict
} from './akina-wave4-local-intel.mjs'

const execFileAsync = promisify(execFile)

export const WAVE5_TOOL_NAMES = Object.freeze([
  'ovs_surgical_edit_shot',
  'ovs_list_workflows',
  'ovs_get_workflow_schema',
  'ovs_estimate_workflow_cost',
  'ovs_run_workflow',
  'ovs_reframe_timeline',
  'ovs_score_timeline_sfx'
])

const SURGICAL_EDIT_MODES = Object.freeze([
  'prompt_brush',
  'relight',
  'camera_move',
  'change_angle',
  'clean_plate_bg',
  'swap_subject'
])

const SURGICAL_PROVIDERS = Object.freeze(['local_ffmpeg', 'cloud_provider'])
const EXECUTION_TIERS = Object.freeze(['local_zero_cost', 'cloud_paid'])
const ASPECT_RATIOS = Object.freeze(['9:16', '1:1', '4:5', '16:9', '21:9'])
const TRACKING_MODES = Object.freeze(['subject_center', 'rule_of_thirds', 'safe_pad'])
const SFX_STYLES = Object.freeze(['cinematic_obsidian', 'tech_precision', 'commercial_punch'])

const ASPECT_DEFAULT_RESOLUTION = Object.freeze({
  '9:16': { width: 1080, height: 1920 },
  '1:1': { width: 1080, height: 1080 },
  '4:5': { width: 1080, height: 1350 },
  '16:9': { width: 1920, height: 1080 },
  '21:9': { width: 2560, height: 1080 }
})

const DEFAULT_COST_TOKEN_TTL_MS = 15 * 60 * 1000
const DEFAULT_PROJECT_BUDGET_CAP_USD = 5.0
const DEFAULT_RUN_BUDGET_CAP_USD = 1.5

const COMMON_WAVE5_PROPS = {
  schemaVersion: { type: 'string' },
  bridgeProtocolVersion: { type: 'string' },
  actor: { type: 'string' },
  applyMode: { type: 'string' },
  botId: { type: 'string' },
  turnTag: { type: 'string' }
}

const WORKFLOW_REGISTRY = Object.freeze([
  {
    workflowId: 'draw_to_video',
    title: '局部涂抹/改片成片 (Editing Room)',
    category: 'editing_room',
    supportsLocalZeroCost: true,
    defaultExecutionTier: 'local_zero_cost',
    requiredParams: ['clipId', 'prompt'],
    inputSchema: {
      type: 'object',
      required: ['clipId', 'prompt'],
      properties: {
        clipId: { type: 'string' },
        timelineId: { type: 'string' },
        timestampSec: { type: 'number', minimum: 0 },
        durationSec: { type: 'number', minimum: 0.05 },
        mode: { type: 'string', enum: SURGICAL_EDIT_MODES },
        prompt: { type: 'string' },
        maskPath: { type: 'string' },
        sketchImagePath: { type: 'string' },
        regionBox: { type: 'object' },
        lightingPreset: { type: 'string' },
        cameraMotionPreset: { type: 'string' }
      }
    },
    stages: [
      { id: 'validate_region', title: 'Region & Mask Validation', dependsOn: [] },
      { id: 'synthesize_variant', title: 'Surgical Variant Render', dependsOn: ['validate_region'] },
      { id: 'mount_take', title: 'Non-Destructive Take Append', dependsOn: ['synthesize_variant'] }
    ],
    outputContract: {
      variantMp4Path: 'string',
      clipTakesAppended: 'boolean',
      assetRegistered: 'boolean'
    },
    cost_params: {
      executionTiers: ['local_zero_cost', 'cloud_paid'],
      localUsd: 0,
      cloudBaseUsd: 0.18,
      cloudPerSecUsd: 0.04,
      pricingUnit: 'shot'
    }
  },
  {
    workflowId: 'multi_aspect_reframe',
    title: '多画幅主体追踪重构 (Multi-Aspect Reframe)',
    category: 'reframe',
    supportsLocalZeroCost: true,
    defaultExecutionTier: 'local_zero_cost',
    requiredParams: ['targetAspectRatios'],
    inputSchema: {
      type: 'object',
      required: ['targetAspectRatios'],
      properties: {
        sourceTimelineId: { type: 'string' },
        targetAspectRatios: { type: 'array', items: { type: 'string', enum: ASPECT_RATIOS } },
        trackingMode: { type: 'string', enum: TRACKING_MODES },
        renderReframedMedia: { type: 'boolean' },
        resolution: { type: ['object', 'string'] }
      }
    },
    stages: [
      { id: 'analyze_saliency', title: 'Mask & Saliency Tracking', dependsOn: [] },
      { id: 'reflow_timelines', title: 'Sibling Timeline & HUD Reflow', dependsOn: ['analyze_saliency'] },
      { id: 'render_reframes', title: 'Cropped Media Render (Optional)', dependsOn: ['reflow_timelines'] }
    ],
    outputContract: {
      sourceTimelineUntouched: 'boolean',
      createdTimelineIds: 'string[]',
      subjectCenterRate: 'number'
    },
    cost_params: {
      executionTiers: ['local_zero_cost', 'cloud_paid'],
      localUsd: 0,
      cloudBaseUsd: 0.12,
      cloudPerAspectUsd: 0.05,
      pricingUnit: 'aspect_ratio'
    }
  },
  {
    workflowId: 'cut_locked_sfx',
    title: '帧级卡点音效与自动闪避 (Cut-Locked Foley & BGM)',
    category: 'audio_sfx',
    supportsLocalZeroCost: true,
    defaultExecutionTier: 'local_zero_cost',
    requiredParams: [],
    inputSchema: {
      type: 'object',
      properties: {
        timelineId: { type: 'string' },
        includeTransitions: { type: 'boolean' },
        includeHardCuts: { type: 'boolean' },
        includeMotionPeaks: { type: 'boolean' },
        generateBgmBed: { type: 'boolean' },
        duckingDb: { type: 'number', minimum: -24, maximum: -3 },
        style: { type: 'string', enum: SFX_STYLES }
      }
    },
    stages: [
      { id: 'scan_cuts', title: 'Cut & Transition Frame Scan', dependsOn: [] },
      { id: 'synth_foley', title: 'Procedural Foley & BGM Synthesis', dependsOn: ['scan_cuts'] },
      { id: 'mount_ducking', title: 'A_SFX / A_BGM Mount & VO Ducking', dependsOn: ['synth_foley'] }
    ],
    outputContract: {
      sfxTrackId: 'string',
      cuesMounted: 'number',
      maxOnsetErrorSec: 'number'
    },
    cost_params: {
      executionTiers: ['local_zero_cost', 'cloud_paid'],
      localUsd: 0,
      cloudBaseUsd: 0.10,
      cloudBgmUsd: 0.08,
      pricingUnit: 'timeline'
    }
  },
  {
    workflowId: 'url_to_ad_pack',
    title: '商品链接转多版本广告包 (URL to Ad Pack)',
    category: 'commercial_pipeline',
    supportsLocalZeroCost: false,
    defaultExecutionTier: 'cloud_paid',
    requiredParams: ['productUrl', 'targetAspectRatios'],
    inputSchema: {
      type: 'object',
      required: ['productUrl', 'targetAspectRatios'],
      properties: {
        productUrl: { type: 'string' },
        targetAspectRatios: { type: 'array', items: { type: 'string', enum: ASPECT_RATIOS } },
        durationSec: { type: 'number', minimum: 5, maximum: 120 },
        brandTone: { type: 'string' }
      }
    },
    stages: [
      { id: 'extract_brand_brief', title: 'Product & Brand Brief Extraction', dependsOn: [] },
      { id: 'generate_hero_shots', title: 'Cloud Hero Shot Generation', dependsOn: ['extract_brand_brief'] },
      { id: 'assemble_ad_cuts', title: 'Multi-Aspect Ad Pack Assembly', dependsOn: ['generate_hero_shots'] }
    ],
    outputContract: {
      adPackTimelineIds: 'string[]',
      assetReferences: 'object[]'
    },
    cost_params: {
      executionTiers: ['cloud_paid'],
      localUsd: null,
      cloudBaseUsd: 0.65,
      cloudPerAspectUsd: 0.15,
      pricingUnit: 'ad_pack'
    }
  },
  {
    workflowId: 'multi_image_to_rigged_3d',
    title: '多视图转骨骼绑定 3D 资产 (Multi-Image to Rigged 3D)',
    category: '3d_asset',
    supportsLocalZeroCost: false,
    defaultExecutionTier: 'cloud_paid',
    requiredParams: ['imagePaths'],
    inputSchema: {
      type: 'object',
      required: ['imagePaths'],
      properties: {
        imagePaths: { type: 'array', items: { type: 'string' } },
        rigType: { type: 'string' },
        outputFormat: { type: 'string' }
      }
    },
    stages: [
      { id: 'multiview_reconstruct', title: 'Multi-View Mesh Reconstruction', dependsOn: [] },
      { id: 'auto_rig_skin', title: 'Skeleton Rig & Skinning', dependsOn: ['multiview_reconstruct'] },
      { id: 'register_glb_asset', title: 'GLB Asset Registration', dependsOn: ['auto_rig_skin'] }
    ],
    outputContract: {
      glbAssetPath: 'string',
      rigJointCount: 'number'
    },
    cost_params: {
      executionTiers: ['cloud_paid'],
      localUsd: null,
      cloudBaseUsd: 0.85,
      cloudPerImageUsd: 0.05,
      pricingUnit: 'asset_3d'
    }
  },
  {
    workflowId: 'script_to_episode',
    title: '剧本分镜直出剧集粗剪 (Script to Episode)',
    category: 'episodic_narrative',
    supportsLocalZeroCost: false,
    defaultExecutionTier: 'cloud_paid',
    requiredParams: ['scriptText'],
    inputSchema: {
      type: 'object',
      required: ['scriptText'],
      properties: {
        scriptText: { type: 'string' },
        sceneCount: { type: 'integer', minimum: 1, maximum: 24 },
        targetDurationSec: { type: 'number', minimum: 10, maximum: 600 }
      }
    },
    stages: [
      { id: 'storyboard_breakdown', title: 'Beat & Shot Breakdown', dependsOn: [] },
      { id: 'synthesize_episode_shots', title: 'Cloud Shot & Voiceover Generation', dependsOn: ['storyboard_breakdown'] },
      { id: 'rough_cut_assembly', title: 'Multi-Track Episode Assembly', dependsOn: ['synthesize_episode_shots'] }
    ],
    outputContract: {
      episodeTimelineId: 'string',
      sceneClipIds: 'string[]'
    },
    cost_params: {
      executionTiers: ['cloud_paid'],
      localUsd: null,
      cloudBaseUsd: 1.20,
      cloudPerSceneUsd: 0.25,
      pricingUnit: 'episode'
    }
  }
])

const WORKFLOW_BY_ID = new Map(WORKFLOW_REGISTRY.map((wf) => [wf.workflowId, wf]))
const hmacKeyCache = new Map()

function resolveStateDir(context = {}) {
  if (typeof context.stateDir === 'string' && context.stateDir.trim()) {
    return path.resolve(context.stateDir.trim())
  }
  const envDir = (process.env.OVS_STATE_DIR || '').trim()
  if (envDir) return path.resolve(envDir)
  return path.join(os.homedir(), '.orca', 'video-studio')
}

export function resolveHmacSecretKey(context = {}) {
  const stateDir = resolveStateDir(context)
  const keyPath = path.join(stateDir, 'wave5-cost-hmac.key')

  try {
    if (fs.existsSync(keyPath)) {
      const st = fs.lstatSync(keyPath)
      if (!st.isSymbolicLink() && st.isFile() && st.nlink === 1) {
        const rawHex = readFileNoFollowStrict(keyPath, 512).toString('utf8').trim()
        if (/^[0-9a-f]{64}$/i.test(rawHex)) {
          const decoded = Buffer.from(rawHex, 'hex')
          hmacKeyCache.set(stateDir, decoded)
          return decoded
        }
      }
    }
  } catch {
    // Fall through to cached or freshly generated CSPRNG key
  }

  const cached = hmacKeyCache.get(stateDir)
  if (Buffer.isBuffer(cached) && cached.length === 32) {
    return cached
  }

  const fresh = randomBytes(32)
  hmacKeyCache.set(stateDir, fresh)
  try {
    if (!fs.existsSync(stateDir)) {
      fs.mkdirSync(stateDir, { recursive: true, mode: 0o700 })
    }
    const dirStat = fs.lstatSync(stateDir)
    if (!dirStat.isSymbolicLink() && dirStat.isDirectory() && !fs.existsSync(keyPath)) {
      writeFileAtomicStrict(keyPath, fresh.toString('hex'), 'utf8')
    }
  } catch {
    // Keep per-process CSPRNG key in memory if runtime state dir is non-writable
  }
  return fresh
}

function stableCanonicalJson(value) {
  if (value === null || value === undefined) return 'null'
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'string') {
    return JSON.stringify(value)
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => stableCanonicalJson(item)).join(',')}]`
  }
  if (typeof value === 'object') {
    const keys = Object.keys(value).sort()
    const pairs = []
    for (const k of keys) {
      if (value[k] === undefined) continue
      pairs.push(`${JSON.stringify(k)}:${stableCanonicalJson(value[k])}`)
    }
    return `{${pairs.join(',')}}`
  }
  return 'null'
}

export function computeParamsHash(params) {
  return createHash('sha256').update(stableCanonicalJson(params ?? {})).digest('hex')
}

const SURGICAL_PARAM_KEYS = Object.freeze([
  'clipId',
  'timelineId',
  'timestampSec',
  'durationSec',
  'mode',
  'prompt',
  'maskPath',
  'sketchImagePath',
  'regionBox',
  'lightingPreset',
  'cameraMotionPreset'
])

function extractSurgicalEditParams(raw = {}) {
  const out = {}
  for (const key of SURGICAL_PARAM_KEYS) {
    if (raw[key] !== undefined) {
      out[key] = raw[key]
    }
  }
  return out
}

export function computeProjectBudgetState(project) {
  const projectCapUsd = isFiniteNumber(project?.budgetGuard?.projectCostCapUsd)
    ? Math.max(0, Number(project.budgetGuard.projectCostCapUsd))
    : DEFAULT_PROJECT_BUDGET_CAP_USD
  const runCapUsd = isFiniteNumber(project?.budgetGuard?.runCostCapUsd)
    ? Math.max(0, Number(project.budgetGuard.runCostCapUsd))
    : DEFAULT_RUN_BUDGET_CAP_USD
  const cycleSpent = isFiniteNumber(project?.cycleSpentUsd)
    ? Math.max(0, Number(project.cycleSpentUsd))
    : 0
  let ledgerSpent = 0
  if (Array.isArray(project?.costLedger)) {
    for (const entry of project.costLedger) {
      if (entry && isFiniteNumber(entry.actualCostUsd)) {
        ledgerSpent += Math.max(0, Number(entry.actualCostUsd))
      }
    }
  }
  const spentUsd = Number(Math.max(cycleSpent, ledgerSpent).toFixed(6))
  const remainingProjectUsd = Math.max(0, Number((projectCapUsd - spentUsd).toFixed(6)))
  return {
    projectCapUsd,
    runCapUsd,
    spentUsd,
    remainingProjectUsd
  }
}

function computeStageCostBreakdown(workflow, executionTier, params = {}) {
  const cp = workflow.cost_params
  if (executionTier === 'local_zero_cost') {
    const stages = workflow.stages.map((st) => ({
      stageId: st.id,
      title: st.title,
      estimatedUsd: 0,
      executionMode: workflow.supportsLocalZeroCost ? 'local_zero_cost' : 'cloud_only_unavailable_locally'
    }))
    return { totalEstimatedUsd: 0, stages }
  }

  let total = Number(cp.cloudBaseUsd ?? 0.15)
  if (workflow.workflowId === 'draw_to_video') {
    const dur = isFiniteNumber(params.durationSec) ? Math.max(0.5, Math.min(30, Number(params.durationSec))) : 2
    total += dur * Number(cp.cloudPerSecUsd ?? 0.04)
  } else if (workflow.workflowId === 'multi_aspect_reframe') {
    const ratioCount = Array.isArray(params.targetAspectRatios) ? Math.max(1, params.targetAspectRatios.length) : 2
    total += ratioCount * Number(cp.cloudPerAspectUsd ?? 0.05)
  } else if (workflow.workflowId === 'cut_locked_sfx') {
    if (params.generateBgmBed === true) total += Number(cp.cloudBgmUsd ?? 0.08)
  } else if (workflow.workflowId === 'url_to_ad_pack') {
    const ratioCount = Array.isArray(params.targetAspectRatios) ? Math.max(1, params.targetAspectRatios.length) : 2
    total += ratioCount * Number(cp.cloudPerAspectUsd ?? 0.15)
  } else if (workflow.workflowId === 'multi_image_to_rigged_3d') {
    const imgCount = Array.isArray(params.imagePaths) ? Math.max(1, params.imagePaths.length) : 4
    total += imgCount * Number(cp.cloudPerImageUsd ?? 0.05)
  } else if (workflow.workflowId === 'script_to_episode') {
    const sceneCount = Number.isSafeInteger(params.sceneCount) ? Math.max(1, params.sceneCount) : 3
    total += sceneCount * Number(cp.cloudPerSceneUsd ?? 0.25)
  }

  total = Number(total.toFixed(4))
  const perStage = workflow.stages.map((st, idx) => {
    const isLast = idx === workflow.stages.length - 1
    const rawShare = isLast
      ? Number((total - Math.floor((total / workflow.stages.length) * 10000) / 10000 * (workflow.stages.length - 1)).toFixed(4))
      : Number((Math.floor((total / workflow.stages.length) * 10000) / 10000).toFixed(4))
    return {
      stageId: st.id,
      title: st.title,
      estimatedUsd: Math.max(0, rawShare),
      executionMode: 'cloud_paid'
    }
  })

  return { totalEstimatedUsd: total, stages: perStage }
}

function signCostEstimateToken(payloadObj, context = {}) {
  const key = resolveHmacSecretKey(context)
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj), 'utf8').toString('base64url')
  const sigB64 = createHmac('sha256', key).update(payloadB64).digest('base64url')
  return `ovsw5.${payloadB64}.${sigB64}`
}

export function verifyCostEstimateToken(token, expected, context = {}) {
  if (typeof token !== 'string' || !token.trim()) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', '付费或云端工作流必须先调用 ovs_estimate_workflow_cost 获取有效的 costEstimateToken。')
  }
  const parts = token.trim().split('.')
  if (parts.length !== 3 || parts[0] !== 'ovsw5' || !parts[1] || !parts[2]) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 格式无效，请重新运行 ovs_estimate_workflow_cost。')
  }
  const [, payloadB64, sigB64] = parts
  const key = resolveHmacSecretKey(context)
  const expectedSig = createHmac('sha256', key).update(payloadB64).digest()
  let actualSig
  try {
    actualSig = Buffer.from(sigB64, 'base64url')
  } catch {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 签名编码无效。')
  }
  if (actualSig.length !== expectedSig.length || !timingSafeEqual(actualSig, expectedSig)) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 签名校验失败或已被篡改。')
  }

  let decoded
  try {
    decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'))
  } catch {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 载荷解析失败。')
  }
  if (!isPlainObjectStrict(decoded) || findReservedKeyRecursive(decoded)) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 载荷非法。')
  }
  const allowedWfs = Array.isArray(expected.allowedWorkflowIds)
    ? expected.allowedWorkflowIds
    : [expected.workflowId]
  if (!allowedWfs.includes(decoded.workflowId)) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 与当前 workflowId 不匹配。')
  }
  if (decoded.executionTier !== expected.executionTier) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 与当前 executionTier 不匹配。')
  }
  if (decoded.canonicalProjectRoot !== expected.canonicalProjectRoot) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 与当前工程根目录不匹配。')
  }
  if (expected.canonicalParamsHash && decoded.canonicalParamsHash !== expected.canonicalParamsHash) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 参数指纹与当前请求参数不一致，请重新估算费用。')
  }
  const nowMs = isFiniteNumber(context._testNowMs) ? Number(context._testNowMs) : Date.now()
  if (!isFiniteNumber(decoded.expiresAtMs) || nowMs > decoded.expiresAtMs) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 已过期，请重新调用 ovs_estimate_workflow_cost。')
  }
  if (!isFiniteNumber(decoded.totalEstimatedUsd) || decoded.totalEstimatedUsd < 0) {
    return fail(402, 'COST_ESTIMATE_REQUIRED', 'costEstimateToken 费用数值无效。')
  }
  if (
    decoded.totalEstimatedUsd > expected.budgetState.remainingProjectUsd ||
    decoded.totalEstimatedUsd > expected.budgetState.runCapUsd
  ) {
    return fail(
      402,
      'BUDGET_EXCEEDED',
      `预估费用 $${decoded.totalEstimatedUsd.toFixed(2)} 超出工程剩余预算 $${expected.budgetState.remainingProjectUsd.toFixed(2)} 或单次上限 $${expected.budgetState.runCapUsd.toFixed(2)}。`,
      {
        estimatedUsd: decoded.totalEstimatedUsd,
        projectBudgetRemainingUsd: expected.budgetState.remainingProjectUsd,
        runCostCapUsd: expected.budgetState.runCapUsd
      }
    )
  }
  return { ok: true, payload: decoded }
}

function parseFrameRate(rawRate) {
  if (typeof rawRate !== 'string' || !rawRate.trim()) return 24
  const trimmed = rawRate.trim()
  if (trimmed.includes('/')) {
    const [numStr, denStr] = trimmed.split('/')
    const num = Number(numStr)
    const den = Number(denStr)
    if (Number.isFinite(num) && Number.isFinite(den) && den > 0 && num > 0) {
      return Number((num / den).toFixed(4))
    }
  }
  const val = Number(trimmed)
  return Number.isFinite(val) && val > 0 ? val : 24
}

async function probeMediaStreams(mediaPath, roots) {
  const ffprobe = findTrustedExecutable('ffprobe', roots)
  if (!ffprobe) {
    return fail(503, 'FFMPEG_UNAVAILABLE', '未找到可信的本机 ffprobe 可执行文件。')
  }
  try {
    const { stdout } = await execFileAsync(
      ffprobe.binary,
      ['-v', 'error', '-show_entries', 'stream=index,codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels', '-show_entries', 'format=duration', '-of', 'json', mediaPath],
      buildExecOptions(ffprobe.binary, ffprobe.dirs, 15_000)
    )
    const parsed = JSON.parse(stdout || '{}')
    const streams = Array.isArray(parsed.streams) ? parsed.streams : []
    const vStream = streams.find((s) => s?.codec_type === 'video') ?? null
    const aStream = streams.find((s) => s?.codec_type === 'audio') ?? null
    const durationSec = Number(parsed?.format?.duration)
    return {
      ok: true,
      hasVideo: Boolean(vStream),
      hasAudio: Boolean(aStream),
      width: Number(vStream?.width) || 0,
      height: Number(vStream?.height) || 0,
      fps: parseFrameRate(vStream?.r_frame_rate),
      durationSec: Number.isFinite(durationSec) && durationSec > 0 ? durationSec : 0
    }
  } catch (err) {
    return fail(422, 'INVALID_MEDIA', `媒体文件探测失败：${err?.message || 'ffprobe error'}`)
  }
}

function clampProjectPlayhead(project) {
  const fps = Math.max(1, Number(project?.settings?.fps ?? 24))
  const timelines = Array.isArray(project?.timelines) && project.timelines.length > 0 ? project.timelines : null
  const activeId = project?.activeTimelineId ?? timelines?.[0]?.id
  const activeTl = timelines ? timelines.find((t) => t.id === activeId) : null
  const tracks = activeTl?.tracks ?? project?.tracks ?? []
  let maxDurationSec = 0
  for (const t of tracks) {
    for (const c of t?.clips ?? []) {
      const endSec = rationalToSeconds(c?.timelineStart, fps) + rationalToSeconds(c?.sourceRange?.duration, fps)
      if (endSec > maxDurationSec) maxDurationSec = endSec
    }
  }
  const curSec = Math.max(0, rationalToSeconds(project?.playhead, fps))
  const maxAllowed = maxDurationSec > 0 ? Math.max(0, maxDurationSec - 1 / fps) : 0
  const clampedSec = Math.max(0, Math.min(curSec, maxAllowed))
  const nextPlayhead = secondsToRational(clampedSec, fps)
  return {
    ...project,
    playhead: nextPlayhead,
    ...(timelines
      ? {
          timelines: timelines.map((tl) => (tl.id === activeId ? { ...tl, playhead: nextPlayhead } : tl))
        }
      : {})
  }
}

function resolveTargetTimeline(project, requestedTimelineId) {
  const timelines = Array.isArray(project.timelines) && project.timelines.length > 0 ? project.timelines : null
  const activeId = project.activeTimelineId || timelines?.[0]?.id || 'tl_main'
  const targetId = requestedTimelineId || activeId
  if (timelines) {
    const found = timelines.find((t) => t.id === targetId)
    if (!found) {
      return { ok: false, error: fail(404, 'TIMELINE_NOT_FOUND', `未找到时间轴 ${targetId}。`) }
    }
    return { ok: true, timeline: found, targetTimelineId: found.id, activeTimelineId: activeId, hasTimelinesArray: true }
  }
  if (requestedTimelineId && requestedTimelineId !== activeId) {
    return { ok: false, error: fail(404, 'TIMELINE_NOT_FOUND', `未找到时间轴 ${requestedTimelineId}。`) }
  }
  return {
    ok: true,
    timeline: {
      id: activeId,
      name: project.name || '主时间轴',
      settings: project.settings || { width: 1920, height: 1080, fps: 24, sampleRate: 48000, colorSpace: 'rec709' },
      tracks: Array.isArray(project.tracks) ? project.tracks : [],
      playhead: project.playhead || { value: 0, rate: 24 },
      selectedClipId: project.selectedClipId ?? null,
      createdAt: project.createdAt || new Date().toISOString(),
      updatedAt: project.updatedAt || new Date().toISOString()
    },
    targetTimelineId: activeId,
    activeTimelineId: activeId,
    hasTimelinesArray: false
  }
}

function normalizeBoxToPixels(regionBox, frameW, frameH) {
  if (!regionBox) return null
  const { x0, y0, x1, y1 } = regionBox
  const isNormalized = x0 >= 0 && y0 >= 0 && x1 <= 1 && y1 <= 1
  if (isNormalized) {
    const rx = Math.max(0, Math.min(frameW - 4, Math.floor((x0 * frameW) / 2) * 2))
    const ry = Math.max(0, Math.min(frameH - 4, Math.floor((y0 * frameH) / 2) * 2))
    const rw = Math.max(4, Math.min(frameW - rx, Math.floor(((x1 - x0) * frameW) / 2) * 2))
    const rh = Math.max(4, Math.min(frameH - ry, Math.floor(((y1 - y0) * frameH) / 2) * 2))
    return { ok: true, rx, ry, rw, rh }
  }
  if (x1 > frameW || y1 > frameH) {
    return {
      ok: false,
      error: invalidSchema(`regionBox 像素坐标 (${x1}x${y1}) 超出视频画幅 (${frameW}x${frameH})。`)
    }
  }
  const rx = Math.max(0, Math.min(frameW - 4, Math.floor(x0 / 2) * 2))
  const ry = Math.max(0, Math.min(frameH - 4, Math.floor(y0 / 2) * 2))
  const rw = Math.max(4, Math.min(frameW - rx, Math.floor((x1 - x0) / 2) * 2))
  const rh = Math.max(4, Math.min(frameH - ry, Math.floor((y1 - y0) / 2) * 2))
  return { ok: true, rx, ry, rw, rh }
}

function safeEmitWave5Event(context, payload) {
  try {
    context?.emitEvent?.(payload)
  } catch {
    // Non-fatal telemetry event emission failure
  }
}

// ---------------------------------------------------------------------------
// Pillar 1: Surgical Editing Room (`ovs_surgical_edit_shot`)
// ---------------------------------------------------------------------------

export async function surgicalEditShot(args, context = {}) {
  const projRes = resolveProjectFileForTool(args, context)
  if (!projRes.ok) return projRes

  let project
  try {
    project = readJsonStrictNoFollow(projRes.filePath)
  } catch (err) {
    return fail(err?.statusCode || 400, 'INVALID_PROJECT', err?.message || '工程文件读取失败。')
  }

  const projectRoot = path.dirname(projRes.filePath)
  const roots = resolveAuthorizedContextRoots(args, context)
  const provider = args.provider ?? 'local_ffmpeg'
  const clipLookup = findClipInProject(project, args.timelineId, args.clipId)
  if (!clipLookup.ok) return clipLookup.error
  if (!clipLookup.clip) {
    return fail(404, 'CLIP_NOT_FOUND', `未找到片段 ${args.clipId}。`)
  }

  const { clip, tracks, fps, timelineId: resolvedTimelineId, trackIndex, clipIndex } = clipLookup
  const clipDurationSec = Math.max(0, rationalToSeconds(clip.sourceRange?.duration, fps))
  if (args.timestampSec > clipDurationSec + 1e-6) {
    return invalidSchema(`timestampSec (${args.timestampSec}s) 超出片段时长 (${clipDurationSec.toFixed(3)}s)。`)
  }

  if (provider === 'cloud_provider') {
    const budgetState = computeProjectBudgetState(project)
    const tokenCheck = verifyCostEstimateToken(
      args.costEstimateToken,
      {
        allowedWorkflowIds: ['draw_to_video', 'surgical_edit_shot'],
        executionTier: 'cloud_paid',
        canonicalProjectRoot: canonicalizeOrNull(projectRoot) ?? projectRoot,
        canonicalParamsHash: computeParamsHash(extractSurgicalEditParams(args)),
        budgetState
      },
      context
    )
    if (!tokenCheck.ok) return tokenCheck
    return fail(424, 'PROVIDER_REQUIRED', '云端局部改片需要有效的云端 Provider 凭证；本地模式请使用 provider="local_ffmpeg" ($0.00)。')
  }

  const sourceUri = clip.mediaRef?.uri
  if (!isNonEmptyString(sourceUri)) {
    return fail(422, 'INVALID_MEDIA', '目标片段缺少本地视频媒体路径。')
  }
  const mediaRes = resolveAuthorizedExistingFile(sourceUri, roots, 'mediaRef.uri')
  if (!mediaRes.ok) return mediaRes

  let maskRes = null
  if (args.maskPath !== undefined) {
    maskRes = resolveAuthorizedExistingFile(args.maskPath, roots, 'maskPath')
    if (!maskRes.ok) return maskRes
  }

  let sketchRes = null
  if (args.sketchImagePath !== undefined) {
    sketchRes = resolveAuthorizedExistingFile(args.sketchImagePath, roots, 'sketchImagePath')
    if (!sketchRes.ok) return sketchRes
  }

  const probe = await probeMediaStreams(mediaRes.filePath, roots)
  if (!probe.ok) return probe
  if (!probe.hasVideo || probe.width < 4 || probe.height < 4) {
    return fail(422, 'INVALID_MEDIA', '局部改片目标素材不包含可解码的视频流。')
  }

  const ffmpeg = findTrustedExecutable('ffmpeg', roots)
  if (!ffmpeg) {
    return fail(503, 'FFMPEG_UNAVAILABLE', '未找到可信的本机 ffmpeg 可执行文件。')
  }

  let boxPx = null
  if (args.regionBox) {
    const boxCheck = normalizeBoxToPixels(args.regionBox, probe.width, probe.height)
    if (!boxCheck.ok) return boxCheck.error
    boxPx = boxCheck
  }

  const effectiveFps = Math.max(1, Math.min(120, Math.round(probe.fps || fps || 24)))
  const sourceDur = probe.durationSec > 0 ? probe.durationSec : Math.max(0.2, clipDurationSec)
  const editStartSec = Math.max(0, Math.min(args.timestampSec, Math.max(0, sourceDur - 0.1)))
  const reqDur = isFiniteNumber(args.durationSec) ? Math.min(sourceDur - editStartSec, args.durationSec) : Math.min(1.5, Math.max(0.25, sourceDur - editStartSec))
  const editEndSec = Math.min(sourceDur, editStartSec + Math.max(0.1, reqDur))
  const totalFrames = Math.max(1, Math.round(sourceDur * effectiveFps))

  const editingDir = path.join(projectRoot, 'assets', 'editing-room')
  const outName = `surgical-${clip.id.replace(/[^a-zA-Z0-9_-]/g, '_')}-${args.mode}-${randomUUID().slice(0, 8)}.mp4`
  const outPathRes = resolveAuthorizedOutputPath(path.join(editingDir, outName), roots, 'surgicalOutputPath')
  if (!outPathRes.ok) return outPathRes
  fs.mkdirSync(path.dirname(outPathRes.targetPath), { recursive: true })

  safeEmitWave5Event(context, {
    projectPath: projRes.filePath,
    projectId: project.id,
    toolName: 'ovs_surgical_edit_shot',
    phase: 'progress',
    summary: `正在对 ${clip.id} 执行局部改片 (${args.mode}, $0.00 local_ffmpeg)...`,
    targetAnchor: `clip:${clip.id}`
  })

  const inputArgs = ['-y', '-v', 'error', '-i', mediaRes.filePath]
  let maskInputIdx = -1
  let sketchInputIdx = -1
  if (maskRes) {
    maskInputIdx = 1
    inputArgs.push('-i', maskRes.filePath)
  }
  if (sketchRes) {
    sketchInputIdx = maskRes ? 2 : 1
    inputArgs.push('-loop', '1', '-t', sourceDur.toFixed(3), '-i', sketchRes.filePath)
  }

  const lightingPreset = (args.lightingPreset || 'warm_rim').trim().toLowerCase()
  const gradeExpr =
    lightingPreset === 'cool_studio'
      ? 'eq=brightness=0.04:contrast=1.10:saturation=0.95,colorbalance=rs=-0.10:gs=0.03:bs=0.16'
      : lightingPreset === 'dramatic_noir'
        ? 'eq=brightness=-0.04:contrast=1.28:saturation=0.72'
        : 'eq=brightness=0.06:contrast=1.12:saturation=1.18,colorbalance=rs=0.14:gs=0.04:bs=-0.10'

  const enableCond = `between(t,${editStartSec.toFixed(3)},${editEndSec.toFixed(3)})`
  let filterComplex = ''

  if (args.mode === 'relight') {
    if (maskInputIdx >= 0) {
      filterComplex = `[0:v]${gradeExpr}[lit];[${maskInputIdx}:v]scale=${probe.width}:${probe.height},format=gray[msk];[lit][msk]alphamerge[masked];[0:v][masked]overlay=0:0:shortest=1:enable='${enableCond}'[vout]`
    } else if (boxPx) {
      filterComplex = `[0:v]crop=${boxPx.rw}:${boxPx.rh}:${boxPx.rx}:${boxPx.ry},${gradeExpr},gblur=sigma=1.5[patch];[0:v][patch]overlay=x=${boxPx.rx}:y=${boxPx.ry}:enable='${enableCond}'[vout]`
    } else {
      filterComplex = `[0:v]${gradeExpr}[lit];[0:v][lit]overlay=0:0:enable='${enableCond}'[vout]`
    }
  } else if (args.mode === 'camera_move' || args.mode === 'change_angle') {
    const motionPreset = (args.cameraMotionPreset || (args.mode === 'change_angle' ? 'change_angle' : 'push_in')).trim().toLowerCase()
    let zoomExpr
    if (motionPreset === 'pan_left') {
      zoomExpr = `z='1.15':x='max(0,(iw-iw/zoom)*(1-on/${totalFrames}))':y='ih/2-(ih/zoom/2)'`
    } else if (motionPreset === 'pan_right') {
      zoomExpr = `z='1.15':x='min(iw-iw/zoom,(iw-iw/zoom)*(on/${totalFrames}))':y='ih/2-(ih/zoom/2)'`
    } else if (motionPreset === 'tilt_up') {
      zoomExpr = `z='1.15':x='iw/2-(iw/zoom/2)':y='max(0,(ih-ih/zoom)*(1-on/${totalFrames}))'`
    } else if (motionPreset === 'change_angle' || args.mode === 'change_angle') {
      zoomExpr = `z='1.18':x='min(iw-iw/zoom,max(0,(iw-iw/zoom)*0.72))':y='min(ih-ih/zoom,max(0,(ih-ih/zoom)*0.32))'`
    } else {
      zoomExpr = `z='min(1.0+0.18*(on/${totalFrames}),1.22)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`
    }
    filterComplex = `[0:v]zoompan=${zoomExpr}:d=1:s=${probe.width}x${probe.height}:fps=${effectiveFps},setsar=1[vout]`
  } else {
    // prompt_brush | clean_plate_bg | swap_subject
    const targetBox = boxPx ?? {
      rx: Math.max(0, Math.floor((probe.width * 0.25) / 2) * 2),
      ry: Math.max(0, Math.floor((probe.height * 0.25) / 2) * 2),
      rw: Math.max(4, Math.floor((probe.width * 0.5) / 2) * 2),
      rh: Math.max(4, Math.floor((probe.height * 0.5) / 2) * 2)
    }
    if (sketchInputIdx >= 0 && maskInputIdx >= 0) {
      filterComplex = `[${sketchInputIdx}:v]scale=${probe.width}:${probe.height}[sk];[${maskInputIdx}:v]scale=${probe.width}:${probe.height},format=gray[msk];[sk][msk]alphamerge[masked];[0:v][masked]overlay=0:0:shortest=1:enable='${enableCond}'[vout]`
    } else if (sketchInputIdx >= 0) {
      filterComplex = `[${sketchInputIdx}:v]scale=${targetBox.rw}:${targetBox.rh}[sk];[0:v][sk]overlay=x=${targetBox.rx}:y=${targetBox.ry}:shortest=1:enable='${enableCond}'[vout]`
    } else if (maskInputIdx >= 0) {
      filterComplex = `[0:v]boxblur=luma_radius=6:luma_power=2,eq=brightness=0.05:saturation=0.88[clean];[${maskInputIdx}:v]scale=${probe.width}:${probe.height},format=gray[msk];[clean][msk]alphamerge[masked];[0:v][masked]overlay=0:0:shortest=1:enable='${enableCond}'[vout]`
    } else if (boxPx) {
      filterComplex = `[0:v]crop=${targetBox.rw}:${targetBox.rh}:${targetBox.rx}:${targetBox.ry},boxblur=luma_radius=4:luma_power=1,eq=contrast=1.14:saturation=1.15[patch];[0:v][patch]overlay=x=${targetBox.rx}:y=${targetBox.ry}:enable='${enableCond}'[vout]`
    } else {
      filterComplex = `[0:v]eq=contrast=1.10:saturation=1.16:brightness=0.03[graded];[0:v][graded]overlay=0:0:enable='${enableCond}'[vout]`
    }
  }

  const ffmpegArgs = [
    ...inputArgs,
    '-filter_complex',
    filterComplex,
    '-map',
    '[vout]',
    ...(probe.hasAudio ? ['-map', '0:a:0', '-c:a', 'aac', '-b:a', '128k'] : ['-an']),
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    '-t',
    sourceDur.toFixed(3),
    '-movflags',
    '+faststart',
    outPathRes.targetPath
  ]

  try {
    await execFileAsync(ffmpeg.binary, ffmpegArgs, buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 60_000))
  } catch (err) {
    return fail(500, 'SURGICAL_RENDER_FAILED', `局部改片 FFmpeg 渲染失败：${err?.stderr || err?.message || 'ffmpeg error'}`)
  }

  const verifyOut = await probeMediaStreams(outPathRes.targetPath, roots)
  if (!verifyOut.ok || !verifyOut.hasVideo) {
    return fail(500, 'SURGICAL_RENDER_INVALID', '局部改片输出的视频文件不可解码。')
  }

  const outBytes = readFileNoFollowStrict(outPathRes.targetPath, 512 * 1024 * 1024)
  const outSha256 = createHash('sha256').update(outBytes).digest('hex')
  const createdAtIso = new Date().toISOString()
  const takeId = `take_edit_${randomUUID().slice(0, 8)}`
  const newTake = {
    id: takeId,
    clipId: clip.id,
    variantId: `${args.mode}_${takeId}`,
    providerId: 'mock',
    label: `局部改片 · ${args.mode}`,
    status: 'candidate',
    mode: args.mode,
    prompt: args.prompt.trim(),
    timestampSec: args.timestampSec,
    outputPath: outPathRes.targetPath,
    createdAt: createdAtIso,
    createdAtIso,
    mediaRef: {
      uri: outPathRes.targetPath,
      kind: 'video',
      mimeType: 'video/mp4',
      availableRange: {
        startTime: secondsToRational(0, fps),
        duration: secondsToRational(sourceDur, fps)
      },
      metadata: {
        generatedBy: 'ovs_surgical_edit_shot',
        mode: args.mode,
        prompt: args.prompt.trim(),
        timestampSec: args.timestampSec,
        durationSec: Number((editEndSec - editStartSec).toFixed(3)),
        outputPath: outPathRes.targetPath,
        createdAtIso,
        provider: 'local_ffmpeg',
        sha256: outSha256
      }
    }
  }

  const existingTakes = Array.isArray(clip.takes) ? clip.takes : []
  const updatedClip = {
    ...clip,
    takes: [...existingTakes, newTake]
  }
  const nextTracks = tracks.map((t, ti) =>
    ti === trackIndex
      ? {
          ...t,
          clips: (Array.isArray(t.clips) ? t.clips : []).map((c, ci) => (ci === clipIndex ? updatedClip : c))
        }
      : t
  )

  let nextProject = syncProjectTracksToTimeline(project, resolvedTimelineId, nextTracks, clip.id)
  const assetId = `asset_edit_${takeId}`
  nextProject = upsertAssetReferenceOnProject(nextProject, {
    id: assetId,
    kind: 'scene',
    name: `${clip.name || clip.id} · ${args.mode}`,
    description: `Surgical Editing Room variant (${args.mode}) at ${args.timestampSec.toFixed(2)}s: ${args.prompt.trim().slice(0, 120)}`,
    canonicalTraitTokens: ['editing-room', args.mode],
    referenceUris: [outPathRes.targetPath],
    contentSha256: outSha256,
    metadata: {
      sourceClipId: clip.id,
      sourceMediaPath: mediaRes.filePath,
      mode: args.mode,
      timestampSec: args.timestampSec,
      outputPath: outPathRes.targetPath,
      generatedBy: 'ovs_surgical_edit_shot'
    }
  })
  nextProject = clampProjectPlayhead(nextProject)

  writeFileAtomicStrict(projRes.filePath, `${JSON.stringify(nextProject, null, 2)}\n`, 'utf8')
  context.syncSessionRevision?.(projRes.filePath, nextProject.revision)

  safeEmitWave5Event(context, {
    projectPath: projRes.filePath,
    projectId: nextProject.id,
    toolName: 'ovs_surgical_edit_shot',
    phase: 'media',
    mediaPath: outPathRes.targetPath,
    mediaKind: 'video',
    summary: `局部改片完成 (${args.mode})：已生成候选版本并保留原片零改动`,
    targetAnchor: `clip:${clip.id}`
  })

  return {
    ok: true,
    projectPath: projRes.filePath,
    timelineId: resolvedTimelineId,
    clipId: clip.id,
    takeId,
    mode: args.mode,
    provider: 'local_ffmpeg',
    costUsd: 0,
    originalMediaPath: mediaRes.filePath,
    outputPath: outPathRes.targetPath,
    outputSha256: outSha256,
    takeCount: updatedClip.takes.length,
    take: newTake,
    assetId,
    revision: nextProject.revision,
    summaryZh: `已完成 ${args.mode} 局部改片 ($0.00)，原片未改动，新版本已加入候选 takes (${updatedClip.takes.length} 个)。`
  }
}

// ---------------------------------------------------------------------------
// Pillar 2: Workflow Registry & Price-First Cost Guardrail (4 Tools)
// ---------------------------------------------------------------------------

export async function listWorkflows(args = {}) {
  const categoryFilter = typeof args?.category === 'string' && args.category.trim() ? args.category.trim() : null
  const workflows = WORKFLOW_REGISTRY.filter((wf) => !categoryFilter || wf.category === categoryFilter).map((wf) => ({
    workflowId: wf.workflowId,
    title: wf.title,
    category: wf.category,
    supportsLocalZeroCost: wf.supportsLocalZeroCost,
    defaultExecutionTier: wf.defaultExecutionTier,
    stages: wf.stages,
    requiredParams: wf.requiredParams
  }))
  return {
    ok: true,
    count: workflows.length,
    workflows,
    summaryZh: `已列出 ${workflows.length} 个一等工作流。`
  }
}

export async function getWorkflowSchema(args) {
  const wf = WORKFLOW_BY_ID.get(args.workflowId)
  if (!wf) {
    return fail(404, 'WORKFLOW_NOT_FOUND', `未找到工作流 "${args.workflowId}"。`)
  }
  return {
    ok: true,
    workflowId: wf.workflowId,
    title: wf.title,
    category: wf.category,
    supportsLocalZeroCost: wf.supportsLocalZeroCost,
    defaultExecutionTier: wf.defaultExecutionTier,
    requiredParams: wf.requiredParams,
    inputSchema: wf.inputSchema,
    stages: wf.stages,
    outputContract: wf.outputContract,
    cost_params: wf.cost_params
  }
}

export async function estimateWorkflowCost(args, context = {}) {
  const wf = WORKFLOW_BY_ID.get(args.workflowId)
  if (!wf) {
    return fail(404, 'WORKFLOW_NOT_FOUND', `未找到工作流 "${args.workflowId}"。`)
  }

  const projCtx = resolveOptionalProjectContext(args, context)
  if (!projCtx.ok) return projCtx

  const projectRoot = projCtx.projectRes
    ? (canonicalizeOrNull(path.dirname(projCtx.projectRes.filePath)) ?? path.dirname(projCtx.projectRes.filePath))
    : '__no_project__'
  const budgetState = computeProjectBudgetState(projCtx.project)
  const executionTier = args.executionTier ?? wf.defaultExecutionTier
  const params = isPlainObjectStrict(args.params) ? args.params : {}
  const breakdown = computeStageCostBreakdown(wf, executionTier, params)

  const withinProjectBudget =
    breakdown.totalEstimatedUsd <= budgetState.remainingProjectUsd &&
    breakdown.totalEstimatedUsd <= budgetState.runCapUsd

  const nowMs = isFiniteNumber(context._testNowMs) ? Number(context._testNowMs) : Date.now()
  const ttlMs = isFiniteNumber(context._testTokenTtlMs) ? Math.max(1, Number(context._testTokenTtlMs)) : DEFAULT_COST_TOKEN_TTL_MS
  const expiresAtMs = nowMs + ttlMs

  const costEstimateToken = signCostEstimateToken(
    {
      v: 1,
      workflowId: wf.workflowId,
      executionTier,
      canonicalProjectRoot: projectRoot,
      canonicalParamsHash: computeParamsHash(params),
      totalEstimatedUsd: breakdown.totalEstimatedUsd,
      issuedAtMs: nowMs,
      expiresAtMs
    },
    context
  )

  return {
    ok: true,
    workflowId: wf.workflowId,
    executionTier,
    totalEstimatedUsd: breakdown.totalEstimatedUsd,
    withinProjectBudget,
    projectBudgetRemainingUsd: budgetState.remainingProjectUsd,
    runCostCapUsd: budgetState.runCapUsd,
    stages: breakdown.stages,
    costEstimateToken,
    issuedAtIso: new Date(nowMs).toISOString(),
    expiresAtIso: new Date(expiresAtMs).toISOString(),
    summaryZh: `工作流 ${wf.workflowId} (${executionTier}) 预估费用 $${breakdown.totalEstimatedUsd.toFixed(2)}，工程剩余预算 $${budgetState.remainingProjectUsd.toFixed(2)}。`
  }
}

export async function runWorkflow(args, context = {}) {
  const wf = WORKFLOW_BY_ID.get(args.workflowId)
  if (!wf) {
    return fail(404, 'WORKFLOW_NOT_FOUND', `未找到工作流 "${args.workflowId}"。`)
  }

  const projCtx = resolveOptionalProjectContext(args, context)
  if (!projCtx.ok) return projCtx
  if (!projCtx.projectRes || !projCtx.project) {
    return fail(404, 'NO_ACTIVE_PROJECT', '执行工作流需要打开或指定有效的 .ovs.json 工程文件 projectPath。')
  }

  const projectRoot = canonicalizeOrNull(path.dirname(projCtx.projectRes.filePath)) ?? path.dirname(projCtx.projectRes.filePath)
  const budgetState = computeProjectBudgetState(projCtx.project)
  const executionTier = args.executionTier ?? 'local_zero_cost'
  const params = isPlainObjectStrict(args.params) ? args.params : {}
  const breakdown = computeStageCostBreakdown(wf, executionTier, params)

  // Mandatory Price-First Gate (Gate 6): cloud_paid OR non-zero estimated USD requires valid HMAC-bound token within budget
  if (executionTier === 'cloud_paid' || breakdown.totalEstimatedUsd > 0) {
    const tokenCheck = verifyCostEstimateToken(
      args.costEstimateToken,
      {
        workflowId: wf.workflowId,
        executionTier,
        canonicalProjectRoot: projectRoot,
        canonicalParamsHash: computeParamsHash(params),
        budgetState
      },
      context
    )
    if (!tokenCheck.ok) return tokenCheck
  }

  safeEmitWave5Event(context, {
    projectPath: projCtx.projectRes.filePath,
    projectId: projCtx.project.id,
    toolName: 'ovs_run_workflow',
    phase: 'progress',
    summary: `开始执行工作流 ${wf.workflowId} (${executionTier})...`,
    targetAnchor: `workflow:${wf.workflowId}`
  })

  if (!wf.supportsLocalZeroCost || executionTier === 'cloud_paid') {
    return fail(
      424,
      'PROVIDER_REQUIRED',
      `工作流 ${wf.workflowId} (${executionTier}) 需要配置真实云端 Provider 凭证，当前离线/本地环境未伪造结果。`,
      {
        workflowId: wf.workflowId,
        executionTier,
        stagesPlanned: wf.stages.map((s) => s.id)
      }
    )
  }

  if (wf.workflowId === 'draw_to_video') {
    let targetClipId = params.clipId !== undefined
      ? (typeof params.clipId === 'string' ? params.clipId.trim() : params.clipId)
      : null
    if (params.clipId === undefined) {
      const lookup = findClipInProject(projCtx.project, args.timelineId ?? params.timelineId, undefined)
      if (!lookup.ok) return lookup.error
      targetClipId = lookup.clip?.id ?? null
      if (!targetClipId) {
        return fail(404, 'CLIP_NOT_FOUND', 'draw_to_video 需要提供有效的 clipId。')
      }
    }
    const resolvedTimelineId = args.timelineId ?? params.timelineId
    const subArgs = {
      projectPath: projCtx.projectRes.filePath,
      ...(resolvedTimelineId !== undefined ? { timelineId: resolvedTimelineId } : {}),
      clipId: targetClipId,
      timestampSec: params.timestampSec !== undefined ? params.timestampSec : 0,
      ...(params.durationSec !== undefined ? { durationSec: params.durationSec } : {}),
      mode: params.mode !== undefined ? params.mode : 'prompt_brush',
      prompt: params.prompt !== undefined ? params.prompt : 'local surgical draw-to-video pass',
      ...(params.maskPath !== undefined ? { maskPath: params.maskPath } : {}),
      ...(params.sketchImagePath !== undefined ? { sketchImagePath: params.sketchImagePath } : {}),
      ...(params.regionBox !== undefined ? { regionBox: params.regionBox } : {}),
      ...(params.lightingPreset !== undefined ? { lightingPreset: params.lightingPreset } : {}),
      ...(params.cameraMotionPreset !== undefined ? { cameraMotionPreset: params.cameraMotionPreset } : {}),
      provider: 'local_ffmpeg'
    }
    const subErr = validateWave5ToolArgs('ovs_surgical_edit_shot', subArgs)
    if (subErr) return subErr
    const editRes = await surgicalEditShot(subArgs, context)
    if (!editRes.ok) return editRes
    return {
      ok: true,
      workflowId: wf.workflowId,
      executionTier: 'local_zero_cost',
      totalActualUsd: 0,
      stagesCompleted: wf.stages.map((s) => s.id),
      result: editRes,
      summaryZh: `工作流 ${wf.workflowId} 已在本地 $0.00 完成：${editRes.summaryZh}`
    }
  }

  if (wf.workflowId === 'multi_aspect_reframe') {
    const resolvedSourceTimelineId = params.sourceTimelineId ?? args.timelineId
    const subArgs = {
      projectPath: projCtx.projectRes.filePath,
      ...(resolvedSourceTimelineId !== undefined ? { sourceTimelineId: resolvedSourceTimelineId } : {}),
      targetAspectRatios: params.targetAspectRatios !== undefined ? params.targetAspectRatios : ['9:16', '1:1'],
      ...(params.resolution !== undefined ? { resolution: params.resolution } : {}),
      ...(params.trackingMode !== undefined ? { trackingMode: params.trackingMode } : {}),
      ...(params.renderReframedMedia !== undefined ? { renderReframedMedia: params.renderReframedMedia } : {})
    }
    const subErr = validateWave5ToolArgs('ovs_reframe_timeline', subArgs)
    if (subErr) return subErr
    const reframeRes = await reframeTimeline(subArgs, context)
    if (!reframeRes.ok) return reframeRes
    return {
      ok: true,
      workflowId: wf.workflowId,
      executionTier: 'local_zero_cost',
      totalActualUsd: 0,
      stagesCompleted: wf.stages.map((s) => s.id),
      result: reframeRes,
      summaryZh: `工作流 ${wf.workflowId} 已在本地 $0.00 完成：${reframeRes.summaryZh}`
    }
  }

  if (wf.workflowId === 'cut_locked_sfx') {
    const resolvedTimelineId = params.timelineId ?? args.timelineId
    const subArgs = {
      projectPath: projCtx.projectRes.filePath,
      ...(resolvedTimelineId !== undefined ? { timelineId: resolvedTimelineId } : {}),
      ...(params.includeTransitions !== undefined ? { includeTransitions: params.includeTransitions } : {}),
      ...(params.includeHardCuts !== undefined ? { includeHardCuts: params.includeHardCuts } : {}),
      ...(params.includeMotionPeaks !== undefined ? { includeMotionPeaks: params.includeMotionPeaks } : {}),
      ...(params.generateBgmBed !== undefined ? { generateBgmBed: params.generateBgmBed } : {}),
      ...(params.duckingDb !== undefined ? { duckingDb: params.duckingDb } : {}),
      ...(params.style !== undefined ? { style: params.style } : {})
    }
    const subErr = validateWave5ToolArgs('ovs_score_timeline_sfx', subArgs)
    if (subErr) return subErr
    const sfxRes = await scoreTimelineSfx(subArgs, context)
    if (!sfxRes.ok) return sfxRes
    return {
      ok: true,
      workflowId: wf.workflowId,
      executionTier: 'local_zero_cost',
      totalActualUsd: 0,
      stagesCompleted: wf.stages.map((s) => s.id),
      result: sfxRes,
      summaryZh: `工作流 ${wf.workflowId} 已在本地 $0.00 完成：${sfxRes.summaryZh}`
    }
  }

  return fail(424, 'PROVIDER_REQUIRED', `工作流 ${wf.workflowId} 需要云端模型凭证。`)
}

// ---------------------------------------------------------------------------
// Pillar 3: Smart Multi-Aspect DaVinci Timeline Reframe (`ovs_reframe_timeline`)
// ---------------------------------------------------------------------------

function resolveAspectDimensions(ratio, resolutionArg) {
  if (isPlainObjectStrict(resolutionArg) && Number.isSafeInteger(resolutionArg.width) && Number.isSafeInteger(resolutionArg.height)) {
    return {
      width: Math.floor(resolutionArg.width / 2) * 2,
      height: Math.floor(resolutionArg.height / 2) * 2
    }
  }
  if (typeof resolutionArg === 'string' && /^\d+x\d+$/i.test(resolutionArg.trim())) {
    const [wStr, hStr] = resolutionArg.trim().toLowerCase().split('x')
    const w = Number(wStr)
    const h = Number(hStr)
    if (Number.isSafeInteger(w) && Number.isSafeInteger(h) && w >= 128 && h >= 128 && w <= 7680 && h <= 7680) {
      return { width: Math.floor(w / 2) * 2, height: Math.floor(h / 2) * 2 }
    }
  }
  return ASPECT_DEFAULT_RESOLUTION[ratio] ?? { width: 1080, height: 1920 }
}

function computeCropWindow(srcW, srcH, targetW, targetH, trackingMode, maskData) {
  const safeSrcW = Math.max(4, Math.floor(srcW / 2) * 2)
  const safeSrcH = Math.max(4, Math.floor(srcH / 2) * 2)
  const targetRatio = targetW / targetH
  const srcRatio = safeSrcW / safeSrcH

  let cropW = safeSrcW
  let cropH = safeSrcH
  if (srcRatio > targetRatio) {
    cropW = Math.max(4, Math.min(safeSrcW, Math.floor((safeSrcH * targetRatio) / 2) * 2))
  } else if (srcRatio < targetRatio) {
    cropH = Math.max(4, Math.min(safeSrcH, Math.floor((safeSrcW / targetRatio) / 2) * 2))
  }

  let subjectCx = safeSrcW / 2
  let subjectCy = safeSrcH / 2
  const bboxFrames = Array.isArray(maskData?.bboxPerFrame) ? maskData.bboxPerFrame : []
  if (bboxFrames.length > 0) {
    let sumX = 0
    let sumY = 0
    let count = 0
    for (const f of bboxFrames) {
      const cx = isFiniteNumber(f?.cx)
        ? f.cx
        : (isFiniteNumber(f?.x0) && isFiniteNumber(f?.x1) ? (f.x0 + f.x1) / 2 : null)
      const cy = isFiniteNumber(f?.cy)
        ? f.cy
        : (isFiniteNumber(f?.y0) && isFiniteNumber(f?.y1) ? (f.y0 + f.y1) / 2 : null)
      if (cx !== null && cy !== null) {
        sumX += cx
        sumY += cy
        count += 1
      }
    }
    if (count > 0) {
      subjectCx = sumX / count
      subjectCy = sumY / count
    }
  }

  const desiredAnchorX = trackingMode === 'rule_of_thirds' ? cropW * 0.42 : cropW * 0.5
  const desiredAnchorY = trackingMode === 'rule_of_thirds' ? cropH * 0.38 : cropH * 0.5
  const maxX = Math.max(0, safeSrcW - cropW)
  const maxY = Math.max(0, safeSrcH - cropH)
  const cropX = Math.max(0, Math.min(maxX, Math.floor((subjectCx - desiredAnchorX) / 2) * 2))
  const cropY = Math.max(0, Math.min(maxY, Math.floor((subjectCy - desiredAnchorY) / 2) * 2))

  // Measure % of tracked frames (or deterministic center) contained with subject inside safe window
  let centeredFrames = 0
  if (bboxFrames.length > 0) {
    for (const f of bboxFrames) {
      const cx = isFiniteNumber(f?.cx)
        ? f.cx
        : (isFiniteNumber(f?.x0) && isFiniteNumber(f?.x1) ? (f.x0 + f.x1) / 2 : subjectCx)
      const cy = isFiniteNumber(f?.cy)
        ? f.cy
        : (isFiniteNumber(f?.y0) && isFiniteNumber(f?.y1) ? (f.y0 + f.y1) / 2 : subjectCy)
      if (cx >= cropX && cx <= cropX + cropW && cy >= cropY && cy <= cropY + cropH) {
        centeredFrames += 1
      }
    }
  }
  const subjectCenterRate = bboxFrames.length > 0
    ? Number((centeredFrames / bboxFrames.length).toFixed(4))
    : 1.0

  return {
    cropX,
    cropY,
    cropW,
    cropH,
    subjectCenterRate
  }
}

function findLinkedMaskJsonForClip(clip, project, roots) {
  const candidates = []
  if (typeof clip?.metadata?.maskJsonPath === 'string' && clip.metadata.maskJsonPath.trim()) {
    candidates.push(clip.metadata.maskJsonPath.trim())
  }
  const clipUri = clip?.mediaRef?.uri
  if (Array.isArray(project?.assetReferences) && typeof clipUri === 'string') {
    for (const ref of project.assetReferences) {
      if (ref?.metadata?.sourceMediaPath === clipUri && typeof ref?.metadata?.maskJsonPath === 'string') {
        candidates.push(ref.metadata.maskJsonPath)
      }
    }
  }
  for (const cand of candidates) {
    const res = resolveAuthorizedExistingFile(cand, roots, 'maskJsonPath')
    if (res.ok) {
      try {
        return readJsonStrictNoFollow(res.filePath)
      } catch {
        // Ignore unreadable mask json and fall back cleanly
      }
    }
  }
  return null
}

export async function reframeTimeline(args, context = {}) {
  const projRes = resolveProjectFileForTool(args, context)
  if (!projRes.ok) return projRes

  let project
  try {
    project = readJsonStrictNoFollow(projRes.filePath)
  } catch (err) {
    return fail(err?.statusCode || 400, 'INVALID_PROJECT', err?.message || '工程文件读取失败。')
  }

  const projectRoot = path.dirname(projRes.filePath)
  const roots = resolveAuthorizedContextRoots(args, context)
  const targetAspectRatios = Array.isArray(args.targetAspectRatios) && args.targetAspectRatios.length > 0
    ? [...new Set(args.targetAspectRatios)]
    : ['9:16', '1:1']
  const trackingMode = args.trackingMode ?? 'subject_center'
  const renderReframedMedia = Boolean(args.renderReframedMedia)

  const srcLookup = resolveTargetTimeline(project, args.sourceTimelineId)
  if (!srcLookup.ok) return srcLookup.error
  const sourceTimeline = srcLookup.timeline
  const sourceSettings = sourceTimeline.settings || project.settings || { width: 1920, height: 1080, fps: 24, sampleRate: 48000, colorSpace: 'rec709' }
  const srcW = Number(sourceSettings.width) || 1920
  const srcH = Number(sourceSettings.height) || 1080
  const srcFps = Number(sourceSettings.fps) || 24

  let ffmpeg = null
  if (renderReframedMedia) {
    ffmpeg = findTrustedExecutable('ffmpeg', roots)
    if (!ffmpeg) {
      return fail(503, 'FFMPEG_UNAVAILABLE', '渲染重构视频需要可信的本机 ffmpeg 可执行文件。')
    }
  }

  const baseTimelines = Array.isArray(project.timelines) && project.timelines.length > 0
    ? project.timelines.map((tl) => structuredClone(tl))
    : [structuredClone(sourceTimeline)]

  const createdTimelines = []
  const renderedFiles = []
  let nextProject = { ...project }

  const reframesDir = path.join(projectRoot, 'assets', 'reframes')
  const nowIso = new Date().toISOString()

  for (const ratio of targetAspectRatios) {
    const dims = resolveAspectDimensions(ratio, args.resolution)
    const ratioSlug = ratio.replace(/[^0-9a-zA-Z]+/g, 'x')
    const siblingId = `tl_reframe_${srcLookup.targetTimelineId}_${ratioSlug}`
    const siblingName = `${sourceTimeline.name} · ${ratio}`

    const newTracks = []
    let rateSum = 0
    let rateCount = 0
    const isVertical = dims.height > dims.width
    const hudSafeZones = {
      platformSafeProfile: isVertical ? 'tiktok_reels_9_16' : 'social_square_landscape',
      safeTopPct: isVertical ? 0.12 : 0.06,
      safeBottomPct: isVertical ? 0.20 : 0.10,
      safeRightPct: isVertical ? 0.15 : 0.06
    }

    for (const track of sourceTimeline.tracks ?? []) {
      const clonedClips = []
      for (const clip of track.clips ?? []) {
        const clonedClip = structuredClone(clip)
        clonedClip.id = `${siblingId}_${clip.id}`

        if (track.kind === 'subtitle' || (Array.isArray(clonedClip.subtitleCues) && clonedClip.subtitleCues.length > 0)) {
          clonedClip.subtitleCues = (clonedClip.subtitleCues ?? []).map((cue) => ({
            ...cue,
            id: `${siblingId}_${cue.id}`,
            style: {
              position: cue.style?.position ?? 'bottom',
              color: cue.style?.color ?? '#FFFFFF',
              fontSize: Math.max(18, Math.round((cue.style?.fontSize ?? 24) * (dims.width / Math.max(1, srcW))))
            }
          }))
          clonedClip.metadata = {
            ...(clonedClip.metadata ?? {}),
            reframedAspectRatio: ratio,
            hudSafeZones
          }
        }

        if (track.kind === 'video') {
          let clipSrcW = srcW
          let clipSrcH = srcH
          let mediaFilePath = null
          if (isNonEmptyString(clip.mediaRef?.uri) && !/^ovs:\/\//i.test(clip.mediaRef.uri)) {
            const mediaRes = resolveAuthorizedExistingFile(clip.mediaRef.uri, roots, 'clip.mediaRef.uri')
            if (mediaRes.ok) {
              mediaFilePath = mediaRes.filePath
              const probed = await probeMediaStreams(mediaFilePath, roots)
              if (probed.ok && probed.hasVideo && probed.width > 0 && probed.height > 0) {
                clipSrcW = probed.width
                clipSrcH = probed.height
              }
            }
          }
          const maskData = findLinkedMaskJsonForClip(clip, project, roots)
          const cropWin = computeCropWindow(clipSrcW, clipSrcH, dims.width, dims.height, trackingMode, maskData)
          rateSum += cropWin.subjectCenterRate
          rateCount += 1

          clonedClip.metadata = {
            ...(clonedClip.metadata ?? {}),
            reframedFromTimelineId: srcLookup.targetTimelineId,
            reframedAspectRatio: ratio,
            trackingMode,
            cropWindow: {
              x: cropWin.cropX,
              y: cropWin.cropY,
              width: cropWin.cropW,
              height: cropWin.cropH
            },
            subjectCenterRate: cropWin.subjectCenterRate,
            hudSafeZones
          }

          if (renderReframedMedia && mediaFilePath && ffmpeg) {
            const outFile = `reframe-${clip.id.replace(/[^a-zA-Z0-9_-]/g, '_')}-${ratioSlug}-${randomUUID().slice(0, 6)}.mp4`
            const outRes = resolveAuthorizedOutputPath(path.join(reframesDir, outFile), roots, 'reframeOutputPath')
            if (!outRes.ok) return outRes
            fs.mkdirSync(path.dirname(outRes.targetPath), { recursive: true })
            const probed = await probeMediaStreams(mediaFilePath, roots)
            const filter = `[0:v]crop=${cropWin.cropW}:${cropWin.cropH}:${cropWin.cropX}:${cropWin.cropY},scale=${dims.width}:${dims.height}:flags=lanczos,setsar=1[vout]`
            const ffArgs = [
              '-y',
              '-v',
              'error',
              '-i',
              mediaFilePath,
              '-filter_complex',
              filter,
              '-map',
              '[vout]',
              ...(probed.ok && probed.hasAudio ? ['-map', '0:a:0', '-c:a', 'aac', '-b:a', '128k'] : ['-an']),
              '-c:v',
              'libx264',
              '-pix_fmt',
              'yuv420p',
              '-movflags',
              '+faststart',
              outRes.targetPath
            ]
            try {
              await execFileAsync(ffmpeg.binary, ffArgs, buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 60_000))
            } catch (err) {
              return fail(500, 'REFRAME_RENDER_FAILED', `多画幅视频渲染失败 (${ratio})：${err?.stderr || err?.message}`)
            }
            const outProbe = await probeMediaStreams(outRes.targetPath, roots)
            if (!outProbe.ok || !outProbe.hasVideo) {
              return fail(500, 'REFRAME_RENDER_INVALID', `多画幅输出文件不可解码 (${ratio})。`)
            }
            const outBytes = readFileNoFollowStrict(outRes.targetPath, 512 * 1024 * 1024)
            const sha256 = createHash('sha256').update(outBytes).digest('hex')
            clonedClip.mediaRef = {
              ...clonedClip.mediaRef,
              uri: outRes.targetPath,
              kind: 'video',
              mimeType: 'video/mp4'
            }
            renderedFiles.push({ aspectRatio: ratio, clipId: clonedClip.id, filePath: outRes.targetPath, sha256 })
            nextProject = upsertAssetReferenceOnProject(nextProject, {
              id: `asset_reframe_${ratioSlug}_${clip.id}`,
              kind: 'scene',
              name: `${clip.name || clip.id} (${ratio})`,
              description: `Reframed ${ratio} (${dims.width}x${dims.height}, ${trackingMode})`,
              canonicalTraitTokens: ['reframe', ratio, trackingMode],
              referenceUris: [outRes.targetPath],
              contentSha256: sha256,
              metadata: {
                aspectRatio: ratio,
                width: dims.width,
                height: dims.height,
                sourceTimelineId: srcLookup.targetTimelineId,
                generatedBy: 'ovs_reframe_timeline'
              }
            })
          }
        }
        clonedClips.push(clonedClip)
      }

      newTracks.push({
        ...structuredClone(track),
        id: `${siblingId}_${track.id}`,
        clips: clonedClips
      })
    }

    const avgSubjectCenterRate = rateCount > 0 ? Number((rateSum / rateCount).toFixed(4)) : 1.0
    const siblingTimeline = {
      id: siblingId,
      name: siblingName,
      settings: {
        width: dims.width,
        height: dims.height,
        fps: srcFps,
        sampleRate: Number(sourceSettings.sampleRate) || 48000,
        colorSpace: sourceSettings.colorSpace || 'rec709'
      },
      tracks: newTracks,
      playhead: structuredClone(sourceTimeline.playhead || { value: 0, rate: srcFps }),
      selectedClipId: sourceTimeline.selectedClipId ? `${siblingId}_${sourceTimeline.selectedClipId}` : null,
      createdAt: nowIso,
      updatedAt: nowIso,
      metadata: {
        generatedBy: 'ovs_reframe_timeline',
        sourceTimelineId: srcLookup.targetTimelineId,
        aspectRatio: ratio,
        trackingMode,
        subjectCenterRate: avgSubjectCenterRate,
        hudSafeZones
      }
    }

    const existingIdx = baseTimelines.findIndex((t) => t.id === siblingId)
    if (existingIdx >= 0) {
      baseTimelines[existingIdx] = siblingTimeline
    } else {
      baseTimelines.push(siblingTimeline)
    }

    createdTimelines.push({
      timelineId: siblingId,
      name: siblingName,
      aspectRatio: ratio,
      width: dims.width,
      height: dims.height,
      trackingMode,
      subjectCenterRate: avgSubjectCenterRate
    })
  }

  const nextRevision = (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1
  nextProject = {
    ...nextProject,
    revision: nextRevision,
    updatedAt: nowIso,
    activeTimelineId: srcLookup.activeTimelineId,
    timelines: baseTimelines
  }

  writeFileAtomicStrict(projRes.filePath, `${JSON.stringify(nextProject, null, 2)}\n`, 'utf8')
  context.syncSessionRevision?.(projRes.filePath, nextProject.revision)

  safeEmitWave5Event(context, {
    projectPath: projRes.filePath,
    projectId: nextProject.id,
    toolName: 'ovs_reframe_timeline',
    phase: 'complete',
    summary: `已从 ${srcLookup.targetTimelineId} 生成 ${createdTimelines.length} 个多画幅时间轴 (${targetAspectRatios.join(', ')})`,
    targetAnchor: 'zone:timeline_tabs'
  })

  return {
    ok: true,
    projectPath: projRes.filePath,
    sourceTimelineId: srcLookup.targetTimelineId,
    activeTimelineId: srcLookup.activeTimelineId,
    sourceTimelineUntouched: true,
    trackingMode,
    createdTimelines,
    renderedFiles,
    revision: nextProject.revision,
    summaryZh: `已无损创建 ${createdTimelines.length} 个多画幅时间轴（${targetAspectRatios.join(' / ')}），源时间轴 100% 未修改。`
  }
}

// ---------------------------------------------------------------------------
// Pillar 4: Frame-Accurate Cut-Locked Foley/SFX & Auto-Ducked BGM (`ovs_score_timeline_sfx`)
// ---------------------------------------------------------------------------

function buildFoleyLavfiSource(cueKind, style, durationSec) {
  const dur = Math.max(0.18, Math.min(2.5, durationSec))
  if (cueKind === 'sub_impact') {
    const baseHz = style === 'commercial_punch' ? 82 : style === 'tech_precision' ? 68 : 54
    return `aevalsrc='0.75*sin(2*PI*(${baseHz}*exp(-4.5*t))*t)*exp(-5.0*t)':s=48000:c=stereo:d=${dur.toFixed(3)}`
  }
  if (cueKind === 'optical_click') {
    const freq = style === 'tech_precision' ? 1280 : style === 'commercial_punch' ? 960 : 820
    return `aevalsrc='0.65*sin(2*PI*${freq}*t)*exp(-22*t)+0.25*sin(2*PI*240*t)*exp(-14*t)':s=48000:c=stereo:d=${dur.toFixed(3)}`
  }
  if (cueKind === 'riser') {
    const startHz = style === 'tech_precision' ? 220 : 140
    const endHz = style === 'commercial_punch' ? 880 : 620
    return `aevalsrc='0.48*sin(2*PI*(${startHz}+(${endHz}-${startHz})*t/${dur.toFixed(3)})*t)*min(1,t/${dur.toFixed(3)})*exp(-0.8*t)':s=48000:c=stereo:d=${dur.toFixed(3)}`
  }
  // whoosh (transition)
  const cutoff = style === 'tech_precision' ? 1600 : style === 'commercial_punch' ? 1200 : 900
  return `anoisesrc=color=pink:amplitude=0.55:r=48000:d=${dur.toFixed(3)},bandpass=f=${cutoff}:width_type=h:w=${Math.round(cutoff * 0.9)},afade=t=in:st=0:d=${(dur * 0.35).toFixed(3)},afade=t=out:st=${(dur * 0.5).toFixed(3)}:d=${(dur * 0.5).toFixed(3)}`
}

function mergeIntervals(intervals) {
  if (intervals.length === 0) return []
  const sorted = [...intervals].sort((a, b) => a.startSec - b.startSec)
  const merged = [{ ...sorted[0] }]
  for (let i = 1; i < sorted.length; i += 1) {
    const prev = merged[merged.length - 1]
    const cur = sorted[i]
    if (cur.startSec <= prev.endSec + 0.05) {
      prev.endSec = Math.max(prev.endSec, cur.endSec)
    } else {
      merged.push({ ...cur })
    }
  }
  return merged
}

export async function scoreTimelineSfx(args = {}, context = {}) {
  const projRes = resolveProjectFileForTool(args, context)
  if (!projRes.ok) return projRes

  let project
  try {
    project = readJsonStrictNoFollow(projRes.filePath)
  } catch (err) {
    return fail(err?.statusCode || 400, 'INVALID_PROJECT', err?.message || '工程文件读取失败。')
  }

  const projectRoot = path.dirname(projRes.filePath)
  const roots = resolveAuthorizedContextRoots(args, context)
  const ffmpeg = findTrustedExecutable('ffmpeg', roots)
  if (!ffmpeg) {
    return fail(503, 'FFMPEG_UNAVAILABLE', '合成帧对齐音效需要可信的本机 ffmpeg 可执行文件。')
  }

  const tlLookup = resolveTargetTimeline(project, args.timelineId)
  if (!tlLookup.ok) return tlLookup.error
  const targetTl = tlLookup.timeline
  const tracks = Array.isArray(targetTl.tracks) ? targetTl.tracks : []
  const fps = Math.max(1, Number(targetTl.settings?.fps ?? project.settings?.fps ?? 24))

  const includeTransitions = args.includeTransitions !== false
  const includeHardCuts = args.includeHardCuts !== false
  const includeMotionPeaks = args.includeMotionPeaks !== false
  const generateBgmBed = Boolean(args.generateBgmBed)
  const duckingDb = isFiniteNumber(args.duckingDb) ? Number(args.duckingDb) : -8
  const style = args.style ?? 'cinematic_obsidian'

  const rawEvents = []
  let timelineEndSec = 0

  for (const track of tracks) {
    if (track?.kind !== 'video') continue
    const clips = [...(track.clips ?? [])].sort(
      (a, b) => rationalToSeconds(a?.timelineStart, fps) - rationalToSeconds(b?.timelineStart, fps)
    )
    for (let i = 0; i < clips.length; i += 1) {
      const clip = clips[i]
      const startSec = Math.max(0, rationalToSeconds(clip.timelineStart, fps))
      const durSec = Math.max(0, rationalToSeconds(clip.sourceRange?.duration, fps))
      const endSec = startSec + durSec
      if (endSec > timelineEndSec) timelineEndSec = endSec

      if (includeTransitions && clip.transitionIn) {
        rawEvents.push({ eventType: 'transition', cueKind: 'whoosh', timestampSec: startSec, priority: 3, sourceClipId: clip.id })
      }
      if (includeTransitions && clip.transitionOut) {
        rawEvents.push({ eventType: 'transition', cueKind: 'whoosh', timestampSec: Math.max(0, endSec - 0.12), priority: 3, sourceClipId: clip.id })
      }
      if (includeHardCuts && i > 0) {
        rawEvents.push({ eventType: 'hard_cut', cueKind: 'sub_impact', timestampSec: startSec, priority: 2, sourceClipId: clip.id })
      }
      if (includeMotionPeaks) {
        const hasMotion = Boolean(
          clip.motion3D ||
          clip.mathExplainer ||
          clip.metadata?.commercialMotion ||
          clip.metadata?.programmaticMotion ||
          /^ovs:\/\/motion\//i.test(clip.mediaRef?.uri || '')
        )
        if (hasMotion) {
          rawEvents.push({ eventType: 'motion_peak', cueKind: 'optical_click', timestampSec: startSec, priority: 1, sourceClipId: clip.id })
        }
        if (Array.isArray(clip.beatMarkers)) {
          for (const bm of clip.beatMarkers) {
            if (bm?.isDownbeat) {
              rawEvents.push({
                eventType: 'motion_peak',
                cueKind: 'optical_click',
                timestampSec: startSec + Math.max(0, rationalToSeconds(bm.time, fps)),
                priority: 1,
                sourceClipId: clip.id
              })
            }
          }
        }
      }
    }
  }

  // Sort by priority desc then timestamp asc, deduplicating within 1 frame (1 / fps)
  const frameStepSec = 1 / fps
  rawEvents.sort((a, b) => (b.priority - a.priority) || (a.timestampSec - b.timestampSec))
  const dedupedEvents = []
  for (const ev of rawEvents) {
    const tooClose = dedupedEvents.some((kept) => Math.abs(kept.timestampSec - ev.timestampSec) < frameStepSec)
    if (!tooClose) {
      dedupedEvents.push(ev)
    }
  }
  dedupedEvents.sort((a, b) => a.timestampSec - b.timestampSec)

  // Compute VO / dialogue intervals for auto-ducking keyframes
  const voIntervals = []
  for (const track of tracks) {
    const isSfxOrBgm = track?.id === 'track_a_sfx' || track?.id === 'track_a_bgm' || track?.name === 'A_SFX' || track?.name === 'A_BGM'
    if (isSfxOrBgm) continue
    if (track?.kind === 'audio' || track?.kind === 'subtitle') {
      for (const clip of track.clips ?? []) {
        const cStart = Math.max(0, rationalToSeconds(clip.timelineStart, fps))
        const cDur = Math.max(0, rationalToSeconds(clip.sourceRange?.duration, fps))
        if (track.kind === 'subtitle' && Array.isArray(clip.subtitleCues) && clip.subtitleCues.length > 0) {
          for (const cue of clip.subtitleCues) {
            const s = cStart + Math.max(0, rationalToSeconds(cue.range?.startTime, fps))
            const d = Math.max(0, rationalToSeconds(cue.range?.duration, fps))
            if (d > 0) voIntervals.push({ startSec: s, endSec: s + d })
          }
        } else if (cDur > 0 && !/bgm|music/i.test(`${track.name || ''} ${clip.name || ''}`)) {
          voIntervals.push({ startSec: cStart, endSec: cStart + cDur })
        }
      }
    }
  }
  const mergedVo = mergeIntervals(voIntervals)
  const duckingKeyframes = mergedVo.map((iv) => ({
    startSec: Number(iv.startSec.toFixed(4)),
    endSec: Number(iv.endSec.toFixed(4)),
    gainDb: duckingDb,
    attackMs: 80,
    releaseMs: 250
  }))

  const sfxDir = path.join(projectRoot, 'assets', 'sfx')

  // Synthesize one non-silent procedural .wav per needed cueKind (reused across cues of same kind for speed & cleanliness)
  const synthByKind = new Map()
  const mountedSfxClips = []
  let nextProject = { ...project }

  const uniqueKinds = [...new Set(dedupedEvents.map((e) => e.cueKind))]
  for (const cueKind of uniqueKinds) {
    const cueDur = cueKind === 'optical_click' ? 0.25 : cueKind === 'sub_impact' ? 0.45 : 0.6
    const fname = `foley-${style}-${cueKind}-${randomUUID().slice(0, 6)}.wav`
    const outRes = resolveAuthorizedOutputPath(path.join(sfxDir, fname), roots, 'sfxOutputPath')
    if (!outRes.ok) return outRes
    fs.mkdirSync(path.dirname(outRes.targetPath), { recursive: true })
    const lavfi = buildFoleyLavfiSource(cueKind, style, cueDur)
    try {
      await execFileAsync(
        ffmpeg.binary,
        ['-y', '-v', 'error', '-f', 'lavfi', '-i', lavfi, '-c:a', 'pcm_s16le', '-ar', '48000', '-ac', '2', outRes.targetPath],
        buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 20_000)
      )
    } catch (err) {
      return fail(500, 'SFX_SYNTH_FAILED', `Procedural SFX 合成失败 (${cueKind})：${err?.stderr || err?.message}`)
    }
    const wavBytes = readFileNoFollowStrict(outRes.targetPath, 64 * 1024 * 1024)
    const sha256 = createHash('sha256').update(wavBytes).digest('hex')
    synthByKind.set(cueKind, { filePath: outRes.targetPath, durationSec: cueDur, sha256 })
    nextProject = upsertAssetReferenceOnProject(nextProject, {
      id: `asset_sfx_${style}_${cueKind}`,
      kind: 'audio',
      name: `Foley ${style} · ${cueKind}`,
      description: `Cut-locked procedural ${cueKind} SFX (${style})`,
      canonicalTraitTokens: ['sfx', style, cueKind],
      referenceUris: [outRes.targetPath],
      contentSha256: sha256,
      metadata: { generatedBy: 'ovs_score_timeline_sfx', style, cueKind }
    })
  }

  let maxOnsetErrorSec = 0
  for (let i = 0; i < dedupedEvents.length; i += 1) {
    const ev = dedupedEvents[i]
    const synth = synthByKind.get(ev.cueKind)
    if (!synth) continue
    const quantizedFrame = Math.max(0, Math.round(ev.timestampSec * fps))
    const quantizedStartSec = quantizedFrame / fps
    const onsetErr = Math.abs(quantizedStartSec - ev.timestampSec)
    if (onsetErr > maxOnsetErrorSec) maxOnsetErrorSec = onsetErr

    mountedSfxClips.push({
      id: `clip_sfx_${tlLookup.targetTimelineId}_${i + 1}`,
      name: `${ev.cueKind} (${ev.eventType})`,
      timelineStart: { value: quantizedFrame, rate: fps },
      sourceRange: {
        startTime: { value: 0, rate: fps },
        duration: { value: Math.max(1, Math.round(synth.durationSec * fps)), rate: fps }
      },
      mediaRef: {
        uri: synth.filePath,
        kind: 'audio',
        mimeType: 'audio/wav',
        availableRange: {
          startTime: { value: 0, rate: fps },
          duration: { value: Math.max(1, Math.round(synth.durationSec * fps)), rate: fps }
        }
      },
      takes: [],
      markers: [],
      subtitleCues: [],
      beatMarkers: [],
      enabled: true,
      metadata: {
        generatedBy: 'ovs_score_timeline_sfx',
        style,
        eventType: ev.eventType,
        cueKind: ev.cueKind,
        sourceClipId: ev.sourceClipId,
        targetTimestampSec: ev.timestampSec,
        mountedStartSec: quantizedStartSec,
        onsetErrorSec: Number(onsetErr.toFixed(6)),
        duckingKeyframes
      }
    })
  }

  let bgmTrackClip = null
  if (generateBgmBed) {
    const bgmDur = Math.max(1.5, Math.min(120, timelineEndSec > 0 ? timelineEndSec : 3.0))
    const bgmName = `bgm-${style}-${randomUUID().slice(0, 6)}.wav`
    const bgmOutRes = resolveAuthorizedOutputPath(path.join(sfxDir, bgmName), roots, 'bgmOutputPath')
    if (!bgmOutRes.ok) return bgmOutRes
    fs.mkdirSync(path.dirname(bgmOutRes.targetPath), { recursive: true })
    const chordFreq = style === 'tech_precision' ? 110 : style === 'commercial_punch' ? 130.81 : 98
    const bgmLavfi = `aevalsrc='0.18*sin(2*PI*${chordFreq}*t)+0.12*sin(2*PI*${(chordFreq * 1.5).toFixed(2)}*t)+0.08*sin(2*PI*${(chordFreq * 2).toFixed(2)}*t)':s=48000:c=stereo:d=${bgmDur.toFixed(3)}`
    try {
      await execFileAsync(
        ffmpeg.binary,
        ['-y', '-v', 'error', '-f', 'lavfi', '-i', bgmLavfi, '-c:a', 'pcm_s16le', '-ar', '48000', '-ac', '2', bgmOutRes.targetPath],
        buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 30_000)
      )
    } catch (err) {
      return fail(500, 'BGM_SYNTH_FAILED', `Procedural BGM 合成失败：${err?.stderr || err?.message}`)
    }
    const bgmBytes = readFileNoFollowStrict(bgmOutRes.targetPath, 128 * 1024 * 1024)
    const bgmSha = createHash('sha256').update(bgmBytes).digest('hex')
    nextProject = upsertAssetReferenceOnProject(nextProject, {
      id: `asset_bgm_${style}`,
      kind: 'audio',
      name: `BGM Bed · ${style}`,
      description: `Auto-ducked BGM bed (${duckingDb} dB under VO)`,
      canonicalTraitTokens: ['bgm', style],
      referenceUris: [bgmOutRes.targetPath],
      contentSha256: bgmSha,
      metadata: { generatedBy: 'ovs_score_timeline_sfx', style, duckingDb }
    })
    bgmTrackClip = {
      id: `clip_bgm_${tlLookup.targetTimelineId}_1`,
      name: `BGM Bed (${style})`,
      timelineStart: { value: 0, rate: fps },
      sourceRange: {
        startTime: { value: 0, rate: fps },
        duration: { value: Math.max(1, Math.round(bgmDur * fps)), rate: fps }
      },
      mediaRef: {
        uri: bgmOutRes.targetPath,
        kind: 'audio',
        mimeType: 'audio/wav',
        availableRange: {
          startTime: { value: 0, rate: fps },
          duration: { value: Math.max(1, Math.round(bgmDur * fps)), rate: fps }
        }
      },
      takes: [],
      markers: [],
      subtitleCues: [],
      beatMarkers: [],
      enabled: true,
      metadata: {
        generatedBy: 'ovs_score_timeline_sfx',
        style,
        duckingDb,
        duckingKeyframes
      }
    }
  }

  // Upsert A_SFX (and A_BGM if generated) on target timeline only (#1217 isolation)
  const sfxTrackId = 'track_a_sfx'
  const bgmTrackId = 'track_a_bgm'
  let nextTracks = tracks.map((t) => ({ ...t }))
  const sfxIdx = nextTracks.findIndex((t) => t.id === sfxTrackId || t.name === 'A_SFX')
  const newSfxTrack = {
    id: sfxTrackId,
    name: 'A_SFX',
    kind: 'audio',
    clips: mountedSfxClips,
    markers: [],
    muted: false,
    solo: false,
    locked: false,
    volumeDb: -3,
    metadata: { generatedBy: 'ovs_score_timeline_sfx', style, duckingDb, duckingKeyframes }
  }
  if (sfxIdx >= 0) nextTracks[sfxIdx] = newSfxTrack
  else nextTracks.push(newSfxTrack)

  if (bgmTrackClip) {
    const bgmIdx = nextTracks.findIndex((t) => t.id === bgmTrackId || t.name === 'A_BGM')
    const newBgmTrack = {
      id: bgmTrackId,
      name: 'A_BGM',
      kind: 'audio',
      clips: [bgmTrackClip],
      markers: [],
      muted: false,
      solo: false,
      locked: false,
      volumeDb: -10,
      metadata: { generatedBy: 'ovs_score_timeline_sfx', style, duckingDb, duckingKeyframes }
    }
    if (bgmIdx >= 0) nextTracks[bgmIdx] = newBgmTrack
    else nextTracks.push(newBgmTrack)
  }

  nextProject = syncProjectTracksToTimeline(nextProject, tlLookup.targetTimelineId, nextTracks)
  if (tlLookup.targetTimelineId === tlLookup.activeTimelineId && nextProject.audioMixSpec) {
    nextProject = {
      ...nextProject,
      audioMixSpec: {
        ...nextProject.audioMixSpec,
        ducking: {
          ...(nextProject.audioMixSpec.ducking ?? {}),
          enabled: true,
          attenuationDb: duckingDb,
          bgmTrackIds: bgmTrackClip ? [bgmTrackId] : (nextProject.audioMixSpec.ducking?.bgmTrackIds ?? [])
        }
      }
    }
  }

  writeFileAtomicStrict(projRes.filePath, `${JSON.stringify(nextProject, null, 2)}\n`, 'utf8')
  context.syncSessionRevision?.(projRes.filePath, nextProject.revision)

  safeEmitWave5Event(context, {
    projectPath: projRes.filePath,
    projectId: nextProject.id,
    toolName: 'ovs_score_timeline_sfx',
    phase: 'complete',
    summary: `已完成 ${mountedSfxClips.length} 条帧对齐音效配效 (${style}, 最大误差 ${maxOnsetErrorSec.toFixed(4)}s)`,
    targetAnchor: 'track:A_SFX'
  })

  return {
    ok: true,
    projectPath: projRes.filePath,
    timelineId: tlLookup.targetTimelineId,
    sfxTrackId,
    ...(bgmTrackClip ? { bgmTrackId, bgmFilePath: bgmTrackClip.mediaRef.uri } : {}),
    style,
    duckingDb,
    duckingKeyframes,
    cuesMounted: mountedSfxClips.length,
    maxOnsetErrorSec: Number(maxOnsetErrorSec.toFixed(6)),
    maxAllowedErrorSec: Number(frameStepSec.toFixed(6)),
    clips: mountedSfxClips.map((c) => ({
      id: c.id,
      cueKind: c.metadata.cueKind,
      eventType: c.metadata.eventType,
      mountedStartSec: c.metadata.mountedStartSec,
      onsetErrorSec: c.metadata.onsetErrorSec,
      filePath: c.mediaRef.uri
    })),
    revision: nextProject.revision,
    summaryZh: `已挂载 ${mountedSfxClips.length} 条帧对齐音效到 A_SFX（最大误差 ${maxOnsetErrorSec.toFixed(4)}s <= 1/${fps}s），闪避 ${duckingDb} dB。`
  }
}

// ---------------------------------------------------------------------------
// Tool Schemas, Validation & Dispatch (`50 -> 57` live MCP tools)
// ---------------------------------------------------------------------------

export const WAVE5_TOOLS = [
  {
    name: 'ovs_surgical_edit_shot',
    description:
      'Non-destructively apply a surgical edit (prompt_brush, relight, camera_move, change_angle, clean_plate_bg, swap_subject) to a timeline clip ($0.00 local_ffmpeg default; cloud_provider fails closed 402 without costEstimateToken), appending to clip.takes[] while keeping original master media 0 B modified.',
    inputSchema: {
      type: 'object',
      required: ['clipId', 'timestampSec', 'mode', 'prompt'],
      properties: {
        ...COMMON_WAVE5_PROPS,
        projectPath: { type: ['string', 'null'] },
        timelineId: { type: 'string' },
        clipId: { type: 'string' },
        timestampSec: { type: 'number', minimum: 0 },
        durationSec: { type: 'number', minimum: 0.05 },
        mode: { type: 'string', enum: SURGICAL_EDIT_MODES },
        prompt: { type: 'string' },
        maskPath: { type: 'string' },
        sketchImagePath: { type: 'string' },
        regionBox: {
          type: 'object',
          required: ['x0', 'y0', 'x1', 'y1'],
          properties: {
            x0: { type: 'number', minimum: 0 },
            y0: { type: 'number', minimum: 0 },
            x1: { type: 'number', minimum: 0 },
            y1: { type: 'number', minimum: 0 }
          }
        },
        provider: { type: 'string', enum: SURGICAL_PROVIDERS },
        costEstimateToken: { type: 'string' },
        lightingPreset: { type: 'string' },
        cameraMotionPreset: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_list_workflows',
    description:
      'List all 6 first-class Studio workflows separate from raw models (draw_to_video, multi_aspect_reframe, cut_locked_sfx, url_to_ad_pack, multi_image_to_rigged_3d, script_to_episode) with local $0.00 support and stage metadata.',
    inputSchema: {
      type: 'object',
      properties: {
        ...COMMON_WAVE5_PROPS,
        projectPath: { type: ['string', 'null'] },
        category: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_get_workflow_schema',
    description:
      'Return the strict parameter schema, stage DAG, output contract, and cost_params for a first-class workflowId (404 WORKFLOW_NOT_FOUND if unknown).',
    inputSchema: {
      type: 'object',
      required: ['workflowId'],
      properties: {
        ...COMMON_WAVE5_PROPS,
        workflowId: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_estimate_workflow_cost',
    description:
      'Compute a stage-by-stage USD cost estimate and mint an HMAC-SHA256 bound costEstimateToken (TTL 15 min, CSPRNG key) before running any paid workflow.',
    inputSchema: {
      type: 'object',
      required: ['workflowId', 'params'],
      properties: {
        ...COMMON_WAVE5_PROPS,
        projectPath: { type: ['string', 'null'] },
        workflowId: { type: 'string' },
        executionTier: { type: 'string', enum: EXECUTION_TIERS },
        params: { type: 'object' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_run_workflow',
    description:
      'Execute a first-class workflow. Enforces mandatory Price-First Gate (402 COST_ESTIMATE_REQUIRED / BUDGET_EXCEEDED) for cloud_paid or >$0 runs, runs supported $0.00 local workflows end-to-end, and returns honest PROVIDER_REQUIRED when cloud credentials are absent.',
    inputSchema: {
      type: 'object',
      required: ['workflowId', 'params'],
      properties: {
        ...COMMON_WAVE5_PROPS,
        projectPath: { type: ['string', 'null'] },
        timelineId: { type: 'string' },
        workflowId: { type: 'string' },
        executionTier: { type: 'string', enum: EXECUTION_TIERS },
        params: { type: 'object' },
        costEstimateToken: { type: 'string' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_reframe_timeline',
    description:
      'Non-destructively derive multi-aspect DaVinci sibling timelines (9:16, 1:1, 4:5, 16:9, 21:9) with subject-tracked crop windows and safe subtitle/HUD reflow, leaving sourceTimeline 100% untouched.',
    inputSchema: {
      type: 'object',
      properties: {
        ...COMMON_WAVE5_PROPS,
        projectPath: { type: ['string', 'null'] },
        sourceTimelineId: { type: 'string' },
        targetAspectRatios: { type: 'array', items: { type: 'string', enum: ASPECT_RATIOS } },
        resolution: { type: ['object', 'string'] },
        trackingMode: { type: 'string', enum: TRACKING_MODES },
        renderReframedMedia: { type: 'boolean' }
      },
      additionalProperties: false
    }
  },
  {
    name: 'ovs_score_timeline_sfx',
    description:
      'Scan timeline cuts, transitions, and motion peaks to synthesize non-silent procedural foley/SFX (.wav) on A_SFX with <= 1 frame onset error and auto-ducked BGM bed under active VO.',
    inputSchema: {
      type: 'object',
      properties: {
        ...COMMON_WAVE5_PROPS,
        projectPath: { type: ['string', 'null'] },
        timelineId: { type: 'string' },
        includeTransitions: { type: 'boolean' },
        includeHardCuts: { type: 'boolean' },
        includeMotionPeaks: { type: 'boolean' },
        generateBgmBed: { type: 'boolean' },
        duckingDb: { type: 'number', minimum: -24, maximum: -3 },
        style: { type: 'string', enum: SFX_STYLES }
      },
      additionalProperties: false
    }
  }
]

const WAVE5_TOOL_BY_NAME = new Map(WAVE5_TOOLS.map((t) => [t.name, t]))

export function validateWave5ToolArgs(toolName, args) {
  const schema = WAVE5_TOOL_BY_NAME.get(toolName)
  if (!schema) return null
  if (!isPlainObjectStrict(args)) {
    return invalidSchema(`工具 ${toolName} 的请求参数必须为 JSON 对象。`)
  }
  const reserved = findReservedKeyRecursive(args)
  if (reserved) {
    return invalidSchema(`工具 ${toolName} 拒绝保留原型键或非纯对象 (${reserved})。`)
  }
  const allowedKeys = new Set(Object.keys(schema.inputSchema.properties))
  const unknownKeys = Object.getOwnPropertyNames(args).filter((k) => !allowedKeys.has(k))
  if (unknownKeys.length > 0) {
    return invalidSchema(`工具 ${toolName} 拒绝未声明字段：${unknownKeys.join(', ')}。`, { unknownKeys })
  }
  for (const req of schema.inputSchema.required ?? []) {
    if (!Object.hasOwn(args, req) || args[req] === undefined) {
      return invalidSchema(`工具 ${toolName} 缺少必填字段 ${req}。`)
    }
  }

  if (args.projectPath !== undefined && args.projectPath !== null && !isNonEmptyString(args.projectPath)) {
    return invalidSchema('projectPath 必须为非空字符串或 null。')
  }

  switch (toolName) {
    case 'ovs_surgical_edit_shot': {
      if (!isNonEmptyString(args.clipId, 128)) return invalidSchema('clipId 必须为非空字符串。')
      if (args.timelineId !== undefined && !isNonEmptyString(args.timelineId, 128)) return invalidSchema('timelineId 必须为非空字符串。')
      if (!isFiniteNumber(args.timestampSec) || args.timestampSec < 0) return invalidSchema('timestampSec 必须为 >= 0 的有限数字。')
      if (args.durationSec !== undefined && (!isFiniteNumber(args.durationSec) || args.durationSec <= 0)) {
        return invalidSchema('durationSec 必须为 > 0 的有限数字。')
      }
      if (typeof args.mode !== 'string' || !SURGICAL_EDIT_MODES.includes(args.mode)) {
        return invalidSchema(`mode 必须为 ${SURGICAL_EDIT_MODES.join(' | ')} 之一。`)
      }
      if (!isNonEmptyString(args.prompt, 2000)) return invalidSchema('prompt 必须为非空字符串。')
      if (args.maskPath !== undefined && !isNonEmptyString(args.maskPath)) return invalidSchema('maskPath 必须为非空字符串。')
      if (args.sketchImagePath !== undefined && !isNonEmptyString(args.sketchImagePath)) return invalidSchema('sketchImagePath 必须为非空字符串。')
      if (args.regionBox !== undefined) {
        const rb = args.regionBox
        if (
          !isPlainObjectStrict(rb) ||
          !isFiniteNumber(rb.x0) ||
          !isFiniteNumber(rb.y0) ||
          !isFiniteNumber(rb.x1) ||
          !isFiniteNumber(rb.y1) ||
          rb.x0 < 0 ||
          rb.y0 < 0 ||
          rb.x1 <= rb.x0 ||
          rb.y1 <= rb.y0
        ) {
          return invalidSchema('regionBox 必须满足 0 <= x0 < x1 且 0 <= y0 < y1。')
        }
      }
      if (args.provider !== undefined && (typeof args.provider !== 'string' || !SURGICAL_PROVIDERS.includes(args.provider))) {
        return invalidSchema(`provider 必须为 ${SURGICAL_PROVIDERS.join(' | ')} 之一。`)
      }
      if (args.costEstimateToken !== undefined && typeof args.costEstimateToken !== 'string') {
        return invalidSchema('costEstimateToken 必须为字符串。')
      }
      if (args.lightingPreset !== undefined && !isNonEmptyString(args.lightingPreset, 64)) {
        return invalidSchema('lightingPreset 必须为非空字符串。')
      }
      if (args.cameraMotionPreset !== undefined && !isNonEmptyString(args.cameraMotionPreset, 64)) {
        return invalidSchema('cameraMotionPreset 必须为非空字符串。')
      }
      return null
    }
    case 'ovs_list_workflows': {
      if (args.category !== undefined && !isNonEmptyString(args.category, 64)) {
        return invalidSchema('category 必须为非空字符串。')
      }
      return null
    }
    case 'ovs_get_workflow_schema': {
      if (!isNonEmptyString(args.workflowId, 128)) return invalidSchema('workflowId 必须为非空字符串。')
      return null
    }
    case 'ovs_estimate_workflow_cost': {
      if (!isNonEmptyString(args.workflowId, 128)) return invalidSchema('workflowId 必须为非空字符串。')
      if (args.executionTier !== undefined && !EXECUTION_TIERS.includes(args.executionTier)) {
        return invalidSchema(`executionTier 必须为 ${EXECUTION_TIERS.join(' | ')} 之一。`)
      }
      if (!isPlainObjectStrict(args.params)) return invalidSchema('params 必须为 JSON 对象。')
      return null
    }
    case 'ovs_run_workflow': {
      if (!isNonEmptyString(args.workflowId, 128)) return invalidSchema('workflowId 必须为非空字符串。')
      if (args.timelineId !== undefined && !isNonEmptyString(args.timelineId, 128)) return invalidSchema('timelineId 必须为非空字符串。')
      if (args.executionTier !== undefined && !EXECUTION_TIERS.includes(args.executionTier)) {
        return invalidSchema(`executionTier 必须为 ${EXECUTION_TIERS.join(' | ')} 之一。`)
      }
      if (!isPlainObjectStrict(args.params)) return invalidSchema('params 必须为 JSON 对象。')
      if (args.costEstimateToken !== undefined && typeof args.costEstimateToken !== 'string') {
        return invalidSchema('costEstimateToken 必须为字符串。')
      }
      return null
    }
    case 'ovs_reframe_timeline': {
      if (args.sourceTimelineId !== undefined && !isNonEmptyString(args.sourceTimelineId, 128)) {
        return invalidSchema('sourceTimelineId 必须为非空字符串。')
      }
      if (args.targetAspectRatios !== undefined) {
        if (!Array.isArray(args.targetAspectRatios) || args.targetAspectRatios.length === 0) {
          return invalidSchema('targetAspectRatios 必须为非空画幅数组。')
        }
        const seenRatios = new Set()
        for (const r of args.targetAspectRatios) {
          if (typeof r !== 'string' || !ASPECT_RATIOS.includes(r)) {
            return invalidSchema(`targetAspectRatios 仅支持 ${ASPECT_RATIOS.join(', ')}。`)
          }
          if (seenRatios.has(r)) {
            return invalidSchema(`targetAspectRatios 不能包含重复画幅：${r}。`)
          }
          seenRatios.add(r)
        }
      }
      if (args.trackingMode !== undefined && !TRACKING_MODES.includes(args.trackingMode)) {
        return invalidSchema(`trackingMode 必须为 ${TRACKING_MODES.join(' | ')} 之一。`)
      }
      if (args.renderReframedMedia !== undefined && typeof args.renderReframedMedia !== 'boolean') {
        return invalidSchema('renderReframedMedia 必须为布尔值。')
      }
      if (args.resolution !== undefined) {
        if (isPlainObjectStrict(args.resolution)) {
          if (
            !Number.isSafeInteger(args.resolution.width) ||
            !Number.isSafeInteger(args.resolution.height) ||
            args.resolution.width < 128 ||
            args.resolution.height < 128 ||
            args.resolution.width > 7680 ||
            args.resolution.height > 7680
          ) {
            return invalidSchema('resolution.width / height 必须为 [128, 7680] 内的整数。')
          }
        } else if (typeof args.resolution === 'string') {
          const match = /^(\d{3,4})x(\d{3,4})$/i.exec(args.resolution.trim())
          if (!match) {
            return invalidSchema('resolution 必须为 { width, height } 对象或 "WxH" 字符串。')
          }
          const rw = Number(match[1])
          const rh = Number(match[2])
          if (!Number.isSafeInteger(rw) || !Number.isSafeInteger(rh) || rw < 128 || rh < 128 || rw > 7680 || rh > 7680) {
            return invalidSchema('resolution 字符串宽高必须为 [128, 7680] 内的整数。')
          }
        } else {
          return invalidSchema('resolution 必须为 { width, height } 对象或 "WxH" 字符串。')
        }
      }
      return null
    }
    case 'ovs_score_timeline_sfx': {
      if (args.timelineId !== undefined && !isNonEmptyString(args.timelineId, 128)) {
        return invalidSchema('timelineId 必须为非空字符串。')
      }
      for (const flag of ['includeTransitions', 'includeHardCuts', 'includeMotionPeaks', 'generateBgmBed']) {
        if (args[flag] !== undefined && typeof args[flag] !== 'boolean') {
          return invalidSchema(`${flag} 必须为布尔值。`)
        }
      }
      if (args.duckingDb !== undefined && (!isFiniteNumber(args.duckingDb) || args.duckingDb < -24 || args.duckingDb > -3)) {
        return invalidSchema('duckingDb 必须为 [-24, -3] 内的有限数字。')
      }
      if (args.style !== undefined && !SFX_STYLES.includes(args.style)) {
        return invalidSchema(`style 必须为 ${SFX_STYLES.join(' | ')} 之一。`)
      }
      return null
    }
    default:
      return null
  }
}

export async function handleWave5ToolCall(toolName, args, context = {}) {
  const schemaErr = validateWave5ToolArgs(toolName, args)
  if (schemaErr) {
    return { ok: true, isToolError: true, result: schemaErr }
  }
  let result
  switch (toolName) {
    case 'ovs_surgical_edit_shot':
      result = await surgicalEditShot(args, context)
      break
    case 'ovs_list_workflows':
      result = await listWorkflows(args, context)
      break
    case 'ovs_get_workflow_schema':
      result = await getWorkflowSchema(args, context)
      break
    case 'ovs_estimate_workflow_cost':
      result = await estimateWorkflowCost(args, context)
      break
    case 'ovs_run_workflow':
      result = await runWorkflow(args, context)
      break
    case 'ovs_reframe_timeline':
      result = await reframeTimeline(args, context)
      break
    case 'ovs_score_timeline_sfx':
      result = await scoreTimelineSfx(args, context)
      break
    default:
      return { ok: false, unknownTool: true }
  }
  return {
    ok: true,
    isToolError: result?.ok === false,
    result
  }
}
