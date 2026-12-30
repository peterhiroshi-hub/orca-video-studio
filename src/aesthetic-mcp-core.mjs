// Pure-Node ESM implementation of OVS Aesthetic Contact Sheet & Bounded Creative SIM Store (`BO-210`).
// Mirrors `video-studio-core` `aestheticContactSheet.ts`, `aestheticSimStore.ts`, and `aestheticRubric.ts`
// with zero external dependencies (`node:*` built-ins only), `shell: false`, symlink/traversal guards,
// credential fail-closed rejection, `0700`/`0600` atomic state writes, and deterministic SHA-256 rollback.

import { execFile } from 'node:child_process'
import { createHash, randomBytes } from 'node:crypto'
import fs, { existsSync } from 'node:fs'
import { lstat, mkdir, readFile, realpath } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { resolveHealthyTmpDir } from './akina-wave4-local-intel.mjs'

export const AESTHETIC_RELEASE_GATE_SCORE = 85
export const MAX_AESTHETIC_REFINEMENT_ROUNDS = 2
export const CROSS_SHOT_LUMINANCE_JUMP_WARN_THRESHOLD = 45
export const CROSS_SHOT_CHROMA_JUMP_WARN_THRESHOLD = 35
export const UI_CURSOR_VETO_CODE = 'UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE'
export const UI_CURSOR_SLIDER_DRIFT_MAX_PX = 4
export const UI_CURSOR_MAX_SCORE_WHEN_VETOED = 74
export const UI_CURSOR_ACTIONABLE_FIX =
  'Resolve UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE: verify every simulated click/drag target via getBoundingClientRect() + elementFromPoint() and inspect 1:1 360×360 click crops at t_click - 0.12s, t_click, and t_click + 0.25s.'
const INTERACTION_AUDIT_CONTROL_CHAR_RE = /[\u0000-\u001f\u007f]/
const REDACT_URL_USERINFO_RE = /([a-zA-Z][a-zA-Z0-9+.-]{0,15}:\/\/)([^\s/@:]+:[^\s/@]+)@/g
const REDACT_BEARER_TOKEN_RE = /\b(Bearer\s+)[A-Za-z0-9._~+/=-]{6,}/gi
const REDACT_PROVIDER_KEY_RE =
  /\b(?:sk-[A-Za-z0-9_-]{4,}|(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{4,}|github_pat_[A-Za-z0-9_]{4,}|xox[baprs]-[A-Za-z0-9_-]{4,}|AIza[0-9A-Za-z_-]{4,}|AKIA[0-9A-Z]{6,}|glpat-[A-Za-z0-9_-]{4,}|hf_[A-Za-z0-9_-]{4,})/g
const REDACT_KV_HEADER_RE =
  /(["'](?:api[_-]?key|apikey|client[_-]?secret|access[_-]?key|private[_-]?key|access[_-]?token|refresh[_-]?token|secret|token|password|passwd|credential|authorization)["']\s*[:=]\s*|\b(?:api[_-]?key|apikey|client[_-]?secret|access[_-]?key|private[_-]?key|access[_-]?token|refresh[_-]?token|secret|token|password|passwd|credential|authorization)\s*=\s*)/gi

/**
 * Linear-time (`O(N)`) secret redactor covering URL Basic-Auth userinfo,
 * Bearer tokens, provider/PAT key prefixes, JSON quoted secret fields, and
 * unquoted `key=value` secret assignments without backtracking quantifiers.
 */
export function redactSecretsLinear(input) {
  if (typeof input !== 'string' || !input) return typeof input === 'string' ? input : ''
  const text = input
    .replace(REDACT_URL_USERINFO_RE, '$1[REDACTED]@')
    .replace(REDACT_BEARER_TOKEN_RE, '$1[REDACTED]')
    .replace(REDACT_PROVIDER_KEY_RE, '[REDACTED]')

  REDACT_KV_HEADER_RE.lastIndex = 0
  const parts = []
  let pos = 0
  let match
  while ((match = REDACT_KV_HEADER_RE.exec(text)) !== null) {
    const prefixEnd = match.index + match[0].length
    let cursor = prefixEnd
    let replacement = '[REDACTED]'
    if (cursor < text.length) {
      const first = text[cursor]
      if (first === '"' || first === "'") {
        const quoteStart = cursor
        cursor += 1
        let closed = false
        while (cursor < text.length) {
          const ch = text[cursor]
          if (ch === '\r' || ch === '\n') break
          if (ch === '\\') {
            cursor += cursor + 1 < text.length && text[cursor + 1] !== '\r' && text[cursor + 1] !== '\n' ? 2 : 1
            continue
          }
          cursor += 1
          if (ch === first) {
            closed = true
            break
          }
        }
        replacement = closed ? `${first}[REDACTED]${first}` : `${first}[REDACTED]`
        if (cursor === quoteStart) cursor += 1
      } else {
        while (cursor < text.length) {
          const ch = text[cursor]
          if (/[\s,;}\]"']/.test(ch)) break
          cursor += 1
        }
      }
    }
    if (cursor > prefixEnd) {
      if (prefixEnd > pos) parts.push(text.slice(pos, prefixEnd))
      parts.push(replacement)
      pos = cursor
    }
    REDACT_KV_HEADER_RE.lastIndex = cursor
  }
  if (pos === 0) return text
  if (pos < text.length) parts.push(text.slice(pos))
  return parts.join('')
}

function normalizeEvidenceFindingText(item) {
  const redacted = redactSecretsLinear(item)
  return redacted.length > 240 ? `${redacted.slice(0, 239)}…` : redacted
}

const INTERACTION_AUDIT_ALLOWED_KEYS = new Set([
  'misalignedClicks',
  'acausalTransitions',
  'sliderDriftPx',
  'clickCropChecksVerified',
  'evidenceFindings'
])

export function validateInteractionAudit(rawAudit, label = 'interactionAudit') {
  if (!isPlainObjectStrict(rawAudit)) {
    throw new AestheticMcpError('INVALID_SCHEMA', `${label} must be a plain JSON object`, 400)
  }
  assertNoForbiddenKeys(rawAudit, label)
  for (const key of Object.getOwnPropertyNames(rawAudit)) {
    if (!INTERACTION_AUDIT_ALLOWED_KEYS.has(key)) {
      throw new AestheticMcpError('INVALID_SCHEMA', `${label} rejects unknown field "${key}"`, 400)
    }
  }
  const misalignedClicks = rawAudit.misalignedClicks
  if (misalignedClicks !== undefined) {
    if (typeof misalignedClicks !== 'number' || !Number.isInteger(misalignedClicks) || misalignedClicks < 0) {
      throw new AestheticMcpError(
        'INVALID_SCHEMA',
        `${label}.misalignedClicks must be a finite integer >= 0`,
        400
      )
    }
  }
  const acausalTransitions = rawAudit.acausalTransitions
  if (acausalTransitions !== undefined) {
    if (typeof acausalTransitions !== 'number' || !Number.isInteger(acausalTransitions) || acausalTransitions < 0) {
      throw new AestheticMcpError(
        'INVALID_SCHEMA',
        `${label}.acausalTransitions must be a finite integer >= 0`,
        400
      )
    }
  }
  const sliderDriftPx = rawAudit.sliderDriftPx
  if (sliderDriftPx !== undefined) {
    if (typeof sliderDriftPx !== 'number' || !Number.isFinite(sliderDriftPx) || sliderDriftPx < 0) {
      throw new AestheticMcpError(
        'INVALID_SCHEMA',
        `${label}.sliderDriftPx must be a finite number >= 0`,
        400
      )
    }
  }
  const clickCropChecksVerified = rawAudit.clickCropChecksVerified
  if (clickCropChecksVerified !== undefined && typeof clickCropChecksVerified !== 'boolean') {
    throw new AestheticMcpError(
      'INVALID_SCHEMA',
      `${label}.clickCropChecksVerified must be a boolean`,
      400
    )
  }
  const evidenceFindings = rawAudit.evidenceFindings
  let normalizedEvidenceFindings
  if (evidenceFindings !== undefined) {
    if (!Array.isArray(evidenceFindings) || evidenceFindings.length > 32) {
      throw new AestheticMcpError(
        'INVALID_SCHEMA',
        `${label}.evidenceFindings must be an array with at most 32 entries`,
        400
      )
    }
    normalizedEvidenceFindings = []
    for (let i = 0; i < evidenceFindings.length; i += 1) {
      const item = evidenceFindings[i]
      if (
        typeof item !== 'string' ||
        item.length > 240 ||
        INTERACTION_AUDIT_CONTROL_CHAR_RE.test(item)
      ) {
        throw new AestheticMcpError(
          'INVALID_SCHEMA',
          `${label}.evidenceFindings[${i}] must be a string <= 240 chars without control characters`,
          400
        )
      }
      normalizedEvidenceFindings.push(normalizeEvidenceFindingText(item))
    }
  }
  return {
    ...(misalignedClicks !== undefined ? { misalignedClicks } : {}),
    ...(acausalTransitions !== undefined ? { acausalTransitions } : {}),
    ...(sliderDriftPx !== undefined ? { sliderDriftPx } : {}),
    ...(clickCropChecksVerified !== undefined ? { clickCropChecksVerified } : {}),
    ...(normalizedEvidenceFindings !== undefined ? { evidenceFindings: normalizedEvidenceFindings } : {})
  }
}

export function evaluateInteractionAudit(rawAudit, baseScore = 90) {
  const audit = validateInteractionAudit(rawAudit)
  const normalizedAudit =
    audit.evidenceFindings !== undefined
      ? {
          ...audit,
          evidenceFindings: audit.evidenceFindings.map((finding) => normalizeEvidenceFindingText(finding))
        }
      : audit
  const misalignedClicks = normalizedAudit.misalignedClicks ?? 0
  const acausalTransitions = normalizedAudit.acausalTransitions ?? 0
  const sliderDriftPx = normalizedAudit.sliderDriftPx ?? 0
  const vetoTriggered =
    misalignedClicks > 0 ||
    acausalTransitions > 0 ||
    sliderDriftPx > UI_CURSOR_SLIDER_DRIFT_MAX_PX
  const safeBase =
    typeof baseScore === 'number' && Number.isFinite(baseScore)
      ? Math.max(0, Math.min(100, Math.round(baseScore * 100) / 100))
      : 90
  const cappedScore = vetoTriggered
    ? Math.min(safeBase, UI_CURSOR_MAX_SCORE_WHEN_VETOED)
    : safeBase
  const hardVetoes = vetoTriggered ? [UI_CURSOR_VETO_CODE] : []
  const violationCodes = vetoTriggered ? [UI_CURSOR_VETO_CODE] : []
  const gradeTier = vetoTriggered
    ? 'REJECT'
    : cappedScore >= 90
      ? 'S'
      : cappedScore >= 85
        ? 'A'
        : cappedScore >= 75
          ? 'B'
          : 'REJECT'
  const actionableFixes = vetoTriggered
    ? [
        UI_CURSOR_ACTIONABLE_FIX,
        ...(normalizedAudit.evidenceFindings ?? []).map((finding) =>
          redactSecretsLinear(`Interaction audit finding: ${finding}`)
        )
      ]
    : []
  return {
    interactionAudit: normalizedAudit,
    vetoTriggered,
    hardVetoes,
    violationCodes,
    aestheticScore: cappedScore,
    score: cappedScore,
    gradeTier,
    verdict: vetoTriggered ? 'REJECT' : 'PASS',
    passed: !vetoTriggered,
    passedReleaseGate: !vetoTriggered && cappedScore >= AESTHETIC_RELEASE_GATE_SCORE,
    actionableFixes
  }
}
export const AESTHETIC_DIMENSION_SPECS = Object.freeze({
  D1_composition: Object.freeze({ key: 'D1_composition', maxPoints: 20, floorPoints: 14 }),
  D2_color_lut: Object.freeze({ key: 'D2_color_lut', maxPoints: 15, floorPoints: 10.5 }),
  D3_kinetic_type: Object.freeze({ key: 'D3_kinetic_type', maxPoints: 20, floorPoints: 14 }),
  D4_rhythm_av: Object.freeze({ key: 'D4_rhythm_av', maxPoints: 15, floorPoints: 10.5 }),
  D5_hook_arc: Object.freeze({ key: 'D5_hook_arc', maxPoints: 15, floorPoints: 10.5 }),
  D6_visual_purity: Object.freeze({ key: 'D6_visual_purity', maxPoints: 15, floorPoints: 15 })
})

export function evaluatePurityHardGate(telemetry) {
  const violationCodes = []
  const reasonsZh = []
  const audio = telemetry?.audioStats ?? {}
  if (telemetry?.testsrc2Detected) {
    violationCodes.push('TESTSRC2_DETECTED')
    reasonsZh.push('检测到测试信号画面（testsrc2），严禁作为成片交付。')
  }
  if (telemetry?.colorbarOrSyntheticDetected) {
    violationCodes.push('COLORBAR_OR_SYNTHETIC_DETECTED')
    reasonsZh.push('检测到彩条或占位合成图（colorbar/synthetic），必须替换为真实媒体镜头。')
  }
  if (telemetry?.missingClipDetected) {
    violationCodes.push('MISSING_CLIP_DETECTED')
    reasonsZh.push('存在未绑定实拍或生成素材的缺失镜头（missing）。')
  }
  if ((telemetry?.blackFrameRatio ?? 0) > 0) {
    violationCodes.push('BLACK_FRAME_DETECTED')
    reasonsZh.push(`检测到黑帧占比 ${((telemetry.blackFrameRatio ?? 0) * 100).toFixed(2)}% > 0%，必须裁剪或补帧。`)
  }
  if ((telemetry?.overlayCollisionCount ?? 0) > 0) {
    violationCodes.push('OVERLAY_COLLISION_DETECTED')
    reasonsZh.push(`检测到 ${telemetry.overlayCollisionCount} 处字幕/标题/标签安全区重叠碰撞。`)
  }
  if (telemetry?.rawPromptLeakDetected) {
    violationCodes.push('RAW_PROMPT_LEAK_DETECTED')
    reasonsZh.push('检测到原始提示词文本泄漏到成片画面或字幕层。')
  }
  if (telemetry?.primitiveCgDetected) {
    violationCodes.push('PRIMITIVE_TOY_CG_VETO')
    reasonsZh.push('检测到基础几何体或黑底线框拼装英雄主体（Primitive Toy-CG），必须替换为 AI 实拍/生成素材或 Studio PBR .glb 模型。')
  }
  if (telemetry?.faceOrAnatomyArtifactDetected) {
    violationCodes.push('FACE_OR_ANATOMY_ARTIFACT_VETO')
    reasonsZh.push('检测到远景小人脸或人体解剖畸变伪影（Small-Face/Anatomy Artifact），必须改用深色反光玻璃、全遮光头盔、剪影或独立大特写镜头。')
  }
  if (telemetry?.aiSlopMgDetected) {
    violationCodes.push('AI_SLOP_MG_VETO')
    reasonsZh.push('检测到 AI 味动效/字卡，必须改用瑞士网格无框暖白 #F4F2EE + 1px 发丝线 + Alpha=0 电影感排版。')
  }
  if (telemetry?.plasticAiLookDetected) {
    violationCodes.push('PLASTIC_AI_LOOK_VETO')
    reasonsZh.push('检测到塑料 AI 质感（蜡质皮肤、廉价青紫霓虹反光、无阴影塑料材质、过曝高光或机械线性缓动），触发 PLASTIC_AI_LOOK_VETO 否决，必须改为自然光学对比与真实胶片质感。')
  }
  if (telemetry?.collageStyleMismatchDetected) {
    violationCodes.push('COLLAGE_STYLE_MISMATCH_VETO')
    reasonsZh.push('检测到跨镜头拼贴割裂（影调/色温/动势/视线跳变或 PPT 式硬切静音断层），触发 COLLAGE_STYLE_MISMATCH_VETO 否决，必须对齐 Visual Bible 与 J/L-cut 声画缝合。')
  }
  if ((audio.midFilmSilenceGapCount ?? 0) > 0) {
    violationCodes.push('AUDIO_MIDFILM_SILENCE_GAP')
    reasonsZh.push(`检测到 ${audio.midFilmSilenceGapCount} 处片中异常静音断层（最长 ${(audio.maxMidFilmSilenceGapSec ?? 0).toFixed(2)}s），严禁无声 3D/AI 片段直接打断主音轨。`)
  }
  const interactionAuditVeto =
    telemetry?.interactionAudit !== undefined
      ? evaluateInteractionAudit(telemetry.interactionAudit).vetoTriggered
      : false
  if (telemetry?.cursorMisalignmentOrAcausalDetected || interactionAuditVeto) {
    violationCodes.push(UI_CURSOR_VETO_CODE)
    reasonsZh.push(
      '检测到 UI 指针偏位、滑块漂移 (> 4px) 或非因果状态跃迁，触发 UI_CURSOR_MISALIGNMENT_OR_ACAUSAL_STATE 硬否决（美学评分上限 <= 74），必须通过 getBoundingClientRect() + elementFromPoint() 校准并在 t_click - 0.12s、t_click、t_click + 0.25s 检查 1:1 360×360 点击裁切。'
    )
  }
  return {
    passed: violationCodes.length === 0,
    violationCodes,
    reasonsZh
  }
}

function buildRubricDimScore(key, rawEarned, notesZh) {
  const spec = AESTHETIC_DIMENSION_SPECS[key]
  if (typeof rawEarned !== 'number' || !Number.isFinite(rawEarned) || rawEarned < 0 || rawEarned > spec.maxPoints) {
    throw new RangeError(`Invalid aesthetic score for ${key}: expected finite number in [0, ${spec.maxPoints}]`)
  }
  const earned = Math.round(rawEarned * 100) / 100
  return {
    maxPoints: spec.maxPoints,
    floorPoints: spec.floorPoints,
    earnedPoints: earned,
    passedFloor: earned >= spec.floorPoints,
    ...(notesZh ? { notesZh } : {})
  }
}

export function evaluateAestheticRubric(input) {
  const round = input?.round ?? 0
  const rawTelemetry = input?.telemetry ?? {}
  const normalizedInputAudit =
    input?.interactionAudit !== undefined
      ? validateInteractionAudit(input.interactionAudit, 'evaluateAestheticRubric.interactionAudit')
      : undefined
  const normalizedTelemetryAudit =
    rawTelemetry?.interactionAudit !== undefined
      ? validateInteractionAudit(rawTelemetry.interactionAudit, 'evaluateAestheticRubric.telemetry.interactionAudit')
      : undefined
  const telemetry =
    normalizedInputAudit !== undefined
      ? { ...rawTelemetry, interactionAudit: normalizedInputAudit }
      : normalizedTelemetryAudit !== undefined
        ? { ...rawTelemetry, interactionAudit: normalizedTelemetryAudit }
        : rawTelemetry
  if (
    telemetry.crossShotLuminanceJumpMax !== undefined &&
    (typeof telemetry.crossShotLuminanceJumpMax !== 'number' ||
      !Number.isFinite(telemetry.crossShotLuminanceJumpMax) ||
      telemetry.crossShotLuminanceJumpMax < 0)
  ) {
    throw new RangeError('crossShotLuminanceJumpMax must be a finite non-negative number')
  }
  if (
    telemetry.crossShotChromaJumpMax !== undefined &&
    (typeof telemetry.crossShotChromaJumpMax !== 'number' ||
      !Number.isFinite(telemetry.crossShotChromaJumpMax) ||
      telemetry.crossShotChromaJumpMax < 0)
  ) {
    throw new RangeError('crossShotChromaJumpMax must be a finite non-negative number')
  }

  const purity = evaluatePurityHardGate(telemetry)
  const continuityWarningsZh = []
  if (
    telemetry.crossShotLuminanceJumpMax !== undefined &&
    telemetry.crossShotLuminanceJumpMax > CROSS_SHOT_LUMINANCE_JUMP_WARN_THRESHOLD
  ) {
    continuityWarningsZh.push(
      `跨镜头亮度跳变 ${telemetry.crossShotLuminanceJumpMax.toFixed(1)} 超过电影连续性阈值 ${CROSS_SHOT_LUMINANCE_JUMP_WARN_THRESHOLD}。`
    )
  }
  if (
    telemetry.crossShotChromaJumpMax !== undefined &&
    telemetry.crossShotChromaJumpMax > CROSS_SHOT_CHROMA_JUMP_WARN_THRESHOLD
  ) {
    continuityWarningsZh.push(
      `跨镜头色度跳变 ${telemetry.crossShotChromaJumpMax.toFixed(1)} 超过电影连续性阈值 ${CROSS_SHOT_CHROMA_JUMP_WARN_THRESHOLD}。`
    )
  }

  const scores = input?.dimensionScores ?? {
    D1_composition: 18,
    D2_color_lut: 14,
    D3_kinetic_type: 18,
    D4_rhythm_av: 14,
    D5_hook_arc: 14
  }
  const d1 = buildRubricDimScore('D1_composition', scores.D1_composition, input?.dimensionNotesZh?.D1_composition)
  const d2Effective =
    continuityWarningsZh.length > 0
      ? Math.max(0, Math.min(scores.D2_color_lut - 4.5, AESTHETIC_DIMENSION_SPECS.D2_color_lut.floorPoints - 0.5))
      : scores.D2_color_lut
  const d2Note = [input?.dimensionNotesZh?.D2_color_lut, ...continuityWarningsZh].filter(Boolean).join(' ')
  const d2 = buildRubricDimScore('D2_color_lut', d2Effective, d2Note || undefined)
  const d3 = buildRubricDimScore('D3_kinetic_type', scores.D3_kinetic_type, input?.dimensionNotesZh?.D3_kinetic_type)
  const d4 = buildRubricDimScore('D4_rhythm_av', scores.D4_rhythm_av, input?.dimensionNotesZh?.D4_rhythm_av)
  const d5 = buildRubricDimScore('D5_hook_arc', scores.D5_hook_arc, input?.dimensionNotesZh?.D5_hook_arc)
  const rawD6 = purity.passed ? (scores.D6_visual_purity ?? 15) : 0
  const d6 = buildRubricDimScore(
    'D6_visual_purity',
    purity.passed ? rawD6 : 0,
    purity.passed ? input?.dimensionNotesZh?.D6_visual_purity : purity.reasonsZh.join(' ')
  )

  const dimensions = {
    D1_composition: d1,
    D2_color_lut: d2,
    D3_kinetic_type: d3,
    D4_rhythm_av: d4,
    D5_hook_arc: d5,
    D6_visual_purity: d6
  }
  let totalScore =
    Math.round(
      (d1.earnedPoints + d2.earnedPoints + d3.earnedPoints + d4.earnedPoints + d5.earnedPoints + d6.earnedPoints) * 100
    ) / 100
  if (purity.violationCodes.includes(UI_CURSOR_VETO_CODE)) {
    totalScore = Math.min(totalScore, UI_CURSOR_MAX_SCORE_WHEN_VETOED)
  }
  const allFloorsPassed = Object.values(dimensions).every((d) => d.passedFloor)
  const passedReleaseGate = purity.passed && totalScore >= AESTHETIC_RELEASE_GATE_SCORE && allFloorsPassed
  let gradeTier = 'B'
  if (!purity.passed || totalScore < 75) gradeTier = 'REJECT'
  else if (!allFloorsPassed) gradeTier = 'B'
  else if (totalScore >= 90) gradeTier = 'S'
  else if (totalScore >= 85) gradeTier = 'A'

  const surgicalCritiques = [...(input?.surgicalCritiques ?? [])]
  if (!purity.passed && surgicalCritiques.length === 0) {
    if (Array.isArray(input?.violatingShots) && input.violatingShots.length > 0) {
      for (const shot of input.violatingShots) {
        const tc = shot.timecode ?? (shot.atSec !== undefined ? `${shot.atSec.toFixed(2)}s` : '00:00:00:00')
        surgicalCritiques.push({
          clipId: shot.clipId,
          timecodeRange: shot.timecodeRange ?? `${tc}-end`,
          timecode: tc,
          ...(shot.atSec !== undefined ? { atSec: shot.atSec } : {}),
          ...(shot.violationCode ? { violationCode: shot.violationCode } : {}),
          preservePassingShots: true,
          ownerRoleKey: shot.ownerRoleKey ?? 'visual-grade-bot',
          dimensionKey: 'D6_visual_purity',
          issueZh: shot.issueZh ?? purity.reasonsZh.join(' '),
          exactFixPrescriptionZh:
            shot.exactFixPrescriptionZh ??
            `仅局部重做镜头 ${shot.clipId}（@${tc}），保留其余已通过镜头（preserve passing shots），对齐 Visual Bible 后重新抽检接触表。`
        })
      }
    } else {
      const code = purity.violationCodes[0]
      surgicalCritiques.push({
        clipId: code === 'PLASTIC_AI_LOOK_VETO' ? 'shot_plastic_01' : code === 'COLLAGE_STYLE_MISMATCH_VETO' ? 'shot_collage_01' : 'timeline_master',
        timecodeRange: '00:00:00:00-end',
        timecode: '00:00:00:00',
        atSec: 0,
        ...(code ? { violationCode: code } : {}),
        preservePassingShots: true,
        ownerRoleKey: 'color-qa',
        dimensionKey: 'D6_visual_purity',
        issueZh: purity.reasonsZh.join(' '),
        exactFixPrescriptionZh: '仅局部重做异常镜头，保留其余已通过镜头后重新抽检接触表。'
      })
    }
  } else if (continuityWarningsZh.length > 0 && surgicalCritiques.length === 0) {
    surgicalCritiques.push({
      clipId: input?.violatingShots?.[0]?.clipId ?? 'shot_continuity_01',
      timecodeRange: input?.violatingShots?.[0]?.timecodeRange ?? '00:00:00:00-end',
      timecode: input?.violatingShots?.[0]?.timecode ?? '00:00:00:00',
      atSec: input?.violatingShots?.[0]?.atSec ?? 0,
      preservePassingShots: true,
      ownerRoleKey: 'color-qa',
      dimensionKey: 'D2_color_lut',
      issueZh: continuityWarningsZh.join(' '),
      exactFixPrescriptionZh: '按 Visual Bible 主 LUT 与曝光锚点局部微调跳变镜头的色温与亮度衔接，保留其余已通过镜头。'
    })
  }

  return {
    round,
    totalScore,
    gradeTier,
    purityHardGatePassed: purity.passed,
    passedReleaseGate,
    purityViolationReasonsZh: [...purity.reasonsZh],
    ...(purity.violationCodes.includes(UI_CURSOR_VETO_CODE)
      ? {
          hardVetoes: [...purity.violationCodes],
          violationCodes: [...purity.violationCodes]
        }
      : {}),
    ...(continuityWarningsZh.length > 0 ? { continuityWarningsZh } : {}),
    dimensions,
    telemetry,
    surgicalCritiques
  }
}

export const CONTACT_SHEET_COLUMNS = 4
export const CONTACT_SHEET_ROWS = 3
export const CONTACT_SHEET_TILE_COUNT = 12
export const CONTACT_SHEET_TILE_WIDTH = 480
export const CONTACT_SHEET_TILE_HEIGHT = 360
export const CONTACT_SHEET_WIDTH = 1920
export const CONTACT_SHEET_HEIGHT = 1080

export const MAX_SIM_MUTATIONS_PER_CYCLE = 3
export const SIM_ACTIVE_RULE_SOFT_PRUNE_THRESHOLD = 20
export const SIM_ACTIVE_RULE_HARD_CAP = 50
export const SIM_RETRIEVAL_TOP_K = 5
export const AESTHETIC_SIM_FILENAME = 'aesthetic-sim.json'
export const AESTHETIC_SIM_ROLLBACK_FILENAME = 'aesthetic-sim.rollback.json'
export const MAX_CONTACT_SHEET_PREVIEW_BYTES = 8 * 1024 * 1024

const MAX_STORED_ROLLBACK_SNAPSHOTS = 10
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
const ALLOWED_VIDEO_DEMUXERS = 'mov,mp4,m4a,3gp,3g2,mj2,matroska,webm,avi'
const ALLOWED_VIDEO_EXTENSIONS = new Set(['.mp4', '.mov', '.m4v', '.mkv', '.webm', '.avi'])
const FRAME_PLACEHOLDER_PATTERN = /%(?:0?\d*d|\*)/
const RAW_PROMPT_LEAK_REGEX =
  /\b(?:negative\s*prompt|cfg\s*scale|sampler|seed\s*:|--ar\s+\d+:\d+|prompt\s*:)\b/i
const PEM_PRIVATE_KEY_PATTERN = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY-----/i
const FORBIDDEN_PROTO_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

const CREDENTIAL_PATTERNS = Object.freeze([
  /(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{6,}/,
  /github_pat_[A-Za-z0-9_]{6,}/,
  /\bfal_[A-Za-z0-9._:-]{4,}/i,
  /(?:\bAuthorization\s*:\s*Key\s+[A-Za-z0-9._~+/:=-]{4,}|\bKey\s+(?=[A-Za-z0-9._~+/:=-]*[0-9._~+/:=-])[A-Za-z0-9._~+/:=-]{4,})/,
  /\bBearer\s+[A-Za-z0-9._~+/:=-]{4,}/i,
  /\bsk-[A-Za-z0-9_-]{6,}/,
  /\bxox[baprs]-[A-Za-z0-9-]{6,}/,
  /\bAIza[0-9A-Za-z_-]{8,}/,
  /\bya29\.[0-9A-Za-z._-]{8,}/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /(?:api[_-]?key|fal[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|credential|authorization)\s*[:=]\s*[^\s,;'"}\]]+/i
])

const CANDIDATE_DRAWTEXT_FONTS = Object.freeze([
  '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
  '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',
  '/usr/share/fonts/truetype/freefont/FreeSans.ttf',
  '/usr/share/fonts/TTF/DejaVuSans.ttf',
  '/System/Library/Fonts/Supplemental/Arial.ttf',
  '/System/Library/Fonts/Helvetica.ttc',
  '/Library/Fonts/Arial.ttf'
])

export class AestheticMcpError extends Error {
  constructor(code, message, statusCode = 400) {
    super(message)
    this.name = 'AestheticMcpError'
    this.code = code
    this.statusCode = statusCode
  }

  toPayload() {
    return {
      ok: false,
      statusCode: this.statusCode,
      code: this.code,
      messageZh: this.message
    }
  }
}

export function containsPlaintextCredential(value) {
  if (typeof value !== 'string') return false
  if (PEM_PRIVATE_KEY_PATTERN.test(value)) return true
  return CREDENTIAL_PATTERNS.some((pattern) => pattern.test(value))
}

function assertTextContainsNoSecrets(text, label = 'aesthetic-sim.json') {
  if (containsPlaintextCredential(text)) {
    throw new AestheticMcpError(
      'STATE_SECRET_REJECTED',
      `STATE_SECRET_REJECTED: refused to persist plaintext API credential or private key in ${label}`,
      403
    )
  }
}

function isPlainObjectStrict(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

function assertNoForbiddenKeys(obj, label) {
  for (const key of FORBIDDEN_PROTO_KEYS) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      throw new AestheticMcpError(
        'INVALID_SCHEMA',
        `拒绝非法保留字段 ${key}（${label}）。`,
        400
      )
    }
  }
}

function normalizePathForComparison(targetPath, platform = process.platform) {
  let normalized = path.resolve(targetPath).replace(/\\/g, '/')
  if (normalized.length > 1 && normalized.endsWith('/')) {
    normalized = normalized.slice(0, -1)
  }
  if (platform === 'darwin' || platform === 'win32') {
    normalized = normalized.toLowerCase()
  }
  return normalized
}

export function assertBaseSafePath(rawPath, label) {
  if (typeof rawPath !== 'string') {
    throw new AestheticMcpError('INVALID_FILE_PATH', `${label} must be a string path`, 400)
  }
  if (rawPath.includes('\0')) {
    throw new AestheticMcpError('INVALID_FILE_PATH', `${label} must not contain NUL bytes`, 400)
  }
  const trimmed = rawPath.trim()
  if (!trimmed) {
    throw new AestheticMcpError('INVALID_FILE_PATH', `${label} must be a non-empty file path`, 400)
  }
  if (trimmed.startsWith('-')) {
    throw new AestheticMcpError(
      'INVALID_FILE_PATH',
      `${label} cannot start with "-" (CLI flag injection guard)`,
      400
    )
  }
  const rawSegments = trimmed.split(/[\\/]+/)
  if (rawSegments.some((seg) => seg === '..')) {
    throw new AestheticMcpError(
      'SANDBOX_VIOLATION',
      `SANDBOX_VIOLATION: ${label} must not contain ".." path traversal segments`,
      403
    )
  }
  const resolved = path.resolve(trimmed)
  if (path.basename(resolved).startsWith('-')) {
    throw new AestheticMcpError(
      'INVALID_FILE_PATH',
      `${label} basename cannot start with "-" (CLI flag injection guard)`,
      400
    )
  }
  return resolved
}

export async function assertNoUserSymlinkAncestors(absPath) {
  const resolved = path.resolve(absPath)
  const parsed = path.parse(resolved)
  const rel = resolved.slice(parsed.root.length)
  const parts = rel.split(path.sep).filter(Boolean)

  let current = parsed.root
  for (const part of parts) {
    current = path.join(current, part)
    let st
    try {
      st = await lstat(current)
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        break
      }
      throw err
    }
    if (st.isSymbolicLink()) {
      let isAllowedOsRootSymlink = false
      if (process.platform === 'darwin' && (current === '/tmp' || current === '/var')) {
        const canonicalRoot = await realpath(current)
        isAllowedOsRootSymlink =
          (current === '/tmp' && canonicalRoot === '/private/tmp') ||
          (current === '/var' && canonicalRoot === '/private/var')
      }
      if (!isAllowedOsRootSymlink) {
        throw new AestheticMcpError(
          'SANDBOX_VIOLATION',
          `Symlinked ancestor or target path is not allowed: "${current}"`,
          403
        )
      }
    }
  }
}

function assertNoUserSymlinkAncestorsSync(absPath) {
  const resolved = path.resolve(absPath)
  const parsed = path.parse(resolved)
  const rel = resolved.slice(parsed.root.length)
  const parts = rel.split(path.sep).filter(Boolean)

  let current = parsed.root
  for (const part of parts) {
    current = path.join(current, part)
    let st
    try {
      st = fs.lstatSync(current)
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        break
      }
      if (err && (err.code === 'ELOOP' || err.code === 'ENOTDIR')) {
        throw new AestheticMcpError(
          'STATE_SYMLINK_BLOCKED',
          `STATE_SYMLINK_BLOCKED: unsafe ancestor path "${current}" (${err.code})`,
          403
        )
      }
      throw err
    }
    if (st.isSymbolicLink()) {
      let isAllowedOsRootSymlink = false
      if (process.platform === 'darwin' && (current === '/tmp' || current === '/var')) {
        const canonicalRoot = fs.realpathSync(current)
        isAllowedOsRootSymlink =
          (current === '/tmp' && canonicalRoot === '/private/tmp') ||
          (current === '/var' && canonicalRoot === '/private/var')
      }
      if (!isAllowedOsRootSymlink) {
        throw new AestheticMcpError(
          'STATE_SYMLINK_BLOCKED',
          `STATE_SYMLINK_BLOCKED: symlinked ancestor path is not allowed: "${current}"`,
          403
        )
      }
    }
  }
}

function resolveMediaBinary(name, override) {
  if (override !== undefined) {
    const trimmed = String(override).trim()
    if (
      !trimmed ||
      trimmed.startsWith('-') ||
      /[\u0000-\u001f;|&$`<>(){}[\]!*?~"']/.test(trimmed)
    ) {
      throw new AestheticMcpError('INVALID_FILE_PATH', `Invalid ${name} binary path`, 400)
    }
    return trimmed
  }
  const searchDirs = [
    ...(process.env.PATH ?? '').split(path.delimiter),
    '/opt/homebrew/bin',
    '/usr/local/bin'
  ]
  for (const dir of searchDirs) {
    if (!path.isAbsolute(dir)) continue
    const candidate = path.join(dir, name)
    if (existsSync(candidate)) {
      return candidate
    }
  }
  return name
}

function execFileNoShell(binary, args, timeoutMs) {
  return new Promise((resolvePromise, rejectPromise) => {
    execFile(
      binary,
      [...args],
      {
        shell: false,
        timeout: timeoutMs,
        maxBuffer: 16 * 1024 * 1024,
        windowsHide: true
      },
      (error, stdout, stderr) => {
        if (error) {
          rejectPromise(
            new AestheticMcpError(
              'FFMPEG_FAILED',
              `${path.basename(binary)} failed: ${error.message}${stderr ? ` | ${stderr.slice(-500)}` : ''}`,
              500
            )
          )
          return
        }
        resolvePromise({ stdout, stderr })
      }
    )
  })
}

async function probeMediaWithFfprobe(filePath, ffprobeBinary, timeoutMs) {
  const args = [
    '-v',
    'error',
    '-print_format',
    'json',
    '-show_format',
    '-show_streams',
    '-protocol_whitelist',
    'file',
    '-format_whitelist',
    ALLOWED_VIDEO_DEMUXERS,
    path.resolve(filePath)
  ]
  const { stdout } = await execFileNoShell(ffprobeBinary, args, timeoutMs)
  let parsed
  try {
    parsed = JSON.parse(stdout)
  } catch {
    throw new AestheticMcpError('FFPROBE_FAILED', 'ffprobe returned invalid JSON output', 422)
  }
  const streams = Array.isArray(parsed.streams) ? parsed.streams : []
  const videoStreams = streams.filter((s) => s.codec_type === 'video')
  const audioStreams = streams.filter((s) => s.codec_type === 'audio')
  const durationSeconds = Number.parseFloat(parsed.format?.duration ?? '0') || 0
  return {
    durationSeconds,
    videoStreams,
    audioStreams
  }
}

async function assertSafeInputVideoFile(rawPath) {
  if (typeof rawPath !== 'string' || !path.isAbsolute(rawPath.trim())) {
    throw new AestheticMcpError(
      'INVALID_FILE_PATH',
      'videoPath must be a valid absolute file path',
      400
    )
  }
  const safePath = assertBaseSafePath(rawPath, 'contactSheetVideo')
  const ext = path.extname(safePath).toLowerCase()
  if (!ALLOWED_VIDEO_EXTENSIONS.has(ext)) {
    throw new AestheticMcpError(
      'UNSUPPORTED_EXTENSION',
      `Unsupported contact sheet video extension: "${ext}"`,
      400
    )
  }
  if (FRAME_PLACEHOLDER_PATTERN.test(path.basename(safePath))) {
    throw new AestheticMcpError(
      'INVALID_FILE_PATH',
      'videoPath must not contain frame-sequence placeholders',
      400
    )
  }
  await assertNoUserSymlinkAncestors(safePath)
  let st
  try {
    st = await lstat(safePath)
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      throw new AestheticMcpError(
        'INVALID_FILE_PATH',
        `videoPath does not exist: "${safePath}"`,
        404
      )
    }
    throw err
  }
  if (st.isSymbolicLink() || !st.isFile()) {
    throw new AestheticMcpError(
      'SANDBOX_VIOLATION',
      'videoPath must be a regular file, not a symlink',
      403
    )
  }
  const parentDir = path.dirname(safePath)
  const parentStat = await lstat(parentDir)
  if (parentStat.isSymbolicLink() || !parentStat.isDirectory()) {
    throw new AestheticMcpError(
      'SANDBOX_VIOLATION',
      'videoPath parent directory must not be a symlink',
      403
    )
  }
  const canonicalParent = await realpath(parentDir)
  const canonical = await realpath(safePath)
  if (canonical !== path.join(canonicalParent, path.basename(safePath))) {
    throw new AestheticMcpError(
      'SANDBOX_VIOLATION',
      'videoPath resolves outside its canonical parent directory',
      403
    )
  }
  return canonical
}

async function assertSafeOutputPngPath(rawPath) {
  if (typeof rawPath !== 'string' || !path.isAbsolute(rawPath.trim())) {
    throw new AestheticMcpError(
      'INVALID_FILE_PATH',
      'outputPngPath must be a valid absolute file path',
      400
    )
  }
  const safePath = assertBaseSafePath(rawPath, 'contactSheetOutput')
  if (path.extname(safePath).toLowerCase() !== '.png') {
    throw new AestheticMcpError(
      'UNSUPPORTED_EXTENSION',
      'outputPngPath must use .png extension',
      400
    )
  }
  if (FRAME_PLACEHOLDER_PATTERN.test(safePath)) {
    throw new AestheticMcpError(
      'INVALID_FILE_PATH',
      'outputPngPath must not contain frame-sequence placeholders',
      400
    )
  }
  await assertNoUserSymlinkAncestors(safePath)
  const parentDir = path.dirname(safePath)
  await mkdir(parentDir, { recursive: true })
  const parentStat = await lstat(parentDir)
  if (parentStat.isSymbolicLink() || !parentStat.isDirectory()) {
    throw new AestheticMcpError(
      'SANDBOX_VIOLATION',
      'outputPngPath parent directory must not be a symlink',
      403
    )
  }
  const canonicalParent = await realpath(parentDir)
  const canonicalTarget = path.join(canonicalParent, path.basename(safePath))
  try {
    const existing = await lstat(canonicalTarget)
    if (existing.isSymbolicLink() || !existing.isFile()) {
      throw new AestheticMcpError(
        'SANDBOX_VIOLATION',
        'outputPngPath exists and is not a regular file',
        403
      )
    }
  } catch (err) {
    if (!err || err.code !== 'ENOENT') {
      throw err
    }
  }
  return canonicalTarget
}

export async function readPngDimensions(pngPathOrBuffer) {
  const buf = typeof pngPathOrBuffer === 'string' ? await readFile(pngPathOrBuffer) : pngPathOrBuffer
  if (buf.length < 24 || !PNG_MAGIC.every((byte, idx) => buf[idx] === byte)) {
    throw new AestheticMcpError('INVALID_FILE_PATH', 'Invalid PNG header signature', 422)
  }
  const ihdrType = buf.subarray(12, 16).toString('ascii')
  if (ihdrType !== 'IHDR') {
    throw new AestheticMcpError('INVALID_FILE_PATH', `Expected IHDR chunk, found "${ihdrType}"`, 422)
  }
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20)
  }
}

function resolveDrawtextFontFile() {
  for (const candidate of CANDIDATE_DRAWTEXT_FONTS) {
    if (existsSync(candidate) && !/[':\\\n\r]/.test(candidate)) {
      return candidate
    }
  }
  return null
}

function sanitizeDrawtextLabel(raw) {
  return String(raw)
    .replace(/[\u0000-\u001f\u007f:'"\\%;[\],]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 48)
}

function formatShortTc(sec) {
  const clamped = Math.max(0, sec)
  const mins = Math.floor(clamped / 60)
  const rem = clamped - mins * 60
  return `${String(mins).padStart(2, '0')}m${rem.toFixed(2).padStart(5, '0')}s`
}

export function selectContactSheetTimestamps(durationSec, metadata, fps = 24) {
  const safeEndMargin = Math.max(0.1, 2 / Math.max(1, fps))
  const maxSeek = Math.max(0, durationSec - safeEndMargin)
  const clampTime = (t) => Math.round(Math.max(0, Math.min(maxSeek, t)) * 1000) / 1000

  const priorityCandidates = [clampTime(0.5), clampTime(2.5), clampTime(maxSeek)]

  for (const clip of metadata?.clips ?? []) {
    if (
      Number.isFinite(clip.startSec) &&
      Number.isFinite(clip.endSec) &&
      clip.endSec > clip.startSec
    ) {
      priorityCandidates.push(clampTime((clip.startSec + clip.endSec) / 2))
      priorityCandidates.push(clampTime(clip.endSec - 0.08))
    }
  }
  for (const t of metadata?.subtitleTimestampsSec ?? []) {
    if (Number.isFinite(t)) priorityCandidates.push(clampTime(t))
  }
  for (const t of metadata?.overlayTimestampsSec ?? []) {
    if (Number.isFinite(t)) priorityCandidates.push(clampTime(t))
  }

  const minSpacing = durationSec >= 0.8 ? 0.05 : 0
  const unique = []
  const tryPush = (t) => {
    if (minSpacing > 0 && unique.some((u) => Math.abs(u - t) < minSpacing)) {
      return false
    }
    unique.push(t)
    return true
  }

  for (const cand of priorityCandidates) {
    if (unique.length >= CONTACT_SHEET_TILE_COUNT) break
    tryPush(cand)
  }

  const slotsNeeded = CONTACT_SHEET_TILE_COUNT - unique.length
  if (slotsNeeded > 0) {
    for (let k = 1; k <= slotsNeeded; k++) {
      const t = clampTime((maxSeek * k) / (slotsNeeded + 1))
      tryPush(t)
    }
  }

  while (unique.length < CONTACT_SHEET_TILE_COUNT && minSpacing > 0) {
    const sorted = [...unique].sort((a, b) => a - b)
    const anchors = [0, ...sorted, maxSeek]
    let bestMid = -1
    let bestGap = 0
    for (let i = 1; i < anchors.length; i++) {
      const gap = anchors[i] - anchors[i - 1]
      if (gap > bestGap) {
        bestGap = gap
        bestMid = clampTime((anchors[i - 1] + anchors[i]) / 2)
      }
    }
    if (bestGap < minSpacing * 2 || bestMid < 0 || !tryPush(bestMid)) {
      break
    }
  }

  while (unique.length < CONTACT_SHEET_TILE_COUNT) {
    const idx = unique.length
    unique.push(clampTime((maxSeek * idx) / Math.max(1, CONTACT_SHEET_TILE_COUNT - 1)))
  }

  unique.sort((a, b) => a - b)
  return unique.slice(0, CONTACT_SHEET_TILE_COUNT)
}

function resolveClipIdAtTime(timeSec, clips) {
  if (!clips || clips.length === 0) return 'master'
  const matched = clips.find((c) => timeSec >= c.startSec - 0.02 && timeSec <= c.endSec + 0.02)
  return matched?.clipId ?? clips[0].clipId
}

export function validateAestheticContactSheetMetadata(metadata) {
  if (metadata === undefined) return
  if (!isPlainObjectStrict(metadata)) {
    throw new AestheticMcpError('INVALID_SCHEMA', 'metadata must be a JSON object', 400)
  }
  for (const numField of ['crossShotLuminanceJumpMax', 'crossShotChromaJumpMax', 'meanBeatOffsetFrames']) {
    const val = metadata[numField]
    if (val !== undefined && (typeof val !== 'number' || !Number.isFinite(val) || val < 0)) {
      throw new AestheticMcpError(
        'INVALID_SCHEMA',
        `metadata.${numField} must be a finite non-negative number`,
        400
      )
    }
  }
  if (
    metadata.overlayCollisionCount !== undefined &&
    (typeof metadata.overlayCollisionCount !== 'number' ||
      !Number.isInteger(metadata.overlayCollisionCount) ||
      metadata.overlayCollisionCount < 0)
  ) {
    throw new AestheticMcpError(
      'INVALID_SCHEMA',
      'metadata.overlayCollisionCount must be a non-negative integer',
      400
    )
  }
  for (const boolField of [
    'colorbarOrSyntheticDetected',
    'testsrc2Detected',
    'missingClipDetected',
    'rawPromptLeakDetected',
    'plasticAiLookDetected',
    'collageStyleMismatchDetected'
  ]) {
    const val = metadata[boolField]
    if (val !== undefined && typeof val !== 'boolean') {
      throw new AestheticMcpError('INVALID_SCHEMA', `metadata.${boolField} must be a boolean`, 400)
    }
  }
  for (const arrField of ['subtitleTimestampsSec', 'overlayTimestampsSec', 'beatTimesSec', 'cutTimesSec']) {
    const arr = metadata[arrField]
    if (arr !== undefined) {
      if (!Array.isArray(arr) || arr.some((n) => typeof n !== 'number' || !Number.isFinite(n) || n < 0)) {
        throw new AestheticMcpError(
          'INVALID_SCHEMA',
          `metadata.${arrField} must be an array of finite non-negative numbers`,
          400
        )
      }
    }
  }
  if (metadata.visibleCaptions !== undefined) {
    if (!Array.isArray(metadata.visibleCaptions) || metadata.visibleCaptions.some((cap) => typeof cap !== 'string')) {
      throw new AestheticMcpError('INVALID_SCHEMA', 'metadata.visibleCaptions must be an array of strings', 400)
    }
  }
  if (metadata.clips !== undefined) {
    if (!Array.isArray(metadata.clips) || metadata.clips.length > 500) {
      throw new AestheticMcpError('INVALID_SCHEMA', 'metadata.clips must be an array with length <= 500', 400)
    }
    for (const clip of metadata.clips) {
      if (!isPlainObjectStrict(clip)) {
        throw new AestheticMcpError('INVALID_SCHEMA', 'metadata.clips entries must be JSON objects', 400)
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
        throw new AestheticMcpError('INVALID_SCHEMA', 'metadata.clips entry requires valid clipId/startSec/endSec', 400)
      }
      for (const clipBool of [
        'isSyntheticOrColorbar',
        'isTestsrc2',
        'isMissing',
        'isPlasticAiLook',
        'isCollageMismatch'
      ]) {
        if (clip[clipBool] !== undefined && typeof clip[clipBool] !== 'boolean') {
          throw new AestheticMcpError('INVALID_SCHEMA', `metadata.clips[].${clipBool} must be a boolean`, 400)
        }
      }
    }
  }
}

function parseTelemetryFromFfmpegStderr(stderr, durationSec, hasAudio, fps, metadata) {
  let totalBlackSec = 0
  for (const match of stderr.matchAll(/black_duration:([0-9]+(?:\.[0-9]+)?)/g)) {
    const dur = Number.parseFloat(match[1] ?? '0')
    if (Number.isFinite(dur) && dur > 0) {
      totalBlackSec += dur
    }
  }
  const blackFrameRatio = Math.min(1, Math.max(0, totalBlackSec / Math.max(durationSec, 0.001)))

  const yavgs = []
  for (const match of stderr.matchAll(/lavfi\.signalstats\.YAVG=([0-9]+(?:\.[0-9]+)?)/g)) {
    const v = Number.parseFloat(match[1] ?? '')
    if (Number.isFinite(v)) yavgs.push(v)
  }

  const yhighs = []
  for (const match of stderr.matchAll(/lavfi\.signalstats\.YHIGH=([0-9]+(?:\.[0-9]+)?)/g)) {
    const v = Number.parseFloat(match[1] ?? '')
    if (Number.isFinite(v)) yhighs.push(v)
  }

  const ymaxs = []
  for (const match of stderr.matchAll(/lavfi\.signalstats\.YMAX=([0-9]+(?:\.[0-9]+)?)/g)) {
    const v = Number.parseFloat(match[1] ?? '')
    if (Number.isFinite(v)) ymaxs.push(v)
  }

  const meanYavg =
    yavgs.length > 0
      ? Math.min(255, Math.max(0, yavgs.reduce((acc, v) => acc + v, 0) / yavgs.length))
      : 0

  let clippedFrames = 0
  const statCount = Math.max(yhighs.length, ymaxs.length)
  for (let i = 0; i < statCount; i++) {
    const yh = yhighs[i] ?? 0
    const ym = ymaxs[i] ?? 0
    if (yh >= 246 || (ym >= 254 && yh >= 238)) {
      clippedFrames += 1
    }
  }
  const clipHighRatio = statCount > 0 ? clippedFrames / statCount : 0

  let maxSceneLumaJump = 0
  for (let i = 1; i < yavgs.length; i++) {
    const jump = Math.abs(yavgs[i] - yavgs[i - 1])
    if (jump > maxSceneLumaJump) maxSceneLumaJump = jump
  }

  let integratedLufs = -70
  let truePeakDbtp = -70
  if (hasAudio) {
    const summaryLufs = /Integrated loudness:\s*I:\s*([+-]?\d+(?:\.\d+)?)\s*LUFS/i.exec(stderr)
    if (summaryLufs?.[1]) {
      integratedLufs = Number.parseFloat(summaryLufs[1])
    } else {
      const allI = [...stderr.matchAll(/\bI:\s*([+-]?\d+(?:\.\d+)?)\s*LUFS/g)]
      const last = allI[allI.length - 1]?.[1]
      if (last) integratedLufs = Number.parseFloat(last)
    }

    const summaryPeak =
      /True peak:\s*Peak:\s*([+-]?\d+(?:\.\d+)?)\s*dBFS/i.exec(stderr) ??
      /\bPeak:\s*([+-]?\d+(?:\.\d+)?)\s*dBFS/i.exec(stderr)
    if (summaryPeak?.[1]) {
      truePeakDbtp = Number.parseFloat(summaryPeak[1])
    } else {
      const allTpk = [...stderr.matchAll(/\bTPK:\s*([+-]?\d+(?:\.\d+)?)\s*dBFS/g)]
      const last = allTpk[allTpk.length - 1]?.[1]
      if (last) truePeakDbtp = Number.parseFloat(last)
    }
  }

  let meanBeatOffsetFrames = metadata?.meanBeatOffsetFrames ?? 0
  if (
    metadata?.meanBeatOffsetFrames === undefined &&
    metadata?.beatTimesSec &&
    metadata.beatTimesSec.length > 0 &&
    metadata?.cutTimesSec &&
    metadata.cutTimesSec.length > 0
  ) {
    let totalSecOffset = 0
    for (const cut of metadata.cutTimesSec) {
      let minDist = Number.POSITIVE_INFINITY
      for (const beat of metadata.beatTimesSec) {
        const d = Math.abs(cut - beat)
        if (d < minDist) minDist = d
      }
      totalSecOffset += Number.isFinite(minDist) ? minDist : 0
    }
    const meanSec = totalSecOffset / metadata.cutTimesSec.length
    meanBeatOffsetFrames = Math.round(meanSec * fps * 100) / 100
  }

  const uavgs = []
  for (const match of stderr.matchAll(/lavfi\.signalstats\.UAVG=([0-9]+(?:\.[0-9]+)?)/g)) {
    const v = Number.parseFloat(match[1] ?? '')
    if (Number.isFinite(v)) uavgs.push(v)
  }
  const vavgs = []
  for (const match of stderr.matchAll(/lavfi\.signalstats\.VAVG=([0-9]+(?:\.[0-9]+)?)/g)) {
    const v = Number.parseFloat(match[1] ?? '')
    if (Number.isFinite(v)) vavgs.push(v)
  }

  let maxSceneChromaJump = 0
  const chromaCount = Math.min(uavgs.length, vavgs.length)
  for (let i = 1; i < chromaCount; i++) {
    const du = uavgs[i] - uavgs[i - 1]
    const dv = vavgs[i] - vavgs[i - 1]
    const jump = Math.hypot(du, dv)
    if (jump > maxSceneChromaJump) maxSceneChromaJump = jump
  }

  validateAestheticContactSheetMetadata(metadata)

  const colorbarOrSyntheticDetected =
    Boolean(metadata?.colorbarOrSyntheticDetected) ||
    Boolean(metadata?.clips?.some((c) => c.isSyntheticOrColorbar))
  const testsrc2Detected =
    Boolean(metadata?.testsrc2Detected) || Boolean(metadata?.clips?.some((c) => c.isTestsrc2))
  const missingClipDetected =
    Boolean(metadata?.missingClipDetected) || Boolean(metadata?.clips?.some((c) => c.isMissing))
  const rawPromptLeakDetected =
    Boolean(metadata?.rawPromptLeakDetected) ||
    Boolean(metadata?.visibleCaptions?.some((cap) => RAW_PROMPT_LEAK_REGEX.test(cap)))
  const plasticAiLookDetected =
    Boolean(metadata?.plasticAiLookDetected) ||
    Boolean(metadata?.clips?.some((c) => c.isPlasticAiLook))
  const collageStyleMismatchDetected =
    Boolean(metadata?.collageStyleMismatchDetected) ||
    Boolean(metadata?.clips?.some((c) => c.isCollageMismatch))
  const crossShotLuminanceJumpMax =
    metadata?.crossShotLuminanceJumpMax !== undefined
      ? metadata.crossShotLuminanceJumpMax
      : Array.isArray(metadata?.clips) && metadata.clips.length >= 2
        ? Math.round(maxSceneLumaJump * 100) / 100
        : undefined
  const crossShotChromaJumpMax =
    metadata?.crossShotChromaJumpMax !== undefined
      ? metadata.crossShotChromaJumpMax
      : Array.isArray(metadata?.clips) && metadata.clips.length >= 2 && chromaCount >= 2
        ? Math.round(maxSceneChromaJump * 100) / 100
        : undefined
  const overlayCollisionCount = Math.max(0, Math.trunc(metadata?.overlayCollisionCount ?? 0))

  return {
    blackFrameRatio: Math.round(blackFrameRatio * 10000) / 10000,
    colorbarOrSyntheticDetected,
    overlayCollisionCount,
    rawPromptLeakDetected,
    missingClipDetected,
    testsrc2Detected,
    plasticAiLookDetected,
    collageStyleMismatchDetected,
    ...(crossShotLuminanceJumpMax !== undefined ? { crossShotLuminanceJumpMax } : {}),
    ...(crossShotChromaJumpMax !== undefined ? { crossShotChromaJumpMax } : {}),
    lumaStats: {
      meanYavg: Math.round(meanYavg * 100) / 100,
      clipHighRatio: Math.round(clipHighRatio * 10000) / 10000,
      maxSceneLumaJump: Math.round(maxSceneLumaJump * 100) / 100
    },
    audioStats: {
      integratedLufs,
      truePeakDbtp,
      meanBeatOffsetFrames
    }
  }
}

export async function extractAestheticContactSheet(input) {
  if (!isPlainObjectStrict(input)) {
    throw new AestheticMcpError('INVALID_SCHEMA', 'extractAestheticContactSheet input must be an object', 400)
  }
  assertNoForbiddenKeys(input, 'ovs_extract_aesthetic_contact_sheet')
  validateAestheticContactSheetMetadata(input.metadata)

  const startedAt = Date.now()
  const timeoutMs = Math.max(1000, Math.min(60_000, Math.trunc(input.timeoutMs ?? 20_000)))
  const ffmpegBin = resolveMediaBinary('ffmpeg', input.ffmpegBinary ?? process.env.OVS_FFMPEG_BINARY)
  const ffprobeBin = resolveMediaBinary('ffprobe', input.ffprobeBinary ?? process.env.OVS_FFPROBE_BINARY)

  const canonicalVideo = await assertSafeInputVideoFile(input.videoPath)
  const sheetSlug = createHash('sha256')
    .update(`${canonicalVideo}:${Date.now()}:${randomBytes(4).toString('hex')}`)
    .digest('hex')
    .slice(0, 12)
  const rawOutputPngPath =
    input.outputPngPath ??
    path.join(resolveHealthyTmpDir(), 'ovs-mcp-contact-sheets', `run_${sheetSlug}`, `sheet_${sheetSlug}.png`)
  const outputPngPath = await assertSafeOutputPngPath(rawOutputPngPath)

  const info = await probeMediaWithFfprobe(canonicalVideo, ffprobeBin, timeoutMs)
  const videoStream = info.videoStreams[0]
  if (!videoStream || !(info.durationSeconds > 0)) {
    throw new AestheticMcpError(
      'FFPROBE_FAILED',
      `Cannot extract contact sheet: video stream or duration missing in "${path.basename(canonicalVideo)}"`,
      422
    )
  }
  const [fpsNum = 24, fpsDen = 1] = String(videoStream.avg_frame_rate ?? '24/1')
    .split('/')
    .map(Number)
  const fps = Number.isFinite(fpsNum / fpsDen) && fpsNum / fpsDen > 0 ? fpsNum / fpsDen : 24
  const hasAudio = info.audioStreams.length > 0

  const sampleTimestampsSec = selectContactSheetTimestamps(info.durationSeconds, input.metadata, fps)
  const tileLabels = sampleTimestampsSec.map((t) => {
    const clipId = resolveClipIdAtTime(t, input.metadata?.clips)
    return sanitizeDrawtextLabel(`${formatShortTc(t)} ${clipId}`)
  })

  const fontFile = resolveDrawtextFontFile()
  const buildSheetArgs = (includeDrawtext) => {
    const seekInputArgs = ['-hide_banner', '-y']
    const filterParts = []
    const stackInputs = []
    const layoutCoords = []
    const fontArg = fontFile ? `fontfile='${fontFile}':` : ''

    for (let i = 0; i < CONTACT_SHEET_TILE_COUNT; i++) {
      const ts = sampleTimestampsSec[i] ?? 0
      const label = tileLabels[i] ?? `tile_${i + 1}`
      seekInputArgs.push('-ss', ts.toFixed(3), '-i', canonicalVideo)

      const drawtextClause = includeDrawtext
        ? `,drawtext=${fontArg}text='${label}':x=10:y=336:fontsize=15:fontcolor=white`
        : ''
      filterParts.push(
        `[${i}:v]trim=end_frame=1,setpts=PTS-STARTPTS,` +
          `scale=${CONTACT_SHEET_TILE_WIDTH}:${CONTACT_SHEET_TILE_HEIGHT}:force_original_aspect_ratio=decrease:flags=fast_bilinear,` +
          `pad=${CONTACT_SHEET_TILE_WIDTH}:${CONTACT_SHEET_TILE_HEIGHT}:(ow-iw)/2:(oh-ih)/2:color=0x0b0f19,` +
          `setsar=1,drawbox=x=0:y=328:w=${CONTACT_SHEET_TILE_WIDTH}:h=32:color=black@0.65:t=fill` +
          `${drawtextClause}[t${i}]`
      )
      stackInputs.push(`[t${i}]`)
      const col = i % CONTACT_SHEET_COLUMNS
      const row = Math.floor(i / CONTACT_SHEET_COLUMNS)
      layoutCoords.push(`${col * CONTACT_SHEET_TILE_WIDTH}_${row * CONTACT_SHEET_TILE_HEIGHT}`)
    }

    filterParts.push(
      `${stackInputs.join('')}xstack=inputs=${CONTACT_SHEET_TILE_COUNT}:layout=${layoutCoords.join('|')}[out]`
    )

    return [
      ...seekInputArgs,
      '-filter_complex',
      filterParts.join(';'),
      '-map',
      '[out]',
      '-frames:v',
      '1',
      '-update',
      '1',
      outputPngPath
    ]
  }

  const videoTelemetryArgs = [
    '-hide_banner',
    '-nostats',
    '-an',
    '-i',
    canonicalVideo,
    '-vf',
    'fps=4,scale=320:-2:flags=fast_bilinear,blackdetect=d=0.04:pix_th=0.10,signalstats,metadata=mode=print',
    '-f',
    'null',
    '-'
  ]

  const audioTelemetryArgs = [
    '-hide_banner',
    '-nostats',
    '-vn',
    '-i',
    canonicalVideo,
    '-af',
    'ebur128=peak=true',
    '-f',
    'null',
    '-'
  ]

  const runContactSheetWithFontFallback = async () => {
    try {
      await execFileNoShell(ffmpegBin, buildSheetArgs(true), timeoutMs)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      if (/drawtext|font|fontconfig|freetype|No such filter/i.test(msg)) {
        await execFileNoShell(ffmpegBin, buildSheetArgs(false), timeoutMs)
        return
      }
      throw err
    }
  }

  const fullResFilenames = [
    'fullres_inspect_01.png',
    'fullres_inspect_02.png',
    'fullres_inspect_03.png'
  ]
  const outputDir = path.dirname(outputPngPath)
  const fullResPaths = await Promise.all(
    fullResFilenames.map((name) => assertSafeOutputPngPath(path.join(outputDir, name)))
  )
  const safeEndMargin = Math.max(0.1, 2 / Math.max(1, fps))
  const maxSeek = Math.max(0, info.durationSeconds - safeEndMargin)
  const clampInspectionTs = (t) => Math.round(Math.max(0, Math.min(maxSeek, t)) * 1000) / 1000
  const inspectionTimestamps = [
    clampInspectionTs(Math.min(0.5, info.durationSeconds * 0.15)),
    clampInspectionTs(info.durationSeconds * 0.5),
    clampInspectionTs(info.durationSeconds * 0.85)
  ]
  const fullResArgs = [
    '-hide_banner',
    '-y',
    '-ss',
    inspectionTimestamps[0].toFixed(3),
    '-i',
    canonicalVideo,
    '-ss',
    inspectionTimestamps[1].toFixed(3),
    '-i',
    canonicalVideo,
    '-ss',
    inspectionTimestamps[2].toFixed(3),
    '-i',
    canonicalVideo,
    '-map',
    '0:v:0',
    '-frames:v',
    '1',
    '-update',
    '1',
    fullResPaths[0],
    '-map',
    '1:v:0',
    '-frames:v',
    '1',
    '-update',
    '1',
    fullResPaths[1],
    '-map',
    '2:v:0',
    '-frames:v',
    '1',
    '-update',
    '1',
    fullResPaths[2]
  ]

  const [, , videoTelemetryRes, audioTelemetryRes] = await Promise.all([
    runContactSheetWithFontFallback(),
    execFileNoShell(ffmpegBin, fullResArgs, timeoutMs),
    execFileNoShell(ffmpegBin, videoTelemetryArgs, timeoutMs),
    hasAudio
      ? execFileNoShell(ffmpegBin, audioTelemetryArgs, timeoutMs)
      : Promise.resolve({ stdout: '', stderr: '' })
  ])

  const [dims, ...fullResDims] = await Promise.all([
    readPngDimensions(outputPngPath),
    ...fullResPaths.map((p) => readPngDimensions(p))
  ])
  if (dims.width !== CONTACT_SHEET_WIDTH || dims.height !== CONTACT_SHEET_HEIGHT) {
    throw new AestheticMcpError(
      'FFMPEG_FAILED',
      `Expected ${CONTACT_SHEET_WIDTH}x${CONTACT_SHEET_HEIGHT} contact sheet PNG, got ${dims.width}x${dims.height}`,
      500
    )
  }
  for (let i = 0; i < fullResDims.length; i += 1) {
    const fd = fullResDims[i]
    if (!fd || fd.width <= 0 || fd.height <= 0) {
      throw new AestheticMcpError(
        'FFMPEG_FAILED',
        `Invalid full-res inspection PNG dimensions for "${path.basename(fullResPaths[i])}"`,
        500
      )
    }
  }

  const combinedTelemetryStderr = hasAudio
    ? `${videoTelemetryRes.stderr}\n${audioTelemetryRes.stderr}`
    : videoTelemetryRes.stderr

  const telemetry = parseTelemetryFromFfmpegStderr(
    combinedTelemetryStderr,
    info.durationSeconds,
    hasAudio,
    fps,
    input.metadata
  )
  const rubricGate = evaluateAestheticRubric({
    round: 0,
    telemetry
  })

  let previewDataUrl
  if (input.includePreviewDataUrl === true) {
    const pngBytes = await readFile(outputPngPath)
    if (pngBytes.byteLength > MAX_CONTACT_SHEET_PREVIEW_BYTES) {
      throw new AestheticMcpError(
        'PAYLOAD_TOO_LARGE',
        `Contact sheet PNG (${pngBytes.byteLength} bytes) exceeds preview limit (${MAX_CONTACT_SHEET_PREVIEW_BYTES} bytes)`,
        400
      )
    }
    previewDataUrl = `data:image/png;base64,${pngBytes.toString('base64')}`
  }

  return {
    ok: true,
    contactSheetPngPath: outputPngPath,
    fullResInspectionFrames: fullResPaths,
    width: dims.width,
    height: dims.height,
    durationSec: info.durationSeconds,
    fps,
    sampleTimestampsSec,
    tileLabels,
    elapsedMs: Date.now() - startedAt,
    telemetry,
    purityEvaluation: {
      passed: rubricGate.purityHardGatePassed,
      violationCodes: evaluatePurityHardGate(telemetry).violationCodes,
      reasonsZh: rubricGate.purityViolationReasonsZh,
      continuityWarningsZh: rubricGate.continuityWarningsZh ?? [],
      gradeTier: rubricGate.gradeTier,
      passedReleaseGate: rubricGate.passedReleaseGate
    },
    ...(previewDataUrl ? { previewDataUrl } : {})
  }
}

// ============================================================================
// Bounded Creative SIM Store (`~/.orca/video-studio/aesthetic-sim.json`)
// ============================================================================

export function canonicalJsonStringify(value) {
  if (typeof value === 'number' && !Number.isFinite(value)) {
    throw new RangeError(`canonicalJsonStringify cannot serialize non-finite number: ${String(value)}`)
  }
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value)
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => (item === undefined ? 'null' : canonicalJsonStringify(item))).join(',')}]`
  }
  const keys = Object.keys(value)
    .filter((k) => value[k] !== undefined)
    .sort()
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJsonStringify(value[k])}`).join(',')}}`
}

export function sha256Hex(input) {
  return createHash('sha256').update(input, 'utf8').digest('hex')
}

export function normalizeSimDirective(directive) {
  return String(directive)
    .trim()
    .toLowerCase()
    .replace(/[\s\u3000]+/g, ' ')
    .replace(/[，。！？、；：""''（）【】,.!?;:"'()[\]]/g, '')
}

export function computeSimRuleDedupKey(rule) {
  return [
    String(rule.scopeTag).trim().toLowerCase(),
    String(rule.problemClass).trim().toLowerCase(),
    normalizeSimDirective(rule.actionableDirectiveZh)
  ].join('::')
}

export function computeSimRuleWeight(rule) {
  const delta = rule.afterScore - rule.beforeScore
  return delta * 2 + rule.afterScore * 0.05
}

export function computeSimSnapshotHash(rules) {
  return sha256Hex(canonicalJsonStringify(rules))
}

function validateCreativeSimRule(raw) {
  if (!isPlainObjectStrict(raw)) {
    throw new AestheticMcpError('INVALID_SCHEMA', 'CreativeSimRule must be an object', 400)
  }
  assertNoForbiddenKeys(raw, 'CreativeSimRule')
  const allowed = new Set([
    'ruleId',
    'createdAtIso',
    'scopeTag',
    'problemClass',
    'hypothesisZh',
    'actionableDirectiveZh',
    'beforeScore',
    'afterScore',
    'rollbackSnapshotHash',
    'status'
  ])
  for (const key of Object.keys(raw)) {
    if (!allowed.has(key)) {
      throw new AestheticMcpError('INVALID_SCHEMA', `CreativeSimRule rejects unknown field "${key}"`, 400)
    }
  }
  for (const field of ['ruleId', 'createdAtIso', 'scopeTag', 'problemClass', 'hypothesisZh', 'rollbackSnapshotHash']) {
    if (typeof raw[field] !== 'string' || !raw[field].trim()) {
      throw new AestheticMcpError('INVALID_SCHEMA', `CreativeSimRule.${field} must be a non-empty string`, 400)
    }
  }
  if (typeof raw.actionableDirectiveZh !== 'string') {
    throw new AestheticMcpError('INVALID_SCHEMA', 'CreativeSimRule.actionableDirectiveZh must be a string', 400)
  }
  const directive = raw.actionableDirectiveZh.trim()
  if (!directive || directive.length > 140) {
    throw new AestheticMcpError(
      'INVALID_SCHEMA',
      'CreativeSimRule.actionableDirectiveZh must be 1..140 characters',
      400
    )
  }
  for (const scoreField of ['beforeScore', 'afterScore']) {
    const val = raw[scoreField]
    if (typeof val !== 'number' || !Number.isFinite(val) || val < 0 || val > 100) {
      throw new AestheticMcpError(
        'INVALID_SCHEMA',
        `CreativeSimRule.${scoreField} must be a finite number in [0, 100]`,
        400
      )
    }
  }
  if (raw.status !== 'ADOPTED' && raw.status !== 'ROLLED_BACK') {
    throw new AestheticMcpError('INVALID_SCHEMA', 'CreativeSimRule.status must be ADOPTED or ROLLED_BACK', 400)
  }
  return {
    ruleId: raw.ruleId,
    createdAtIso: raw.createdAtIso,
    scopeTag: raw.scopeTag,
    problemClass: raw.problemClass,
    hypothesisZh: raw.hypothesisZh,
    actionableDirectiveZh: directive,
    beforeScore: raw.beforeScore,
    afterScore: raw.afterScore,
    rollbackSnapshotHash: raw.rollbackSnapshotHash,
    status: raw.status
  }
}

function validateSnapshotObject(raw) {
  if (!isPlainObjectStrict(raw)) return null
  if (raw.schemaVersion !== 1) return null
  if (typeof raw.updatedAtIso !== 'string' || !raw.updatedAtIso.trim()) return null
  if (typeof raw.snapshotHash !== 'string' || !raw.snapshotHash.trim()) return null
  if (!Array.isArray(raw.rules)) return null
  try {
    const rules = raw.rules.map(validateCreativeSimRule)
    return {
      schemaVersion: 1,
      updatedAtIso: raw.updatedAtIso,
      snapshotHash: raw.snapshotHash,
      rules
    }
  } catch {
    return null
  }
}

export function pruneActiveCreativeSimRules(rules, options = {}) {
  const hardCapRaw = options.hardCap ?? SIM_ACTIVE_RULE_HARD_CAP
  const softRaw = options.softThreshold ?? SIM_ACTIVE_RULE_SOFT_PRUNE_THRESHOLD
  const softThreshold = Math.max(1, Math.min(hardCapRaw, softRaw))
  const hardCap = Math.max(softThreshold, hardCapRaw)

  const rolledBack = []
  const dedupedActive = new Map()
  const prunedRuleIds = []
  let mergedDuplicateCount = 0

  for (const raw of rules) {
    const rule = validateCreativeSimRule(raw)
    if (rule.status !== 'ADOPTED') {
      rolledBack.push(rule)
      continue
    }
    const key = computeSimRuleDedupKey(rule)
    const existing = dedupedActive.get(key)
    if (!existing) {
      dedupedActive.set(key, rule)
      continue
    }
    mergedDuplicateCount += 1
    const wNew = computeSimRuleWeight(rule)
    const wOld = computeSimRuleWeight(existing)
    if (wNew > wOld || (wNew === wOld && rule.createdAtIso > existing.createdAtIso)) {
      prunedRuleIds.push(existing.ruleId)
      dedupedActive.set(key, rule)
    } else {
      prunedRuleIds.push(rule.ruleId)
    }
  }

  let active = Array.from(dedupedActive.values())
  if (active.length > softThreshold || active.length > hardCap) {
    const targetLimit = Math.min(softThreshold, hardCap)
    active.sort((a, b) => {
      const dw = computeSimRuleWeight(b) - computeSimRuleWeight(a)
      if (dw !== 0) return dw
      if (b.createdAtIso !== a.createdAtIso) return b.createdAtIso.localeCompare(a.createdAtIso)
      return a.ruleId.localeCompare(b.ruleId)
    })
    const dropped = active.slice(targetLimit)
    for (const d of dropped) {
      prunedRuleIds.push(d.ruleId)
    }
    active = active.slice(0, targetLimit)
  }

  return {
    rules: [...active, ...rolledBack],
    activeCount: active.length,
    prunedRuleIds,
    mergedDuplicateCount
  }
}

export function retrieveTopCreativeSimRules(rules, scopeTag, topK = SIM_RETRIEVAL_TOP_K) {
  const limit = Math.max(0, Math.min(SIM_RETRIEVAL_TOP_K, Math.floor(topK)))
  if (limit === 0) return []
  const normScope = String(scopeTag).trim().toLowerCase()

  const candidates = rules.filter((r) => {
    if (r.status !== 'ADOPTED') return false
    const rs = r.scopeTag.trim().toLowerCase()
    return rs === normScope || rs === 'global'
  })

  candidates.sort((a, b) => {
    const aExact = a.scopeTag.trim().toLowerCase() === normScope ? 1 : 0
    const bExact = b.scopeTag.trim().toLowerCase() === normScope ? 1 : 0
    const aScore = computeSimRuleWeight(a) + aExact * 10
    const bScore = computeSimRuleWeight(b) + bExact * 10
    if (bScore !== aScore) return bScore - aScore
    if (b.afterScore !== a.afterScore) return b.afterScore - a.afterScore
    if (b.createdAtIso !== a.createdAtIso) return b.createdAtIso.localeCompare(a.createdAtIso)
    return a.ruleId.localeCompare(b.ruleId)
  })

  return candidates.slice(0, limit)
}

function resolveVideoStudioStateDir(options = {}) {
  if (typeof options.stateDir === 'string' && options.stateDir.trim()) {
    return path.resolve(options.stateDir.trim())
  }
  const envDir = (process.env.OVS_STATE_DIR || '').trim()
  if (envDir) {
    return path.resolve(envDir)
  }
  const envHome = typeof process.env?.HOME === 'string' ? process.env.HOME.trim() : ''
  const home = options.homeDir || envHome || os.homedir()
  let canonicalHome = home
  try {
    canonicalHome = fs.realpathSync(home)
  } catch {
    // Keep lexical home if home doesn't exist yet
  }
  return path.join(canonicalHome, '.orca', 'video-studio')
}

function resolveStoreAccess(options = {}) {
  const rawStorePath =
    (typeof options.storePath === 'string' && options.storePath.trim()) ||
    (typeof process.env.OVS_AESTHETIC_SIM_FILE === 'string' && process.env.OVS_AESTHETIC_SIM_FILE.trim()) ||
    ''

  if (rawStorePath) {
    const abs = assertBaseSafePath(rawStorePath, 'aestheticSimStorePath')
    const fileName = path.basename(abs)
    const rollbackFileName =
      fileName === AESTHETIC_SIM_FILENAME
        ? AESTHETIC_SIM_ROLLBACK_FILENAME
        : `${fileName}.rollback.json`
    return {
      fileName,
      rollbackFileName,
      stateDir: path.dirname(abs),
      isCustomPath: true,
      platform: options.platform ?? process.platform
    }
  }

  return {
    fileName: AESTHETIC_SIM_FILENAME,
    rollbackFileName: AESTHETIC_SIM_ROLLBACK_FILENAME,
    stateDir: resolveVideoStudioStateDir(options),
    isCustomPath: Boolean(options.stateDir || (process.env.OVS_STATE_DIR || '').trim()),
    platform: options.platform ?? process.platform
  }
}

export function resolveAestheticSimFilePath(options = {}) {
  const access = resolveStoreAccess(options)
  return path.join(access.stateDir, access.fileName)
}

function lstatSafeOrNull(targetPath, label) {
  try {
    return fs.lstatSync(targetPath)
  } catch (err) {
    const code = err?.code
    if (code === 'ENOENT') return null
    if (code === 'ELOOP' || code === 'ENOTDIR') {
      throw new AestheticMcpError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: unsafe path detected for ${label} ("${targetPath}"): ${code}`,
        403
      )
    }
    throw err
  }
}

function isStrictlyInsideDir(targetPath, rootDir, platform) {
  const normTarget = normalizePathForComparison(targetPath, platform)
  const normRoot = normalizePathForComparison(rootDir, platform)
  if (normTarget === normRoot) return false
  const prefix = normRoot.endsWith('/') ? normRoot : `${normRoot}/`
  return normTarget.startsWith(prefix)
}

function assertSafeStateStorePaths(stateDir, targetFileName, opts = {}) {
  const platform = opts.platform ?? process.platform
  const resolvedStateDir = path.resolve(stateDir)
  if (
    !targetFileName ||
    targetFileName.includes('/') ||
    targetFileName.includes('\\') ||
    targetFileName.includes('\0') ||
    targetFileName === '.' ||
    targetFileName === '..'
  ) {
    throw new AestheticMcpError(
      'STATE_SYMLINK_BLOCKED',
      `STATE_SYMLINK_BLOCKED: invalid state store file name "${String(targetFileName)}"`,
      403
    )
  }

  assertNoUserSymlinkAncestorsSync(resolvedStateDir)
  const targetPath = path.join(resolvedStateDir, targetFileName)

  if (opts.checkParentOrcaDir) {
    const orcaParent = path.dirname(resolvedStateDir)
    const parentStat = lstatSafeOrNull(orcaParent, 'orcaParentDir')
    if (parentStat !== null && (parentStat.isSymbolicLink() || !parentStat.isDirectory())) {
      throw new AestheticMcpError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: parent directory "${orcaParent}" must be a real directory, not a symlink`,
        403
      )
    }
  }

  let stateDirStat = lstatSafeOrNull(resolvedStateDir, 'videoStudioStateDir')
  if (stateDirStat === null) {
    if (!opts.createDir) {
      return { stateDirExists: false, canonicalStateDir: null, targetPath }
    }
    fs.mkdirSync(resolvedStateDir, { recursive: true, mode: 0o700 })
    stateDirStat = lstatSafeOrNull(resolvedStateDir, 'videoStudioStateDir')
    if (stateDirStat === null) {
      throw new AestheticMcpError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: unable to verify state directory "${resolvedStateDir}"`,
        403
      )
    }
  }
  if (stateDirStat.isSymbolicLink() || !stateDirStat.isDirectory()) {
    throw new AestheticMcpError(
      'STATE_SYMLINK_BLOCKED',
      `STATE_SYMLINK_BLOCKED: state directory "${resolvedStateDir}" must be a real directory, not a symlink`,
      403
    )
  }

  const canonicalStateDir = fs.realpathSync(resolvedStateDir)
  const expectedTargetInCanonical = path.join(canonicalStateDir, targetFileName)

  const targetStat = lstatSafeOrNull(targetPath, targetFileName)
  if (targetStat !== null) {
    if (targetStat.isSymbolicLink() || !targetStat.isFile()) {
      throw new AestheticMcpError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: state file "${targetPath}" must be a regular file, not a symlink`,
        403
      )
    }
    const canonicalTarget = fs.realpathSync(targetPath)
    if (
      !isStrictlyInsideDir(canonicalTarget, canonicalStateDir, platform) ||
      normalizePathForComparison(canonicalTarget, platform) !==
        normalizePathForComparison(expectedTargetInCanonical, platform)
    ) {
      throw new AestheticMcpError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: state file "${targetPath}" resolves outside canonical state directory`,
        403
      )
    }
  }

  if (opts.tempPath !== undefined) {
    const resolvedTemp = path.resolve(opts.tempPath)
    if (
      normalizePathForComparison(path.dirname(resolvedTemp), platform) !==
      normalizePathForComparison(resolvedStateDir, platform)
    ) {
      throw new AestheticMcpError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: temp file "${resolvedTemp}" must stay inside state directory`,
        403
      )
    }
    const tempStat = lstatSafeOrNull(resolvedTemp, 'stateTempPath')
    if (tempStat !== null && (tempStat.isSymbolicLink() || !tempStat.isFile())) {
      throw new AestheticMcpError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: temp file "${resolvedTemp}" must not be a symlink`,
        403
      )
    }
  }

  return { stateDirExists: true, canonicalStateDir, targetPath }
}

function readStateStoreFileStrict(targetFileName, access) {
  const verified = assertSafeStateStorePaths(access.stateDir, targetFileName, {
    createDir: false,
    checkParentOrcaDir: !access.isCustomPath,
    platform: access.platform
  })
  if (!verified.stateDirExists) return null

  const openFlags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0)
  let fd
  try {
    fd = fs.openSync(verified.targetPath, openFlags)
  } catch (err) {
    const code = err?.code
    if (code === 'ENOENT') return null
    if (code === 'ELOOP' || code === 'EMLINK' || code === 'ENOTDIR') {
      throw new AestheticMcpError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: refused to follow symlink while reading "${verified.targetPath}"`,
        403
      )
    }
    throw err
  }

  try {
    const fdStat = fs.fstatSync(fd)
    if (!fdStat.isFile()) {
      throw new AestheticMcpError(
        'STATE_SYMLINK_BLOCKED',
        `STATE_SYMLINK_BLOCKED: opened descriptor for "${verified.targetPath}" is not a regular file`,
        403
      )
    }
    return fs.readFileSync(fd, 'utf8')
  } finally {
    fs.closeSync(fd)
  }
}

function writeStateStoreFileAtomicStrict(targetFileName, serializedContent, access) {
  const checkParentOrcaDir = !access.isCustomPath
  assertSafeStateStorePaths(access.stateDir, targetFileName, {
    createDir: false,
    checkParentOrcaDir,
    platform: access.platform
  })
  const verified = assertSafeStateStorePaths(access.stateDir, targetFileName, {
    createDir: true,
    checkParentOrcaDir,
    platform: access.platform
  })
  try {
    fs.chmodSync(access.stateDir, 0o700)
  } catch {
    // Best effort on non-POSIX filesystems
  }

  const tmpName = `${targetFileName}.${process.pid}.${randomBytes(6).toString('hex')}.tmp`
  const tmpPath = path.join(access.stateDir, tmpName)
  assertSafeStateStorePaths(access.stateDir, targetFileName, {
    createDir: false,
    tempPath: tmpPath,
    checkParentOrcaDir,
    platform: access.platform
  })

  const writeFlags =
    fs.constants.O_WRONLY |
    fs.constants.O_CREAT |
    fs.constants.O_EXCL |
    (fs.constants.O_NOFOLLOW ?? 0)

  let fd = null
  let tempCreated = false
  try {
    try {
      fd = fs.openSync(tmpPath, writeFlags, 0o600)
      tempCreated = true
    } catch (err) {
      const code = err?.code
      if (code === 'ELOOP' || code === 'EMLINK' || code === 'ENOTDIR') {
        throw new AestheticMcpError(
          'STATE_SYMLINK_BLOCKED',
          `STATE_SYMLINK_BLOCKED: refused to follow symlink while creating temp file "${tmpPath}"`,
          403
        )
      }
      throw err
    }

    try {
      fs.fchmodSync(fd, 0o600)
    } catch {
      // Best effort on non-POSIX filesystems
    }
    fs.writeFileSync(fd, serializedContent, 'utf8')
    fs.closeSync(fd)
    fd = null

    assertSafeStateStorePaths(access.stateDir, targetFileName, {
      createDir: false,
      tempPath: tmpPath,
      checkParentOrcaDir,
      platform: access.platform
    })
    fs.renameSync(tmpPath, verified.targetPath)
    tempCreated = false

    try {
      fs.chmodSync(verified.targetPath, 0o600)
    } catch {
      // Best effort
    }
    return verified.targetPath
  } finally {
    if (fd !== null) {
      try {
        fs.closeSync(fd)
      } catch {
        // Ignore
      }
    }
    if (tempCreated) {
      try {
        fs.unlinkSync(tmpPath)
      } catch {
        // Ignore
      }
    }
  }
}

function backupCorruptJsonFile(targetPath) {
  try {
    const st = lstatSafeOrNull(targetPath, 'corruptTarget')
    if (!st || st.isSymbolicLink() || !st.isFile()) return null
    const bakPath = `${targetPath}.bak`
    const bakSt = lstatSafeOrNull(bakPath, 'corruptBackup')
    if (bakSt && (bakSt.isSymbolicLink() || !bakSt.isFile())) return null
    fs.renameSync(targetPath, bakPath)
    return bakPath
  } catch {
    return null
  }
}

function createEmptySnapshot(nowIso) {
  return {
    schemaVersion: 1,
    updatedAtIso: nowIso,
    snapshotHash: computeSimSnapshotHash([]),
    rules: []
  }
}

export function readAestheticSimSnapshot(options = {}) {
  const access = resolveStoreAccess(options)
  const raw = readStateStoreFileStrict(access.fileName, access)
  if (raw === null) {
    return createEmptySnapshot(new Date().toISOString())
  }
  const targetPath = path.join(access.stateDir, access.fileName)
  try {
    const parsed = JSON.parse(raw)
    const validated = validateSnapshotObject(parsed)
    if (validated) return validated
    backupCorruptJsonFile(targetPath)
    return createEmptySnapshot(new Date().toISOString())
  } catch (err) {
    if (err instanceof AestheticMcpError) throw err
    backupCorruptJsonFile(targetPath)
    return createEmptySnapshot(new Date().toISOString())
  }
}

function readRollbackLedger(access) {
  const raw = readStateStoreFileStrict(access.rollbackFileName, access)
  if (raw === null) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const valid = []
    for (const item of parsed) {
      if (!isPlainObjectStrict(item)) continue
      if (
        typeof item.snapshotHash !== 'string' ||
        typeof item.savedAtIso !== 'string' ||
        !Array.isArray(item.rules)
      ) {
        continue
      }
      try {
        const rules = item.rules.map(validateCreativeSimRule)
        valid.push({
          snapshotHash: item.snapshotHash,
          savedAtIso: item.savedAtIso,
          rules
        })
      } catch {
        continue
      }
    }
    return valid
  } catch (err) {
    if (err instanceof AestheticMcpError) throw err
    return []
  }
}

function writeRollbackLedger(entries, access) {
  const bounded = entries.slice(-MAX_STORED_ROLLBACK_SNAPSHOTS)
  writeStateStoreFileAtomicStrict(
    access.rollbackFileName,
    `${JSON.stringify(bounded, null, 2)}\n`,
    access
  )
}

export function queryCreativeSimRules(scopeTag, options = {}) {
  const snapshot = readAestheticSimSnapshot(options)
  return retrieveTopCreativeSimRules(snapshot.rules, scopeTag, options.topK ?? SIM_RETRIEVAL_TOP_K)
}

export function appendCreativeSimRules(mutations, options = {}) {
  if (!Array.isArray(mutations) || mutations.length === 0) {
    throw new AestheticMcpError('INVALID_SCHEMA', 'adopt requires 1..3 rule mutations', 400)
  }
  if (mutations.length > MAX_SIM_MUTATIONS_PER_CYCLE) {
    throw new AestheticMcpError(
      'INVALID_SCHEMA',
      `RRSI single-cycle mutation cap exceeded: received ${mutations.length}, max allowed is ${MAX_SIM_MUTATIONS_PER_CYCLE}`,
      400
    )
  }

  const nowIso = (options.nowIso ?? (() => new Date().toISOString()))()
  const access = resolveStoreAccess(options)
  const current = readAestheticSimSnapshot(options)
  const previousSnapshotHash = computeSimSnapshotHash(current.rules)

  const ledger = readRollbackLedger(access)
  if (!ledger.some((entry) => entry.snapshotHash === previousSnapshotHash)) {
    ledger.push({
      snapshotHash: previousSnapshotHash,
      savedAtIso: nowIso,
      rules: current.rules
    })
  }

  const nextRules = [...current.rules]
  const byDedupKey = new Map()
  nextRules.forEach((rule, idx) => {
    if (rule.status === 'ADOPTED') {
      byDedupKey.set(computeSimRuleDedupKey(rule), idx)
    }
  })

  const addedOrUpdatedRuleIds = []
  let inPlaceMergedDuplicates = 0
  for (const mut of mutations) {
    const candidate = validateCreativeSimRule({
      ruleId: mut.ruleId,
      createdAtIso: mut.createdAtIso ?? nowIso,
      scopeTag: mut.scopeTag,
      problemClass: mut.problemClass,
      hypothesisZh: mut.hypothesisZh,
      actionableDirectiveZh: mut.actionableDirectiveZh,
      beforeScore: mut.beforeScore,
      afterScore: mut.afterScore,
      rollbackSnapshotHash: previousSnapshotHash,
      status: 'ADOPTED'
    })
    assertTextContainsNoSecrets(candidate.ruleId)
    assertTextContainsNoSecrets(candidate.scopeTag)
    assertTextContainsNoSecrets(candidate.problemClass)
    assertTextContainsNoSecrets(candidate.hypothesisZh)
    assertTextContainsNoSecrets(candidate.actionableDirectiveZh)

    const dedupKey = computeSimRuleDedupKey(candidate)
    const existingIdx = byDedupKey.get(dedupKey)
    if (existingIdx !== undefined) {
      inPlaceMergedDuplicates += 1
      const existing = nextRules[existingIdx]
      if (computeSimRuleWeight(candidate) >= computeSimRuleWeight(existing)) {
        nextRules[existingIdx] = candidate
        addedOrUpdatedRuleIds.push(candidate.ruleId)
      }
    } else {
      byDedupKey.set(dedupKey, nextRules.length)
      nextRules.push(candidate)
      addedOrUpdatedRuleIds.push(candidate.ruleId)
    }
  }

  const pruned = pruneActiveCreativeSimRules(nextRules, {
    softThreshold: options.softThreshold ?? SIM_ACTIVE_RULE_SOFT_PRUNE_THRESHOLD,
    hardCap: options.hardCap ?? SIM_ACTIVE_RULE_HARD_CAP
  })

  const nextSnapshot = {
    schemaVersion: 1,
    updatedAtIso: nowIso,
    snapshotHash: computeSimSnapshotHash(pruned.rules),
    rules: pruned.rules
  }

  const serialized = `${JSON.stringify(nextSnapshot, null, 2)}\n`
  assertTextContainsNoSecrets(serialized)

  writeRollbackLedger(ledger, access)
  writeStateStoreFileAtomicStrict(access.fileName, serialized, access)

  return {
    snapshot: nextSnapshot,
    previousSnapshotHash,
    addedOrUpdatedRuleIds,
    prunedRuleIds: pruned.prunedRuleIds,
    mergedDuplicateCount: inPlaceMergedDuplicates + pruned.mergedDuplicateCount
  }
}

export function rollbackAestheticSimSnapshot(targetRollbackHash, options = {}) {
  const nowIso = (options.nowIso ?? (() => new Date().toISOString()))()
  const access = resolveStoreAccess(options)
  const current = readAestheticSimSnapshot(options)
  const ledger = readRollbackLedger(access)
  const matchedEntry = ledger.find((entry) => entry.snapshotHash === targetRollbackHash)

  const rolledBackRuleIds = []
  let nextRules

  if (matchedEntry) {
    const restoredIdSet = new Set(matchedEntry.rules.map((r) => r.ruleId))
    const newlyRejected = current.rules
      .filter((r) => !restoredIdSet.has(r.ruleId))
      .map((r) => {
        if (r.status === 'ADOPTED') {
          rolledBackRuleIds.push(r.ruleId)
        }
        return { ...r, status: 'ROLLED_BACK' }
      })
    nextRules = [...matchedEntry.rules, ...newlyRejected]
  } else {
    let changed = false
    nextRules = current.rules.map((r) => {
      if (r.status === 'ADOPTED' && r.rollbackSnapshotHash === targetRollbackHash) {
        changed = true
        rolledBackRuleIds.push(r.ruleId)
        return { ...r, status: 'ROLLED_BACK' }
      }
      return r
    })
    if (!changed) {
      return {
        restored: false,
        snapshot: current,
        rolledBackRuleIds: []
      }
    }
  }

  const nextSnapshot = {
    schemaVersion: 1,
    updatedAtIso: nowIso,
    snapshotHash: computeSimSnapshotHash(nextRules),
    rules: nextRules
  }

  writeStateStoreFileAtomicStrict(
    access.fileName,
    `${JSON.stringify(nextSnapshot, null, 2)}\n`,
    access
  )

  return {
    restored: true,
    snapshot: nextSnapshot,
    rolledBackRuleIds
  }
}

export function manageAestheticSim(rawPayload, options = {}) {
  if (!isPlainObjectStrict(rawPayload)) {
    throw new AestheticMcpError('INVALID_SCHEMA', 'ovs_manage_aesthetic_sim input must be a plain object', 400)
  }
  assertNoForbiddenKeys(rawPayload, 'ovs_manage_aesthetic_sim')
  const validatedAudit =
    rawPayload.interactionAudit !== undefined
      ? validateInteractionAudit(rawPayload.interactionAudit, 'ovs_manage_aesthetic_sim.interactionAudit')
      : undefined
  const buildAuditFields = (baseScore = 90) => {
    if (validatedAudit === undefined) return {}
    const evalRes = evaluateInteractionAudit(validatedAudit, baseScore)
    return {
      interactionAudit: evalRes.interactionAudit,
      hardVetoes: evalRes.hardVetoes,
      violationCodes: evalRes.violationCodes,
      aestheticScore: evalRes.aestheticScore,
      score: evalRes.score,
      gradeTier: evalRes.gradeTier,
      verdict: evalRes.verdict,
      passed: evalRes.passed,
      passedReleaseGate: evalRes.passedReleaseGate,
      actionableFixes: evalRes.actionableFixes
    }
  }

  const action = rawPayload.action
  if (action === 'query') {
    for (const key of Object.keys(rawPayload)) {
      if (!['action', 'scopeTag', 'limit', 'interactionAudit'].includes(key)) {
        throw new AestheticMcpError('INVALID_SCHEMA', `query action rejects unknown field "${key}"`, 400)
      }
    }
    const scopeTag = typeof rawPayload.scopeTag === 'string' && rawPayload.scopeTag.trim()
      ? rawPayload.scopeTag.trim()
      : 'global'
    const limit = rawPayload.limit ?? SIM_RETRIEVAL_TOP_K
    if (!Number.isInteger(limit) || limit < 1 || limit > SIM_RETRIEVAL_TOP_K) {
      throw new AestheticMcpError(
        'INVALID_SCHEMA',
        `query limit must be an integer in [1, ${SIM_RETRIEVAL_TOP_K}]`,
        400
      )
    }
    const snapshot = readAestheticSimSnapshot(options)
    const rules = queryCreativeSimRules(scopeTag, { ...options, topK: limit })
    return {
      ok: true,
      action: 'query',
      rules,
      snapshotHash: snapshot.snapshotHash,
      activeCount: snapshot.rules.filter((r) => r.status === 'ADOPTED').length,
      ...buildAuditFields(90)
    }
  }

  if (action === 'adopt') {
    for (const key of Object.keys(rawPayload)) {
      if (!['action', 'rules', 'interactionAudit'].includes(key)) {
        throw new AestheticMcpError('INVALID_SCHEMA', `adopt action rejects unknown field "${key}"`, 400)
      }
    }
    const appended = appendCreativeSimRules(rawPayload.rules, options)
    const addedIdSet = new Set(appended.addedOrUpdatedRuleIds)
    const adoptedRules = appended.snapshot.rules.filter(
      (r) => r.status === 'ADOPTED' && addedIdSet.has(r.ruleId)
    )
    const maxAfter = adoptedRules.reduce(
      (acc, r) => (typeof r.afterScore === 'number' && Number.isFinite(r.afterScore) ? Math.max(acc, r.afterScore) : acc),
      90
    )
    return {
      ok: true,
      action: 'adopt',
      rules: adoptedRules,
      adoptedRules,
      snapshotHash: appended.snapshot.snapshotHash,
      rollbackSnapshotHash: appended.previousSnapshotHash,
      activeCount: appended.snapshot.rules.filter((r) => r.status === 'ADOPTED').length,
      prunedRuleIds: appended.prunedRuleIds,
      mergedDuplicateCount: appended.mergedDuplicateCount,
      ...buildAuditFields(maxAfter)
    }
  }

  if (action === 'rollback') {
    for (const key of Object.keys(rawPayload)) {
      if (!['action', 'rollbackSnapshotHash', 'ruleId', 'interactionAudit'].includes(key)) {
        throw new AestheticMcpError('INVALID_SCHEMA', `rollback action rejects unknown field "${key}"`, 400)
      }
    }
    let targetHash = rawPayload.rollbackSnapshotHash
    if (targetHash !== undefined) {
      if (typeof targetHash !== 'string' || !/^[a-f0-9]{64}$/.test(targetHash)) {
        throw new AestheticMcpError(
          'INVALID_SCHEMA',
          'rollbackSnapshotHash must be a 64-character lowercase SHA-256 hex digest',
          400
        )
      }
    }
    const ruleId = typeof rawPayload.ruleId === 'string' ? rawPayload.ruleId.trim() : ''
    if (!targetHash && !ruleId) {
      throw new AestheticMcpError(
        'INVALID_SCHEMA',
        'rollback action requires rollbackSnapshotHash or ruleId',
        400
      )
    }

    if (!targetHash && ruleId) {
      const current = readAestheticSimSnapshot(options)
      const matched = current.rules.find((r) => r.ruleId === ruleId && r.status === 'ADOPTED')
      if (!matched) {
        return {
          ok: true,
          action: 'rollback',
          restored: false,
          rules: current.rules.filter((r) => r.status === 'ADOPTED'),
          snapshotHash: current.snapshotHash,
          rolledBackRuleIds: [],
          ...buildAuditFields(90)
        }
      }
      targetHash = matched.rollbackSnapshotHash
    }

    const rolledBack = rollbackAestheticSimSnapshot(targetHash, options)
    return {
      ok: true,
      action: 'rollback',
      restored: rolledBack.restored,
      rules: rolledBack.snapshot.rules.filter((r) => r.status === 'ADOPTED'),
      snapshotHash: rolledBack.snapshot.snapshotHash,
      rolledBackRuleIds: rolledBack.rolledBackRuleIds,
      ...buildAuditFields(90)
    }
  }

  throw new AestheticMcpError(
    'INVALID_SCHEMA',
    'ovs_manage_aesthetic_sim action must be "query", "adopt", or "rollback"',
    400
  )
}
