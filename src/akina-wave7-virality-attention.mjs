// Pure-Node ESM Wave 7 Dual-Brain Pre-Publish Virality & Attention Gate for Project Akina 2.0 (`Item #1411`).
// Zero external npm dependencies (`node:*` built-ins only), strictly `$0.00` default local execution.
// Designed to be byte-identically mirrored between `video-studio-core` and `orca-video-studio` Plugin.
// NEVER import this module into any browser or renderer package.

import { execFile } from 'node:child_process'
import { createHmac, timingSafeEqual } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { promisify } from 'node:util'
import {
  AestheticMcpError,
  evaluateAestheticRubric,
  evaluateInteractionAudit,
  evaluatePurityHardGate,
  redactSecretsLinear,
  UI_CURSOR_ACTIONABLE_FIX,
  UI_CURSOR_MAX_SCORE_WHEN_VETOED,
  UI_CURSOR_VETO_CODE,
  validateInteractionAudit
} from './aesthetic-mcp-core.mjs'
import {
  buildExecOptions,
  canonicalizeOrNull,
  encodeRgbaPng,
  fail,
  findReservedKeyRecursive,
  findTrustedExecutable,
  invalidSchema,
  isFiniteNumber,
  isNonEmptyString,
  isPlainObjectStrict,
  lstatOrNull,
  rationalToSeconds,
  readJsonStrictNoFollow,
  resolveAuthorizedContextRoots,
  resolveAuthorizedExistingFile,
  resolveAuthorizedOutputPath,
  resolveOptionalProjectContext,
  strictlyInside,
  upsertAssetReferenceOnProject,
  writeFileAtomicStrict
} from './akina-wave4-local-intel.mjs'
import {
  computeParamsHash,
  computeProjectBudgetState,
  verifyCostEstimateToken
} from './akina-wave5-editing-workflows.mjs'
import {
  resolveHiggsfieldApiKey,
  resolveHiggsfieldHmacKey
} from './akina-wave6-creative-memory-brandkit.mjs'

const execFileAsync = promisify(execFile)

const CONTROL_CHAR_RE = /[\u0000-\u001f\u007f]/
const MAX_VIDEO_AUDIO_PROBES = 24

export const WAVE7_TOOL_NAMES = Object.freeze([
  'ovs_evaluate_virality_and_attention'
])

export const TARGET_PLATFORMS = Object.freeze([
  'tiktok',
  'instagram_reels',
  'youtube_shorts',
  'youtube_16_9'
])

export const ANALYSIS_MODES = Object.freeze([
  'local_zero_cost',
  'cloud_brain_activity'
])

export const PLATFORM_SAFE_ZONES = Object.freeze({
  tiktok: Object.freeze([
    Object.freeze({
      zoneId: 'tiktok_right_rail',
      x0: 0.82,
      y0: 0.42,
      x1: 1.0,
      y1: 0.88,
      severity: 'blocking',
      label: 'TikTok Right Action Rail (Like/Comment/Share)'
    }),
    Object.freeze({
      zoneId: 'tiktok_bottom_caption',
      x0: 0.0,
      y0: 0.80,
      x1: 1.0,
      y1: 1.0,
      severity: 'blocking',
      label: 'TikTok Bottom Caption & Sound Bar'
    }),
    Object.freeze({
      zoneId: 'tiktok_top_header',
      x0: 0.0,
      y0: 0.0,
      x1: 1.0,
      y1: 0.11,
      severity: 'warning',
      label: 'TikTok Top Navigation Bar'
    })
  ]),
  instagram_reels: Object.freeze([
    Object.freeze({
      zoneId: 'reels_right_rail',
      x0: 0.82,
      y0: 0.50,
      x1: 1.0,
      y1: 0.90,
      severity: 'blocking',
      label: 'Instagram Reels Right Action Rail'
    }),
    Object.freeze({
      zoneId: 'reels_bottom_caption',
      x0: 0.0,
      y0: 0.78,
      x1: 1.0,
      y1: 1.0,
      severity: 'blocking',
      label: 'Instagram Reels Bottom Caption & Audio Bar'
    }),
    Object.freeze({
      zoneId: 'reels_top_header',
      x0: 0.0,
      y0: 0.0,
      x1: 1.0,
      y1: 0.12,
      severity: 'warning',
      label: 'Instagram Reels Top Header'
    })
  ]),
  youtube_shorts: Object.freeze([
    Object.freeze({
      zoneId: 'shorts_right_rail',
      x0: 0.84,
      y0: 0.48,
      x1: 1.0,
      y1: 0.90,
      severity: 'blocking',
      label: 'YouTube Shorts Right Action Rail'
    }),
    Object.freeze({
      zoneId: 'shorts_bottom_meta',
      x0: 0.0,
      y0: 0.79,
      x1: 1.0,
      y1: 1.0,
      severity: 'blocking',
      label: 'YouTube Shorts Bottom Channel & Title Bar'
    }),
    Object.freeze({
      zoneId: 'shorts_top_header',
      x0: 0.0,
      y0: 0.0,
      x1: 1.0,
      y1: 0.10,
      severity: 'warning',
      label: 'YouTube Shorts Top Header'
    })
  ]),
  youtube_16_9: Object.freeze([
    Object.freeze({
      zoneId: 'yt_bottom_scrubber',
      x0: 0.0,
      y0: 0.935,
      x1: 1.0,
      y1: 1.0,
      severity: 'blocking',
      label: 'YouTube 16:9 Bottom Scrubber & Controls'
    }),
    Object.freeze({
      zoneId: 'yt_bottom_right_watermark',
      x0: 0.88,
      y0: 0.78,
      x1: 1.0,
      y1: 0.93,
      severity: 'warning',
      label: 'YouTube Brand Watermark Corner'
    }),
    Object.freeze({
      zoneId: 'yt_top_overscan',
      x0: 0.0,
      y0: 0.0,
      x1: 1.0,
      y1: 0.06,
      severity: 'warning',
      label: 'YouTube Top Title/Overscan Margin'
    })
  ])
})

const COMMON_WAVE7_PROPS = {
  schemaVersion: { type: 'string' },
  bridgeProtocolVersion: { type: 'string' },
  actor: { type: 'string' },
  applyMode: { type: 'string' },
  botId: { type: 'string' },
  turnTag: { type: 'string' }
}

const VIRALITY_PARAM_KEYS = Object.freeze([
  'timelineId',
  'targetPlatforms',
  'hookFloor',
  'aestheticFloor'
])

function extractViralityQuoteParams(args = {}) {
  const out = {}
  for (const k of VIRALITY_PARAM_KEYS) {
    if (args[k] !== undefined) out[k] = args[k]
  }
  return out
}

function clamp01(val) {
  if (!Number.isFinite(val)) return 0
  return Math.max(0, Math.min(1, val))
}

function clamp100(val) {
  if (!Number.isFinite(val)) return 0
  return Math.max(0, Math.min(100, val))
}

function round2(val) {
  return Math.round((Number.isFinite(val) ? val : 0) * 100) / 100
}

function round4(val) {
  return Math.round((Number.isFinite(val) ? val : 0) * 10000) / 10000
}

function sanitizeSafeTimelineSlug(rawId) {
  const cleaned = String(rawId || 'tl_main').trim().replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '')
  return (cleaned || 'tl_main').slice(0, 64)
}

function assertAuthorizedDirChainNoSymlinks(dirPath, authorizedRoots, label = 'outputDir') {
  const checkPath = path.join(dirPath, '.virality-probe')
  const auth = resolveAuthorizedOutputPath(checkPath, authorizedRoots, label)
  if (!auth.ok) return auth
  const parentDir = path.dirname(auth.targetPath)
  const rel = path.relative(auth.rootDir, parentDir)
  if (rel && !rel.startsWith('..')) {
    let cur = auth.rootDir
    for (const seg of rel.split(path.sep).filter(Boolean)) {
      cur = path.join(cur, seg)
      const st = lstatOrNull(cur)
      if (st) {
        if (st.isSymbolicLink() || !st.isDirectory()) {
          return fail(403, 'SANDBOX_VIOLATION', `${label} 包含符号链接或非目录节点："${cur}"。`)
        }
      }
    }
  }
  return { ok: true, dirPath: parentDir, rootDir: auth.rootDir }
}

function verifyCloudBrainCostToken(token, args, projectRoot, budgetState, context = {}) {
  if (typeof token !== 'string' || !token.trim()) {
    return fail(
      402,
      'COST_ESTIMATE_REQUIRED',
      'cloud_brain_activity 模式必须先获取有效的 costEstimateToken（ovs_estimate_workflow_cost 或 higgsfield brain_activity dryRunQuoteOnly）。'
    )
  }
  const trimmed = token.trim()
  const canonicalRoot = projectRoot
    ? (canonicalizeOrNull(projectRoot) ?? path.resolve(projectRoot))
    : null
  if (trimmed.startsWith('ovsw6hf.')) {
    const parts = trimmed.split('.')
    if (parts.length !== 3 || !parts[1] || !parts[2]) {
      return fail(402, 'COST_ESTIMATE_REQUIRED', 'higgsfield costEstimateToken 格式无效。')
    }
    const expectedSig = createHmac('sha256', resolveHiggsfieldHmacKey(context)).update(parts[1]).digest()
    let actualSig
    try {
      actualSig = Buffer.from(parts[2], 'base64url')
    } catch {
      return fail(402, 'COST_ESTIMATE_REQUIRED', 'higgsfield costEstimateToken 签名编码无效。')
    }
    if (actualSig.length !== expectedSig.length || !timingSafeEqual(actualSig, expectedSig)) {
      return fail(402, 'COST_ESTIMATE_REQUIRED', 'higgsfield costEstimateToken 签名校验失败或已被篡改。')
    }
    let decoded
    try {
      decoded = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'))
    } catch {
      return fail(402, 'COST_ESTIMATE_REQUIRED', 'higgsfield costEstimateToken 载荷解析失败。')
    }
    if (!isPlainObjectStrict(decoded) || findReservedKeyRecursive(decoded)) {
      return fail(402, 'COST_ESTIMATE_REQUIRED', 'higgsfield costEstimateToken 载荷非法。')
    }
    const nowMs = isFiniteNumber(context._testNowMs) ? Number(context._testNowMs) : Date.now()
    if (
      decoded.providerId !== 'higgsfield' ||
      decoded.modelId !== 'brain_activity' ||
      !isFiniteNumber(decoded.expiresAtMs) ||
      nowMs > decoded.expiresAtMs
    ) {
      return fail(402, 'COST_ESTIMATE_REQUIRED', 'higgsfield costEstimateToken 模型不匹配（需 brain_activity）或已过期。')
    }
    if (canonicalRoot) {
      if (typeof decoded.canonicalProjectRoot !== 'string' || decoded.canonicalProjectRoot !== canonicalRoot) {
        return fail(402, 'COST_ESTIMATE_REQUIRED', 'higgsfield costEstimateToken 与当前工程根目录不匹配或缺少工程作用域绑定。')
      }
    } else if (decoded.canonicalProjectRoot !== undefined) {
      return fail(402, 'COST_ESTIMATE_REQUIRED', 'higgsfield costEstimateToken 绑定了工程根目录，但当前评估未关联工程。')
    }
    const estUsd = isFiniteNumber(decoded.estimatedUsd) ? Number(decoded.estimatedUsd) : 0.15
    if (budgetState && (estUsd > budgetState.remainingProjectUsd || estUsd > budgetState.runCapUsd)) {
      return fail(402, 'BUDGET_EXCEEDED', `预估费用 $${estUsd.toFixed(2)} 超出工程预算上限。`)
    }
    return { ok: true, tokenKind: 'higgsfield', estimatedUsd: estUsd }
  }

  return verifyCostEstimateToken(
    trimmed,
    {
      allowedWorkflowIds: [
        'multi_aspect_reframe',
        'draw_to_video',
        'url_to_ad_pack',
        'cut_locked_sfx',
        'script_to_episode',
        'multi_image_to_rigged_3d'
      ],
      executionTier: 'cloud_paid',
      canonicalProjectRoot: canonicalRoot ?? '__no_project__',
      canonicalParamsHash: computeParamsHash(extractViralityQuoteParams(args)),
      budgetState: budgetState ?? {
        projectCapUsd: 5.0,
        runCapUsd: 1.5,
        spentUsd: 0,
        remainingProjectUsd: 5.0
      }
    },
    context
  )
}

function resolveTargetTimeline(project, requestedTimelineId) {
  const timelines = Array.isArray(project?.timelines) && project.timelines.length > 0
    ? project.timelines
    : null
  const activeId = project?.activeTimelineId ?? timelines?.[0]?.id ?? 'tl_main'
  const targetId = requestedTimelineId || activeId
  if (timelines) {
    const matched = timelines.find((t) => t?.id === targetId)
    if (!matched) {
      return { ok: false, error: fail(404, 'TIMELINE_NOT_FOUND', `未找到目标时间轴 "${targetId}"。`) }
    }
    const tracks = Array.isArray(matched.tracks) ? matched.tracks : []
    const settings = matched.settings ?? project.settings ?? { width: 1920, height: 1080, fps: 24 }
    return { ok: true, timelineId: matched.id, timeline: matched, tracks, settings }
  }
  if (requestedTimelineId && requestedTimelineId !== activeId) {
    return { ok: false, error: fail(404, 'TIMELINE_NOT_FOUND', `未找到目标时间轴 "${requestedTimelineId}"。`) }
  }
  return {
    ok: true,
    timelineId: activeId,
    timeline: null,
    tracks: Array.isArray(project?.tracks) ? project.tracks : [],
    settings: project?.settings ?? { width: 1920, height: 1080, fps: 24 }
  }
}

function normalizeBoxInput(rawBox, frameW = 1920, frameH = 1080) {
  if (!rawBox || typeof rawBox !== 'object') return null
  const safeW = Math.max(1, Number(frameW) || 1920)
  const safeH = Math.max(1, Number(frameH) || 1080)

  let x0
  let y0
  let x1
  let y1

  if (isFiniteNumber(rawBox.x0) && isFiniteNumber(rawBox.y0) && isFiniteNumber(rawBox.x1) && isFiniteNumber(rawBox.y1)) {
    x0 = Number(rawBox.x0)
    y0 = Number(rawBox.y0)
    x1 = Number(rawBox.x1)
    y1 = Number(rawBox.y1)
  } else if (isFiniteNumber(rawBox.x) && isFiniteNumber(rawBox.y) && (isFiniteNumber(rawBox.width) || isFiniteNumber(rawBox.w))) {
    const w = isFiniteNumber(rawBox.width) ? Number(rawBox.width) : Number(rawBox.w)
    const h = isFiniteNumber(rawBox.height) ? Number(rawBox.height) : isFiniteNumber(rawBox.h) ? Number(rawBox.h) : 0.1
    x0 = Number(rawBox.x)
    y0 = Number(rawBox.y)
    x1 = x0 + w
    y1 = y0 + h
  } else if (isFiniteNumber(rawBox.left) && isFiniteNumber(rawBox.top) && isFiniteNumber(rawBox.width) && isFiniteNumber(rawBox.height)) {
    x0 = Number(rawBox.left)
    y0 = Number(rawBox.top)
    x1 = x0 + Number(rawBox.width)
    y1 = y0 + Number(rawBox.height)
  } else {
    return null
  }

  // Convert pixel coordinates to normalized [0, 1] when values exceed 1.01
  if (Math.max(Math.abs(x0), Math.abs(x1), Math.abs(y0), Math.abs(y1)) > 1.01) {
    x0 /= safeW
    x1 /= safeW
    y0 /= safeH
    y1 /= safeH
  }
  const nx0 = clamp01(Math.min(x0, x1))
  const ny0 = clamp01(Math.min(y0, y1))
  const nx1 = clamp01(Math.max(x0, x1))
  const ny1 = clamp01(Math.max(y0, y1))
  if (nx1 <= nx0 || ny1 <= ny0) return null
  return { x0: nx0, y0: ny0, x1: nx1, y1: ny1 }
}

function collectOverlayBoxesFromTimeline(tracks, settings) {
  const fps = Math.max(1, Number(settings?.fps) || 24)
  const frameW = Math.max(1, Number(settings?.width) || 1920)
  const frameH = Math.max(1, Number(settings?.height) || 1080)
  const items = []

  for (const track of tracks) {
    if (!track || track.enabled === false || track.muted === true || track.hidden === true) continue
    const trackKind = track.kind
    for (const clip of track.clips ?? []) {
      if (!clip || clip.enabled === false) continue
      const clipStartSec = Math.max(0, rationalToSeconds(clip.timelineStart, fps))
      const clipDurSec = Math.max(0, rationalToSeconds(clip.sourceRange?.duration, fps))
      const clipEndSec = Number((clipStartSec + clipDurSec).toFixed(3))
      const meta = clip.metadata && typeof clip.metadata === 'object' ? clip.metadata : {}

      // 1. Subtitle cues on subtitle track or clip.subtitleCues
      if (Array.isArray(clip.subtitleCues) && clip.subtitleCues.length > 0) {
        for (const cue of clip.subtitleCues) {
          if (!cue || !cue.text?.trim()) continue
          const cStart = Math.max(0, rationalToSeconds(cue.range?.startTime, fps))
          const cDur = Math.max(0, rationalToSeconds(cue.range?.duration, fps))
          const cEnd = Number((cStart + cDur).toFixed(3))
          const explicitBox =
            normalizeBoxInput(cue.box, frameW, frameH) ??
            normalizeBoxInput(cue.normalizedBox, frameW, frameH) ??
            normalizeBoxInput(cue.metadata?.normalizedBox, frameW, frameH) ??
            normalizeBoxInput(cue.metadata?.safeZoneBox, frameW, frameH) ??
            normalizeBoxInput(cue.metadata?.regionBox, frameW, frameH) ??
            normalizeBoxInput(meta.normalizedBox, frameW, frameH) ??
            normalizeBoxInput(meta.safeZoneBox, frameW, frameH)

          let box = explicitBox
          if (!box) {
            const pos = cue.style?.position ?? 'bottom'
            const hasVerticalReflow =
              meta.hudSafeZones?.platformSafeProfile === 'tiktok_reels_9_16' ||
              meta.safeZoneReflowed === true
            if (pos === 'top') {
              box = hasVerticalReflow
                ? { x0: 0.10, y0: 0.14, x1: 0.80, y1: 0.22 }
                : { x0: 0.10, y0: 0.08, x1: 0.90, y1: 0.16 }
            } else if (pos === 'center') {
              box = { x0: 0.14, y0: 0.44, x1: 0.78, y1: 0.54 }
            } else {
              box = hasVerticalReflow
                ? { x0: 0.08, y0: 0.66, x1: 0.78, y1: 0.75 }
                : { x0: 0.10, y0: 0.84, x1: 0.90, y1: 0.93 }
            }
          }
          items.push({
            kind: 'subtitle',
            clipId: clip.id,
            cueId: cue.id,
            trackId: track.id,
            startSec: round2(cStart),
            endSec: round2(Math.max(cStart + 0.05, cEnd)),
            label: cue.text.trim().slice(0, 48),
            box
          })
        }
      }

      // 2. Explicit HUD / CTA / Watermark / Lower-Third / Motion boxes on video or overlay clips
      const candidateBoxDefs = [
        { key: 'ctaBox', raw: meta.ctaBox, kind: 'cta_overlay' },
        { key: 'safeZoneBox', raw: meta.safeZoneBox, kind: 'hud_overlay' },
        { key: 'overlayBox', raw: meta.overlayBox, kind: 'hud_overlay' },
        { key: 'normalizedBox', raw: meta.normalizedBox, kind: 'hud_overlay' },
        { key: 'watermarkBox', raw: meta.watermarkBox, kind: 'brand_watermark' },
        { key: 'lowerThirdBox', raw: meta.lowerThirdBox, kind: 'lower_third' },
        { key: 'alphaHudOverlay', raw: meta.alphaHudOverlay?.box ?? meta.alphaHudOverlay, kind: 'hud_overlay' }
      ]

      let matchedExplicitOverlay = false
      for (const def of candidateBoxDefs) {
        if (trackKind === 'subtitle') continue
        const box = normalizeBoxInput(def.raw, frameW, frameH)
        if (box) {
          matchedExplicitOverlay = true
          items.push({
            kind: def.kind,
            clipId: clip.id,
            trackId: track.id,
            startSec: round2(clipStartSec),
            endSec: round2(Math.max(clipStartSec + 0.05, clipEndSec)),
            label: clip.name || def.key,
            box
          })
        }
      }

      // 3. Fallback box for motion / HUD overlay clips on V2+ or transparentAlpha clips
      if (
        !matchedExplicitOverlay &&
        trackKind !== 'subtitle' &&
        (meta.transparentAlpha === true ||
          meta.commercialMotion ||
          meta.programmaticMotion ||
          clip.motion3D ||
          clip.mathExplainer)
      ) {
        const defaultHudBox = meta.safeZoneReflowed === true || meta.hudSafeZones?.platformSafeProfile === 'tiktok_reels_9_16'
          ? { x0: 0.08, y0: 0.16, x1: 0.76, y1: 0.34 }
          : { x0: 0.08, y0: 0.14, x1: 0.50, y1: 0.38 }
        items.push({
          kind: 'motion_hud',
          clipId: clip.id,
          trackId: track.id,
          startSec: round2(clipStartSec),
          endSec: round2(Math.max(clipStartSec + 0.05, clipEndSec)),
          label: clip.name || clip.id,
          box: defaultHudBox
        })
      }
    }
  }

  return items
}

function detectPlatformSafeZoneCollisions(overlayItems, targetPlatforms) {
  const collisions = []
  for (const item of overlayItems) {
    const { box } = item
    const boxArea = (box.x1 - box.x0) * (box.y1 - box.y0)
    if (boxArea <= 1e-6) continue

    for (const platform of targetPlatforms) {
      const zones = PLATFORM_SAFE_ZONES[platform] ?? []
      for (const zone of zones) {
        const ix0 = Math.max(box.x0, zone.x0)
        const iy0 = Math.max(box.y0, zone.y0)
        const ix1 = Math.min(box.x1, zone.x1)
        const iy1 = Math.min(box.y1, zone.y1)
        if (ix1 <= ix0 || iy1 <= iy0) continue

        const interArea = (ix1 - ix0) * (iy1 - iy0)
        const overlapRatio = round4(interArea / boxArea)
        if (overlapRatio <= 0) continue

        const overlapAreaPct = round2(overlapRatio * 100)
        let fixSuggestion = `Move ${item.clipId} into safe region x:[0.08, 0.78], y:[0.14, 0.75] for ${platform}.`
        if (zone.zoneId.includes('right_rail')) {
          fixSuggestion = `Shift ${item.clipId} left (x1 <= 0.80) away from ${zone.label}.`
        } else if (zone.zoneId.includes('bottom')) {
          fixSuggestion = `Raise ${item.clipId} above y <= 0.76 (or y <= 0.92 for 16:9) to clear ${zone.label}.`
        } else if (zone.zoneId.includes('top')) {
          fixSuggestion = `Lower ${item.clipId} below y >= 0.13 to clear ${zone.label}.`
        }

        collisions.push({
          platform,
          zoneId: zone.zoneId,
          clipId: item.clipId,
          ...(item.cueId ? { cueId: item.cueId } : {}),
          trackId: item.trackId,
          startSec: item.startSec,
          endSec: item.endSec,
          overlapRatio,
          overlapAreaPct,
          severity: zone.severity,
          fixSuggestion
        })
      }
    }
  }
  return collisions
}

async function sampleRgbFrameAt(ffmpeg, mediaPath, seekSec, width = 64, height = 36) {
  try {
    const { stdout } = await execFileAsync(
      ffmpeg.binary,
      [
        '-v',
        'error',
        '-ss',
        String(Math.max(0, Number(seekSec.toFixed(3)))),
        '-i',
        mediaPath,
        '-frames:v',
        '1',
        '-vf',
        `scale=${width}:${height}`,
        '-f',
        'rawvideo',
        '-pix_fmt',
        'rgb24',
        'pipe:1'
      ],
      buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 8000, 2 * 1024 * 1024, 'buffer')
    )
    const buf = Buffer.isBuffer(stdout) ? stdout : Buffer.from(stdout || '')
    const expected = width * height * 3
    if (buf.length < expected) return null
    return buf.subarray(0, expected)
  } catch {
    return null
  }
}

async function measureAudioEnergyInWindow(ffmpeg, mediaPath, startSec, durationSec) {
  try {
    const { stderr } = await execFileAsync(
      ffmpeg.binary,
      [
        '-v',
        'info',
        '-ss',
        String(Math.max(0, Number(startSec.toFixed(3)))),
        '-t',
        String(Math.max(0.1, Number(durationSec.toFixed(3)))),
        '-i',
        mediaPath,
        '-af',
        'volumedetect',
        '-f',
        'null',
        '-'
      ],
      buildExecOptions(ffmpeg.binary, ffmpeg.dirs, 8000)
    )
    const text = String(stderr || '')
    const meanMatch = text.match(/mean_volume:\s*([-+]?\d+(?:\.\d+)?)\s*dB/i)
    const maxMatch = text.match(/max_volume:\s*([-+]?\d+(?:\.\d+)?)\s*dB/i)
    if (!meanMatch) return { hasAudioStream: false, audible: false, meanDb: -91 }
    const meanDb = Number(meanMatch[1])
    const maxDb = maxMatch ? Number(maxMatch[1]) : meanDb
    return {
      hasAudioStream: true,
      audible: Number.isFinite(meanDb) && (meanDb > -60 || maxDb > -48),
      meanDb
    }
  } catch {
    return { hasAudioStream: false, audible: false, meanDb: -91 }
  }
}

function analyzeFrameMetrics(rgbBuf, width = 64, height = 36) {
  const pixelCount = width * height
  const luma = new Float32Array(pixelCount)
  const bins = new Int32Array(16)
  let sum = 0

  for (let i = 0; i < pixelCount; i += 1) {
    const p = i * 3
    const y = 0.299 * rgbBuf[p] + 0.587 * rgbBuf[p + 1] + 0.114 * rgbBuf[p + 2]
    luma[i] = y
    sum += y
    const bin = Math.max(0, Math.min(15, Math.floor(y / 16)))
    bins[bin] += 1
  }

  const meanLuma = sum / Math.max(1, pixelCount)
  let sqDiff = 0
  let edgeSum = 0
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const idx = y * width + x
      const d = luma[idx] - meanLuma
      sqDiff += d * d
      const gx = x > 0 ? Math.abs(luma[idx] - luma[idx - 1]) : 0
      const gy = y > 0 ? Math.abs(luma[idx] - luma[idx - width]) : 0
      edgeSum += gx + gy
    }
  }

  const stdDev = Math.sqrt(sqDiff / Math.max(1, pixelCount))
  const edgeEnergy = Math.min(1, edgeSum / (Math.max(1, pixelCount) * 48))

  let entropy = 0
  for (let b = 0; b < 16; b += 1) {
    if (bins[b] <= 0) continue
    const p = bins[b] / pixelCount
    entropy -= p * Math.log2(p)
  }
  const normalizedEntropy = Math.min(1, entropy / 4.0)

  return {
    meanLuma,
    stdDev,
    entropy: normalizedEntropy,
    edgeEnergy,
    isBlack: meanLuma < 8 && stdDev < 4,
    luma
  }
}

function computeGridSaliencyFromFrames(frameMetricsList, gridCols, gridRows, frameW = 64, frameH = 36) {
  const grid = Array.from({ length: gridRows }, () => new Float64Array(gridCols))
  if (frameMetricsList.length === 0) return grid

  for (const fm of frameMetricsList) {
    const luma = fm.luma
    const mean = fm.meanLuma
    for (let gy = 0; gy < gridRows; gy += 1) {
      const y0 = Math.floor((gy / gridRows) * frameH)
      const y1 = Math.max(y0 + 1, Math.floor(((gy + 1) / gridRows) * frameH))
      for (let gx = 0; gx < gridCols; gx += 1) {
        const x0 = Math.floor((gx / gridCols) * frameW)
        const x1 = Math.max(x0 + 1, Math.floor(((gx + 1) / gridCols) * frameW))
        let cellEnergy = 0
        let count = 0
        for (let py = y0; py < y1; py += 1) {
          for (let px = x0; px < x1; px += 1) {
            const idx = py * frameW + px
            const contrast = Math.abs(luma[idx] - mean) / 128
            const gradX = px > 0 ? Math.abs(luma[idx] - luma[idx - 1]) / 64 : 0
            const gradY = py > 0 ? Math.abs(luma[idx] - luma[idx - frameW]) / 64 : 0
            cellEnergy += contrast * 0.45 + (gradX + gradY) * 0.55
            count += 1
          }
        }
        grid[gy][gx] += cellEnergy / Math.max(1, count)
      }
    }
  }

  for (let gy = 0; gy < gridRows; gy += 1) {
    for (let gx = 0; gx < gridCols; gx += 1) {
      grid[gy][gx] /= frameMetricsList.length
    }
  }
  return grid
}

function addBoxWeightToGrid(grid, gridCols, gridRows, box, weight, sourceTag, tagGrid) {
  if (!box) return
  const c0 = Math.max(0, Math.min(gridCols - 1, Math.floor(box.x0 * gridCols)))
  const r0 = Math.max(0, Math.min(gridRows - 1, Math.floor(box.y0 * gridRows)))
  const c1 = Math.max(c0 + 1, Math.min(gridCols, Math.ceil(box.x1 * gridCols)))
  const r1 = Math.max(r0 + 1, Math.min(gridRows, Math.ceil(box.y1 * gridRows)))
  for (let r = r0; r < r1; r += 1) {
    for (let c = c0; c < c1; c += 1) {
      grid[r][c] += weight
      if (tagGrid && !tagGrid[r][c]) {
        tagGrid[r][c] = sourceTag
      }
    }
  }
}

function loadAuthorizedMaskPriors(project, tracks, roots) {
  const maskPaths = new Set()
  for (const ref of project?.assetReferences ?? []) {
    if (typeof ref?.metadata?.maskJsonPath === 'string' && ref.metadata.maskJsonPath.trim()) {
      maskPaths.add(ref.metadata.maskJsonPath.trim())
    }
  }
  for (const track of tracks) {
    for (const clip of track.clips ?? []) {
      if (typeof clip?.metadata?.maskJsonPath === 'string' && clip.metadata.maskJsonPath.trim()) {
        maskPaths.add(clip.metadata.maskJsonPath.trim())
      }
    }
  }
  const boxes = []
  for (const cand of maskPaths) {
    const res = resolveAuthorizedExistingFile(cand, roots, 'maskJsonPath')
    if (!res.ok) continue
    try {
      const parsed = readJsonStrictNoFollow(res.filePath)
      const w = Math.max(1, Number(parsed?.width) || 1920)
      const h = Math.max(1, Number(parsed?.height) || 1080)
      const frames = Array.isArray(parsed?.bboxPerFrame) ? parsed.bboxPerFrame : []
      if (frames.length === 0) continue
      const sample = frames[Math.floor(frames.length / 2)]
      if (sample && isFiniteNumber(sample.x) && isFiniteNumber(sample.y)) {
        const box = normalizeBoxInput(sample, w, h)
        if (box) boxes.push(box)
      }
    } catch {
      // Ignore malformed optional mask metadata
    }
  }
  return boxes
}

function thermalColorForIntensity(v) {
  const t = clamp01(v)
  // Deep Obsidian/Indigo -> Cyan -> Amber -> Crimson
  if (t < 0.35) {
    const k = t / 0.35
    return [
      Math.round(14 + k * 24),
      Math.round(18 + k * 140),
      Math.round(42 + k * 195),
      255
    ]
  }
  if (t < 0.7) {
    const k = (t - 0.35) / 0.35
    return [
      Math.round(38 + k * 207),
      Math.round(158 + k * 15),
      Math.round(237 - k * 210),
      255
    ]
  }
  const k = (t - 0.7) / 0.3
  return [
    Math.round(245 - k * 15),
    Math.round(173 - k * 133),
    Math.round(27 + k * 25),
    255
  ]
}

function renderAttentionHeatmapPng(gridValues, gridCols, gridRows, width, height) {
  const rgba = Buffer.alloc(width * height * 4)
  for (let y = 0; y < height; y += 1) {
    const gyF = ((y + 0.5) / height) * gridRows - 0.5
    const r0 = Math.max(0, Math.min(gridRows - 1, Math.floor(gyF)))
    const r1 = Math.max(0, Math.min(gridRows - 1, r0 + 1))
    const ty = clamp01(gyF - r0)
    const isGridLineY = y > 0 && y < height - 1 && (y % Math.max(8, Math.round(height / gridRows)) === 0)

    for (let x = 0; x < width; x += 1) {
      const gxF = ((x + 0.5) / width) * gridCols - 0.5
      const c0 = Math.max(0, Math.min(gridCols - 1, Math.floor(gxF)))
      const c1 = Math.max(0, Math.min(gridCols - 1, c0 + 1))
      const tx = clamp01(gxF - c0)

      const v00 = gridValues[r0][c0]
      const v10 = gridValues[r0][c1]
      const v01 = gridValues[r1][c0]
      const v11 = gridValues[r1][c1]
      const top = v00 * (1 - tx) + v10 * tx
      const bot = v01 * (1 - tx) + v11 * tx
      const val = top * (1 - ty) + bot * ty

      const [r, g, b, a] = thermalColorForIntensity(val)
      const isGridLineX = x > 0 && x < width - 1 && (x % Math.max(8, Math.round(width / gridCols)) === 0)
      const idx = (y * width + x) * 4
      if (isGridLineX || isGridLineY) {
        rgba[idx] = Math.min(255, r + 18)
        rgba[idx + 1] = Math.min(255, g + 18)
        rgba[idx + 2] = Math.min(255, b + 24)
      } else {
        rgba[idx] = r
        rgba[idx + 1] = g
        rgba[idx + 2] = b
      }
      rgba[idx + 3] = a
    }
  }
  return encodeRgbaPng(width, height, rgba)
}

export const WAVE7_TOOLS = [
  {
    name: 'ovs_evaluate_virality_and_attention',
    description:
      'Dual-Brain Pre-Publish Virality & Attention Gate ($0.00 local default): evaluates 0-3s hook strength via FFmpeg frame contrast/motion + audio onset + <=1.5s hook caption, per-second retention drop-off curve, visual saliency attention heatmap (.png + .json), exact platform safe-zone collisions (TikTok/Reels/Shorts/YouTube 16:9), and Brain A 6D Aesthetic x Brain B Virality Gate.',
    inputSchema: {
      type: 'object',
      properties: {
        ...COMMON_WAVE7_PROPS,
        projectPath: { type: ['string', 'null'] },
        timelineId: { type: 'string' },
        targetPlatforms: {
          type: 'array',
          minItems: 1,
          maxItems: 4,
          items: { type: 'string', enum: TARGET_PLATFORMS },
          default: [...TARGET_PLATFORMS]
        },
        analysisMode: {
          type: 'string',
          enum: ANALYSIS_MODES,
          default: 'local_zero_cost'
        },
        hookFloor: { type: 'number', minimum: 0, maximum: 100, default: 85 },
        aestheticFloor: { type: 'number', minimum: 0, maximum: 100, default: 90 },
        exportHeatmapArtifact: { type: 'boolean', default: true },
        costEstimateToken: { type: 'string' },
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
  }
]

const WAVE7_TOOL_BY_NAME = new Map(WAVE7_TOOLS.map((t) => [t.name, t]))

export function validateWave7ToolArgs(toolName, args) {
  const schema = WAVE7_TOOL_BY_NAME.get(toolName)
  if (!schema) return null
  if (args === undefined) args = {}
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
  if (args.projectPath !== undefined && args.projectPath !== null && !isNonEmptyString(args.projectPath)) {
    return invalidSchema('projectPath 必须为非空字符串或 null。')
  }
  if (args.timelineId !== undefined && (!isNonEmptyString(args.timelineId, 128) || CONTROL_CHAR_RE.test(args.timelineId))) {
    return invalidSchema('timelineId 必须为 1..128 字符的非空字符串且不能包含控制字符。')
  }
  if (args.targetPlatforms !== undefined) {
    if (!Array.isArray(args.targetPlatforms) || args.targetPlatforms.length === 0 || args.targetPlatforms.length > 4) {
      return invalidSchema(`targetPlatforms 必须为 1..4 项的非空数组 (${TARGET_PLATFORMS.join(', ')})。`)
    }
    const seen = new Set()
    for (const plat of args.targetPlatforms) {
      if (typeof plat !== 'string' || !TARGET_PLATFORMS.includes(plat)) {
        return invalidSchema(`未知 targetPlatforms 值 "${String(plat)}"，仅支持 ${TARGET_PLATFORMS.join(', ')}。`)
      }
      if (seen.has(plat)) {
        return invalidSchema(`targetPlatforms 不允许重复值："${plat}"。`)
      }
      seen.add(plat)
    }
  }
  if (args.analysisMode !== undefined && !ANALYSIS_MODES.includes(args.analysisMode)) {
    return invalidSchema(`analysisMode 必须为 ${ANALYSIS_MODES.join(' | ')} 之一。`)
  }
  if (args.hookFloor !== undefined && (!isFiniteNumber(args.hookFloor) || args.hookFloor < 0 || args.hookFloor > 100)) {
    return invalidSchema('hookFloor 必须为 [0, 100] 范围内的有限数字。')
  }
  if (args.aestheticFloor !== undefined && (!isFiniteNumber(args.aestheticFloor) || args.aestheticFloor < 0 || args.aestheticFloor > 100)) {
    return invalidSchema('aestheticFloor 必须为 [0, 100] 范围内的有限数字。')
  }
  if (args.exportHeatmapArtifact !== undefined && typeof args.exportHeatmapArtifact !== 'boolean') {
    return invalidSchema('exportHeatmapArtifact 必须为布尔值。')
  }
  if (args.costEstimateToken !== undefined && typeof args.costEstimateToken !== 'string') {
    return invalidSchema('costEstimateToken 必须为字符串。')
  }
  if (args.interactionAudit !== undefined) {
    try {
      validateInteractionAudit(args.interactionAudit, 'interactionAudit')
    } catch (err) {
      if (err instanceof AestheticMcpError) {
        return invalidSchema(err.message)
      }
      return invalidSchema('interactionAudit 格式无效。')
    }
  }
  return null
}

function isIntervalCoveredByAudibleWindows(startSec, endSec, audioWindows) {
  if (!(endSec > startSec + 1e-4)) return true
  const intervals = []
  for (const aw of audioWindows) {
    if (!aw || !aw.audible) continue
    if (!(aw.endSec > aw.startSec)) continue
    if (aw.endSec <= startSec + 1e-4 || aw.startSec >= endSec - 1e-4) continue
    intervals.push([aw.startSec, aw.endSec])
  }
  if (intervals.length === 0) return false
  intervals.sort((a, b) => a[0] - b[0] || a[1] - b[1])
  let coveredUntil = startSec
  for (const [s, e] of intervals) {
    if (s > coveredUntil + 1e-4) return false
    if (e > coveredUntil) coveredUntil = e
    if (coveredUntil >= endSec - 1e-4) return true
  }
  return coveredUntil >= endSec - 1e-4
}

export async function evaluateViralityAndAttention(rawArgs = {}, context = {}) {
  const args = isPlainObjectStrict(rawArgs) ? rawArgs : {}
  const schemaErr = validateWave7ToolArgs('ovs_evaluate_virality_and_attention', args)
  if (schemaErr) return schemaErr

  const targetPlatforms = args.targetPlatforms ?? [...TARGET_PLATFORMS]
  const analysisMode = args.analysisMode ?? 'local_zero_cost'
  const hookFloor = args.hookFloor ?? 85
  const aestheticFloor = args.aestheticFloor ?? 90
  const exportHeatmapArtifact = args.exportHeatmapArtifact !== false

  const projCtx = resolveOptionalProjectContext(args, context)
  if (!projCtx.ok) return projCtx

  const projectRoot = projCtx.projectRes ? path.dirname(projCtx.projectRes.filePath) : null

  if (analysisMode === 'cloud_brain_activity') {
    const budgetState = projCtx.project ? computeProjectBudgetState(projCtx.project) : null
    const tokenCheck = verifyCloudBrainCostToken(args.costEstimateToken, args, projectRoot, budgetState, context)
    if (!tokenCheck.ok) return tokenCheck

    const apiKey = resolveHiggsfieldApiKey(context)
    if (!apiKey) {
      return fail(
        424,
        'PROVIDER_REQUIRED',
        'Optional higgsfield brain_activity credentials (HIGGSFIELD_API_KEY) are unconfigured. Use analysisMode="local_zero_cost" for $0.00 local evaluation.'
      )
    }
    if (typeof context.higgsfieldFetchImpl === 'function') {
      const endpoint = 'https://api.higgsfield.ai/v1/models/brain_activity/generate'
      const cloudRes = await context.higgsfieldFetchImpl(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          timelineId: args.timelineId ?? projCtx.project?.activeTimelineId ?? 'tl_main',
          targetPlatforms,
          hookFloor,
          aestheticFloor
        })
      })
      return {
        ok: true,
        analysisMode,
        providerId: 'higgsfield',
        modelId: 'brain_activity',
        endpoint,
        response: cloudRes
      }
    }
    return fail(502, 'UPSTREAM_UNREACHABLE', 'Live higgsfield brain_activity evaluation requires active network connectivity.')
  }

  if (!projCtx.projectRes || !projCtx.project || !projectRoot) {
    return fail(404, 'NO_ACTIVE_PROJECT', '请先打开或指定有效的 .ovs.json 工程文件 projectPath，再运行双脑与传播热力评估。')
  }

  const project = projCtx.project
  const roots = resolveAuthorizedContextRoots(args, context)
  const tlRes = resolveTargetTimeline(project, args.timelineId)
  if (!tlRes.ok) return tlRes.error

  const { timelineId, tracks, settings } = tlRes
  const fps = Math.max(1, Number(settings?.fps) || 24)
  const frameW = Math.max(1, Number(settings?.width) || 1920)
  const frameH = Math.max(1, Number(settings?.height) || 1080)

  // Pre-validate virality output directory BEFORE any fs.mkdirSync or rendering
  const safeTlSlug = sanitizeSafeTimelineSlug(timelineId)
  const viralityDir = path.join(projectRoot, 'assets', 'virality')
  const reportJsonPath = path.join(viralityDir, `attention-report-${safeTlSlug}.json`)
  const heatmapPngPath = path.join(viralityDir, `attention-heatmap-${safeTlSlug}.png`)
  if (exportHeatmapArtifact) {
    const dirCheck = assertAuthorizedDirChainNoSymlinks(viralityDir, [projectRoot, ...roots], 'viralityOutputDir')
    if (!dirCheck.ok) return dirCheck
    const jsonOutCheck = resolveAuthorizedOutputPath(reportJsonPath, [projectRoot, ...roots], 'attentionReportPath')
    if (!jsonOutCheck.ok) return jsonOutCheck
    const pngOutCheck = resolveAuthorizedOutputPath(heatmapPngPath, [projectRoot, ...roots], 'attentionHeatmapPath')
    if (!pngOutCheck.ok) return pngOutCheck
  }

  // Gather clips & timing spans
  const videoClips = []
  const audioClips = []
  const subtitleCues = []
  const overlayItems = collectOverlayBoxesFromTimeline(tracks, settings)
  let maxEndSec = 0

  for (const track of tracks) {
    if (!track || track.enabled === false || track.muted === true || track.hidden === true) continue
    for (const clip of track.clips ?? []) {
      if (!clip || clip.enabled === false) continue
      const startSec = Math.max(0, rationalToSeconds(clip.timelineStart, fps))
      const durSec = Math.max(0, rationalToSeconds(clip.sourceRange?.duration, fps))
      const endSec = startSec + durSec
      if (endSec > maxEndSec) maxEndSec = endSec

      if (track.kind === 'video') {
        videoClips.push({ trackId: track.id, clip, startSec, durSec, endSec })
      } else if (track.kind === 'audio') {
        audioClips.push({ trackId: track.id, clip, startSec, durSec, endSec })
      }
      if (Array.isArray(clip.subtitleCues)) {
        for (const cue of clip.subtitleCues) {
          if (!cue || !cue.text?.trim()) continue
          const cs = Math.max(0, rationalToSeconds(cue.range?.startTime, fps))
          const cd = Math.max(0, rationalToSeconds(cue.range?.duration, fps))
          const ce = cs + cd
          if (ce > maxEndSec) maxEndSec = ce
          subtitleCues.push({ trackId: track.id, clipId: clip.id, cue, startSec: cs, endSec: ce })
        }
      }
    }
  }
  const durationSec = Math.max(1, Number(maxEndSec.toFixed(3)))

  // Sample real FFmpeg opening frames (0.2s, 1.0s, 2.0s, 2.8s) + mid/late frames
  const ffmpeg = findTrustedExecutable('ffmpeg', roots)
  const openingTimestamps = [0.2, 1.0, 2.0, 2.8].filter((t) => t < Math.max(0.5, durationSec))
  if (openingTimestamps.length === 0) openingTimestamps.push(0.1)

  const openingFrameMetrics = []
  const fullTimelineFrameMetrics = []
  let sampledMediaCount = 0

  if (ffmpeg) {
    const findPlayableVideoClipAt = (t) => {
      // Search topmost visible video clip covering t
      for (let i = videoClips.length - 1; i >= 0; i -= 1) {
        const vc = videoClips[i]
        if (t >= vc.startSec - 1e-4 && t <= vc.endSec + 1e-4) {
          const uri = vc.clip.mediaRef?.uri
          if (isNonEmptyString(uri) && !/^ovs:\/\//i.test(uri)) {
            const auth = resolveAuthorizedExistingFile(uri, roots, 'clip.mediaRef.uri')
            if (auth.ok) {
              const srcStart = Math.max(0, rationalToSeconds(vc.clip.sourceRange?.startTime, fps))
              return { filePath: auth.filePath, seekSec: srcStart + Math.max(0, t - vc.startSec) }
            }
          }
        }
      }
      return null
    }

    for (const t of openingTimestamps) {
      const target = findPlayableVideoClipAt(t)
      if (!target) continue
      const rgb = await sampleRgbFrameAt(ffmpeg, target.filePath, target.seekSec, 64, 36)
      if (rgb) {
        sampledMediaCount += 1
        const fm = analyzeFrameMetrics(rgb, 64, 36)
        openingFrameMetrics.push(fm)
        fullTimelineFrameMetrics.push(fm)
      }
    }

    if (durationSec > 3.5) {
      for (const t of [durationSec * 0.5, Math.max(0.5, durationSec - 0.5)]) {
        const target = findPlayableVideoClipAt(t)
        if (!target) continue
        const rgb = await sampleRgbFrameAt(ffmpeg, target.filePath, target.seekSec, 64, 36)
        if (rgb) {
          fullTimelineFrameMetrics.push(analyzeFrameMetrics(rgb, 64, 36))
        }
      }
    }
  }

  // Compute opening luminance/contrast/entropy/motion delta
  let avgStdDev = 0
  let avgEntropy = 0
  let avgEdgeEnergy = 0
  let avgMeanLuma = 0
  let motionDelta = 0
  let isBlackOpening = false
  let blackFrameCount = 0

  if (openingFrameMetrics.length > 0) {
    avgStdDev = openingFrameMetrics.reduce((s, m) => s + m.stdDev, 0) / openingFrameMetrics.length
    avgEntropy = openingFrameMetrics.reduce((s, m) => s + m.entropy, 0) / openingFrameMetrics.length
    avgEdgeEnergy = openingFrameMetrics.reduce((s, m) => s + m.edgeEnergy, 0) / openingFrameMetrics.length
    avgMeanLuma = openingFrameMetrics.reduce((s, m) => s + m.meanLuma, 0) / openingFrameMetrics.length
    isBlackOpening = openingFrameMetrics.every((m) => m.isBlack)

    if (openingFrameMetrics.length >= 2) {
      let deltaAcc = 0
      for (let i = 1; i < openingFrameMetrics.length; i += 1) {
        const a = openingFrameMetrics[i - 1].luma
        const b = openingFrameMetrics[i].luma
        let diff = 0
        for (let k = 0; k < a.length; k += 1) {
          diff += Math.abs(b[k] - a[k])
        }
        deltaAcc += diff / (a.length * 255)
      }
      motionDelta = deltaAcc / (openingFrameMetrics.length - 1)
    }
  } else {
    // Storyboard / non-file fallback
    const openingStoryboardClips = videoClips.filter((vc) => vc.startSec < 3.0)
    const hasRichStoryboard = openingStoryboardClips.some((vc) => vc.clip.metadata?.storyboard === true || vc.clip.metadata?.notes)
    avgStdDev = hasRichStoryboard ? 24 : 4
    avgEntropy = hasRichStoryboard ? 0.62 : 0.1
    avgEdgeEnergy = hasRichStoryboard ? 0.45 : 0.05
    avgMeanLuma = hasRichStoryboard ? 95 : 2
    isBlackOpening = !hasRichStoryboard
    motionDelta = openingStoryboardClips.length >= 2 ? 0.08 : 0.01
  }

  for (const fm of fullTimelineFrameMetrics) {
    if (fm.isBlack) blackFrameCount += 1
  }
  const blackFrameRatio = fullTimelineFrameMetrics.length > 0
    ? round4(blackFrameCount / fullTimelineFrameMetrics.length)
    : (isBlackOpening ? 1 : 0)

  // Check audio onset & audibility across full timeline
  const audioWindows = []
  const audioProbeCache = new Map()
  let uniqueVideoAudioProbes = 0

  for (const ac of audioClips) {
    let audible = true
    const uri = ac.clip.mediaRef?.uri
    if (ffmpeg && isNonEmptyString(uri) && !/^ovs:\/\//i.test(uri)) {
      const auth = resolveAuthorizedExistingFile(uri, roots, 'audio.mediaRef.uri')
      if (auth.ok) {
        const probeDur = Math.min(3.0, Math.max(0.2, ac.durSec))
        const srcStart = Math.max(0, rationalToSeconds(ac.clip.sourceRange?.startTime, fps))
        const cacheKey = `${auth.filePath}|${srcStart.toFixed(3)}|${probeDur.toFixed(3)}`
        let energy = audioProbeCache.get(cacheKey)
        if (!energy) {
          energy = await measureAudioEnergyInWindow(ffmpeg, auth.filePath, srcStart, probeDur)
          audioProbeCache.set(cacheKey, energy)
        }
        audible = energy.audible
      }
    } else if (ac.clip.mediaRef?.kind === 'missing') {
      audible = false
    }
    audioWindows.push({ startSec: ac.startSec, endSec: ac.endSec, audible, clip: ac.clip })
  }

  // Probe embedded audio streams on video clips whenever [vc.startSec, vc.endSec] is not fully covered by audible audioWindows
  if (ffmpeg) {
    for (const vc of videoClips) {
      if (!(vc.endSec > vc.startSec + 1e-4)) continue
      if (isIntervalCoveredByAudibleWindows(vc.startSec, vc.endSec, audioWindows)) continue
      const uri = vc.clip.mediaRef?.uri
      if (!isNonEmptyString(uri) || /^ovs:\/\//i.test(uri)) continue
      const auth = resolveAuthorizedExistingFile(uri, roots, 'clip.mediaRef.uri')
      if (!auth.ok) continue
      const srcStart = Math.max(0, rationalToSeconds(vc.clip.sourceRange?.startTime, fps))
      const probeDur = Math.min(3.0, Math.max(0.2, vc.durSec))
      const cacheKey = `${auth.filePath}|${srcStart.toFixed(3)}|${probeDur.toFixed(3)}`
      let energy = audioProbeCache.get(cacheKey)
      if (!energy) {
        if (uniqueVideoAudioProbes >= MAX_VIDEO_AUDIO_PROBES) continue
        uniqueVideoAudioProbes += 1
        energy = await measureAudioEnergyInWindow(ffmpeg, auth.filePath, srcStart, probeDur)
        audioProbeCache.set(cacheKey, energy)
      }
      if (energy.hasAudioStream && energy.audible) {
        audioWindows.push({ startSec: vc.startSec, endSec: vc.endSec, audible: true, clip: vc.clip })
      }
    }
  }

  const earlyAudibleWindows = audioWindows.filter((aw) => aw.audible && aw.startSec < 3.0 && aw.endSec > 0.1)
  const hasEarlyAudio = earlyAudibleWindows.length > 0
  const earliestAudioOnsetSec = hasEarlyAudio
    ? Math.min(...earlyAudibleWindows.map((aw) => aw.startSec))
    : null

  // Opening timeline structural density (cuts, transitions, motion overlays, <= 1.5s hook caption)
  const openingVideoClips = videoClips.filter((vc) => vc.startSec < 3.0 && vc.endSec > 0.05)
  const openingCuts = openingVideoClips.filter((vc) => vc.startSec > 0.05 && vc.startSec < 3.0).length
  const hasOpeningTransitionOrMotion = openingVideoClips.some((vc) =>
    Boolean(
      vc.clip.transitionIn ||
      vc.clip.transitionOut ||
      vc.clip.motion3D ||
      vc.clip.mathExplainer ||
      vc.clip.metadata?.commercialMotion ||
      vc.clip.metadata?.programmaticMotion ||
      vc.clip.metadata?.surgicalEditMode
    )
  )
  const hasEarlyHookCaption =
    subtitleCues.some((sc) => sc.startSec <= 1.5) ||
    overlayItems.some((ov) => ov.startSec <= 1.5 && (ov.kind === 'hud_overlay' || ov.kind === 'motion_hud' || ov.kind === 'cta_overlay')) ||
    openingVideoClips.some((vc) =>
      Array.isArray(vc.clip.markers) && vc.clip.markers.some((m) => rationalToSeconds(m.time, fps) <= 1.5)
    )
  const hasLateHookCaption = !hasEarlyHookCaption && (
    subtitleCues.some((sc) => sc.startSec > 1.5 && sc.startSec <= 3.0) ||
    overlayItems.some((ov) => ov.startSec > 1.5 && ov.startSec <= 3.0)
  )

  // Compute 0-3s Hook Strength Score (0..100)
  const contrastScore = isBlackOpening
    ? 0
    : Math.min(18, (Math.min(1, avgStdDev / 26) * 0.55 + avgEntropy * 0.25 + Math.min(1, avgEdgeEnergy * 1.4) * 0.20) * 18)
  const motionDensityScore = isBlackOpening
    ? 0
    : Math.min(
        17,
        (Math.min(1, motionDelta / 0.045) * 0.65 +
          (openingCuts >= 1 ? 0.25 : 0) +
          (hasOpeningTransitionOrMotion ? 0.20 : 0)) * 17
      )
  const earlyAudioScore = hasEarlyAudio
    ? (earliestAudioOnsetSec !== null && earliestAudioOnsetSec <= 0.6 ? 30 : 27)
    : 0
  const hookAnchorScore = hasEarlyHookCaption ? 25 : hasLateHookCaption ? 14 : 0
  const maskBoxes = loadAuthorizedMaskPriors(project, tracks, roots)
  const clarityAnchorScore = isBlackOpening
    ? 0
    : (maskBoxes.length > 0 || project.visualBible?.locked || openingVideoClips.length > 0 ? 10 : 5)

  let rawHookScore = contrastScore + motionDensityScore + earlyAudioScore + hookAnchorScore + clarityAnchorScore
  if (isBlackOpening && !hasEarlyAudio) {
    rawHookScore = Math.min(rawHookScore, 35)
  }
  const hookScore = round2(clamp100(rawHookScore))

  // Per-second Retention Drop-Off Curve
  const totalSeconds = Math.max(1, Math.min(120, Math.ceil(durationSec)))
  const retentionCurve = []
  let currentRetention = 100
  let midFilmSilenceSeconds = 0
  let staticStreakSec = 0
  let lastClipSignature = ''

  const hasClosingCtaBeat =
    subtitleCues.some((sc) => sc.endSec >= durationSec * 0.72) ||
    overlayItems.some((ov) => ov.endSec >= durationSec * 0.72 && (ov.kind === 'cta_overlay' || ov.kind === 'hud_overlay' || ov.kind === 'motion_hud')) ||
    videoClips.some((vc) => vc.endSec >= durationSec * 0.72 && /cta|endcard|brand|packshot|proof/i.test(String(vc.clip.name || '')))

  for (let sec = 0; sec < totalSeconds; sec += 1) {
    const tMid = sec + 0.5
    const activeClipsAtSec = videoClips.filter((vc) => tMid >= vc.startSec && tMid <= vc.endSec)
    const clipSig = activeClipsAtSec.map((vc) => `${vc.clip.id}:${vc.clip.takes?.length ?? 0}`).join('|')
    const hasMotionAtSec = activeClipsAtSec.some((vc) =>
      Boolean(vc.clip.transitionIn || vc.clip.transitionOut || vc.clip.metadata?.commercialMotion || vc.clip.metadata?.programmaticMotion || vc.clip.motion3D)
    )
    if (clipSig && clipSig === lastClipSignature && !hasMotionAtSec) {
      staticStreakSec += 1
    } else {
      staticStreakSec = 0
      lastClipSignature = clipSig
    }

    const hasAudioAtSec = audioWindows.some((aw) => aw.audible && tMid >= aw.startSec && tMid <= aw.endSec)
    if (!hasAudioAtSec && sec > 0 && sec < totalSeconds - 1) {
      midFilmSilenceSeconds += 1
    }

    const activeSubsAtSec = subtitleCues.filter((sc) => tMid >= sc.startSec && tMid <= sc.endSec)
    const captionOverload = activeSubsAtSec.some((sc) => {
      const lines = sc.cue.text.split(/\r?\n/)
      return lines.some((l) => l.trim().length > 42) || sc.cue.text.trim().length > 84
    })

    let dropRiskLevel = 'low'
    let reasonCode = 'STEADY_ENGAGEMENT'
    let recommendation = 'Maintain visual cadence and clear audio pacing.'
    let dropPct = 1.2

    if (sec < 3 && hookScore < 60) {
      dropRiskLevel = 'high'
      reasonCode = isBlackOpening ? 'BLACK_SILENT_HOOK' : 'WEAK_OPENING_HOOK'
      recommendation = 'Open within 0.5s with high-contrast hero motion, early SFX/VO onset, and <=1.5s hook caption.'
      dropPct = 14.5
    } else if (!hasAudioAtSec) {
      dropRiskLevel = 'high'
      reasonCode = 'DEAD_AIR_GAP'
      recommendation = 'Fill silence gap with voiceover, cut-locked foley (ovs_score_timeline_sfx), or ducked BGM bed.'
      dropPct = 8.5
    } else if (staticStreakSec > 4) {
      dropRiskLevel = 'medium'
      reasonCode = 'STATIC_VISUAL_PLATEAU'
      recommendation = 'Insert cut, B-roll angle change, or kinetic callout every <= 4s to prevent viewer plateau.'
      dropPct = 5.2
    } else if (captionOverload) {
      dropRiskLevel = 'medium'
      reasonCode = 'CAPTION_OVERLOAD'
      recommendation = 'Split subtitle lines to <= 42 chars/line for rapid mobile legibility.'
      dropPct = 4.0
    } else if (sec >= Math.floor(totalSeconds * 0.8) && !hasClosingCtaBeat) {
      dropRiskLevel = 'medium'
      reasonCode = 'MISSING_CTA_BEAT'
      recommendation = 'Add BrandKit CTA lockup or closing offer callout in the final 20% beat.'
      dropPct = 4.2
    }

    if (sec > 0) {
      currentRetention = Math.max(8, round2(currentRetention - dropPct))
    }

    retentionCurve.push({
      second: sec,
      expectedRetentionPct: round2(currentRetention),
      dropRiskLevel,
      reasonCode,
      recommendation
    })
  }

  // Visual Saliency & Attention Heatmap (aspect-matched grid)
  const isVertical = frameH > frameW
  const isSquare = Math.abs(frameW - frameH) <= 16
  const gridCols = isVertical ? 9 : isSquare ? 12 : 16
  const gridRows = isVertical ? 16 : isSquare ? 12 : 9

  const rawGrid = computeGridSaliencyFromFrames(fullTimelineFrameMetrics, gridCols, gridRows, 64, 36)
  const tagGrid = Array.from({ length: gridRows }, () => Array(gridCols).fill('frame_saliency'))

  for (const mBox of maskBoxes) {
    addBoxWeightToGrid(rawGrid, gridCols, gridRows, mBox, 0.85, 'subject_mask', tagGrid)
  }
  for (const ov of overlayItems) {
    addBoxWeightToGrid(rawGrid, gridCols, gridRows, ov.box, 0.55, 'subtitle_hud', tagGrid)
  }

  let maxGridVal = 0
  for (let r = 0; r < gridRows; r += 1) {
    for (let c = 0; c < gridCols; c += 1) {
      if (rawGrid[r][c] > maxGridVal) maxGridVal = rawGrid[r][c]
    }
  }

  const normalizedGrid = []
  const flatCells = []
  for (let r = 0; r < gridRows; r += 1) {
    const rowArr = []
    for (let c = 0; c < gridCols; c += 1) {
      const val = maxGridVal > 1e-6 ? round4(clamp01(rawGrid[r][c] / maxGridVal)) : 0
      rowArr.push(val)
      flatCells.push({ r, c, val, source: tagGrid[r][c] })
    }
    normalizedGrid.push(rowArr)
  }
  flatCells.sort((a, b) => b.val - a.val)
  const peakHotspots = flatCells
    .filter((cell) => cell.val > 0.15)
    .slice(0, 5)
    .map((cell, idx) => ({
      rank: idx + 1,
      xNorm: round4((cell.c + 0.5) / gridCols),
      yNorm: round4((cell.r + 0.5) / gridRows),
      intensity: cell.val,
      source: cell.source,
      label: `Hotspot #${idx + 1} (${cell.source})`
    }))

  // Platform UI Safe-Zone Collisions
  const safeZoneCollisions = detectPlatformSafeZoneCollisions(overlayItems, targetPlatforms)
  const blockingCollisions = safeZoneCollisions.filter((c) => c.severity === 'blocking')

  // Brain A: Wave 3 6D Cinematic Aesthetic Rubric
  let testsrc2Detected = false
  let colorbarOrSyntheticDetected = false
  let missingClipDetected = false
  let rawPromptLeakDetected = false
  let primitiveCgDetected = false
  let plasticAiLookDetected = false
  let collageStyleMismatchDetected = false

  for (const vc of videoClips) {
    const c = vc.clip
    if (c.mediaRef?.kind === 'missing') missingClipDetected = true
    const uriStr = String(c.mediaRef?.uri || '')
    if (/testsrc2/i.test(uriStr) || c.metadata?.isTestsrc2 === true) testsrc2Detected = true
    if (/colorbar/i.test(uriStr) || c.metadata?.isSyntheticOrColorbar === true) colorbarOrSyntheticDetected = true
    if (c.metadata?.primitiveCgDetected === true) primitiveCgDetected = true
    if (c.metadata?.plasticAiLookDetected === true) plasticAiLookDetected = true
    if (c.metadata?.collageStyleMismatchDetected === true) collageStyleMismatchDetected = true
  }
  for (const sc of subtitleCues) {
    if (/\b(?:cfg_scale|negative_prompt|seed:\s*\d+|steps:\s*\d+)\b/i.test(sc.cue.text)) {
      rawPromptLeakDetected = true
    }
  }

  const normalizedInteractionAudit =
    args.interactionAudit !== undefined
      ? validateInteractionAudit(args.interactionAudit, 'interactionAudit')
      : undefined
  const interactionAuditEval =
    normalizedInteractionAudit !== undefined
      ? evaluateInteractionAudit(normalizedInteractionAudit, 90)
      : null
  const redactedInteractionAudit = interactionAuditEval?.interactionAudit ?? normalizedInteractionAudit

  const telemetry = {
    testsrc2Detected,
    colorbarOrSyntheticDetected,
    missingClipDetected,
    blackFrameRatio,
    overlayCollisionCount: 0,
    rawPromptLeakDetected,
    primitiveCgDetected,
    plasticAiLookDetected,
    collageStyleMismatchDetected,
    ...(redactedInteractionAudit !== undefined ? { interactionAudit: redactedInteractionAudit } : {}),
    audioStats: {
      midFilmSilenceGapCount: midFilmSilenceSeconds,
      maxMidFilmSilenceGapSec: midFilmSilenceSeconds
    }
  }

  const hasVisualBible = Boolean(project.visualBible?.locked || (project.visualBible?.palette?.length ?? 0) > 0)
  const hasLutGraph = Array.isArray(project.nodeGraphs) && project.nodeGraphs.some((ng) =>
    Array.isArray(ng.nodes) && ng.nodes.some((n) => n.kind === 'lut_3d' && n.enabled && n.params?.lutId)
  )
  const hasBrandAssets = (project.assetReferences ?? []).some((a) =>
    a?.canonicalTraitTokens?.some((t) => t === 'brandkit' || t === 'cover' || t === 'product_sku' || t === 'url_import')
  )
  const hasOverloadedCaptions = retentionCurve.some((pt) => pt.reasonCode === 'CAPTION_OVERLOAD')

  const d1 = isBlackOpening
    ? 8.0
    : Math.min(20, 16.5 + (maskBoxes.length > 0 ? 1.5 : 1.0) + (avgStdDev >= 20 ? 1.5 : 0.5))
  const d2 = (hasVisualBible ? 13.0 : 12.0) + (hasLutGraph ? 1.5 : 1.0) + (hasBrandAssets ? 0.5 : 0)
  const d3 = (hasOverloadedCaptions ? 13.0 : 17.0) + (blockingCollisions.length === 0 ? 2.5 : 0)
  const d4 = Math.max(4.0, 14.5 - midFilmSilenceSeconds * 2.0 + (audioWindows.some((a) => a.audible) ? 0.5 : 0))
  const d5 = round2(Math.max(3.0, Math.min(15.0, (hookScore / 100) * 14.0 + (hasClosingCtaBeat ? 1.0 : 0))))

  const purityCheck = evaluatePurityHardGate(telemetry)
  const rubric = evaluateAestheticRubric({
    round: 1,
    telemetry,
    dimensionScores: {
      D1_composition: round2(Math.min(20, d1)),
      D2_color_lut: round2(Math.min(15, d2)),
      D3_kinetic_type: round2(Math.min(20, d3)),
      D4_rhythm_av: round2(Math.min(15, d4)),
      D5_hook_arc: round2(Math.min(15, d5))
    }
  })

  const cappedBrainAScore = interactionAuditEval?.vetoTriggered
    ? Math.min(rubric.totalScore, UI_CURSOR_MAX_SCORE_WHEN_VETOED)
    : rubric.totalScore
  const brainA = {
    score: cappedBrainAScore,
    floor: aestheticFloor,
    passed:
      rubric.purityHardGatePassed &&
      cappedBrainAScore >= aestheticFloor &&
      purityCheck.violationCodes.length === 0 &&
      !interactionAuditEval?.vetoTriggered,
    gradeTier: interactionAuditEval?.vetoTriggered ? 'REJECT' : rubric.gradeTier,
    hardVetoes: purityCheck.violationCodes.length,
    violationCodes: purityCheck.violationCodes,
    reasonsZh: rubric.purityViolationReasonsZh,
    dimensions: rubric.dimensions
  }

  const brainB = {
    hookScore,
    hookFloor,
    hookPassed: hookScore >= hookFloor,
    blockingSafeZoneCollisions: blockingCollisions.length,
    totalSafeZoneCollisions: safeZoneCollisions.length,
    passed: hookScore >= hookFloor && blockingCollisions.length === 0
  }

  const blockers = []
  const actionableFixes = []

  if (interactionAuditEval?.vetoTriggered) {
    blockers.push(UI_CURSOR_VETO_CODE)
    actionableFixes.push(UI_CURSOR_ACTIONABLE_FIX)
    for (const finding of redactedInteractionAudit?.evidenceFindings ?? []) {
      actionableFixes.push(redactSecretsLinear(`Interaction audit finding: ${finding}`))
    }
  }

  if (!brainA.passed) {
    if (brainA.hardVetoes > 0) {
      blockers.push(`Brain A purity hard veto(s): ${brainA.violationCodes.join(', ')}`)
      for (const rz of brainA.reasonsZh) actionableFixes.push(rz)
    }
    if (brainA.score < aestheticFloor) {
      blockers.push(`Brain A 6D aesthetic score ${brainA.score} < floor ${aestheticFloor}`)
      actionableFixes.push(`Raise 6D aesthetic score to >= ${aestheticFloor} (lock Visual Bible LUT, eliminate black/silent gaps, refine pacing).`)
    }
  }
  if (!brainB.hookPassed) {
    blockers.push(`Brain B 0-3s hookScore ${hookScore} < floor ${hookFloor}`)
    actionableFixes.push('Replace silent/static 0-3s opening with high-contrast dynamic action, early audio onset, and <=1.5s hook caption.')
  }
  if (blockingCollisions.length > 0) {
    for (const col of blockingCollisions) {
      blockers.push(`Safe-zone blocking collision [${col.platform}/${col.zoneId}] on ${col.clipId} (${col.startSec}s-${col.endSec}s, ${col.overlapAreaPct}%)`)
      actionableFixes.push(col.fixSuggestion)
    }
  }

  const dualBrainPassed = brainA.passed && brainB.passed
  const releaseVerdict = dualBrainPassed ? 'READY_TO_PUBLISH' : 'BLOCKED_DUAL_BRAIN_GATE'

  const attentionHeatmap = {
    gridWidth: gridCols,
    gridHeight: gridRows,
    values: normalizedGrid,
    peakHotspots,
    maskPriorCount: maskBoxes.length
  }

  // Optional Artifact Export (zero mutation to tl_main tracks/clips!)
  let artifacts = null
  let updatedRevision = project.revision
  if (exportHeatmapArtifact) {
    const pngW = isVertical ? 324 : isSquare ? 384 : 576
    const pngH = isVertical ? 576 : isSquare ? 384 : 324
    const pngBytes = renderAttentionHeatmapPng(normalizedGrid, gridCols, gridRows, pngW, pngH)

    // Re-verify paths right before atomic writes (no symlink races)
    const dirCheckBeforeWrite = assertAuthorizedDirChainNoSymlinks(viralityDir, [projectRoot, ...roots], 'viralityOutputDir')
    if (!dirCheckBeforeWrite.ok) return dirCheckBeforeWrite
    const pngCheck = resolveAuthorizedOutputPath(heatmapPngPath, [projectRoot, ...roots], 'attentionHeatmapPath')
    if (!pngCheck.ok) return pngCheck
    const jsonCheck = resolveAuthorizedOutputPath(reportJsonPath, [projectRoot, ...roots], 'attentionReportPath')
    if (!jsonCheck.ok) return jsonCheck

    fs.mkdirSync(dirCheckBeforeWrite.dirPath, { recursive: true })
    writeFileAtomicStrict(pngCheck.targetPath, pngBytes)

    const reportPayload = {
      schemaVersion: 1,
      evaluatedAtIso: new Date().toISOString(),
      timelineId,
      targetPlatforms,
      hookScore,
      retentionCurve,
      attentionHeatmap,
      safeZoneCollisions,
      dualBrainGate: {
        passed: dualBrainPassed,
        releaseVerdict,
        brainA_cinematicAesthetic: brainA,
        brainB_viralityAndAttention: brainB,
        blockers,
        actionableFixes
      }
    }
    writeFileAtomicStrict(jsonCheck.targetPath, `${JSON.stringify(reportPayload, null, 2)}\n`, 'utf8')

    // Register artifacts in project.assetReferences (#1266) WITHOUT touching tl_main tracks/clips
    const nextProject = upsertAssetReferenceOnProject(
      upsertAssetReferenceOnProject(project, {
        id: `virality_heatmap_${safeTlSlug}`,
        kind: 'scene',
        name: `Attention Heatmap (${timelineId})`,
        description: `Wave 7 attention saliency heatmap PNG for ${timelineId}`,
        canonicalTraitTokens: ['virality', 'heatmap', timelineId],
        referenceUris: [pngCheck.targetPath],
        metadata: {
          timelineId,
          width: pngW,
          height: pngH,
          generatedBy: 'ovs_evaluate_virality_and_attention'
        }
      }),
      {
        id: `virality_report_${safeTlSlug}`,
        kind: 'scene',
        name: `Virality Report (${timelineId})`,
        description: `Wave 7 Dual-Brain Gate JSON report for ${timelineId}`,
        canonicalTraitTokens: ['virality', 'report', timelineId],
        referenceUris: [jsonCheck.targetPath],
        metadata: {
          timelineId,
          releaseVerdict,
          hookScore,
          aestheticScore: brainA.score,
          generatedBy: 'ovs_evaluate_virality_and_attention'
        }
      }
    )
    const stampedProject = {
      ...nextProject,
      revision: (Number.isSafeInteger(project.revision) ? project.revision : 0) + 1,
      updatedAt: new Date().toISOString()
    }
    writeFileAtomicStrict(projCtx.projectRes.filePath, `${JSON.stringify(stampedProject, null, 2)}\n`, 'utf8')
    context.syncSessionRevision?.(projCtx.projectRes.filePath, stampedProject.revision)
    updatedRevision = stampedProject.revision
    artifacts = {
      heatmapPngPath: pngCheck.targetPath,
      reportJsonPath: jsonCheck.targetPath,
      heatmapWidth: pngW,
      heatmapHeight: pngH
    }
  }

  const retentionAvg = retentionCurve.length > 0
    ? round2(retentionCurve.reduce((s, p) => s + p.expectedRetentionPct, 0) / retentionCurve.length)
    : 100

  return {
    ok: true,
    projectPath: projCtx.projectRes.filePath,
    timelineId,
    revision: updatedRevision,
    analysisMode,
    targetPlatforms,
    durationSec,
    sampledOpeningFrames: sampledMediaCount,
    hookScore,
    retentionSummary: {
      startPct: 100,
      endPct: retentionCurve[retentionCurve.length - 1]?.expectedRetentionPct ?? 100,
      averageRetentionPct: retentionAvg,
      highRiskSeconds: retentionCurve.filter((p) => p.dropRiskLevel === 'high').map((p) => p.second)
    },
    retentionCurve,
    attentionHeatmap,
    safeZoneCollisions,
    dualBrainGate: {
      passed: dualBrainPassed,
      releaseVerdict,
      brainA_cinematicAesthetic: brainA,
      brainB_viralityAndAttention: brainB,
      blockers,
      actionableFixes
    },
    ...(artifacts ? { artifacts } : {}),
    summaryZh: dualBrainPassed
      ? `双脑预检通过 (${releaseVerdict})：美学 ${brainA.score}/${aestheticFloor}，3s 钩子 ${hookScore}/${hookFloor}，0 项阻塞安全区碰撞。`
      : `双脑预检拦截 (${releaseVerdict})：美学 ${brainA.score}/${aestheticFloor}，3s 钩子 ${hookScore}/${hookFloor}，阻塞碰撞 ${blockingCollisions.length} 处。`
  }
}

export async function handleWave7ToolCall(toolName, args, context = {}) {
  const schemaErr = validateWave7ToolArgs(toolName, args)
  if (schemaErr) {
    return { ok: true, isToolError: true, result: schemaErr }
  }
  if (toolName !== 'ovs_evaluate_virality_and_attention') {
    return { ok: false, unknownTool: true }
  }
  const result = await evaluateViralityAndAttention(args, context)
  return {
    ok: true,
    isToolError: result?.ok === false,
    result
  }
}
