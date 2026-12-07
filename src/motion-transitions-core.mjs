// Pure browser-safe Item #809 Phase A Motion & Transitions contract and reducers.
// 100% MIT / Apache-2.0 / Zlib compliance (ZERO gsap, ZERO remotion, ZERO frei0r).
// Zero `node:*` imports, zero `eval` / `new Function`, zero host runtime globals.

import {
  BOT_ROLE_META,
  isSafeBotId,
  STUDIO_BOT_ROLES
} from './wave3-bridge-core.mjs'

export const ITEM809_LICENSE_POLICY =
  '100% MIT / Apache-2.0 / Zlib ONLY (zero gsap, zero remotion, zero frei0r, zero CDN URLs)'

export const CLIP_TRANSITION_PRESET_IDS = Object.freeze([
  'fade',
  'fadeblack',
  'fadewhite',
  'wipeleft',
  'wiperight',
  'wipeup',
  'wipedown',
  'slideleft',
  'slideright',
  'circleopen',
  'circleclose',
  'pixelize',
  'radial',
  'crosszoom'
])

export const CLIP_TRANSITION_EASINGS = Object.freeze([
  'linear',
  'easeIn',
  'easeOut',
  'easeInOut'
])

export const CLIP_TRANSITION_EDGES = Object.freeze(['in', 'out'])

export const MIT_GL_TRANSITION_MANIFEST = Object.freeze([
  Object.freeze({
    presetId: 'fade',
    wgslIndex: 0,
    displayNameZh: '柔和叠化',
    displayNameEn: 'Crossfade',
    glTransitionsSource: 'gl-transitions/transitions/fade.glsl',
    author: 'gre (Gaetan Renaudeau)',
    license: 'MIT',
    ffmpegXfadeName: 'fade',
    defaultDurationSec: 0.6
  }),
  Object.freeze({
    presetId: 'fadeblack',
    wgslIndex: 1,
    displayNameZh: '渐黑转场',
    displayNameEn: 'Fade Black',
    glTransitionsSource: 'gl-transitions/transitions/fadeColor.glsl',
    author: 'gre (Gaetan Renaudeau)',
    license: 'MIT',
    ffmpegXfadeName: 'fadeblack',
    defaultDurationSec: 0.75
  }),
  Object.freeze({
    presetId: 'fadewhite',
    wgslIndex: 2,
    displayNameZh: '渐白闪光',
    displayNameEn: 'Fade White',
    glTransitionsSource: 'gl-transitions/transitions/fadeColor.glsl',
    author: 'gre (Gaetan Renaudeau)',
    license: 'MIT',
    ffmpegXfadeName: 'fadewhite',
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: 'wipeleft',
    wgslIndex: 3,
    displayNameZh: '向左擦除',
    displayNameEn: 'Wipe Left',
    glTransitionsSource: 'gl-transitions/transitions/wipeLeft.glsl',
    author: 'Jake Nelson',
    license: 'MIT',
    ffmpegXfadeName: 'wipeleft',
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: 'wiperight',
    wgslIndex: 4,
    displayNameZh: '向右擦除',
    displayNameEn: 'Wipe Right',
    glTransitionsSource: 'gl-transitions/transitions/wipeRight.glsl',
    author: 'Jake Nelson',
    license: 'MIT',
    ffmpegXfadeName: 'wiperight',
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: 'wipeup',
    wgslIndex: 5,
    displayNameZh: '向上擦除',
    displayNameEn: 'Wipe Up',
    glTransitionsSource: 'gl-transitions/transitions/wipeUp.glsl',
    author: 'Jake Nelson',
    license: 'MIT',
    ffmpegXfadeName: 'wipeup',
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: 'wipedown',
    wgslIndex: 6,
    displayNameZh: '向下擦除',
    displayNameEn: 'Wipe Down',
    glTransitionsSource: 'gl-transitions/transitions/wipeDown.glsl',
    author: 'Jake Nelson',
    license: 'MIT',
    ffmpegXfadeName: 'wipedown',
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: 'slideleft',
    wgslIndex: 7,
    displayNameZh: '向左滑入',
    displayNameEn: 'Slide Left',
    glTransitionsSource: 'gl-transitions/transitions/Directional.glsl',
    author: 'gre (Gaetan Renaudeau)',
    license: 'MIT',
    ffmpegXfadeName: 'slideleft',
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: 'slideright',
    wgslIndex: 8,
    displayNameZh: '向右滑入',
    displayNameEn: 'Slide Right',
    glTransitionsSource: 'gl-transitions/transitions/Directional.glsl',
    author: 'gre (Gaetan Renaudeau)',
    license: 'MIT',
    ffmpegXfadeName: 'slideright',
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: 'circleopen',
    wgslIndex: 9,
    displayNameZh: '圆形展开',
    displayNameEn: 'Circle Open',
    glTransitionsSource: 'gl-transitions/transitions/circleopen.glsl',
    author: 'gre (Gaetan Renaudeau)',
    license: 'MIT',
    ffmpegXfadeName: 'circleopen',
    defaultDurationSec: 0.6
  }),
  Object.freeze({
    presetId: 'circleclose',
    wgslIndex: 10,
    displayNameZh: '圆形收拢',
    displayNameEn: 'Circle Close',
    glTransitionsSource: 'gl-transitions/transitions/circleopen.glsl',
    author: 'gre (Gaetan Renaudeau)',
    license: 'MIT',
    ffmpegXfadeName: 'circleclose',
    defaultDurationSec: 0.6
  }),
  Object.freeze({
    presetId: 'pixelize',
    wgslIndex: 11,
    displayNameZh: '像素化切换',
    displayNameEn: 'Pixelize',
    glTransitionsSource: 'gl-transitions/transitions/pixelize.glsl',
    author: 'gre (Gaetan Renaudeau)',
    license: 'MIT',
    ffmpegXfadeName: 'pixelize',
    defaultDurationSec: 0.6
  }),
  Object.freeze({
    presetId: 'radial',
    wgslIndex: 12,
    displayNameZh: '时钟扫掠',
    displayNameEn: 'Radial Wipe',
    glTransitionsSource: 'gl-transitions/transitions/Radial.glsl',
    author: 'Xaymar',
    license: 'MIT',
    ffmpegXfadeName: 'radial',
    defaultDurationSec: 0.65
  }),
  Object.freeze({
    presetId: 'crosszoom',
    wgslIndex: 13,
    displayNameZh: '缩放穿镜',
    displayNameEn: 'Cross Zoom',
    glTransitionsSource: 'gl-transitions/transitions/CrossZoom.glsl',
    author: 'rectalogic',
    license: 'MIT',
    ffmpegXfadeName: 'zoomin',
    defaultDurationSec: 0.55
  })
])

const TRANSITION_BY_ID = new Map(MIT_GL_TRANSITION_MANIFEST.map((m) => [m.presetId, m]))

export const COMMERCIAL_MOTION_TEMPLATE_IDS = Object.freeze([
  'kinetic_title',
  'glass_lower_third',
  'product_callout_pin',
  'kpi_counter_bar',
  'social_hook_badge',
  'geometric_wipe_card',
  'bold_cta_endcard',
  'beat_caption_highlight'
])

export const COMMERCIAL_MOTION_TEMPLATES = Object.freeze([
  Object.freeze({
    id: 'kinetic_title',
    nameZh: '动态排版主标题',
    nameEn: 'Kinetic Typography Hero Title',
    category: 'typography',
    engine: 'animejs-v4',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    descriptionZh: '商业级动态入场主标题 + 品牌流光强调条（Straight-Alpha）',
    defaultParams: Object.freeze({
      title: '全新世代影像引擎',
      subtitle: 'ORCA VIDEO STUDIO · 4K 实时渲染',
      accentColor: '#38BDF8',
      textColor: '#F8FAFC',
      backdropColor: '#0F172A',
      kpiValue: 98,
      kpiSuffix: '%',
      progress: 0.86,
      badgeLabel: 'NEW',
      ctaText: '立即体验',
      anchorX: 0.58,
      anchorY: 0.42,
      captionWords: Object.freeze(['AI', '一键', '电影级', '商业成片']),
      durationSec: 3.0,
      transparentBg: true
    })
  }),
  Object.freeze({
    id: 'glass_lower_third',
    nameZh: '磨砂玻璃人名条',
    nameEn: 'Glassmorphism Lower-Third Speaker Card',
    category: 'lower-third',
    engine: 'animejs-v4',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    descriptionZh: '半透明玻璃态主讲人信息卡 + 左侧品牌指示竖条',
    defaultParams: Object.freeze({
      title: '林夕 · 创意总监',
      subtitle: 'BRAND FILM & COMMERCIAL DIRECTION',
      accentColor: '#A78BFA',
      textColor: '#EEF2FF',
      backdropColor: '#111827',
      kpiValue: 98,
      kpiSuffix: '%',
      progress: 0.86,
      badgeLabel: 'NEW',
      ctaText: '立即体验',
      anchorX: 0.58,
      anchorY: 0.42,
      captionWords: Object.freeze(['AI', '一键', '电影级', '商业成片']),
      durationSec: 4.0,
      transparentBg: true
    })
  }),
  Object.freeze({
    id: 'product_callout_pin',
    nameZh: '商品卖点标尺指示',
    nameEn: 'Product Callout Pin + Leader Line',
    category: 'callout',
    engine: 'animejs-v4',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    descriptionZh: '带脉冲锚点与折线引出的商业商品特写卖点标注',
    defaultParams: Object.freeze({
      title: '航空级钛合金机身',
      subtitle: 'CNC 一体精雕 · 仅重 168g',
      accentColor: '#34D399',
      textColor: '#F8FAFC',
      backdropColor: '#0F172A',
      kpiValue: 98,
      kpiSuffix: '%',
      progress: 0.86,
      badgeLabel: '亮点',
      ctaText: '立即体验',
      anchorX: 0.42,
      anchorY: 0.48,
      captionWords: Object.freeze(['AI', '一键', '电影级', '商业成片']),
      durationSec: 3.5,
      transparentBg: true
    })
  }),
  Object.freeze({
    id: 'kpi_counter_bar',
    nameZh: '动态 KPI 计数进度条',
    nameEn: 'Animated KPI Counter & Progress Bar',
    category: 'data-kpi',
    engine: 'animejs-v4',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    descriptionZh: '实时数字滚动计数 + 品牌能量进度条数据动效卡',
    defaultParams: Object.freeze({
      title: '转化率提升',
      subtitle: '本地零成本实时渲染',
      accentColor: '#FBBF24',
      textColor: '#F8FAFC',
      backdropColor: '#0F172A',
      kpiValue: 320,
      kpiSuffix: '%',
      progress: 0.88,
      badgeLabel: 'NEW',
      ctaText: '立即体验',
      anchorX: 0.58,
      anchorY: 0.42,
      captionWords: Object.freeze(['AI', '一键', '电影级', '商业成片']),
      durationSec: 3.0,
      transparentBg: true
    })
  }),
  Object.freeze({
    id: 'social_hook_badge',
    nameZh: '爆款开头钩子胶囊',
    nameEn: 'Social Hook Pill Badge',
    category: 'social-hook',
    engine: 'animejs-v4',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    descriptionZh: '短视频黄金 3 秒顶部弹入式胶囊标签徽章',
    defaultParams: Object.freeze({
      title: '3 秒抓住观众注意力',
      subtitle: '热门爆款模板',
      accentColor: '#FB7185',
      textColor: '#F8FAFC',
      backdropColor: '#0F172A',
      kpiValue: 98,
      kpiSuffix: '%',
      progress: 0.86,
      badgeLabel: 'HOT',
      ctaText: '立即体验',
      anchorX: 0.58,
      anchorY: 0.42,
      captionWords: Object.freeze(['AI', '一键', '电影级', '商业成片']),
      durationSec: 2.5,
      transparentBg: true
    })
  }),
  Object.freeze({
    id: 'geometric_wipe_card',
    nameZh: '几何品牌遮罩切场卡',
    nameEn: 'Geometric Brand Wipe Card',
    category: 'wipe-card',
    engine: 'animejs-v4',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    descriptionZh: '双层几何色块扫掠过场卡片，无缝衔接章节转场',
    defaultParams: Object.freeze({
      title: 'CHAPTER 02',
      subtitle: '核心功能展示',
      accentColor: '#22D3EE',
      textColor: '#F8FAFC',
      backdropColor: '#0F172A',
      kpiValue: 98,
      kpiSuffix: '%',
      progress: 0.86,
      badgeLabel: 'NEW',
      ctaText: '立即体验',
      anchorX: 0.58,
      anchorY: 0.42,
      captionWords: Object.freeze(['AI', '一键', '电影级', '商业成片']),
      durationSec: 2.0,
      transparentBg: true
    })
  }),
  Object.freeze({
    id: 'bold_cta_endcard',
    nameZh: '强转化品牌落版尾卡',
    nameEn: 'Bold CTA Endcard',
    category: 'endcard',
    engine: 'animejs-v4',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    descriptionZh: '品牌标志 + 行动号召按钮落版收尾画面',
    defaultParams: Object.freeze({
      title: 'ORCA VIDEO STUDIO',
      subtitle: '开启高效商业视频创作',
      accentColor: '#38BDF8',
      textColor: '#F8FAFC',
      backdropColor: '#090D16',
      kpiValue: 98,
      kpiSuffix: '%',
      progress: 0.86,
      badgeLabel: 'NEW',
      ctaText: '立即免费体验',
      anchorX: 0.58,
      anchorY: 0.42,
      captionWords: Object.freeze(['AI', '一键', '电影级', '商业成片']),
      durationSec: 4.0,
      transparentBg: false
    })
  }),
  Object.freeze({
    id: 'beat_caption_highlight',
    nameZh: '卡点逐词高亮字幕',
    nameEn: 'Beat-Synced Word-by-Word Caption Highlight',
    category: 'caption',
    engine: 'animejs-v4',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    descriptionZh: '随时间轴节奏逐词高亮放大的短视频口播花字',
    defaultParams: Object.freeze({
      title: '逐词高亮花字',
      subtitle: 'ORCA VIDEO STUDIO',
      accentColor: '#F59E0B',
      textColor: '#FFFFFF',
      backdropColor: '#0F172A',
      kpiValue: 98,
      kpiSuffix: '%',
      progress: 0.86,
      badgeLabel: 'NEW',
      ctaText: '立即体验',
      anchorX: 0.58,
      anchorY: 0.42,
      captionWords: Object.freeze(['AI', '一键', '电影级', '商业成片']),
      durationSec: 2.4,
      transparentBg: true
    })
  })
])

const MOTION_TEMPLATE_BY_ID = new Map(COMMERCIAL_MOTION_TEMPLATES.map((t) => [t.id, t]))

export const DOTLOTTIE_SECURITY_LIMITS = Object.freeze({
  maxArchiveBytes: 10 * 1024 * 1024, // 10 MiB
  maxEntries: 128,
  maxTotalUncompressedBytes: 32 * 1024 * 1024, // 32 MiB
  maxEntryBytes: 10 * 1024 * 1024, // 10 MiB
  maxCompressionRatio: 100 // 100:1
})

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/
const UNSAFE_HTML_OR_SCRIPT_RE =
  /(<\s*\/?\s*(?:script|iframe|svg|img|object|embed|style|link|meta|form|body|html)\b|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html|\bon[a-z]{2,20}\s*=|\beval\s*\(|\bnew\s+Function\s*\()/i
const EXTERNAL_URL_RE = /https?:\/\/(?!127\.0\.0\.1|localhost)/i

const TRANSITION_PARAM_ALLOWED_KEYS = new Set([
  'smoothness',
  'strength',
  'squaresX',
  'squaresY',
  'colorHex'
])

const MOTION_PARAM_ALLOWED_KEYS = new Set([
  'title',
  'subtitle',
  'accentColor',
  'textColor',
  'backdropColor',
  'kpiValue',
  'kpiSuffix',
  'progress',
  'badgeLabel',
  'ctaText',
  'anchorX',
  'anchorY',
  'captionWords',
  'durationSec',
  'transparentBg'
])

const AE_PARAM_OVERRIDE_ALLOWED_KEYS = new Set([
  'speed',
  'loop',
  'opacity',
  'scale',
  'offsetX',
  'offsetY',
  'accentColor',
  'startSec',
  'durationSec'
])

function deepClone(value) {
  return JSON.parse(JSON.stringify(value))
}

function stableShortHash(input) {
  let h1 = 0x811c9dc5
  let h2 = 0x9e3779b9
  const str = String(input)
  for (let i = 0; i < str.length; i += 1) {
    const c = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0
  }
  return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`.slice(0, 12)
}

function makeFailure(statusCode, code, messageZh, extra = {}) {
  return {
    ok: false,
    committed: false,
    statusCode,
    code,
    messageZh,
    ...extra
  }
}

function getTrackIdKey(track) {
  return track.trackId || track.id || ''
}

function getClipIdKey(clip) {
  return clip.clipId || clip.id || ''
}

function findClipAndTrack(tracks, clipId, optionalTrackId) {
  if (typeof clipId !== 'string' || !clipId.trim()) {
    return { error: makeFailure(400, 'INVALID_REQUEST', 'clipId 必须为非空字符串。') }
  }
  const needleClip = clipId.trim()
  const needleTrack =
    typeof optionalTrackId === 'string' && optionalTrackId.trim()
      ? optionalTrackId.trim().toLowerCase()
      : null

  if (needleTrack) {
    const matchingTrack = tracks.find((t) => {
      const id = getTrackIdKey(t).toLowerCase()
      const coreId = String(t.coreTrackId || '').toLowerCase()
      return id === needleTrack || coreId === needleTrack
    })
    if (!matchingTrack) {
      return {
        error: makeFailure(404, 'TRACK_NOT_FOUND', `未找到轨道 ${optionalTrackId}。`, {
          trackId: optionalTrackId
        })
      }
    }
    const clips = Array.isArray(matchingTrack.clips) ? matchingTrack.clips : []
    const clip = clips.find((c) => getClipIdKey(c) === needleClip)
    if (!clip) {
      return {
        error: makeFailure(
          404,
          'CLIP_NOT_FOUND',
          `在轨道 ${getTrackIdKey(matchingTrack)} 中未找到片段 ${needleClip}。`,
          { trackId: getTrackIdKey(matchingTrack), clipId: needleClip }
        )
      }
    }
    return { track: matchingTrack, clip }
  }

  for (const track of tracks) {
    const clips = Array.isArray(track.clips) ? track.clips : []
    const clip = clips.find((c) => getClipIdKey(c) === needleClip)
    if (clip) {
      return { track, clip }
    }
  }
  return {
    error: makeFailure(404, 'CLIP_NOT_FOUND', `未找到片段 ${needleClip}。`, {
      clipId: needleClip
    })
  }
}

function checkTrackLock(track, botId, clipId, actionLabelZh) {
  const trackId = getTrackIdKey(track)
  const lockedByOther =
    typeof track.lockedBy === 'string' &&
    track.lockedBy.trim().length > 0 &&
    track.lockedBy.trim() !== botId
  if (track.locked === true || lockedByOther) {
    const holder =
      typeof track.lockedBy === 'string' && track.lockedBy.trim()
        ? track.lockedBy.trim()
        : 'human-workbench'
    return makeFailure(
      423,
      'TRACK_LOCKED',
      `目标轨道 ${track.name || trackId} 已被 ${holder} 锁定（L），禁止${actionLabelZh}；请先提示用户解锁或仅调整未锁定轨道。`,
      {
        trackId,
        clipId,
        lockedBy: holder
      }
    )
  }
  return null
}

function checkRevisionAndProject(state, rawInput) {
  if (
    !Number.isSafeInteger(rawInput.expectedRevision) ||
    rawInput.expectedRevision < 0 ||
    rawInput.expectedRevision >= Number.MAX_SAFE_INTEGER
  ) {
    return makeFailure(400, 'INVALID_REQUEST', 'expectedRevision 必须为安全非负整数。')
  }
  const currentRev = Number.isSafeInteger(state?.revision) ? state.revision : 1
  if (rawInput.expectedRevision !== currentRev) {
    return makeFailure(
      409,
      'REVISION_CONFLICT',
      `工程版本已更新（期望修订 v${rawInput.expectedRevision}，当前 v${currentRev}），请先读取最新状态后再重新提案。`,
      {
        currentRevision: currentRev,
        expectedRevision: rawInput.expectedRevision
      }
    )
  }
  if (
    typeof rawInput.expectedProjectId === 'string' &&
    rawInput.expectedProjectId.trim() &&
    rawInput.expectedProjectId.trim() !== state.projectId
  ) {
    return makeFailure(
      400,
      'INVARIANT_VIOLATION',
      `工程 ID 不匹配：期望 "${state.projectId}"，收到 "${rawInput.expectedProjectId}"。`
    )
  }
  return null
}

function validateActorAndBotMetadata(rawInput, defaultBotId, defaultRole, defaultBubbleZh) {
  if (rawInput.applyMode !== undefined && rawInput.applyMode !== 'propose_only') {
    return {
      error: makeFailure(
        403,
        'UNAUTHORIZED_APPLY',
        '安全护栏拦截：Bots 仅允许以 applyMode="propose_only" 提交提案，严禁直接写入主轨。'
      )
    }
  }
  if (rawInput.botId !== undefined && !isSafeBotId(rawInput.botId)) {
    return {
      error: makeFailure(
        400,
        'INVALID_BOT_ID',
        'botId 格式不合法，仅允许字母、数字、点、下划线与中划线且禁止路径穿越。'
      )
    }
  }
  const botId =
    typeof rawInput.botId === 'string' && rawInput.botId.trim()
      ? rawInput.botId.trim()
      : defaultBotId
  const role = STUDIO_BOT_ROLES.includes(rawInput.role) ? rawInput.role : defaultRole
  const targetAnchor =
    typeof rawInput.targetAnchor === 'string' && rawInput.targetAnchor.trim()
      ? rawInput.targetAnchor.trim()
      : BOT_ROLE_META[role].defaultAnchor
  const actionBubbleZh =
    typeof rawInput.actionBubbleZh === 'string' && rawInput.actionBubbleZh.trim()
      ? rawInput.actionBubbleZh.trim()
      : defaultBubbleZh
  return { botId, role, targetAnchor, actionBubbleZh }
}

function assertSafeDeclarativeString(value, fieldName, maxLen, allowEmpty = false) {
  if (typeof value !== 'string') {
    return makeFailure(400, 'UNSAFE_MOTION_PARAM', `${fieldName} 必须为字符串。`, {
      field: fieldName
    })
  }
  const trimmed = value.trim()
  if (!allowEmpty && trimmed.length === 0) {
    return makeFailure(400, 'UNSAFE_MOTION_PARAM', `${fieldName} 不能为空。`, {
      field: fieldName
    })
  }
  if (trimmed.length > maxLen) {
    return makeFailure(
      400,
      'UNSAFE_MOTION_PARAM',
      `${fieldName} 长度超出上限（最大 ${maxLen} 字符）。`,
      { field: fieldName }
    )
  }
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(trimmed)) {
    return makeFailure(400, 'UNSAFE_MOTION_PARAM', `${fieldName} 包含非法控制字符。`, {
      field: fieldName
    })
  }
  if (UNSAFE_HTML_OR_SCRIPT_RE.test(trimmed)) {
    return makeFailure(
      400,
      'UNSAFE_MOTION_PARAM',
      `${fieldName} 包含被禁止的脚本或 HTML 标签片段，已安全拦截。`,
      { field: fieldName }
    )
  }
  return { ok: true, value: trimmed }
}

function appendPresenceAndProposal(state, { botId, role, targetAnchor, actionBubbleZh, proposal }) {
  const nextState = deepClone(state)
  const nowIso = new Date().toISOString()
  const roleMeta = BOT_ROLE_META[role] || BOT_ROLE_META['visual-grade-bot']
  const presenceEntry = {
    botId,
    role,
    displayNameZh: roleMeta.displayNameZh,
    colorHex: roleMeta.colorHex,
    status: 'waiting_approval',
    targetAnchor,
    actionBubbleZh,
    updatedAtIso: nowIso,
    ttlMs: 8000
  }
  const existingPresence = Array.isArray(nextState.botPresence) ? nextState.botPresence : []
  nextState.botPresence = [
    ...existingPresence.filter((p) => p && p.botId !== botId),
    presenceEntry
  ]

  const actionEvent = {
    id: `act_${stableShortHash(`${proposal.proposalId}:${botId}:${nowIso}`)}`,
    botId,
    role,
    targetAnchor,
    summaryZh: actionBubbleZh,
    timestampIso: nowIso,
    proposalId: proposal.proposalId
  }
  const existingActions = Array.isArray(nextState.botActions) ? nextState.botActions : []
  nextState.botActions = [...existingActions.slice(-49), actionEvent]

  const existingProposals = Array.isArray(nextState.pendingMotionProposals)
    ? nextState.pendingMotionProposals
    : []
  nextState.pendingMotionProposals = [...existingProposals.slice(-49), proposal]
  return { nextState, presenceEntry, actionEvent }
}

/**
 * Discovery helper for `ovs_list_transitions`.
 */
export function listMotionAndTransitionsState(rawInput = {}) {
  const presetFilter =
    typeof rawInput?.presetId === 'string' && rawInput.presetId.trim()
      ? rawInput.presetId.trim()
      : null
  if (presetFilter && !TRANSITION_BY_ID.has(presetFilter)) {
    return makeFailure(
      400,
      'INVALID_TRANSITION_PRESET',
      `未知转场预设 "${presetFilter}"。仅支持 14 个 MIT gl-transitions 预设：${CLIP_TRANSITION_PRESET_IDS.join(', ')}。`
    )
  }
  const transitions = presetFilter
    ? [TRANSITION_BY_ID.get(presetFilter)]
    : MIT_GL_TRANSITION_MANIFEST

  return {
    ok: true,
    licensePolicy: ITEM809_LICENSE_POLICY,
    transitionCount: transitions.length,
    transitions,
    motionTemplateCount: COMMERCIAL_MOTION_TEMPLATES.length,
    motionGraphicTemplates: COMMERCIAL_MOTION_TEMPLATES,
    aeTemplateSupport: {
      formats: ['lottie_json', 'dotlottie_zip'],
      renderer: 'thorvg_local_wasm_with_straight_alpha_ts_fallback',
      license: 'MIT',
      estimatedCostUsd: 0,
      localOnly: true,
      securityGuards: {
        ...DOTLOTTIE_SECURITY_LIMITS,
        rejectsZipSlip: true,
        rejectsSymlinks: true,
        rejectsBackslashes: true,
        rejectsExternalUrls: true
      }
    }
  }
}

/**
 * Pure validator & non-destructive proposal reducer for `ovs_apply_transition`.
 */
export function applyTransitionState(state, rawInput) {
  if (!rawInput || typeof rawInput !== 'object' || Array.isArray(rawInput)) {
    return makeFailure(400, 'INVALID_REQUEST', '请求参数必须为对象。')
  }
  const meta = validateActorAndBotMetadata(
    rawInput,
    'visual-grade-bot',
    'visual-grade-bot',
    rawInput.clear ? '已提议清除镜头转场' : '已提议应用 MIT 转场效果'
  )
  if (meta.error) return meta.error

  const revErr = checkRevisionAndProject(state, rawInput)
  if (revErr) return revErr

  if (!CLIP_TRANSITION_EDGES.includes(rawInput.edge)) {
    return makeFailure(400, 'INVALID_REQUEST', 'edge 必须为 "in" 或 "out"。')
  }

  const tracks = Array.isArray(state?.tracks) ? state.tracks : []
  const located = findClipAndTrack(tracks, rawInput.clipId, rawInput.trackId)
  if (located.error) return located.error

  const { track, clip } = located
  const trackId = getTrackIdKey(track)
  const clipId = getClipIdKey(clip)

  const lockErr = checkTrackLock(track, meta.botId, clipId, '应用/清除转场')
  if (lockErr) return lockErr

  const isClear = rawInput.clear === true
  const fps = typeof state?.fps === 'number' && state.fps > 0 ? state.fps : 24
  const clipDurSec =
    typeof clip.durationSec === 'number' && Number.isFinite(clip.durationSec) && clip.durationSec > 0
      ? clip.durationSec
      : typeof clip.durationFrames === 'number' && clip.durationFrames > 0
        ? clip.durationFrames / fps
        : 4

  let transition = null
  let manifestEntry = null

  if (!isClear) {
    if (typeof rawInput.presetId !== 'string' || !TRANSITION_BY_ID.has(rawInput.presetId)) {
      return makeFailure(
        400,
        'INVALID_TRANSITION_PRESET',
        `不支持的转场预设 "${rawInput.presetId}"。仅允许 14 个 MIT 预设：${CLIP_TRANSITION_PRESET_IDS.join(', ')}。`
      )
    }
    manifestEntry = TRANSITION_BY_ID.get(rawInput.presetId)

    const durationSec =
      rawInput.durationSec !== undefined ? rawInput.durationSec : manifestEntry.defaultDurationSec
    if (
      typeof durationSec !== 'number' ||
      !Number.isFinite(durationSec) ||
      durationSec <= 0 ||
      durationSec > 30
    ) {
      return makeFailure(
        400,
        'INVALID_TRANSITION_DURATION',
        '转场时长 durationSec 必须为 (0, 30] 区间内的有限数字。'
      )
    }
    if (durationSec > clipDurSec) {
      return makeFailure(
        400,
        'INVALID_TRANSITION_DURATION',
        `转场时长 ${durationSec}s 超出目标片段时长 ${clipDurSec}s，已拒绝。`,
        { durationSec, clipDurationSec: clipDurSec }
      )
    }

    const easing = rawInput.easing !== undefined ? rawInput.easing : 'easeInOut'
    if (!CLIP_TRANSITION_EASINGS.includes(easing)) {
      return makeFailure(
        400,
        'INVALID_REQUEST',
        `不支持的缓动曲线 "${easing}"，仅允许：${CLIP_TRANSITION_EASINGS.join(', ')}。`
      )
    }

    let validatedParams
    if (rawInput.params !== undefined) {
      if (!rawInput.params || typeof rawInput.params !== 'object' || Array.isArray(rawInput.params)) {
        return makeFailure(400, 'INVALID_SCHEMA', 'transition params 必须为对象。')
      }
      const badKeys = Object.keys(rawInput.params).filter((k) => !TRANSITION_PARAM_ALLOWED_KEYS.has(k))
      if (badKeys.length > 0) {
        return makeFailure(400, 'INVALID_SCHEMA', `transition params 包含未声明字段：${badKeys.join(', ')}。`, {
          unknownKeys: badKeys
        })
      }
      validatedParams = {}
      if (rawInput.params.smoothness !== undefined) {
        const v = rawInput.params.smoothness
        if (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 1) {
          return makeFailure(400, 'INVALID_SCHEMA', 'params.smoothness 必须在 [0, 1] 范围内。')
        }
        validatedParams.smoothness = v
      }
      if (rawInput.params.strength !== undefined) {
        const v = rawInput.params.strength
        if (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 1) {
          return makeFailure(400, 'INVALID_SCHEMA', 'params.strength 必须在 [0, 1] 范围内。')
        }
        validatedParams.strength = v
      }
      if (rawInput.params.squaresX !== undefined) {
        const v = rawInput.params.squaresX
        if (!Number.isInteger(v) || v < 2 || v > 64) {
          return makeFailure(400, 'INVALID_SCHEMA', 'params.squaresX 必须为 [2, 64] 整数。')
        }
        validatedParams.squaresX = v
      }
      if (rawInput.params.squaresY !== undefined) {
        const v = rawInput.params.squaresY
        if (!Number.isInteger(v) || v < 2 || v > 64) {
          return makeFailure(400, 'INVALID_SCHEMA', 'params.squaresY 必须为 [2, 64] 整数。')
        }
        validatedParams.squaresY = v
      }
      if (rawInput.params.colorHex !== undefined) {
        const v = rawInput.params.colorHex
        if (typeof v !== 'string' || !HEX_COLOR_RE.test(v)) {
          return makeFailure(400, 'INVALID_SCHEMA', 'params.colorHex 必须为 6 位十六进制颜色（如 #000000）。')
        }
        validatedParams.colorHex = v
      }
    }

    const durationFrames = Math.max(1, Math.min(1800, Math.round(durationSec * fps)))
    transition = {
      id: `tr_${rawInput.edge}_${stableShortHash(`${clipId}:${rawInput.edge}:${manifestEntry.presetId}:${durationSec}`)}`,
      presetId: manifestEntry.presetId,
      durationSec,
      durationFrames,
      easing,
      ...(validatedParams && Object.keys(validatedParams).length > 0 ? { params: validatedParams } : {})
    }
  }

  const simulatedClip = deepClone(clip)
  if (rawInput.edge === 'in') {
    if (isClear) delete simulatedClip.transitionIn
    else simulatedClip.transitionIn = transition
  } else {
    if (isClear) delete simulatedClip.transitionOut
    else simulatedClip.transitionOut = transition
  }

  const proposalId = `trprop_${stableShortHash(
    `${state.projectId}:${state.revision}:${clipId}:${rawInput.edge}:${isClear ? 'clear' : transition.presetId}:${Date.now()}`
  )}`
  const proposal = {
    proposalId,
    kind: 'transition',
    operation: isClear ? 'clear_transition' : 'apply_transition',
    status: 'pending',
    applyMode: 'propose_only',
    expectedRevision: state.revision,
    botId: meta.botId,
    role: meta.role,
    trackId,
    clipId,
    edge: rawInput.edge,
    transition,
    ffmpegXfadeName: manifestEntry ? manifestEntry.ffmpegXfadeName : null,
    license: 'MIT',
    createdAtIso: new Date().toISOString()
  }

  const { nextState, presenceEntry } = appendPresenceAndProposal(state, {
    botId: meta.botId,
    role: meta.role,
    targetAnchor: rawInput.targetAnchor || `clip:${clipId}`,
    actionBubbleZh: meta.actionBubbleZh,
    proposal
  })

  return {
    ok: true,
    committed: false,
    applyMode: 'propose_only',
    revision: state.revision,
    proposalId,
    operation: proposal.operation,
    trackId,
    clipId,
    edge: rawInput.edge,
    transition,
    ffmpegXfadeName: manifestEntry ? manifestEntry.ffmpegXfadeName : null,
    glTransitionsSource: manifestEntry ? manifestEntry.glTransitionsSource : null,
    license: 'MIT',
    costRouting: {
      chosenChannel: 'local_motion_graphic_ae',
      engine: 'webgpu-gl-transitions-wgsl',
      ffmpegExportParity: manifestEntry ? `xfade=${manifestEntry.ffmpegXfadeName}+acrossfade` : null,
      license: 'MIT',
      estimatedCostUsd: 0,
      externalAiBypassed: true
    },
    simulatedClip,
    botPresence: presenceEntry,
    proposal,
    state: nextState
  }
}

/**
 * Pure validator & non-destructive proposal reducer for `ovs_apply_motion_graphic`.
 */
export function applyMotionGraphicState(state, rawInput) {
  if (!rawInput || typeof rawInput !== 'object' || Array.isArray(rawInput)) {
    return makeFailure(400, 'INVALID_REQUEST', '请求参数必须为对象。')
  }
  const meta = validateActorAndBotMetadata(
    rawInput,
    'visual-grade-bot',
    'visual-grade-bot',
    rawInput.clear ? '已提议移除商业动效模板' : '已提议应用本地 $0.00 Anime.js v4 商业动效'
  )
  if (meta.error) return meta.error

  const revErr = checkRevisionAndProject(state, rawInput)
  if (revErr) return revErr

  const tracks = Array.isArray(state?.tracks) ? state.tracks : []
  const located = findClipAndTrack(tracks, rawInput.clipId, rawInput.trackId)
  if (located.error) return located.error

  const { track, clip } = located
  const trackId = getTrackIdKey(track)
  const clipId = getClipIdKey(clip)

  const lockErr = checkTrackLock(track, meta.botId, clipId, '应用/移除商业动效模板')
  if (lockErr) return lockErr

  const isClear = rawInput.clear === true
  let templateMeta = null
  let mergedParams = null

  if (!isClear) {
    if (typeof rawInput.templateId !== 'string' || !MOTION_TEMPLATE_BY_ID.has(rawInput.templateId)) {
      return makeFailure(
        400,
        'INVALID_MOTION_TEMPLATE',
        `未知商业动效模板 "${rawInput.templateId}"。仅允许 8 个 MIT Anime.js v4 模板：${COMMERCIAL_MOTION_TEMPLATE_IDS.join(', ')}。`
      )
    }
    templateMeta = MOTION_TEMPLATE_BY_ID.get(rawInput.templateId)
    const rawParams = rawInput.params ?? {}
    if (!rawParams || typeof rawParams !== 'object' || Array.isArray(rawParams)) {
      return makeFailure(400, 'INVALID_SCHEMA', 'params 必须为声明式键值对象。')
    }
    const badKeys = Object.keys(rawParams).filter((k) => !MOTION_PARAM_ALLOWED_KEYS.has(k))
    if (badKeys.length > 0) {
      return makeFailure(
        400,
        'INVALID_SCHEMA',
        `params 包含未声明字段：${badKeys.join(', ')}（严禁注入脚本或未声明属性）。`,
        { unknownKeys: badKeys }
      )
    }

    const validated = { ...templateMeta.defaultParams, captionWords: [...templateMeta.defaultParams.captionWords] }

    if (rawParams.title !== undefined) {
      const res = assertSafeDeclarativeString(rawParams.title, 'params.title', 120, false)
      if (!res.ok) return res
      validated.title = res.value
    }
    if (rawParams.subtitle !== undefined) {
      const res = assertSafeDeclarativeString(rawParams.subtitle, 'params.subtitle', 160, true)
      if (!res.ok) return res
      validated.subtitle = res.value
    }
    for (const colorKey of ['accentColor', 'textColor', 'backdropColor']) {
      if (rawParams[colorKey] !== undefined) {
        if (typeof rawParams[colorKey] !== 'string' || !HEX_COLOR_RE.test(rawParams[colorKey].trim())) {
          return makeFailure(
            400,
            'UNSAFE_MOTION_PARAM',
            `params.${colorKey} 必须为 6 位十六进制颜色（如 #38BDF8）。`,
            { field: `params.${colorKey}` }
          )
        }
        validated[colorKey] = rawParams[colorKey].trim()
      }
    }
    if (rawParams.kpiValue !== undefined) {
      const v = rawParams.kpiValue
      if (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 1_000_000) {
        return makeFailure(400, 'UNSAFE_MOTION_PARAM', 'params.kpiValue 必须在 [0, 1000000] 范围内。')
      }
      validated.kpiValue = v
    }
    if (rawParams.kpiSuffix !== undefined) {
      const res = assertSafeDeclarativeString(rawParams.kpiSuffix, 'params.kpiSuffix', 24, true)
      if (!res.ok) return res
      validated.kpiSuffix = res.value
    }
    if (rawParams.progress !== undefined) {
      const v = rawParams.progress
      if (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 1) {
        return makeFailure(400, 'UNSAFE_MOTION_PARAM', 'params.progress 必须在 [0, 1] 范围内。')
      }
      validated.progress = v
    }
    if (rawParams.badgeLabel !== undefined) {
      const res = assertSafeDeclarativeString(rawParams.badgeLabel, 'params.badgeLabel', 40, true)
      if (!res.ok) return res
      validated.badgeLabel = res.value
    }
    if (rawParams.ctaText !== undefined) {
      const res = assertSafeDeclarativeString(rawParams.ctaText, 'params.ctaText', 64, true)
      if (!res.ok) return res
      validated.ctaText = res.value
    }
    if (rawParams.anchorX !== undefined) {
      const v = rawParams.anchorX
      if (typeof v !== 'number' || !Number.isFinite(v) || v < 0.08 || v > 0.92) {
        return makeFailure(400, 'UNSAFE_MOTION_PARAM', 'params.anchorX 必须在 [0.08, 0.92] 范围内。')
      }
      validated.anchorX = v
    }
    if (rawParams.anchorY !== undefined) {
      const v = rawParams.anchorY
      if (typeof v !== 'number' || !Number.isFinite(v) || v < 0.12 || v > 0.88) {
        return makeFailure(400, 'UNSAFE_MOTION_PARAM', 'params.anchorY 必须在 [0.12, 0.88] 范围内。')
      }
      validated.anchorY = v
    }
    if (rawParams.captionWords !== undefined) {
      if (!Array.isArray(rawParams.captionWords) || rawParams.captionWords.length < 1 || rawParams.captionWords.length > 12) {
        return makeFailure(400, 'UNSAFE_MOTION_PARAM', 'params.captionWords 必须为包含 1~12 个词的非空数组。')
      }
      const cleanWords = []
      for (let i = 0; i < rawParams.captionWords.length; i += 1) {
        const res = assertSafeDeclarativeString(rawParams.captionWords[i], `params.captionWords[${i}]`, 32, false)
        if (!res.ok) return res
        cleanWords.push(res.value)
      }
      validated.captionWords = cleanWords
    }
    if (rawParams.durationSec !== undefined) {
      const v = rawParams.durationSec
      if (typeof v !== 'number' || !Number.isFinite(v) || v < 0.5 || v > 30) {
        return makeFailure(400, 'UNSAFE_MOTION_PARAM', 'params.durationSec 必须在 [0.5, 30] 范围内。')
      }
      validated.durationSec = v
    }
    if (rawParams.transparentBg !== undefined) {
      if (typeof rawParams.transparentBg !== 'boolean') {
        return makeFailure(400, 'UNSAFE_MOTION_PARAM', 'params.transparentBg 必须为布尔值。')
      }
      validated.transparentBg = rawParams.transparentBg
    }

    mergedParams = validated
  }

  const simulatedClip = deepClone(clip)
  if (!simulatedClip.metadata || typeof simulatedClip.metadata !== 'object') {
    simulatedClip.metadata = {}
  }
  if (isClear) {
    delete simulatedClip.metadata.commercialMotion
  } else {
    simulatedClip.metadata.commercialMotion = {
      engine: 'animejs-v4',
      templateId: templateMeta.id,
      params: mergedParams
    }
  }

  const proposalId = `mgprop_${stableShortHash(
    `${state.projectId}:${state.revision}:${clipId}:${isClear ? 'clear' : templateMeta.id}:${Date.now()}`
  )}`
  const proposal = {
    proposalId,
    kind: 'motion_graphic',
    operation: isClear ? 'clear_motion_graphic' : 'apply_motion_graphic',
    status: 'pending',
    applyMode: 'propose_only',
    expectedRevision: state.revision,
    botId: meta.botId,
    role: meta.role,
    trackId,
    clipId,
    templateId: templateMeta ? templateMeta.id : null,
    params: mergedParams,
    engine: 'animejs-v4',
    license: 'MIT',
    estimatedCostUsd: 0,
    createdAtIso: new Date().toISOString()
  }

  const { nextState, presenceEntry } = appendPresenceAndProposal(state, {
    botId: meta.botId,
    role: meta.role,
    targetAnchor: rawInput.targetAnchor || `clip:${clipId}`,
    actionBubbleZh: meta.actionBubbleZh,
    proposal
  })

  return {
    ok: true,
    committed: false,
    applyMode: 'propose_only',
    revision: state.revision,
    proposalId,
    operation: proposal.operation,
    trackId,
    clipId,
    templateId: templateMeta ? templateMeta.id : null,
    templateNameZh: templateMeta ? templateMeta.nameZh : null,
    params: mergedParams,
    costRouting: {
      chosenChannel: 'local_motion_graphic_ae',
      engine: 'animejs-v4',
      license: 'MIT',
      estimatedCostUsd: 0,
      externalAiBypassed: true,
      alphaMode: 'straight'
    },
    simulatedClip,
    botPresence: presenceEntry,
    proposal,
    state: nextState
  }
}

/**
 * Validates a Bodymovin Lottie JSON object strictly (structure + zero external URLs / script payloads).
 */
export function validateLottieDocumentStrict(rawDoc) {
  if (!rawDoc || typeof rawDoc !== 'object' || Array.isArray(rawDoc)) {
    return makeFailure(400, 'INVALID_LOTTIE_JSON', 'Lottie JSON 必须为有效对象。')
  }
  const fr = Number(rawDoc.fr)
  const w = Number(rawDoc.w)
  const h = Number(rawDoc.h)
  const ip = Number(rawDoc.ip ?? 0)
  const op = Number(rawDoc.op)
  if (!Number.isFinite(fr) || fr <= 0 || fr > 240) {
    return makeFailure(400, 'INVALID_LOTTIE_JSON', 'Lottie 帧率 (fr) 必须为 (0, 240] 有限正数。')
  }
  if (!Number.isFinite(w) || w <= 0 || w > 8192 || !Number.isFinite(h) || h <= 0 || h > 8192) {
    return makeFailure(400, 'INVALID_LOTTIE_JSON', 'Lottie 画布尺寸 (w, h) 必须为 (0, 8192] 正数。')
  }
  if (!Number.isFinite(ip) || !Number.isFinite(op) || op <= ip) {
    return makeFailure(400, 'INVALID_LOTTIE_JSON', 'Lottie 起止帧区间 (ip < op) 无效。')
  }
  if (!Array.isArray(rawDoc.layers) || rawDoc.layers.length === 0) {
    return makeFailure(400, 'INVALID_LOTTIE_JSON', 'Lottie layers 必须为非空数组。')
  }
  if (rawDoc.layers.length > 512) {
    return makeFailure(400, 'INVALID_LOTTIE_JSON', 'Lottie 图层数超出安全上限（最多 512 层）。')
  }

  // Reject external http(s):// URLs inside asset references or serialized document
  if (Array.isArray(rawDoc.assets)) {
    for (const asset of rawDoc.assets) {
      if (!asset || typeof asset !== 'object') continue
      for (const key of ['u', 'p']) {
        if (typeof asset[key] === 'string' && EXTERNAL_URL_RE.test(asset[key])) {
          return makeFailure(
            400,
            'UNSAFE_LOTTIE_ASSET',
            `Lottie 资产包含外部网络 URL（${key}），离线安全策略已拒绝。`
          )
        }
      }
    }
  }
  const serialized = JSON.stringify(rawDoc)
  if (UNSAFE_HTML_OR_SCRIPT_RE.test(serialized)) {
    return makeFailure(
      400,
      'UNSAFE_LOTTIE_ASSET',
      'Lottie JSON 包含被禁止的脚本或 HTML 标签片段，已安全拦截。'
    )
  }

  return {
    ok: true,
    summary: {
      bodymovinVersion: typeof rawDoc.v === 'string' ? rawDoc.v : '5.x',
      name: typeof rawDoc.nm === 'string' ? rawDoc.nm : 'Untitled Lottie',
      width: Math.round(w),
      height: Math.round(h),
      fps: fr,
      inPoint: ip,
      outPoint: op,
      durationSec: Math.round(((op - ip) / fr) * 1000) / 1000,
      layerCount: rawDoc.layers.length,
      assetCount: Array.isArray(rawDoc.assets) ? rawDoc.assets.length : 0
    }
  }
}

/**
 * Pure validator & non-destructive proposal reducer for `ovs_apply_ae_template`
 * (upgraded Bodymovin Lottie JSON + hardened `.lottie` ZIP archives).
 */
export function applyAeTemplateState(state, rawInput, parsedTemplate) {
  if (!rawInput || typeof rawInput !== 'object' || Array.isArray(rawInput)) {
    return makeFailure(400, 'INVALID_REQUEST', '请求参数必须为对象。')
  }
  const meta = validateActorAndBotMetadata(
    rawInput,
    'edit-export-bot',
    'edit-export-bot',
    '已提议应用 AE/Lottie 本地模板（Straight-Alpha）'
  )
  if (meta.error) return meta.error

  const revErr = checkRevisionAndProject(state, rawInput)
  if (revErr) return revErr

  const tracks = Array.isArray(state?.tracks) ? state.tracks : []
  const located = findClipAndTrack(tracks, rawInput.clipId, rawInput.trackId)
  if (located.error) return located.error

  const { track, clip } = located
  const trackId = getTrackIdKey(track)
  const clipId = getClipIdKey(clip)

  const lockErr = checkTrackLock(track, meta.botId, clipId, '应用 AE/Lottie 模板')
  if (lockErr) return lockErr

  const resolvedTemplate =
    typeof parsedTemplate === 'function' ? parsedTemplate() : parsedTemplate
  if (!resolvedTemplate || resolvedTemplate.ok !== true) {
    return (
      resolvedTemplate ||
      makeFailure(400, 'INVALID_LOTTIE_JSON', '缺少有效的 Lottie JSON 或 .lottie 模板输入。')
    )
  }

  // Validate textOverrides strictly
  const cleanTextOverrides = {}
  if (rawInput.textOverrides !== undefined) {
    if (
      !rawInput.textOverrides ||
      typeof rawInput.textOverrides !== 'object' ||
      Array.isArray(rawInput.textOverrides)
    ) {
      return makeFailure(400, 'INVALID_SCHEMA', 'textOverrides 必须为字符串键值对象。')
    }
    const entries = Object.entries(rawInput.textOverrides)
    if (entries.length > 64) {
      return makeFailure(400, 'INVALID_SCHEMA', 'textOverrides 最多支持 64 条文本覆盖。')
    }
    for (const [k, v] of entries) {
      const kCheck = assertSafeDeclarativeString(k, 'textOverrides key', 80, false)
      if (!kCheck.ok) return kCheck
      const vCheck = assertSafeDeclarativeString(v, `textOverrides.${k}`, 256, true)
      if (!vCheck.ok) return vCheck
      cleanTextOverrides[kCheck.value] = vCheck.value
    }
  }

  // Validate paramOverrides strictly
  const cleanParamOverrides = {}
  if (rawInput.paramOverrides !== undefined) {
    if (
      !rawInput.paramOverrides ||
      typeof rawInput.paramOverrides !== 'object' ||
      Array.isArray(rawInput.paramOverrides)
    ) {
      return makeFailure(400, 'INVALID_SCHEMA', 'paramOverrides 必须为对象。')
    }
    const badKeys = Object.keys(rawInput.paramOverrides).filter(
      (k) => !AE_PARAM_OVERRIDE_ALLOWED_KEYS.has(k)
    )
    if (badKeys.length > 0) {
      return makeFailure(400, 'INVALID_SCHEMA', `paramOverrides 包含未声明字段：${badKeys.join(', ')}。`, {
        unknownKeys: badKeys
      })
    }
    const p = rawInput.paramOverrides
    if (p.speed !== undefined) {
      if (typeof p.speed !== 'number' || !Number.isFinite(p.speed) || p.speed <= 0 || p.speed > 8) {
        return makeFailure(400, 'INVALID_SCHEMA', 'paramOverrides.speed 必须在 (0, 8] 范围内。')
      }
      cleanParamOverrides.speed = p.speed
    }
    if (p.loop !== undefined) {
      if (typeof p.loop !== 'boolean') {
        return makeFailure(400, 'INVALID_SCHEMA', 'paramOverrides.loop 必须为布尔值。')
      }
      cleanParamOverrides.loop = p.loop
    }
    if (p.opacity !== undefined) {
      if (typeof p.opacity !== 'number' || !Number.isFinite(p.opacity) || p.opacity < 0 || p.opacity > 1) {
        return makeFailure(400, 'INVALID_SCHEMA', 'paramOverrides.opacity 必须在 [0, 1] 范围内。')
      }
      cleanParamOverrides.opacity = p.opacity
    }
    if (p.scale !== undefined) {
      if (typeof p.scale !== 'number' || !Number.isFinite(p.scale) || p.scale <= 0 || p.scale > 4) {
        return makeFailure(400, 'INVALID_SCHEMA', 'paramOverrides.scale 必须在 (0, 4] 范围内。')
      }
      cleanParamOverrides.scale = p.scale
    }
    if (p.offsetX !== undefined) {
      if (typeof p.offsetX !== 'number' || !Number.isFinite(p.offsetX) || Math.abs(p.offsetX) > 4096) {
        return makeFailure(400, 'INVALID_SCHEMA', 'paramOverrides.offsetX 必须在 [-4096, 4096] 范围内。')
      }
      cleanParamOverrides.offsetX = p.offsetX
    }
    if (p.offsetY !== undefined) {
      if (typeof p.offsetY !== 'number' || !Number.isFinite(p.offsetY) || Math.abs(p.offsetY) > 4096) {
        return makeFailure(400, 'INVALID_SCHEMA', 'paramOverrides.offsetY 必须在 [-4096, 4096] 范围内。')
      }
      cleanParamOverrides.offsetY = p.offsetY
    }
    if (p.accentColor !== undefined) {
      if (typeof p.accentColor !== 'string' || !HEX_COLOR_RE.test(p.accentColor.trim())) {
        return makeFailure(400, 'INVALID_SCHEMA', 'paramOverrides.accentColor 必须为 6 位十六进制颜色。')
      }
      cleanParamOverrides.accentColor = p.accentColor.trim()
    }
    if (p.startSec !== undefined) {
      if (typeof p.startSec !== 'number' || !Number.isFinite(p.startSec) || p.startSec < 0 || p.startSec > 3600) {
        return makeFailure(400, 'INVALID_SCHEMA', 'paramOverrides.startSec 必须在 [0, 3600] 范围内。')
      }
      cleanParamOverrides.startSec = p.startSec
    }
    if (p.durationSec !== undefined) {
      if (typeof p.durationSec !== 'number' || !Number.isFinite(p.durationSec) || p.durationSec <= 0 || p.durationSec > 120) {
        return makeFailure(400, 'INVALID_SCHEMA', 'paramOverrides.durationSec 必须在 (0, 120] 范围内。')
      }
      cleanParamOverrides.durationSec = p.durationSec
    }
  }

  const templateId =
    typeof rawInput.templateId === 'string' && rawInput.templateId.trim()
      ? rawInput.templateId.trim().slice(0, 120)
      : `ae_${stableShortHash(`${resolvedTemplate.format}:${resolvedTemplate.activeAnimationId || resolvedTemplate.summary.name}`)}`

  const simulatedClip = deepClone(clip)
  if (!simulatedClip.metadata || typeof simulatedClip.metadata !== 'object') {
    simulatedClip.metadata = {}
  }
  simulatedClip.metadata.aeTemplate = {
    templateId,
    format: resolvedTemplate.format,
    activeAnimationId: resolvedTemplate.activeAnimationId ?? null,
    summary: resolvedTemplate.summary,
    textOverrides: cleanTextOverrides,
    paramOverrides: cleanParamOverrides,
    alphaMode: 'straight'
  }

  const proposalId = `aeprop_${stableShortHash(
    `${state.projectId}:${state.revision}:${clipId}:${templateId}:${Date.now()}`
  )}`
  const proposal = {
    proposalId,
    kind: 'ae_template',
    operation: 'apply_ae_template',
    status: 'pending',
    applyMode: 'propose_only',
    expectedRevision: state.revision,
    botId: meta.botId,
    role: meta.role,
    trackId,
    clipId,
    templateId,
    format: resolvedTemplate.format,
    activeAnimationId: resolvedTemplate.activeAnimationId ?? null,
    summary: resolvedTemplate.summary,
    textOverrides: cleanTextOverrides,
    paramOverrides: cleanParamOverrides,
    createdAtIso: new Date().toISOString()
  }

  const { nextState, presenceEntry } = appendPresenceAndProposal(state, {
    botId: meta.botId,
    role: meta.role,
    targetAnchor: rawInput.targetAnchor || `clip:${clipId}`,
    actionBubbleZh: meta.actionBubbleZh,
    proposal
  })

  return {
    ok: true,
    committed: false,
    applyMode: 'propose_only',
    revision: state.revision,
    proposalId,
    operation: 'apply_ae_template',
    trackId,
    clipId,
    templateId,
    format: resolvedTemplate.format,
    activeAnimationId: resolvedTemplate.activeAnimationId ?? null,
    archiveEntries: resolvedTemplate.archiveEntries ?? null,
    templateSummary: resolvedTemplate.summary,
    textOverrides: cleanTextOverrides,
    paramOverrides: cleanParamOverrides,
    costRouting: {
      chosenChannel: 'local_motion_graphic_ae',
      renderer: 'thorvg_local_wasm_with_straight_alpha_ts_fallback',
      license: 'MIT',
      estimatedCostUsd: 0,
      externalAiBypassed: true,
      alphaMode: 'straight'
    },
    simulatedClip,
    botPresence: presenceEntry,
    proposal,
    state: nextState
  }
}
