// Pure browser-safe Item #809 Phase A Motion & Transitions contract and reducers.
// 100% MIT / Apache-2.0 / Zlib compliance (ZERO gsap, ZERO remotion, ZERO frei0r).
// Zero `node:*` imports, zero `eval` / `new Function`, zero host runtime globals.

import {
  MATH_EXPLAINER_TEMPLATE_IDS,
  MATH_EXPLAINER_TEMPLATES,
  MathExplainerSceneSchema
} from './editor/vendor/workbench-ui.js'
import {
  BOT_ROLE_META,
  isSafeBotId,
  STUDIO_BOT_ROLES
} from './wave3-bridge-core.mjs'
import { appendRenderedClipToBridgeTracks } from './rendered-clip-project.mjs'

export const ITEM809_LICENSE_POLICY =
  '100% MIT / Apache-2.0 / Zlib / OFL-1.1 ONLY (zero gsap, zero remotion, zero frei0r, zero CDN URLs)'

export const MOTION_3D_PRESET_IDS = Object.freeze([
  'hero_kinetic_3d_bloom',
  'product_showcase_orbit_dof',
  'glitch_tech_bumper_grain',
  'metric_wall_vignette'
])

export const POSTPROCESSING_EFFECT_KEYS = Object.freeze([
  'bloom',
  'glitch',
  'noise',
  'depthOfField',
  'vignette',
  'godRays'
])

export const DEFAULT_POSTPROCESSING_STACK = Object.freeze({
  bloom: Object.freeze({ enabled: false, intensity: 1.2, luminanceThreshold: 0.35, radius: 0.65 }),
  glitch: Object.freeze({ enabled: false, intensity: 0.35, delayMinSec: 0.4, delayMaxSec: 1.2 }),
  noise: Object.freeze({ enabled: false, opacity: 0.18, premultiply: true }),
  depthOfField: Object.freeze({
    enabled: false,
    focusDistance: 0.02,
    focalLength: 0.045,
    bokehScale: 2.4
  }),
  vignette: Object.freeze({ enabled: false, offset: 0.32, darkness: 0.55 }),
  godRays: Object.freeze({ enabled: false, density: 0.92, decay: 0.9, weight: 0.38, exposure: 0.55 })
})

export const MOTION_3D_PRESETS = Object.freeze([
  Object.freeze({
    id: 'hero_kinetic_3d_bloom',
    title: '3D 霓虹主标题 · 辉光',
    titleEn: 'Hero Kinetic 3D + Bloom',
    description: '空间透视 3D 标题搭配高光 Bloom 辉光与微光射线',
    descriptionEn: 'Perspective 3D kinetic typography stage with luminous Bloom and subtle GodRays.',
    engine: 'three-troika-postprocessing',
    license: 'MIT / Zlib / OFL-1.1',
    estimatedCostUsd: 0,
    localOnly: true,
    defaultPostprocessing: Object.freeze({
      bloom: Object.freeze({ enabled: true, intensity: 1.45, luminanceThreshold: 0.28, radius: 0.72 }),
      glitch: Object.freeze({ enabled: false, intensity: 0.35, delayMinSec: 0.4, delayMaxSec: 1.2 }),
      noise: Object.freeze({ enabled: false, opacity: 0.18, premultiply: true }),
      depthOfField: Object.freeze({
        enabled: false,
        focusDistance: 0.02,
        focalLength: 0.045,
        bokehScale: 2.4
      }),
      vignette: Object.freeze({ enabled: true, offset: 0.3, darkness: 0.42 }),
      godRays: Object.freeze({ enabled: true, density: 0.9, decay: 0.9, weight: 0.32, exposure: 0.5 })
    }),
    defaultScene: Object.freeze({
      presetId: 'hero_kinetic_3d_bloom',
      headline: 'ORCA STUDIO 3D',
      subtitle: 'REALTIME CINEMA ENGINE',
      accentColor: '#38BDF8',
      cameraOrbitDeg: 22,
      fov: 45,
      fontScale: 1.05,
      durationSec: 3.0,
      postprocessing: Object.freeze({
        bloom: Object.freeze({ enabled: true, intensity: 1.45, luminanceThreshold: 0.28, radius: 0.72 }),
        glitch: Object.freeze({ enabled: false, intensity: 0.35, delayMinSec: 0.4, delayMaxSec: 1.2 }),
        noise: Object.freeze({ enabled: false, opacity: 0.18, premultiply: true }),
        depthOfField: Object.freeze({
          enabled: false,
          focusDistance: 0.02,
          focalLength: 0.045,
          bokehScale: 2.4
        }),
        vignette: Object.freeze({ enabled: true, offset: 0.3, darkness: 0.42 }),
        godRays: Object.freeze({ enabled: true, density: 0.9, decay: 0.9, weight: 0.32, exposure: 0.5 })
      })
    })
  }),
  Object.freeze({
    id: 'product_showcase_orbit_dof',
    title: '3D 商品环绕 · 景深',
    titleEn: 'Product Showcase Orbit + DOF',
    description: '3D 环绕镜轨道与浅景深虚化，突出产品核心卖点',
    descriptionEn: 'Orbiting 3D showcase plinth with shallow Depth-of-Field bokeh and clean Bloom.',
    engine: 'three-troika-postprocessing',
    license: 'MIT / Zlib / OFL-1.1',
    estimatedCostUsd: 0,
    localOnly: true,
    defaultPostprocessing: Object.freeze({
      bloom: Object.freeze({ enabled: true, intensity: 0.85, luminanceThreshold: 0.42, radius: 0.55 }),
      glitch: Object.freeze({ enabled: false, intensity: 0.35, delayMinSec: 0.4, delayMaxSec: 1.2 }),
      noise: Object.freeze({ enabled: false, opacity: 0.18, premultiply: true }),
      depthOfField: Object.freeze({
        enabled: true,
        focusDistance: 0.02,
        focalLength: 0.05,
        bokehScale: 3.0
      }),
      vignette: Object.freeze({ enabled: true, offset: 0.35, darkness: 0.38 }),
      godRays: Object.freeze({ enabled: false, density: 0.92, decay: 0.9, weight: 0.38, exposure: 0.55 })
    }),
    defaultScene: Object.freeze({
      presetId: 'product_showcase_orbit_dof',
      headline: 'TITANIUM PRO',
      subtitle: 'PRECISION CRAFTED · 4K 60FPS',
      accentColor: '#34D399',
      cameraOrbitDeg: 38,
      fov: 40,
      fontScale: 0.95,
      durationSec: 3.5,
      postprocessing: Object.freeze({
        bloom: Object.freeze({ enabled: true, intensity: 0.85, luminanceThreshold: 0.42, radius: 0.55 }),
        glitch: Object.freeze({ enabled: false, intensity: 0.35, delayMinSec: 0.4, delayMaxSec: 1.2 }),
        noise: Object.freeze({ enabled: false, opacity: 0.18, premultiply: true }),
        depthOfField: Object.freeze({
          enabled: true,
          focusDistance: 0.02,
          focalLength: 0.05,
          bokehScale: 3.0
        }),
        vignette: Object.freeze({ enabled: true, offset: 0.35, darkness: 0.38 }),
        godRays: Object.freeze({ enabled: false, density: 0.92, decay: 0.9, weight: 0.38, exposure: 0.55 })
      })
    })
  }),
  Object.freeze({
    id: 'glitch_tech_bumper_grain',
    title: '故障风片头 · 胶片颗粒',
    titleEn: 'Glitch Tech Bumper + Film Grain',
    description: '数字故障色散冲击与细腻胶片颗粒质感，适合科技转场片头',
    descriptionEn: 'High-energy cyber bumper combining RGB Glitch pulses, Film Grain Noise, and Bloom.',
    engine: 'three-troika-postprocessing',
    license: 'MIT / Zlib / OFL-1.1',
    estimatedCostUsd: 0,
    localOnly: true,
    defaultPostprocessing: Object.freeze({
      bloom: Object.freeze({ enabled: true, intensity: 1.15, luminanceThreshold: 0.35, radius: 0.6 }),
      glitch: Object.freeze({ enabled: true, intensity: 0.48, delayMinSec: 0.35, delayMaxSec: 0.95 }),
      noise: Object.freeze({ enabled: true, opacity: 0.24, premultiply: true }),
      depthOfField: Object.freeze({
        enabled: false,
        focusDistance: 0.02,
        focalLength: 0.045,
        bokehScale: 2.4
      }),
      vignette: Object.freeze({ enabled: false, offset: 0.32, darkness: 0.55 }),
      godRays: Object.freeze({ enabled: false, density: 0.92, decay: 0.9, weight: 0.38, exposure: 0.55 })
    }),
    defaultScene: Object.freeze({
      presetId: 'glitch_tech_bumper_grain',
      headline: 'NEXT GEN VFX',
      subtitle: 'ZERO LATENCY · LOCAL GPU',
      accentColor: '#A78BFA',
      cameraOrbitDeg: -26,
      fov: 50,
      fontScale: 1.1,
      durationSec: 2.5,
      postprocessing: Object.freeze({
        bloom: Object.freeze({ enabled: true, intensity: 1.15, luminanceThreshold: 0.35, radius: 0.6 }),
        glitch: Object.freeze({ enabled: true, intensity: 0.48, delayMinSec: 0.35, delayMaxSec: 0.95 }),
        noise: Object.freeze({ enabled: true, opacity: 0.24, premultiply: true }),
        depthOfField: Object.freeze({
          enabled: false,
          focusDistance: 0.02,
          focalLength: 0.045,
          bokehScale: 2.4
        }),
        vignette: Object.freeze({ enabled: false, offset: 0.32, darkness: 0.55 }),
        godRays: Object.freeze({ enabled: false, density: 0.92, decay: 0.9, weight: 0.38, exposure: 0.55 })
      })
    })
  }),
  Object.freeze({
    id: 'metric_wall_vignette',
    title: '3D 数据指标墙 · 暗角',
    titleEn: '3D Metric Wall + Vignette',
    description: '立体柱状数据墙 + 电影暗角聚光，适用于商业战报与复盘',
    descriptionEn: '3D spatial metric wall with volumetric bars, crisp typography, and cinematic Vignette.',
    engine: 'three-troika-postprocessing',
    license: 'MIT / Zlib / OFL-1.1',
    estimatedCostUsd: 0,
    localOnly: true,
    defaultPostprocessing: Object.freeze({
      bloom: Object.freeze({ enabled: true, intensity: 0.95, luminanceThreshold: 0.4, radius: 0.58 }),
      glitch: Object.freeze({ enabled: false, intensity: 0.35, delayMinSec: 0.4, delayMaxSec: 1.2 }),
      noise: Object.freeze({ enabled: true, opacity: 0.12, premultiply: true }),
      depthOfField: Object.freeze({
        enabled: false,
        focusDistance: 0.02,
        focalLength: 0.045,
        bokehScale: 2.4
      }),
      vignette: Object.freeze({ enabled: true, offset: 0.28, darkness: 0.62 }),
      godRays: Object.freeze({ enabled: false, density: 0.92, decay: 0.9, weight: 0.38, exposure: 0.55 })
    }),
    defaultScene: Object.freeze({
      presetId: 'metric_wall_vignette',
      headline: '+320% GROWTH',
      subtitle: 'Q4 CONVERSION VELOCITY',
      accentColor: '#FBBF24',
      cameraOrbitDeg: 18,
      fov: 42,
      fontScale: 1.0,
      durationSec: 3.0,
      postprocessing: Object.freeze({
        bloom: Object.freeze({ enabled: true, intensity: 0.95, luminanceThreshold: 0.4, radius: 0.58 }),
        glitch: Object.freeze({ enabled: false, intensity: 0.35, delayMinSec: 0.4, delayMaxSec: 1.2 }),
        noise: Object.freeze({ enabled: true, opacity: 0.12, premultiply: true }),
        depthOfField: Object.freeze({
          enabled: false,
          focusDistance: 0.02,
          focalLength: 0.045,
          bokehScale: 2.4
        }),
        vignette: Object.freeze({ enabled: true, offset: 0.28, darkness: 0.62 }),
        godRays: Object.freeze({ enabled: false, density: 0.92, decay: 0.9, weight: 0.38, exposure: 0.55 })
      })
    })
  })
])

const MOTION_3D_PRESET_BY_ID = new Map(MOTION_3D_PRESETS.map((p) => [p.id, p]))

export const PROGRAMMATIC_MOTION_TEMPLATE_IDS = Object.freeze([
  'beat_explainer_sequence',
  'animated_kpi_chart',
  'workflow_step_flow',
  'code_terminal_reveal'
])

export const PROGRAMMATIC_MOTION_TEMPLATES = Object.freeze([
  Object.freeze({
    id: 'beat_explainer_sequence',
    title: '节拍同步解说序列',
    titleEn: 'Beat-Synced Explainer Sequence',
    description: '按 BPM 与音频节拍脉冲依次展开核心解说卡片与高亮进度条',
    descriptionEn:
      'Generator-driven beat-synced explainer sequence with reactive BPM pulse and staged callouts.',
    engine: 'motion-canvas-core',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    defaultParams: Object.freeze({
      title: 'AI 智能分镜卡点',
      subtitle: '120 BPM · 节拍自动对齐',
      accentColor: '#38BDF8',
      secondaryColor: '#A78BFA',
      textColor: '#F8FAFC',
      bpm: 120,
      beatTimesSec: Object.freeze([0, 0.5, 1.0, 1.5, 2.0, 2.5]),
      steps: Object.freeze(['识别重拍', '切点吸附', '字幕同步', '一键成片']),
      series: Object.freeze([
        Object.freeze({ label: 'Q1', value: 42 }),
        Object.freeze({ label: 'Q2', value: 68 }),
        Object.freeze({ label: 'Q3', value: 84 }),
        Object.freeze({ label: 'Q4', value: 98 })
      ]),
      codeLines: Object.freeze([
        '$ ovs render --preset studio-4k',
        '✔ beat-sync locked @ 120 BPM',
        '✔ straight-alpha motion ready',
        '✔ export complete (0.00 USD)'
      ]),
      chartStyle: 'bar',
      durationSec: 3.0,
      transparentBg: true
    })
  }),
  Object.freeze({
    id: 'animated_kpi_chart',
    title: '动态 KPI 柱状 / 折线图',
    titleEn: 'Animated KPI Bar / Line Chart',
    description: '程序化数据增长柱状与趋势折线动效，支持实时数值与配色定制',
    descriptionEn: 'Programmatic animated KPI bar and trend line chart with smooth tweened milestones.',
    engine: 'motion-canvas-core',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    defaultParams: Object.freeze({
      title: '季度转化率趋势',
      subtitle: 'Q1 — Q4 商业增长指标',
      accentColor: '#34D399',
      secondaryColor: '#38BDF8',
      textColor: '#F8FAFC',
      bpm: 120,
      beatTimesSec: Object.freeze([0, 0.5, 1.0, 1.5, 2.0, 2.5]),
      steps: Object.freeze(['脚本拆解', '分镜生成', '音画卡点', '成片导出']),
      series: Object.freeze([
        Object.freeze({ label: 'Q1', value: 42 }),
        Object.freeze({ label: 'Q2', value: 68 }),
        Object.freeze({ label: 'Q3', value: 84 }),
        Object.freeze({ label: 'Q4', value: 98 })
      ]),
      codeLines: Object.freeze([
        '$ ovs render --preset studio-4k',
        '✔ beat-sync locked @ 120 BPM',
        '✔ straight-alpha motion ready',
        '✔ export complete (0.00 USD)'
      ]),
      chartStyle: 'bar',
      durationSec: 3.0,
      transparentBg: true
    })
  }),
  Object.freeze({
    id: 'workflow_step_flow',
    title: '架构 / 流程步骤图',
    titleEn: 'Architecture / Workflow Step Flow',
    description: '分步点亮节点与连线的商业架构流程演示动画',
    descriptionEn: 'Staged workflow node-and-connector sequence driven by deterministic generator steps.',
    engine: 'motion-canvas-core',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    defaultParams: Object.freeze({
      title: '多 Bot 协同制片流',
      subtitle: 'LOCAL GPU · ZERO CLOUD COST',
      accentColor: '#A78BFA',
      secondaryColor: '#38BDF8',
      textColor: '#F8FAFC',
      bpm: 120,
      beatTimesSec: Object.freeze([0, 0.5, 1.0, 1.5, 2.0, 2.5]),
      steps: Object.freeze(['脚本拆解', '分镜初剪', '调色混音', '成片交付']),
      series: Object.freeze([
        Object.freeze({ label: 'Q1', value: 42 }),
        Object.freeze({ label: 'Q2', value: 68 }),
        Object.freeze({ label: 'Q3', value: 84 }),
        Object.freeze({ label: 'Q4', value: 98 })
      ]),
      codeLines: Object.freeze([
        '$ ovs render --preset studio-4k',
        '✔ beat-sync locked @ 120 BPM',
        '✔ straight-alpha motion ready',
        '✔ export complete (0.00 USD)'
      ]),
      chartStyle: 'bar',
      durationSec: 3.5,
      transparentBg: true
    })
  }),
  Object.freeze({
    id: 'code_terminal_reveal',
    title: '代码 / 终端功能演示',
    titleEn: 'Code / Terminal Feature Reveal',
    description: '打字机逐行揭示 CLI 与代码亮点的开发者产品动效卡',
    descriptionEn:
      'Crisp terminal feature reveal with deterministic line-by-line generator typing and cursor pulse.',
    engine: 'motion-canvas-core',
    license: 'MIT',
    estimatedCostUsd: 0,
    localOnly: true,
    defaultParams: Object.freeze({
      title: 'ORCA CLI PIPELINE',
      subtitle: 'DETERMINISTIC OFFLINE RENDER',
      accentColor: '#FBBF24',
      secondaryColor: '#34D399',
      textColor: '#F8FAFC',
      bpm: 120,
      beatTimesSec: Object.freeze([0, 0.5, 1.0, 1.5, 2.0, 2.5]),
      steps: Object.freeze(['脚本拆解', '分镜生成', '音画卡点', '成片导出']),
      series: Object.freeze([
        Object.freeze({ label: 'Q1', value: 42 }),
        Object.freeze({ label: 'Q2', value: 68 }),
        Object.freeze({ label: 'Q3', value: 84 }),
        Object.freeze({ label: 'Q4', value: 98 })
      ]),
      codeLines: Object.freeze([
        '$ ovs render --preset studio-4k',
        '✔ beat-sync locked @ 120 BPM',
        '✔ straight-alpha overlay ready',
        '✔ export complete ($0.00 local)'
      ]),
      chartStyle: 'bar',
      durationSec: 3.0,
      transparentBg: true
    })
  })
])

const PROGRAMMATIC_TEMPLATE_BY_ID = new Map(PROGRAMMATIC_MOTION_TEMPLATES.map((t) => [t.id, t]))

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
    glTransitionsSource: 'gl-transitions/transitions/FadeColor.glsl',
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
    glTransitionsSource: 'gl-transitions/transitions/FadeColor.glsl',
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
    author: 'Xaychru',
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
    descriptionEn: 'High-impact kinetic hero headline with animated accent rail.',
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
    descriptionEn: 'Glassmorphism lower-third speaker card with animated accent rail.',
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
    descriptionEn: 'Product callout pin with pulse ring, leader line, and spec card.',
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
    descriptionEn: 'Animated count-up KPI readout paired with smooth progress bar.',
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
    descriptionEn: 'High-retention top pill hook badge for social short-form openers.',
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
    descriptionEn: 'Two-layer geometric brand sweep card for bold chapter transitions.',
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
    descriptionEn: 'Bold brand closing slate with animated emblem and CTA button.',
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
    descriptionEn: 'Beat-synced kinetic word-by-word highlighted caption strip.',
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
const FORBIDDEN_URL_PROTOCOL_RE =
  /(?:^|[\s"'(=])(?:https?|ftp|ftps|file|ws|wss|javascript|vbscript|blob|filesystem|chrome|about|mailto|tel)\s*:/i
const PROTOCOL_RELATIVE_URL_RE = /(?:^|[\s"'(=])\/\/[A-Za-z0-9._-]/
const ALLOWED_INLINE_RASTER_DATA_URI_RE =
  /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=\r\n]+$/i
const ANY_URI_SCHEME_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:/
const LOTTIE_PATH_OR_URL_KEYS = new Set([
  'u',
  'p',
  'fpath',
  'path',
  'url',
  'href',
  'src',
  'uri',
  'file',
  'source',
  'assetpath',
  'imagepath',
  'fontpath',
  'audiopath',
  'videopath',
  'ref'
])
export const MAX_INLINE_LOTTIE_PAYLOAD_BYTES = 2 * 1024 * 1024 // 2 MiB (2,097,152 bytes) bounded inline JSON payload
const MAX_INLINE_LOTTIE_PAYLOAD_CHARS = MAX_INLINE_LOTTIE_PAYLOAD_BYTES
const ALLOWED_EMBEDDED_IMAGE_MIMES = Object.freeze(
  new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif'])
)
const SHA256_HEX_RE = /^[0-9a-f]{64}$/i
const BASE64_PAYLOAD_RE = /^[A-Za-z0-9+/]*={0,2}$/

function utf8ByteLength(text) {
  if (typeof text !== 'string') return 0
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(text).byteLength
  }
  return text.length
}

function validateEmbeddedAssetsMap(rawAssets, options = {}) {
  if (rawAssets === undefined || rawAssets === null) {
    return { ok: true, embeddedAssets: null, totalBytes: 0 }
  }
  if (!isPlainObjectStrict(rawAssets)) {
    return makeFailure(400, 'INVALID_SCHEMA', 'embeddedAssets 必须为对象映射。')
  }
  const reservedErr = assertNoReservedKeysRecursive(rawAssets, 'embeddedAssets', 'INVALID_SCHEMA')
  if (reservedErr) return reservedErr

  const entries = Object.entries(rawAssets)
  if (entries.length === 0) {
    return { ok: true, embeddedAssets: null, totalBytes: 0 }
  }
  if (entries.length > 64) {
    return makeFailure(400, 'UNSAFE_LOTTIE_ASSET', 'embeddedAssets 条目数超出安全上限（最多 64 个内嵌资源）。')
  }

  const sanitized = {}
  let totalBytes = 0
  for (const [assetPath, meta] of entries) {
    if (
      typeof assetPath !== 'string' ||
      assetPath.length === 0 ||
      assetPath.length > 240 ||
      assetPath.startsWith('/') ||
      assetPath.includes('\\') ||
      assetPath.includes('\0') ||
      /(?:^|\/)\.\.(?:\/|$)/.test(assetPath) ||
      !/^(?:images|i)\//i.test(assetPath)
    ) {
      return makeFailure(400, 'UNSAFE_LOTTIE_ASSET', `embeddedAssets 包含非法资源路径 "${String(assetPath)}"。`)
    }
    if (!isPlainObjectStrict(meta)) {
      return makeFailure(400, 'INVALID_SCHEMA', `embeddedAssets["${assetPath}"] 必须为对象。`)
    }
    if (typeof meta.mimeType !== 'string' || !ALLOWED_EMBEDDED_IMAGE_MIMES.has(meta.mimeType)) {
      return makeFailure(
        400,
        'UNSAFE_LOTTIE_ASSET',
        `embeddedAssets["${assetPath}"] 使用了不允许的媒体类型 "${String(meta.mimeType)}"。`
      )
    }
    if (
      typeof meta.base64 !== 'string' ||
      meta.base64.length === 0 ||
      meta.base64.length % 4 !== 0 ||
      !BASE64_PAYLOAD_RE.test(meta.base64)
    ) {
      return makeFailure(400, 'UNSAFE_LOTTIE_ASSET', `embeddedAssets["${assetPath}"] 的 base64 编码无效。`)
    }
    if (
      typeof meta.byteLength !== 'number' ||
      !Number.isSafeInteger(meta.byteLength) ||
      meta.byteLength <= 0
    ) {
      return makeFailure(400, 'UNSAFE_LOTTIE_ASSET', `embeddedAssets["${assetPath}"] 的 byteLength 无效。`)
    }
    if (typeof meta.sha256 !== 'string' || !SHA256_HEX_RE.test(meta.sha256)) {
      return makeFailure(400, 'UNSAFE_LOTTIE_ASSET', `embeddedAssets["${assetPath}"] 的 sha256 校验值无效。`)
    }
    totalBytes += meta.byteLength
    if (totalBytes > MAX_INLINE_LOTTIE_PAYLOAD_BYTES && !options.allowExternalSourceRef) {
      return makeFailure(
        400,
        'PAYLOAD_TOO_LARGE',
        '内嵌 .lottie 资源总体积超出 2 MiB（2,097,152 字节）上限，请将模板保存至工作区内并通过 templatePath（workspace-relative sourceRef）传入。',
        {
          totalBytes,
          maxInlineBytes: MAX_INLINE_LOTTIE_PAYLOAD_BYTES,
          recommendedField: 'templatePath'
        }
      )
    }
    sanitized[assetPath] = {
      mimeType: meta.mimeType,
      base64: meta.base64,
      byteLength: meta.byteLength,
      sha256: meta.sha256.toLowerCase()
    }
  }

  return {
    ok: true,
    embeddedAssets: totalBytes <= MAX_INLINE_LOTTIE_PAYLOAD_BYTES ? sanitized : null,
    totalBytes
  }
}

export const RESERVED_OBJECT_KEYS = Object.freeze(new Set(['__proto__', 'constructor', 'prototype']))

export function isPlainObjectStrict(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false
  }
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

/**
 * Recursively rejects `__proto__`, `constructor`, `prototype`, Symbol keys, and non-plain prototypes.
 */
export function assertNoReservedKeysRecursive(
  value,
  fieldPath = 'payload',
  errorCode = 'INVALID_SCHEMA',
  maxDepth = 64
) {
  const seen = new Set()
  function walk(node, pathLabel, depth) {
    if (node === null || node === undefined || typeof node !== 'object') {
      return null
    }
    if (depth > maxDepth) {
      return makeFailure(400, errorCode, `${pathLabel} 嵌套层级超出安全上限（最大 ${maxDepth} 层）。`, {
        field: pathLabel
      })
    }
    if (seen.has(node)) {
      return makeFailure(400, errorCode, `${pathLabel} 包含循环引用，已拒绝。`, {
        field: pathLabel
      })
    }
    seen.add(node)
    try {
      if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i += 1) {
          const err = walk(node[i], `${pathLabel}[${i}]`, depth + 1)
          if (err) return err
        }
        return null
      }
      const proto = Object.getPrototypeOf(node)
      if (proto !== Object.prototype && proto !== null) {
        return makeFailure(
          400,
          errorCode,
          `${pathLabel} 包含非法对象原型（禁止原型污染），已拦截。`,
          { field: pathLabel }
        )
      }
      if (Object.getOwnPropertySymbols(node).length > 0) {
        return makeFailure(400, errorCode, `${pathLabel} 不允许包含 Symbol 属性键。`, {
          field: pathLabel
        })
      }
      const ownNames = Object.getOwnPropertyNames(node)
      for (const key of ownNames) {
        if (RESERVED_OBJECT_KEYS.has(key)) {
          return makeFailure(
            400,
            errorCode,
            `${pathLabel} 包含被禁止的保留属性键 "${key}"（防原型污染拦截）。`,
            { field: `${pathLabel}.${key}`, reservedKey: key }
          )
        }
        const err = walk(node[key], `${pathLabel}.${key}`, depth + 1)
        if (err) return err
      }
      return null
    } finally {
      seen.delete(node)
    }
  }
  return walk(value, fieldPath, 0)
}

/**
 * Parses raw JSON text while rejecting `__proto__`, `constructor`, and `prototype` keys at ANY nesting level.
 */
export function parseJsonRejectingReservedKeys(
  rawText,
  errorCode = 'INVALID_LOTTIE_JSON',
  label = 'JSON'
) {
  if (typeof rawText !== 'string') {
    return makeFailure(400, errorCode, `${label} 必须为字符串。`)
  }
  let parsed
  try {
    parsed = JSON.parse(rawText, (key, value) => {
      if (RESERVED_OBJECT_KEYS.has(key)) {
        const err = new Error(`Forbidden reserved key "${key}"`)
        err.isReservedKey = true
        err.reservedKey = key
        throw err
      }
      return value
    })
  } catch (err) {
    if (err && err.isReservedKey) {
      return makeFailure(
        400,
        errorCode,
        `${label} 包含被禁止的保留属性键 "${err.reservedKey}"（防原型污染拦截）。`,
        { reservedKey: err.reservedKey }
      )
    }
    return makeFailure(400, errorCode, `${label} 不是合法 JSON。`)
  }
  const keyCheck = assertNoReservedKeysRecursive(parsed, label, errorCode)
  if (keyCheck) return keyCheck
  return { ok: true, value: parsed }
}

function checkOfflineSafeStringValue(str, fieldPath, isPathOrUrlField) {
  if (str.includes('\0')) {
    return makeFailure(
      400,
      'UNSAFE_LOTTIE_ASSET',
      `${fieldPath} 包含非法空字节，离线安全策略已拒绝。`,
      { field: fieldPath }
    )
  }
  if (UNSAFE_HTML_OR_SCRIPT_RE.test(str)) {
    return makeFailure(
      400,
      'UNSAFE_LOTTIE_ASSET',
      `${fieldPath} 包含被禁止的脚本或 HTML 标签片段，已安全拦截。`,
      { field: fieldPath }
    )
  }
  const trimmed = str.trim()
  if (FORBIDDEN_URL_PROTOCOL_RE.test(trimmed)) {
    return makeFailure(
      400,
      'UNSAFE_LOTTIE_ASSET',
      `${fieldPath} 包含被禁止的非本地 URL 协议，离线安全策略已拒绝。`,
      { field: fieldPath }
    )
  }
  if (PROTOCOL_RELATIVE_URL_RE.test(trimmed) || trimmed.startsWith('//')) {
    return makeFailure(
      400,
      'UNSAFE_LOTTIE_ASSET',
      `${fieldPath} 包含协议相对外部 URL（//），离线安全策略已拒绝。`,
      { field: fieldPath }
    )
  }
  if (/^data\s*:/i.test(trimmed) && !ALLOWED_INLINE_RASTER_DATA_URI_RE.test(trimmed)) {
    return makeFailure(
      400,
      'UNSAFE_LOTTIE_ASSET',
      `${fieldPath} 包含非安全内联 data: URI（仅允许内联 PNG/JPEG/WebP/GIF Base64），已安全拦截。`,
      { field: fieldPath }
    )
  }
  if (isPathOrUrlField && trimmed.length > 0) {
    if (trimmed.includes('\\')) {
      return makeFailure(
        400,
        'UNSAFE_LOTTIE_ASSET',
        `${fieldPath} 包含反斜杠路径字符，离线安全策略已拒绝。`,
        { field: fieldPath }
      )
    }
    if (trimmed.startsWith('/') || /^[A-Za-z]:/.test(trimmed)) {
      return makeFailure(
        400,
        'UNSAFE_LOTTIE_ASSET',
        `${fieldPath} 包含绝对路径引用，离线安全策略已拒绝。`,
        { field: fieldPath }
      )
    }
    if (/(?:^|\/)\.\.(?:\/|$)/.test(trimmed)) {
      return makeFailure(
        400,
        'UNSAFE_LOTTIE_ASSET',
        `${fieldPath} 包含目录穿越（..），离线安全策略已拒绝。`,
        { field: fieldPath }
      )
    }
    if (ANY_URI_SCHEME_RE.test(trimmed) && !ALLOWED_INLINE_RASTER_DATA_URI_RE.test(trimmed)) {
      return makeFailure(
        400,
        'UNSAFE_LOTTIE_ASSET',
        `${fieldPath} 包含非本地 URI 协议，离线安全策略已拒绝。`,
        { field: fieldPath }
      )
    }
  }
  return null
}

/**
 * Recursively scans a Lottie manifest or animation document for reserved keys, non-local URLs,
 * unsafe data URIs, scripts/HTML, and path traversals (`..`, `\`, absolute paths).
 */
export function assertOfflineSafeLottieTree(root, rootLabel = 'lottie', maxDepth = 64) {
  const reservedErr = assertNoReservedKeysRecursive(root, rootLabel, 'UNSAFE_LOTTIE_ASSET', maxDepth)
  if (reservedErr) return reservedErr

  function walk(node, fieldPath, parentKey, inAssetOrFontContext, depth) {
    if (depth > maxDepth) {
      return makeFailure(400, 'UNSAFE_LOTTIE_ASSET', `${fieldPath} 嵌套层级超出安全上限。`, {
        field: fieldPath
      })
    }
    if (typeof node === 'string') {
      const lowerKey = String(parentKey || '').toLowerCase()
      const isPathField =
        LOTTIE_PATH_OR_URL_KEYS.has(lowerKey) ||
        (inAssetOrFontContext && (lowerKey === 'u' || lowerKey === 'p' || lowerKey === 'fpath'))
      return checkOfflineSafeStringValue(node, fieldPath, isPathField)
    }
    if (node === null || node === undefined || typeof node !== 'object') {
      return null
    }
    if (Array.isArray(node)) {
      for (let i = 0; i < node.length; i += 1) {
        const err = walk(node[i], `${fieldPath}[${i}]`, parentKey, inAssetOrFontContext, depth + 1)
        if (err) return err
      }
      return null
    }
    for (const key of Object.getOwnPropertyNames(node)) {
      const lower = key.toLowerCase()
      const nextContext = inAssetOrFontContext || lower === 'assets' || lower === 'fonts'
      const err = walk(node[key], `${fieldPath}.${key}`, key, nextContext, depth + 1)
      if (err) return err
    }
    return null
  }

  return walk(root, rootLabel, '', rootLabel === 'manifest', 0)
}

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

export function checkRevisionAndProject(state, rawInput) {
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
  if (rawInput.expectedProjectId !== undefined) {
    if (
      typeof rawInput.expectedProjectId !== 'string' ||
      rawInput.expectedProjectId.trim().length === 0 ||
      rawInput.expectedProjectId.trim().length > 128
    ) {
      return makeFailure(400, 'INVALID_REQUEST', 'expectedProjectId 必须为 1~128 字符的非空字符串。')
    }
    if (rawInput.expectedProjectId.trim() !== state.projectId) {
      return makeFailure(
        400,
        'INVARIANT_VIOLATION',
        `工程 ID 不匹配：期望 "${state.projectId}"，收到 "${rawInput.expectedProjectId}"。`
      )
    }
  }
  if (rawInput.trackId !== undefined) {
    if (
      typeof rawInput.trackId !== 'string' ||
      rawInput.trackId.trim().length === 0 ||
      rawInput.trackId.trim().length > 64
    ) {
      return makeFailure(400, 'INVALID_REQUEST', 'trackId 必须为 1~64 字符的非空字符串。')
    }
  }
  return null
}

function validateActorAndBotMetadata(rawInput, defaultBotId, defaultRole, defaultBubbleZh) {
  const reservedErr = assertNoReservedKeysRecursive(rawInput, 'input', 'INVALID_SCHEMA')
  if (reservedErr) {
    return { error: reservedErr }
  }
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
  if (rawInput.role !== undefined) {
    if (typeof rawInput.role !== 'string' || !STUDIO_BOT_ROLES.includes(rawInput.role)) {
      return {
        error: makeFailure(
          400,
          'INVALID_REQUEST',
          `不支持的 role "${String(rawInput.role)}"，仅允许：${STUDIO_BOT_ROLES.join(', ')}。`
        )
      }
    }
  }
  if (rawInput.targetAnchor !== undefined) {
    if (
      typeof rawInput.targetAnchor !== 'string' ||
      rawInput.targetAnchor.trim().length === 0 ||
      rawInput.targetAnchor.trim().length > 120
    ) {
      return {
        error: makeFailure(400, 'INVALID_REQUEST', 'targetAnchor 必须为 1~120 字符的非空字符串。')
      }
    }
  }
  if (rawInput.actionBubbleZh !== undefined) {
    const bubbleCheck = assertSafeDeclarativeString(rawInput.actionBubbleZh, 'actionBubbleZh', 200, false)
    if (!bubbleCheck.ok) return { error: bubbleCheck }
  }
  if (rawInput.reason !== undefined) {
    if (typeof rawInput.reason !== 'string' || rawInput.reason.length > 500) {
      return {
        error: makeFailure(400, 'INVALID_REQUEST', 'reason 必须为不超过 500 字符的字符串。')
      }
    }
  }
  const botId =
    typeof rawInput.botId === 'string' && rawInput.botId.trim()
      ? rawInput.botId.trim()
      : defaultBotId
  const role = rawInput.role !== undefined ? rawInput.role : defaultRole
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

export function checkRenderedClipProposal(state, input, activeProject) {
  const revisionError = checkRevisionAndProject(state, input)
  if (revisionError) return revisionError
  const { error } = validateActorAndBotMetadata(input, 'edit-export-bot', 'edit-export-bot', '导入外部渲染素材')
  if (error) return error
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,127}$/.test(input.clipId)) {
    return makeFailure(400, 'INVALID_SCHEMA', 'clipId 必须为 1 至 128 字符的有效标识。')
  }
  if (activeProject) {
    const isBridge = activeProject.schemaVersion === 'ovs.bridge.v1'
    const kind = input.trackId === 'V1' ? 'video' : 'take-candidates'
    const target = activeProject.tracks.find((track) => track && (isBridge
      ? getTrackIdKey(track) === input.trackId
      : track.kind === kind))
    if (!target && input.trackId === 'V1') {
      return makeFailure(404, 'TRACK_NOT_FOUND', '未找到当前工程的主轨 V1。')
    }
    if (target) {
      const locked = checkTrackLock({
        ...target, trackId: input.trackId, lockedBy: target.lockedBy ?? target.metadata?.lockedBy
      }, input.botId || 'edit-export-bot', input.clipId, '导入外部素材')
      if (locked) return locked
    }
    if (activeProject.tracks.some((track) => track?.clips?.some((clip) => getClipIdKey(clip) === input.clipId))) {
      return makeFailure(409, 'CLIP_ALREADY_EXISTS', '当前工程已使用此片段标识，请使用其他 clipId。')
    }
  }
  return checkRenderedClipTarget(state, input)
}

function checkRenderedClipTarget(state, { trackId, clipId, botId }) {
  const track = state.tracks.find((entry) => getTrackIdKey(entry) === trackId)
  if (!track && trackId !== 'T1') {
    return makeFailure(404, 'TRACK_NOT_FOUND', '未找到目标视频轨 V1。')
  }
  const locked = track && checkTrackLock(track, botId || 'edit-export-bot', clipId, '导入外部素材')
  if (locked) return locked
  if (state.tracks.some((entry) => entry.clips.some((clip) => getClipIdKey(clip) === clipId))) {
    return makeFailure(409, 'CLIP_ALREADY_EXISTS', '同名片段标识已存在，请使用其他 clipId。')
  }
  return null
}

export function proposeRenderedClipState(state, input, proposalId, media) {
  const { botId, role } = validateActorAndBotMetadata(input, 'edit-export-bot', 'edit-export-bot', '导入外部渲染素材')
  const targetAnchor = `track:${input.trackId}`
  const proposal = {
    kind: 'rendered_clip', operation: 'import_rendered_clip', status: 'pending',
    projectId: state.projectId, expectedRevision: input.expectedRevision,
    ...(state.activeProjectPath ? { projectPath: state.activeProjectPath } : {}),
    applyMode: 'propose_only', proposalId, botId, role, targetAnchor,
    trackId: input.trackId, clipId: input.clipId,
    label: input.label?.trim() || media.mediaRef.uri.split(/[\\/]/).at(-1),
    ...(input.reason?.trim() ? { reason: input.reason.trim() } : {}),
    createdAtIso: new Date().toISOString(),
    mediaRef: media.mediaRef, metadata: { externalEngineId: input.engineId, ...media.metadata }
  }
  const { nextState } = appendPresenceAndProposal(state, {
    botId, role, targetAnchor, actionBubbleZh: formatMotionProposalTitleZh(proposal), proposal
  })
  return { ok: true, statusCode: 200, committed: false, proposalId, proposal, state: nextState }
}

/**
 * Discovery helper for `ovs_list_transitions`.
 */
export function listMotionAndTransitionsState(rawInput = {}) {
  if (rawInput !== undefined && !isPlainObjectStrict(rawInput)) {
    return makeFailure(400, 'INVALID_REQUEST', '请求参数必须为对象。')
  }
  const reservedErr = assertNoReservedKeysRecursive(rawInput, 'input', 'INVALID_SCHEMA')
  if (reservedErr) return reservedErr

  let presetFilter = null
  if (rawInput?.presetId !== undefined) {
    if (typeof rawInput.presetId !== 'string' || rawInput.presetId.trim().length === 0) {
      return makeFailure(400, 'INVALID_REQUEST', 'presetId 必须为非空字符串。')
    }
    presetFilter = rawInput.presetId.trim()
  }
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

  if (rawInput.clear !== undefined && typeof rawInput.clear !== 'boolean') {
    return makeFailure(400, 'INVALID_REQUEST', 'clear 必须为布尔值。')
  }
  const isClear = rawInput.clear === true
  if (
    isClear &&
    (rawInput.presetId !== undefined ||
      rawInput.durationSec !== undefined ||
      rawInput.easing !== undefined ||
      rawInput.params !== undefined)
  ) {
    return makeFailure(
      400,
      'INVALID_REQUEST',
      'clear=true 时禁止同时传入 presetId、durationSec、easing 或 params。'
    )
  }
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

  if (rawInput.clear !== undefined && typeof rawInput.clear !== 'boolean') {
    return makeFailure(400, 'INVALID_REQUEST', 'clear 必须为布尔值。')
  }
  const isClear = rawInput.clear === true
  if (isClear && (rawInput.templateId !== undefined || rawInput.params !== undefined)) {
    return makeFailure(
      400,
      'INVALID_REQUEST',
      'clear=true 时禁止同时传入 templateId 或 params。'
    )
  }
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
 * Validates a Bodymovin Lottie JSON object strictly (structure + recursive reserved keys +
 * complete offline URL/protocol/path-traversal blocking + script/HTML blocking).
 */
export function validateLottieDocumentStrict(rawDoc, options = {}) {
  if (!isPlainObjectStrict(rawDoc)) {
    return makeFailure(400, 'INVALID_LOTTIE_JSON', 'Lottie JSON 必须为有效对象。')
  }
  const reservedErr = assertNoReservedKeysRecursive(rawDoc, 'lottieDocument', 'UNSAFE_LOTTIE_ASSET')
  if (reservedErr) return reservedErr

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

  const offlineErr = assertOfflineSafeLottieTree(rawDoc, 'lottieDocument')
  if (offlineErr) return offlineErr

  const serialized = JSON.stringify(rawDoc)
  if (UNSAFE_HTML_OR_SCRIPT_RE.test(serialized)) {
    return makeFailure(
      400,
      'UNSAFE_LOTTIE_ASSET',
      'Lottie JSON 包含被禁止的脚本或 HTML 标签片段，已安全拦截。'
    )
  }

  const serializedBytes = utf8ByteLength(serialized)
  if (serializedBytes > MAX_INLINE_LOTTIE_PAYLOAD_BYTES && !options.allowExternalSourceRef) {
    return makeFailure(
      400,
      'PAYLOAD_TOO_LARGE',
      `内联 Lottie JSON 体积 ${serializedBytes} 字节超出 2 MiB（${MAX_INLINE_LOTTIE_PAYLOAD_BYTES} 字节）上限，请将模板保存至工作区内并通过 templatePath（workspace-relative sourceRef）传入。`,
      {
        bytes: serializedBytes,
        maxInlineBytes: MAX_INLINE_LOTTIE_PAYLOAD_BYTES,
        recommendedField: 'templatePath'
      }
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
    },
    serializedBytes,
    document: serializedBytes <= MAX_INLINE_LOTTIE_PAYLOAD_CHARS ? JSON.parse(serialized) : null
  }
}

/**
 * Pure validator & non-destructive proposal reducer for `ovs_apply_ae_template`
 * (upgraded Bodymovin Lottie JSON + hardened `.lottie` ZIP archives).
 */
export function applyAeTemplateState(state, rawInput, parsedTemplate) {
  if (!isPlainObjectStrict(rawInput)) {
    return makeFailure(400, 'INVALID_REQUEST', '请求参数必须为对象。')
  }
  const meta = validateActorAndBotMetadata(
    rawInput,
    'edit-export-bot',
    'edit-export-bot',
    '已提议应用 AE/Lottie 本地模板（Straight-Alpha）'
  )
  if (meta.error) return meta.error

  if (rawInput.templateId !== undefined) {
    if (
      typeof rawInput.templateId !== 'string' ||
      rawInput.templateId.trim().length === 0 ||
      rawInput.templateId.trim().length > 120
    ) {
      return makeFailure(400, 'INVALID_REQUEST', 'templateId 必须为 1~120 字符的非空字符串。')
    }
  }
  if (rawInput.animationId !== undefined) {
    if (
      typeof rawInput.animationId !== 'string' ||
      rawInput.animationId.trim().length === 0 ||
      rawInput.animationId.trim().length > 120 ||
      /[\\/\0]|\.\./.test(rawInput.animationId)
    ) {
      return makeFailure(400, 'INVALID_REQUEST', 'animationId 必须为不含路径分隔符的安全非空字符串。')
    }
  }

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

  // Validate textOverrides strictly (with recursive reserved-key rejection)
  const cleanTextOverrides = {}
  if (rawInput.textOverrides !== undefined) {
    if (!isPlainObjectStrict(rawInput.textOverrides)) {
      return makeFailure(400, 'INVALID_SCHEMA', 'textOverrides 必须为字符串键值对象。')
    }
    const textReservedErr = assertNoReservedKeysRecursive(
      rawInput.textOverrides,
      'textOverrides',
      'INVALID_SCHEMA'
    )
    if (textReservedErr) return textReservedErr

    const entries = Object.entries(rawInput.textOverrides)
    if (entries.length > 64) {
      return makeFailure(400, 'INVALID_SCHEMA', 'textOverrides 最多支持 64 条文本覆盖。')
    }
    for (const [k, v] of entries) {
      if (RESERVED_OBJECT_KEYS.has(k.trim())) {
        return makeFailure(400, 'INVALID_SCHEMA', `textOverrides 禁止保留属性键 "${k}"。`)
      }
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
    if (!isPlainObjectStrict(rawInput.paramOverrides)) {
      return makeFailure(400, 'INVALID_SCHEMA', 'paramOverrides 必须为对象。')
    }
    const paramReservedErr = assertNoReservedKeysRecursive(
      rawInput.paramOverrides,
      'paramOverrides',
      'INVALID_SCHEMA'
    )
    if (paramReservedErr) return paramReservedErr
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

  // Validate reconstructable animation payload, embeddedAssets & safe sourceRef (R2-P1-P4)
  let sourceRef = null
  if (resolvedTemplate.sourceRef && isPlainObjectStrict(resolvedTemplate.sourceRef)) {
    const rel = resolvedTemplate.sourceRef.relativePath
    if (
      typeof rel === 'string' &&
      rel.trim().length > 0 &&
      !rel.startsWith('/') &&
      !rel.includes('\\') &&
      !/(?:^|\/)\.\.(?:\/|$)/.test(rel)
    ) {
      sourceRef = {
        kind: 'workspace_relative_path',
        relativePath: rel.trim(),
        format: resolvedTemplate.format,
        ...(typeof resolvedTemplate.sourceRef.sha256 === 'string'
          ? { sha256: resolvedTemplate.sourceRef.sha256 }
          : {})
      }
    }
  }

  let lottiePayload = null
  let lottiePayloadBytes = 0
  if (resolvedTemplate.lottieDocument && isPlainObjectStrict(resolvedTemplate.lottieDocument)) {
    const serializedPayload = JSON.stringify(resolvedTemplate.lottieDocument)
    lottiePayloadBytes = utf8ByteLength(serializedPayload)
    if (lottiePayloadBytes > MAX_INLINE_LOTTIE_PAYLOAD_BYTES) {
      if (!sourceRef) {
        return makeFailure(
          400,
          'PAYLOAD_TOO_LARGE',
          `内联 Lottie JSON 体积 ${lottiePayloadBytes} 字节超出 2 MiB（${MAX_INLINE_LOTTIE_PAYLOAD_BYTES} 字节）上限，请改用工作区内安全路径 templatePath（workspace-relative sourceRef）传入模板。`,
          {
            bytes: lottiePayloadBytes,
            maxInlineBytes: MAX_INLINE_LOTTIE_PAYLOAD_BYTES,
            recommendedField: 'templatePath'
          }
        )
      }
    } else {
      lottiePayload = JSON.parse(serializedPayload)
    }
  }

  const assetsCheck = validateEmbeddedAssetsMap(resolvedTemplate.embeddedAssets, {
    allowExternalSourceRef: Boolean(sourceRef)
  })
  if (!assetsCheck.ok) return assetsCheck

  let embeddedAssets = assetsCheck.embeddedAssets
  if (lottiePayloadBytes + assetsCheck.totalBytes > MAX_INLINE_LOTTIE_PAYLOAD_BYTES) {
    if (!sourceRef) {
      return makeFailure(
        400,
        'PAYLOAD_TOO_LARGE',
        `内联 Lottie 动画与内嵌资源总体积 ${lottiePayloadBytes + assetsCheck.totalBytes} 字节超出 2 MiB（${MAX_INLINE_LOTTIE_PAYLOAD_BYTES} 字节）上限，请改用工作区内安全路径 templatePath（workspace-relative sourceRef）传入模板。`,
        {
          bytes: lottiePayloadBytes + assetsCheck.totalBytes,
          maxInlineBytes: MAX_INLINE_LOTTIE_PAYLOAD_BYTES,
          recommendedField: 'templatePath'
        }
      )
    }
    embeddedAssets = null
  }

  if (!lottiePayload && !sourceRef) {
    return makeFailure(
      400,
      'PAYLOAD_TOO_LARGE',
      '模板缺少可重建的内联 lottiePayload 或工作区安全路径 sourceRef，已拒绝静默丢弃；请改用 templatePath（workspace-relative sourceRef）。',
      {
        maxInlineBytes: MAX_INLINE_LOTTIE_PAYLOAD_BYTES,
        recommendedField: 'templatePath'
      }
    )
  }

  const manifest =
    resolvedTemplate.manifest && isPlainObjectStrict(resolvedTemplate.manifest)
      ? deepClone(resolvedTemplate.manifest)
      : null

  const templateId =
    typeof rawInput.templateId === 'string' && rawInput.templateId.trim()
      ? rawInput.templateId.trim().slice(0, 120)
      : `ae_${stableShortHash(`${resolvedTemplate.format}:${resolvedTemplate.activeAnimationId || resolvedTemplate.summary.name}`)}`

  const aeTemplatePayload = {
    templateId,
    format: resolvedTemplate.format,
    activeAnimationId: resolvedTemplate.activeAnimationId ?? null,
    summary: resolvedTemplate.summary,
    ...(lottiePayload ? { lottiePayload } : {}),
    ...(embeddedAssets ? { embeddedAssets } : {}),
    ...(sourceRef ? { sourceRef } : {}),
    ...(manifest ? { manifest } : {}),
    textOverrides: cleanTextOverrides,
    paramOverrides: cleanParamOverrides,
    alphaMode: 'straight'
  }

  const simulatedClip = deepClone(clip)
  if (!simulatedClip.metadata || typeof simulatedClip.metadata !== 'object') {
    simulatedClip.metadata = {}
  }
  simulatedClip.metadata.aeTemplate = deepClone(aeTemplatePayload)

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
    ...(lottiePayload ? { lottiePayload } : {}),
    ...(embeddedAssets ? { embeddedAssets } : {}),
    ...(sourceRef ? { sourceRef } : {}),
    ...(manifest ? { manifest } : {}),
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
    ...(lottiePayload ? { lottiePayload } : {}),
    ...(embeddedAssets ? { embeddedAssets } : {}),
    ...(sourceRef ? { sourceRef } : {}),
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

/**
 * Formats a human-readable Chinese summary for any pending motion/transition/AE proposal
 * without leaking raw internal tokens (`trprop_`, `mgprop_`, `aeprop_`, `track:`, `clip:`).
 */
export function formatMotionProposalTitleZh(proposal) {
  if (!proposal || typeof proposal !== 'object') {
    return '动效与转场提案'
  }
  if (proposal.kind === 'math_explainer') {
    if (proposal.operation === 'clear_math_explainer') return '清除公式与架构动效'
    return MATH_EXPLAINER_BY_ID.get(proposal.mathExplainer?.templateId)?.title ?? '公式与架构动效'
  }
  if (proposal.kind === 'rendered_clip') {
    return proposal.trackId === 'T1' ? '导入外部渲染素材为候选镜头' : '导入外部渲染素材至主轨'
  }
  if (proposal.kind === 'transition') {
    const edgeLabel = proposal.edge === 'out' ? '出场' : '入场'
    if (proposal.operation === 'clear_transition') {
      return `转场提案：清除${edgeLabel}转场`
    }
    const entry = TRANSITION_BY_ID.get(proposal.transition?.presetId)
    const presetName = entry ? entry.displayNameZh : '平滑转场'
    const dur =
      typeof proposal.transition?.durationSec === 'number'
        ? `（${proposal.transition.durationSec}s）`
        : ''
    return `转场提案：应用「${presetName}」${edgeLabel}转场${dur}`
  }
  if (proposal.kind === 'motion_graphic') {
    if (proposal.operation === 'clear_motion_graphic') {
      return '商业动效提案：移除镜头动效模板'
    }
    const tpl = MOTION_TEMPLATE_BY_ID.get(proposal.templateId)
    const tplName = tpl ? tpl.nameZh : '商业动效模板'
    return `商业动效提案：应用「${tplName}」（$0.00 本地渲染）`
  }
  if (proposal.kind === 'ae_template') {
    const name =
      typeof proposal.summary?.name === 'string' && proposal.summary.name.trim()
        ? proposal.summary.name.trim()
        : '自定义动效模板'
    return `AE/Lottie 模板提案：应用「${name}」（Straight-Alpha）`
  }
  if (proposal.kind === 'motion_3d') {
    if (proposal.operation === 'clear_motion_3d') {
      return '3D 动效与后期提案：清除镜头 3D 场景与后期特效'
    }
    const preset = MOTION_3D_PRESET_BY_ID.get(proposal.motion3D?.presetId ?? proposal.presetId)
    const presetName = preset ? preset.title : '3D 空间动效预设'
    return `3D 动效与后期提案：应用「${presetName}」（$0.00 本地渲染）`
  }
  if (proposal.kind === 'programmatic_motion') {
    if (proposal.operation === 'clear_programmatic_motion') {
      return '程序化动效提案：清除镜头程序化动效模板'
    }
    const tpl = PROGRAMMATIC_TEMPLATE_BY_ID.get(proposal.templateId)
    const tplName = tpl ? tpl.title : '程序化动效模板'
    return `程序化动效提案：应用「${tplName}」（$0.00 本地渲染）`
  }
  return '动效与转场提案'
}

const POSTPROCESSING_EFFECT_FIELD_RULES = Object.freeze({
  bloom: Object.freeze({
    enabled: 'boolean',
    intensity: [0, 5],
    luminanceThreshold: [0, 1],
    radius: [0, 2]
  }),
  glitch: Object.freeze({
    enabled: 'boolean',
    intensity: [0, 1],
    delayMinSec: [0, 10],
    delayMaxSec: [0, 10]
  }),
  noise: Object.freeze({
    enabled: 'boolean',
    opacity: [0, 1],
    premultiply: 'boolean'
  }),
  depthOfField: Object.freeze({
    enabled: 'boolean',
    focusDistance: [0, 1],
    focalLength: [0.001, 1],
    bokehScale: [0, 12]
  }),
  vignette: Object.freeze({
    enabled: 'boolean',
    offset: [0, 1],
    darkness: [0, 1]
  }),
  godRays: Object.freeze({
    enabled: 'boolean',
    density: [0, 1],
    decay: [0, 1],
    weight: [0, 1],
    exposure: [0, 2]
  })
})

const MOTION_3D_SCENE_ALLOWED_KEYS = new Set([
  'presetId',
  'headline',
  'subtitle',
  'accentColor',
  'cameraOrbitDeg',
  'fov',
  'fontScale',
  'durationSec',
  'postprocessing'
])

const PROGRAMMATIC_PARAMS_ALLOWED_KEYS = new Set([
  'title',
  'subtitle',
  'accentColor',
  'secondaryColor',
  'textColor',
  'bpm',
  'beatTimesSec',
  'steps',
  'series',
  'codeLines',
  'chartStyle',
  'durationSec',
  'transparentBg'
])

const SERIES_POINT_ALLOWED_KEYS = new Set(['label', 'value'])

function validatePostprocessingStackStrict(rawStack, baseStack = DEFAULT_POSTPROCESSING_STACK) {
  const result = deepClone(baseStack)
  if (rawStack === undefined) {
    return { ok: true, postprocessing: result }
  }
  if (!isPlainObjectStrict(rawStack)) {
    return makeFailure(400, 'INVALID_SCHEMA', 'postprocessing 必须为对象。')
  }
  const reservedErr = assertNoReservedKeysRecursive(rawStack, 'postprocessing', 'INVALID_SCHEMA')
  if (reservedErr) return reservedErr

  const badEffectKeys = Object.keys(rawStack).filter((k) => !(k in POSTPROCESSING_EFFECT_FIELD_RULES))
  if (badEffectKeys.length > 0) {
    return makeFailure(
      400,
      'INVALID_SCHEMA',
      `postprocessing 包含未声明特效字段：${badEffectKeys.join(', ')}。仅允许：${POSTPROCESSING_EFFECT_KEYS.join(', ')}。`,
      { unknownKeys: badEffectKeys }
    )
  }

  for (const [effectName, rawEffect] of Object.entries(rawStack)) {
    if (rawEffect === undefined) continue
    if (!isPlainObjectStrict(rawEffect)) {
      return makeFailure(400, 'INVALID_SCHEMA', `postprocessing.${effectName} 必须为对象。`)
    }
    const rules = POSTPROCESSING_EFFECT_FIELD_RULES[effectName]
    const badFields = Object.keys(rawEffect).filter((k) => !(k in rules))
    if (badFields.length > 0) {
      return makeFailure(
        400,
        'INVALID_SCHEMA',
        `postprocessing.${effectName} 包含未声明字段：${badFields.join(', ')}。`,
        { unknownKeys: badFields }
      )
    }
    for (const [field, val] of Object.entries(rawEffect)) {
      if (val === undefined) continue
      const rule = rules[field]
      if (rule === 'boolean') {
        if (typeof val !== 'boolean') {
          return makeFailure(400, 'INVALID_SCHEMA', `postprocessing.${effectName}.${field} 必须为布尔值。`)
        }
        result[effectName][field] = val
      } else if (Array.isArray(rule)) {
        const [minVal, maxVal] = rule
        if (typeof val !== 'number' || !Number.isFinite(val) || val < minVal || val > maxVal) {
          return makeFailure(
            400,
            'INVALID_SCHEMA',
            `postprocessing.${effectName}.${field} 必须在 [${minVal}, ${maxVal}] 范围内。`
          )
        }
        result[effectName][field] = val
      }
    }
  }
  return { ok: true, postprocessing: result }
}

/**
 * Pure discovery handler for `ovs_list_3d_motion`.
 */
export function listMotion3DState(rawInput = {}) {
  if (rawInput !== undefined && !isPlainObjectStrict(rawInput)) {
    return makeFailure(400, 'INVALID_REQUEST', '请求参数必须为对象。')
  }
  if (rawInput) {
    const reservedErr = assertNoReservedKeysRecursive(rawInput, 'list3dMotionInput', 'INVALID_SCHEMA')
    if (reservedErr) return reservedErr
  }
  let presetFilter = null
  if (rawInput?.presetId !== undefined) {
    if (typeof rawInput.presetId !== 'string' || rawInput.presetId.trim().length === 0) {
      return makeFailure(400, 'INVALID_REQUEST', 'presetId 必须为非空字符串。')
    }
    presetFilter = rawInput.presetId.trim()
    if (!MOTION_3D_PRESET_BY_ID.has(presetFilter)) {
      return makeFailure(
        400,
        'INVALID_3D_MOTION_PRESET',
        `未知 3D 动效预设 "${presetFilter}"。仅支持 4 个商业预设：${MOTION_3D_PRESET_IDS.join(', ')}。`
      )
    }
  }
  const presets = presetFilter ? [MOTION_3D_PRESET_BY_ID.get(presetFilter)] : MOTION_3D_PRESETS
  return {
    ok: true,
    licensePolicy: ITEM809_LICENSE_POLICY,
    presetCount: presets.length,
    presets,
    postprocessingEffects: POSTPROCESSING_EFFECT_KEYS,
    defaultPostprocessing: DEFAULT_POSTPROCESSING_STACK,
    costRouting: {
      chosenChannel: 'local_motion_graphic_ae',
      engine: 'three-troika-postprocessing',
      license: 'MIT / Zlib / OFL-1.1',
      estimatedCostUsd: 0,
      localOnly: true
    }
  }
}

/**
 * Pure validator & non-destructive proposal reducer for `ovs_apply_3d_motion`.
 */
export function applyMotion3DState(state, rawInput) {
  if (!isPlainObjectStrict(rawInput)) {
    return makeFailure(400, 'INVALID_REQUEST', '请求参数必须为对象。')
  }
  const reservedErr = assertNoReservedKeysRecursive(rawInput, 'apply3dMotionInput', 'INVALID_SCHEMA')
  if (reservedErr) return reservedErr

  const meta = validateActorAndBotMetadata(
    rawInput,
    'visual-grade-bot',
    'visual-grade-bot',
    rawInput.clear ? '已提议清除 3D 动效与后期特效' : '已提议应用 3D 动效与后期特效（$0.00 本地）'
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

  const lockErr = checkTrackLock(track, meta.botId, clipId, '应用/清除 3D 动效')
  if (lockErr) return lockErr

  if (rawInput.clear !== undefined && typeof rawInput.clear !== 'boolean') {
    return makeFailure(400, 'INVALID_REQUEST', 'clear 必须为布尔值。')
  }
  const isClear = rawInput.clear === true
  if (
    isClear &&
    (rawInput.presetId !== undefined ||
      rawInput.scene !== undefined ||
      rawInput.postprocessing !== undefined ||
      rawInput.headline !== undefined ||
      rawInput.subtitle !== undefined ||
      rawInput.accentColor !== undefined ||
      rawInput.cameraOrbitDeg !== undefined ||
      rawInput.fov !== undefined ||
      rawInput.fontScale !== undefined ||
      rawInput.durationSec !== undefined)
  ) {
    return makeFailure(400, 'INVALID_REQUEST', 'clear=true 时禁止同时传入 presetId、scene 或 postprocessing 参数。')
  }

  let validatedScene = null
  let validatedPost = null
  let presetMeta = null

  if (!isClear) {
    if (rawInput.scene !== undefined) {
      if (!isPlainObjectStrict(rawInput.scene)) {
        return makeFailure(400, 'INVALID_SCHEMA', 'scene 必须为对象。')
      }
      const badSceneKeys = Object.keys(rawInput.scene).filter((k) => !MOTION_3D_SCENE_ALLOWED_KEYS.has(k))
      if (badSceneKeys.length > 0) {
        return makeFailure(400, 'INVALID_SCHEMA', `scene 包含未声明字段：${badSceneKeys.join(', ')}。`, {
          unknownKeys: badSceneKeys
        })
      }
    }

    const rawPresetId = rawInput.presetId ?? rawInput.scene?.presetId
    if (typeof rawPresetId !== 'string' || !MOTION_3D_PRESET_BY_ID.has(rawPresetId)) {
      return makeFailure(
        400,
        'INVALID_3D_MOTION_PRESET',
        `不支持的 3D 动效预设 "${String(rawPresetId)}"。仅允许 4 个商业预设：${MOTION_3D_PRESET_IDS.join(', ')}。`
      )
    }
    presetMeta = MOTION_3D_PRESET_BY_ID.get(rawPresetId)

    const mergedSceneInput = {
      ...deepClone(presetMeta.defaultScene),
      ...(rawInput.scene ? deepClone(rawInput.scene) : {}),
      ...(rawInput.headline !== undefined ? { headline: rawInput.headline } : {}),
      ...(rawInput.subtitle !== undefined ? { subtitle: rawInput.subtitle } : {}),
      ...(rawInput.accentColor !== undefined ? { accentColor: rawInput.accentColor } : {}),
      ...(rawInput.cameraOrbitDeg !== undefined ? { cameraOrbitDeg: rawInput.cameraOrbitDeg } : {}),
      ...(rawInput.fov !== undefined ? { fov: rawInput.fov } : {}),
      ...(rawInput.fontScale !== undefined ? { fontScale: rawInput.fontScale } : {}),
      ...(rawInput.durationSec !== undefined ? { durationSec: rawInput.durationSec } : {}),
      presetId: rawPresetId
    }

    // Validate scene fields strictly matching Core Motion3DSceneSchema
    if (typeof mergedSceneInput.headline !== 'string') {
      return makeFailure(400, 'INVALID_SCHEMA', 'headline 必须为字符串。')
    }
    const headline = mergedSceneInput.headline.trim()
    if (headline.length < 1 || headline.length > 120) {
      return makeFailure(400, 'INVALID_SCHEMA', 'headline 长度必须在 1 至 120 字符之间。')
    }
    if (UNSAFE_HTML_OR_SCRIPT_RE.test(headline)) {
      return makeFailure(400, 'UNSAFE_MOTION_PARAM', 'headline 包含不允许的脚本或 HTML 注入内容。')
    }

    if (typeof mergedSceneInput.subtitle !== 'string') {
      return makeFailure(400, 'INVALID_SCHEMA', 'subtitle 必须为字符串。')
    }
    const subtitle = mergedSceneInput.subtitle.trim()
    if (subtitle.length > 160) {
      return makeFailure(400, 'INVALID_SCHEMA', 'subtitle 长度不能超过 160 字符。')
    }
    if (UNSAFE_HTML_OR_SCRIPT_RE.test(subtitle)) {
      return makeFailure(400, 'UNSAFE_MOTION_PARAM', 'subtitle 包含不允许的脚本或 HTML 注入内容。')
    }

    if (typeof mergedSceneInput.accentColor !== 'string' || !HEX_COLOR_RE.test(mergedSceneInput.accentColor.trim())) {
      return makeFailure(400, 'INVALID_SCHEMA', 'accentColor 必须为 6 位十六进制颜色（如 #38BDF8）。')
    }
    const accentColor = mergedSceneInput.accentColor.trim()

    if (
      typeof mergedSceneInput.cameraOrbitDeg !== 'number' ||
      !Number.isFinite(mergedSceneInput.cameraOrbitDeg) ||
      mergedSceneInput.cameraOrbitDeg < -180 ||
      mergedSceneInput.cameraOrbitDeg > 180
    ) {
      return makeFailure(400, 'INVALID_SCHEMA', 'cameraOrbitDeg 必须在 [-180, 180] 范围内。')
    }
    if (
      typeof mergedSceneInput.fov !== 'number' ||
      !Number.isFinite(mergedSceneInput.fov) ||
      mergedSceneInput.fov < 20 ||
      mergedSceneInput.fov > 110
    ) {
      return makeFailure(400, 'INVALID_SCHEMA', 'fov 必须在 [20, 110] 范围内。')
    }
    if (
      typeof mergedSceneInput.fontScale !== 'number' ||
      !Number.isFinite(mergedSceneInput.fontScale) ||
      mergedSceneInput.fontScale < 0.4 ||
      mergedSceneInput.fontScale > 3.0
    ) {
      return makeFailure(400, 'INVALID_SCHEMA', 'fontScale 必须在 [0.4, 3.0] 范围内。')
    }
    if (
      typeof mergedSceneInput.durationSec !== 'number' ||
      !Number.isFinite(mergedSceneInput.durationSec) ||
      mergedSceneInput.durationSec < 0.5 ||
      mergedSceneInput.durationSec > 30
    ) {
      return makeFailure(400, 'INVALID_SCHEMA', 'durationSec 必须在 [0.5, 30] 范围内。')
    }

    // Merge postprocessing overrides (preset defaults -> scene.postprocessing -> top-level postprocessing)
    const step1Post = validatePostprocessingStackStrict(
      rawInput.scene?.postprocessing,
      presetMeta.defaultPostprocessing
    )
    if (!step1Post.ok) return step1Post
    const step2Post = validatePostprocessingStackStrict(rawInput.postprocessing, step1Post.postprocessing)
    if (!step2Post.ok) return step2Post
    validatedPost = step2Post.postprocessing

    validatedScene = {
      presetId: rawPresetId,
      headline,
      subtitle,
      accentColor,
      cameraOrbitDeg: mergedSceneInput.cameraOrbitDeg,
      fov: mergedSceneInput.fov,
      fontScale: mergedSceneInput.fontScale,
      postprocessing: deepClone(validatedPost),
      durationSec: mergedSceneInput.durationSec
    }
  }

  const simulatedClip = deepClone(clip)
  if (isClear) {
    delete simulatedClip.motion3D
    delete simulatedClip.postprocessing
  } else {
    simulatedClip.motion3D = deepClone(validatedScene)
    simulatedClip.postprocessing = deepClone(validatedPost)
  }

  const operation = isClear ? 'clear_motion_3d' : 'apply_motion_3d'
  const proposalId = `m3dprop_${stableShortHash(
    `${state.projectId}:${state.revision}:${clipId}:${validatedScene?.presetId || 'clear'}:${Date.now()}`
  )}`
  const proposal = {
    proposalId,
    kind: 'motion_3d',
    operation,
    status: 'pending',
    applyMode: 'propose_only',
    expectedRevision: state.revision,
    botId: meta.botId,
    role: meta.role,
    trackId,
    clipId,
    presetId: validatedScene ? validatedScene.presetId : null,
    motion3D: validatedScene,
    postprocessing: validatedPost,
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
    operation,
    trackId,
    clipId,
    presetId: validatedScene ? validatedScene.presetId : null,
    motion3D: validatedScene,
    postprocessing: validatedPost,
    costRouting: {
      chosenChannel: 'local_motion_graphic_ae',
      engine: 'three-troika-postprocessing',
      license: 'MIT / Zlib / OFL-1.1',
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
 * Pure discovery handler for `ovs_list_programmatic_motion`.
 */
export function listProgrammaticMotionState(rawInput = {}) {
  if (rawInput !== undefined && !isPlainObjectStrict(rawInput)) {
    return makeFailure(400, 'INVALID_REQUEST', '请求参数必须为对象。')
  }
  if (rawInput) {
    const reservedErr = assertNoReservedKeysRecursive(
      rawInput,
      'listProgrammaticMotionInput',
      'INVALID_SCHEMA'
    )
    if (reservedErr) return reservedErr
  }
  let templateFilter = null
  if (rawInput?.templateId !== undefined) {
    if (typeof rawInput.templateId !== 'string' || rawInput.templateId.trim().length === 0) {
      return makeFailure(400, 'INVALID_REQUEST', 'templateId 必须为非空字符串。')
    }
    templateFilter = rawInput.templateId.trim()
    if (!PROGRAMMATIC_TEMPLATE_BY_ID.has(templateFilter)) {
      return makeFailure(
        400,
        'INVALID_PROGRAMMATIC_TEMPLATE',
        `未知程序化动效模板 "${templateFilter}"。仅支持 4 个 Motion Canvas 商业模板：${PROGRAMMATIC_MOTION_TEMPLATE_IDS.join(', ')}。`
      )
    }
  }
  const templates = templateFilter
    ? [PROGRAMMATIC_TEMPLATE_BY_ID.get(templateFilter)]
    : PROGRAMMATIC_MOTION_TEMPLATES
  return {
    ok: true,
    licensePolicy: ITEM809_LICENSE_POLICY,
    templateCount: templates.length,
    templates,
    declarativeParamsOnly: true,
    costRouting: {
      chosenChannel: 'local_motion_graphic_ae',
      engine: 'motion-canvas-core',
      license: 'MIT',
      estimatedCostUsd: 0,
      localOnly: true
    }
  }
}

/**
 * Pure validator & non-destructive proposal reducer for `ovs_apply_programmatic_motion`.
 */
export function applyProgrammaticMotionState(state, rawInput) {
  if (!isPlainObjectStrict(rawInput)) {
    return makeFailure(400, 'INVALID_REQUEST', '请求参数必须为对象。')
  }
  const reservedErr = assertNoReservedKeysRecursive(
    rawInput,
    'applyProgrammaticMotionInput',
    'INVALID_SCHEMA'
  )
  if (reservedErr) return reservedErr

  const meta = validateActorAndBotMetadata(
    rawInput,
    'visual-grade-bot',
    'visual-grade-bot',
    rawInput.clear ? '已提议清除程序化动效模板' : '已提议应用 Motion Canvas 程序化动效（$0.00 本地）'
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

  const lockErr = checkTrackLock(track, meta.botId, clipId, '应用/清除程序化动效')
  if (lockErr) return lockErr

  if (rawInput.clear !== undefined && typeof rawInput.clear !== 'boolean') {
    return makeFailure(400, 'INVALID_REQUEST', 'clear 必须为布尔值。')
  }
  const isClear = rawInput.clear === true
  if (isClear && (rawInput.templateId !== undefined || rawInput.params !== undefined)) {
    return makeFailure(400, 'INVALID_REQUEST', 'clear=true 时禁止同时传入 templateId 或 params。')
  }

  let templateMeta = null
  let validatedParams = null

  if (!isClear) {
    if (typeof rawInput.templateId !== 'string' || !PROGRAMMATIC_TEMPLATE_BY_ID.has(rawInput.templateId)) {
      return makeFailure(
        400,
        'INVALID_PROGRAMMATIC_TEMPLATE',
        `不支持的程序化动效模板 "${String(rawInput.templateId)}"。仅允许 4 个商业模板：${PROGRAMMATIC_MOTION_TEMPLATE_IDS.join(', ')}。`
      )
    }
    templateMeta = PROGRAMMATIC_TEMPLATE_BY_ID.get(rawInput.templateId)

    const rawParams = rawInput.params === undefined ? {} : rawInput.params
    if (!isPlainObjectStrict(rawParams)) {
      return makeFailure(400, 'INVALID_SCHEMA', 'params 必须为声明式对象。')
    }
    const badParamKeys = Object.keys(rawParams).filter((k) => !PROGRAMMATIC_PARAMS_ALLOWED_KEYS.has(k))
    if (badParamKeys.length > 0) {
      return makeFailure(400, 'INVALID_SCHEMA', `params 包含未声明字段：${badParamKeys.join(', ')}。`, {
        unknownKeys: badParamKeys
      })
    }

    const merged = {
      ...deepClone(templateMeta.defaultParams),
      ...deepClone(rawParams)
    }

    if (typeof merged.title !== 'string') {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.title 必须为字符串。')
    }
    const title = merged.title.trim()
    if (title.length < 1 || title.length > 120) {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.title 长度必须在 1 至 120 字符之间。')
    }
    if (UNSAFE_HTML_OR_SCRIPT_RE.test(title)) {
      return makeFailure(400, 'UNSAFE_MOTION_PARAM', 'params.title 包含不允许的脚本或 HTML 内容。')
    }

    if (typeof merged.subtitle !== 'string') {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.subtitle 必须为字符串。')
    }
    const subtitle = merged.subtitle.trim()
    if (subtitle.length > 160) {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.subtitle 长度不能超过 160 字符。')
    }
    if (UNSAFE_HTML_OR_SCRIPT_RE.test(subtitle)) {
      return makeFailure(400, 'UNSAFE_MOTION_PARAM', 'params.subtitle 包含不允许的脚本或 HTML 内容。')
    }

    for (const colorKey of ['accentColor', 'secondaryColor', 'textColor']) {
      if (typeof merged[colorKey] !== 'string' || !HEX_COLOR_RE.test(merged[colorKey].trim())) {
        return makeFailure(400, 'INVALID_SCHEMA', `params.${colorKey} 必须为 6 位十六进制颜色。`)
      }
      merged[colorKey] = merged[colorKey].trim()
    }

    if (typeof merged.bpm !== 'number' || !Number.isFinite(merged.bpm) || merged.bpm < 40 || merged.bpm > 240) {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.bpm 必须在 [40, 240] 范围内。')
    }

    if (!Array.isArray(merged.beatTimesSec) || merged.beatTimesSec.length > 64) {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.beatTimesSec 必须为长度 <= 64 的数字数组。')
    }
    for (let i = 0; i < merged.beatTimesSec.length; i += 1) {
      const bt = merged.beatTimesSec[i]
      if (typeof bt !== 'number' || !Number.isFinite(bt) || bt < 0 || bt > 60) {
        return makeFailure(400, 'INVALID_SCHEMA', `params.beatTimesSec[${i}] 必须在 [0, 60] 范围内。`)
      }
    }

    if (!Array.isArray(merged.steps) || merged.steps.length < 1 || merged.steps.length > 6) {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.steps 必须为 1 至 6 项的字符串数组。')
    }
    const cleanSteps = []
    for (let i = 0; i < merged.steps.length; i += 1) {
      const stepVal = merged.steps[i]
      if (typeof stepVal !== 'string') {
        return makeFailure(400, 'INVALID_SCHEMA', `params.steps[${i}] 必须为字符串。`)
      }
      const trimmed = stepVal.trim()
      if (trimmed.length < 1 || trimmed.length > 48) {
        return makeFailure(400, 'INVALID_SCHEMA', `params.steps[${i}] 长度必须在 1 至 48 字符之间。`)
      }
      if (UNSAFE_HTML_OR_SCRIPT_RE.test(trimmed)) {
        return makeFailure(400, 'UNSAFE_MOTION_PARAM', `params.steps[${i}] 包含不允许的脚本或 HTML 内容。`)
      }
      cleanSteps.push(trimmed)
    }

    if (!Array.isArray(merged.series) || merged.series.length < 1 || merged.series.length > 8) {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.series 必须为 1 至 8 项的数据点数组。')
    }
    const cleanSeries = []
    for (let i = 0; i < merged.series.length; i += 1) {
      const pt = merged.series[i]
      if (!isPlainObjectStrict(pt)) {
        return makeFailure(400, 'INVALID_SCHEMA', `params.series[${i}] 必须为对象。`)
      }
      const badPtKeys = Object.keys(pt).filter((k) => !SERIES_POINT_ALLOWED_KEYS.has(k))
      if (badPtKeys.length > 0) {
        return makeFailure(400, 'INVALID_SCHEMA', `params.series[${i}] 包含未声明字段：${badPtKeys.join(', ')}。`)
      }
      if (typeof pt.label !== 'string') {
        return makeFailure(400, 'INVALID_SCHEMA', `params.series[${i}].label 必须为字符串。`)
      }
      const label = pt.label.trim()
      if (label.length < 1 || label.length > 24) {
        return makeFailure(400, 'INVALID_SCHEMA', `params.series[${i}].label 长度必须在 1 至 24 字符之间。`)
      }
      if (UNSAFE_HTML_OR_SCRIPT_RE.test(label)) {
        return makeFailure(400, 'UNSAFE_MOTION_PARAM', `params.series[${i}].label 包含不允许的脚本或 HTML 内容。`)
      }
      if (typeof pt.value !== 'number' || !Number.isFinite(pt.value) || pt.value < 0 || pt.value > 1_000_000) {
        return makeFailure(400, 'INVALID_SCHEMA', `params.series[${i}].value 必须在 [0, 1000000] 范围内。`)
      }
      cleanSeries.push({ label, value: pt.value })
    }

    if (!Array.isArray(merged.codeLines) || merged.codeLines.length < 1 || merged.codeLines.length > 8) {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.codeLines 必须为 1 至 8 项的字符串数组。')
    }
    const cleanCodeLines = []
    for (let i = 0; i < merged.codeLines.length; i += 1) {
      const line = merged.codeLines[i]
      if (typeof line !== 'string' || line.length > 96) {
        return makeFailure(400, 'INVALID_SCHEMA', `params.codeLines[${i}] 必须为长度 <= 96 的字符串。`)
      }
      if (UNSAFE_HTML_OR_SCRIPT_RE.test(line)) {
        return makeFailure(400, 'UNSAFE_MOTION_PARAM', `params.codeLines[${i}] 包含不允许的脚本或 HTML 执行语句。`)
      }
      cleanCodeLines.push(line)
    }

    if (merged.chartStyle !== 'bar' && merged.chartStyle !== 'line') {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.chartStyle 必须为 "bar" 或 "line"。')
    }
    if (
      typeof merged.durationSec !== 'number' ||
      !Number.isFinite(merged.durationSec) ||
      merged.durationSec < 0.5 ||
      merged.durationSec > 30
    ) {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.durationSec 必须在 [0.5, 30] 范围内。')
    }
    if (typeof merged.transparentBg !== 'boolean') {
      return makeFailure(400, 'INVALID_SCHEMA', 'params.transparentBg 必须为布尔值。')
    }

    validatedParams = {
      title,
      subtitle,
      accentColor: merged.accentColor,
      secondaryColor: merged.secondaryColor,
      textColor: merged.textColor,
      bpm: merged.bpm,
      beatTimesSec: [...merged.beatTimesSec],
      steps: cleanSteps,
      series: cleanSeries,
      codeLines: cleanCodeLines,
      chartStyle: merged.chartStyle,
      durationSec: merged.durationSec,
      transparentBg: merged.transparentBg
    }
  }

  const simulatedClip = deepClone(clip)
  if (!simulatedClip.metadata || typeof simulatedClip.metadata !== 'object' || Array.isArray(simulatedClip.metadata)) {
    simulatedClip.metadata = {}
  }
  if (isClear) {
    delete simulatedClip.metadata.programmaticMotion
  } else {
    simulatedClip.metadata.programmaticMotion = {
      templateId: templateMeta.id,
      engine: 'motion-canvas-core',
      params: deepClone(validatedParams),
      updatedAt: new Date().toISOString()
    }
  }

  const operation = isClear ? 'clear_programmatic_motion' : 'apply_programmatic_motion'
  const proposalId = `mcprop_${stableShortHash(
    `${state.projectId}:${state.revision}:${clipId}:${templateMeta?.id || 'clear'}:${Date.now()}`
  )}`
  const proposal = {
    proposalId,
    kind: 'programmatic_motion',
    operation,
    status: 'pending',
    applyMode: 'propose_only',
    expectedRevision: state.revision,
    botId: meta.botId,
    role: meta.role,
    trackId,
    clipId,
    engine: 'motion-canvas-core',
    templateId: templateMeta ? templateMeta.id : null,
    params: validatedParams,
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
    operation,
    trackId,
    clipId,
    templateId: templateMeta ? templateMeta.id : null,
    params: validatedParams,
    costRouting: {
      chosenChannel: 'local_motion_graphic_ae',
      engine: 'motion-canvas-core',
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

const MATH_EXPLAINER_BY_ID = new Map(MATH_EXPLAINER_TEMPLATES.map((template) => [template.id, template]))
export { MATH_EXPLAINER_TEMPLATE_IDS }

const mathText = (minLength, maxLength) => ({ type: 'string', minLength, maxLength })
const mathArray = (items, minItems, maxItems) => ({ type: 'array', items, minItems, maxItems })
const mathNodeId = { type: 'string', pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$' }
const mathObject = (properties, required) => ({ type: 'object', properties, required, additionalProperties: false })
export const MATH_EXPLAINER_PARAM_SCHEMA = mathObject({
  title: mathText(1, 120),
  subtitle: mathText(0, 160),
  equations: mathArray(mathText(1, 120), 1, 8),
  steps: mathArray(mathText(1, 80), 1, 8),
  nodes: mathArray(mathObject({
    id: mathNodeId, label: mathText(1, 48), layer: { type: 'integer', minimum: 0, maximum: 5 }
  }, ['id', 'label']), 0, 12),
  edges: mathArray(mathObject({
    from: mathNodeId, to: mathNodeId, label: mathText(0, 32)
  }, ['from', 'to']), 0, 16),
  matrixValues: mathArray(mathArray({ type: 'number', minimum: -1000000, maximum: 1000000 }, 1, 6), 1, 6),
  accentColor: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' },
  durationSec: { type: 'number', minimum: 0.5, maximum: 30 },
  preferManim: { type: 'boolean' }
}, [])

export function mathExplainerCostRouting() {
  return {
    chosenChannel: 'local_motion_graphic_ae',
    connectorId: 'builtin_offline_math_explainer',
    engine: 'builtin_offline_math_explainer',
    estimatedCostUsd: 0,
    externalAiBypassed: true,
    alphaMode: 'straight',
    silentBuiltinFallback: true,
    upgradedFromBuiltin: false
  }
}

function invalidMathScene() {
  return makeFailure(400, 'INVALID_SCHEMA', '公式与架构动效需要有效的 Core 声明式场景；禁止可执行内容和未声明的字段。')
}

export function listMathExplainerTemplatesState({ templateId }) {
  const selected = MATH_EXPLAINER_BY_ID.get(templateId)
  if (templateId !== undefined && !selected) return invalidMathScene()
  const templates = (selected ? [selected] : MATH_EXPLAINER_TEMPLATES).map(
    ({ id, title, titleEn, description, descriptionEn, defaultScene }) => ({
      id, title, titleEn, description, descriptionEn, defaultScene
    })
  )
  return {
    ok: true,
    templates,
    templateCount: templates.length,
    parameterSpecs: MATH_EXPLAINER_PARAM_SCHEMA,
    costRouting: mathExplainerCostRouting()
  }
}

export function applyMathExplainerState(state, rawInput) {
  if (!isPlainObjectStrict(rawInput)) return invalidMathScene()
  const meta = validateActorAndBotMetadata(
    rawInput, 'visual-grade-bot', 'visual-grade-bot',
    rawInput.clear === true ? '已提议清除公式与架构动效' : '已提议应用公式与架构动效（$0.00 本地）'
  )
  if (meta.error) return meta.error
  if (rawInput.clear !== undefined && typeof rawInput.clear !== 'boolean') return invalidMathScene()
  const clear = rawInput.clear === true
  let mathExplainer
  if (clear) {
    if (rawInput.templateId !== undefined || rawInput.params !== undefined) return invalidMathScene()
  } else {
    const template = MATH_EXPLAINER_BY_ID.get(rawInput.templateId)
    const params = rawInput.params === undefined ? {} : rawInput.params
    if (!template || !isPlainObjectStrict(params) || Object.hasOwn(params, 'templateId')) {
      return invalidMathScene()
    }
    const parsed = MathExplainerSceneSchema.safeParse({ ...template.defaultScene, ...params })
    if (!parsed.success) return invalidMathScene()
    mathExplainer = parsed.data
  }

  const revErr = checkRevisionAndProject(state, rawInput)
  if (revErr) return revErr
  const located = findClipAndTrack(state.tracks, rawInput.clipId, rawInput.trackId)
  if (located.error) return located.error
  const { track, clip } = located
  const trackId = getTrackIdKey(track)
  const clipId = getClipIdKey(clip)
  const lockErr = checkTrackLock(track, meta.botId, clipId, '应用/清除公式与架构动效')
  if (lockErr) return lockErr

  const proposal = {
    proposalId: `mathprop_${globalThis.crypto.randomUUID()}`,
    kind: 'math_explainer',
    operation: clear ? 'clear_math_explainer' : 'apply_math_explainer',
    status: 'pending',
    applyMode: 'propose_only',
    expectedRevision: state.revision,
    botId: meta.botId,
    role: meta.role,
    trackId,
    clipId,
    ...(mathExplainer ? { mathExplainer } : {}),
    createdAtIso: new Date().toISOString()
  }
  const simulatedClip = deepClone(clip)
  if (mathExplainer) simulatedClip.mathExplainer = deepClone(mathExplainer)
  else delete simulatedClip.mathExplainer
  const { nextState, presenceEntry } = appendPresenceAndProposal(state, {
    botId: meta.botId, role: meta.role, targetAnchor: rawInput.targetAnchor || `clip:${clipId}`,
    actionBubbleZh: meta.actionBubbleZh, proposal
  })
  return {
    ok: true,
    committed: false,
    applyMode: proposal.applyMode,
    revision: state.revision,
    proposalId: proposal.proposalId,
    operation: proposal.operation,
    trackId,
    clipId,
    simulatedClip,
    botPresence: presenceEntry,
    proposal,
    state: nextState
  }
}

/**
 * Pure reducer that consumes a pending proposal from `state.pendingMotionProposals`:
 * - `decision: "approve"`: enforces `409 REVISION_CONFLICT` (when `expectedRevision` supplied) and
 *   `423 TRACK_LOCKED`, mutates the real target clip (`transitionIn`/`transitionOut`,
 *   `metadata.commercialMotion`, or `metadata.aeTemplate` with reconstructable `lottiePayload`/`sourceRef`),
 *   bumps `revision`, and removes the consumed proposal from `pendingMotionProposals`.
 * - `decision: "reject"`: removes the proposal from `pendingMotionProposals` without mutating
 *   timeline clips or bumping `revision`.
 */
export function resolveMotionProposalState(state, rawInput) {
  if (!isPlainObjectStrict(rawInput)) {
    return makeFailure(400, 'INVALID_REQUEST', '审批请求参数必须为对象。')
  }
  const reservedErr = assertNoReservedKeysRecursive(rawInput, 'reviewInput', 'INVALID_SCHEMA')
  if (reservedErr) return reservedErr

  const proposalId =
    typeof rawInput.proposalId === 'string' && rawInput.proposalId.trim().length > 0
      ? rawInput.proposalId.trim()
      : ''
  if (!proposalId) {
    return makeFailure(400, 'INVALID_REQUEST', 'proposalId 必须为非空字符串。')
  }
  const decision = rawInput.decision
  if (decision !== 'approve' && decision !== 'reject') {
    return makeFailure(400, 'INVALID_REQUEST', 'decision 必须为 "approve" 或 "reject"。')
  }

  const currentRev = Number.isSafeInteger(state?.revision) ? state.revision : 1
  if (rawInput.expectedRevision !== undefined) {
    if (
      !Number.isSafeInteger(rawInput.expectedRevision) ||
      rawInput.expectedRevision < 0 ||
      rawInput.expectedRevision >= Number.MAX_SAFE_INTEGER
    ) {
      return makeFailure(400, 'INVALID_REQUEST', 'expectedRevision 必须为安全非负整数。')
    }
    if (rawInput.expectedRevision !== currentRev) {
      return makeFailure(
        409,
        'REVISION_CONFLICT',
        `工程版本已更新（期望修订 v${rawInput.expectedRevision}，当前 v${currentRev}），请刷新后再审批提案。`,
        { currentRevision: currentRev, expectedRevision: rawInput.expectedRevision }
      )
    }
  }

  const existingProposals = Array.isArray(state?.pendingMotionProposals)
    ? state.pendingMotionProposals
    : []
  const idx = existingProposals.findIndex((p) => p && p.proposalId === proposalId)
  if (idx === -1) {
    return makeFailure(404, 'PROPOSAL_NOT_FOUND', `未找到待处理动效/转场提案 ${proposalId}。`, {
      proposalId
    })
  }

  const proposal = existingProposals[idx]
  if (proposal.kind === 'rendered_clip' && proposal.projectId !== state.projectId) {
    return makeFailure(409, 'REVISION_CONFLICT', '此导入提案属于其他工程，请返回原工程审批。')
  }
  const nextState = deepClone(state)
  const remainingProposals = existingProposals
    .filter((p) => p && p.proposalId !== proposalId)
    .map((p) => deepClone(p))

  const nowIso = new Date().toISOString()

  if (decision === 'reject') {
    nextState.pendingMotionProposals = remainingProposals
    const actionEvent = {
      id: `act_${stableShortHash(`reject:${proposalId}:${nowIso}`)}`,
      botId: proposal.botId || 'visual-grade-bot',
      role: proposal.role || 'visual-grade-bot',
      targetAnchor: `clip:${proposal.clipId || 'clip_v1_intro_01'}`,
      summaryZh: `已拒绝提案：${formatMotionProposalTitleZh(proposal)}`,
      timestampIso: nowIso,
      proposalId
    }
    const existingActions = Array.isArray(nextState.botActions) ? nextState.botActions : []
    nextState.botActions = [...existingActions.slice(-49), actionEvent]
    return {
      ok: true,
      committed: false,
      decision: 'reject',
      proposalId,
      operation: proposal.operation,
      revision: currentRev,
      proposal: deepClone(proposal),
      messageZh: `已拒绝并移除提案：${formatMotionProposalTitleZh(proposal)}。`,
      state: nextState
    }
  }

  // Approve & Apply to the real project document
  const tracks = Array.isArray(nextState.tracks) ? nextState.tracks : []
  if (proposal.kind === 'rendered_clip') {
    const failure = checkRenderedClipTarget(nextState, proposal)
    if (failure) return failure
  }
  const located = proposal.kind === 'rendered_clip'
    ? appendRenderedClipToBridgeTracks(nextState, proposal)
    : findClipAndTrack(tracks, proposal.clipId, proposal.trackId)
  if (!located) return makeFailure(422, 'INVALID_MEDIA', '导入提案缺少有效的媒体或目标轨道。')
  if (located.error) return located.error

  const { track, clip } = located
  const trackId = getTrackIdKey(track)
  const clipId = getClipIdKey(clip)

  const lockErr = checkTrackLock(track, proposal.botId || 'visual-grade-bot', clipId, '应用提案')
  if (lockErr) return lockErr

  if (proposal.kind === 'rendered_clip') {
    nextState.tracks = located.tracks
  } else if (proposal.kind === 'transition') {
    const edge = proposal.edge === 'out' ? 'out' : 'in'
    if (proposal.operation === 'clear_transition') {
      if (edge === 'in') delete clip.transitionIn
      else delete clip.transitionOut
    } else {
      if (!proposal.transition || !isPlainObjectStrict(proposal.transition)) {
        return makeFailure(400, 'INVALID_SCHEMA', '转场提案缺少有效的 transition 数据。')
      }
      if (edge === 'in') clip.transitionIn = deepClone(proposal.transition)
      else clip.transitionOut = deepClone(proposal.transition)
    }
  } else if (proposal.kind === 'motion_graphic') {
    if (!clip.metadata || typeof clip.metadata !== 'object' || Array.isArray(clip.metadata)) {
      clip.metadata = {}
    }
    if (proposal.operation === 'clear_motion_graphic') {
      delete clip.metadata.commercialMotion
    } else {
      if (typeof proposal.templateId !== 'string' || !MOTION_TEMPLATE_BY_ID.has(proposal.templateId)) {
        return makeFailure(400, 'INVALID_MOTION_TEMPLATE', '动效提案包含无效的商业动效模板 ID。')
      }
      clip.metadata.commercialMotion = {
        engine: proposal.engine || 'animejs-v4',
        templateId: proposal.templateId,
        params: deepClone(proposal.params || {})
      }
    }
  } else if (proposal.kind === 'ae_template') {
    if (!clip.metadata || typeof clip.metadata !== 'object' || Array.isArray(clip.metadata)) {
      clip.metadata = {}
    }
    clip.metadata.aeTemplate = {
      templateId: proposal.templateId,
      format: proposal.format,
      activeAnimationId: proposal.activeAnimationId ?? null,
      summary: deepClone(proposal.summary || {}),
      ...(proposal.lottiePayload ? { lottiePayload: deepClone(proposal.lottiePayload) } : {}),
      ...(proposal.embeddedAssets ? { embeddedAssets: deepClone(proposal.embeddedAssets) } : {}),
      ...(proposal.sourceRef ? { sourceRef: deepClone(proposal.sourceRef) } : {}),
      ...(proposal.manifest ? { manifest: deepClone(proposal.manifest) } : {}),
      textOverrides: deepClone(proposal.textOverrides || {}),
      paramOverrides: deepClone(proposal.paramOverrides || {}),
      alphaMode: 'straight'
    }
  } else if (proposal.kind === 'motion_3d') {
    if (proposal.operation === 'clear_motion_3d') {
      delete clip.motion3D
      delete clip.postprocessing
    } else {
      if (!proposal.motion3D || !isPlainObjectStrict(proposal.motion3D)) {
        return makeFailure(400, 'INVALID_SCHEMA', '3D 动效提案缺少有效的 motion3D 场景数据。')
      }
      clip.motion3D = deepClone(proposal.motion3D)
      clip.postprocessing = deepClone(proposal.postprocessing || proposal.motion3D.postprocessing || DEFAULT_POSTPROCESSING_STACK)
    }
  } else if (proposal.kind === 'math_explainer') {
    if (proposal.operation === 'clear_math_explainer') {
      delete clip.mathExplainer
    } else {
      const parsed = MathExplainerSceneSchema.safeParse(proposal.mathExplainer)
      if (!parsed.success) return invalidMathScene()
      clip.mathExplainer = parsed.data
    }
  } else if (proposal.kind === 'programmatic_motion') {
    if (!clip.metadata || typeof clip.metadata !== 'object' || Array.isArray(clip.metadata)) {
      clip.metadata = {}
    }
    if (proposal.operation === 'clear_programmatic_motion') {
      delete clip.metadata.programmaticMotion
    } else {
      if (typeof proposal.templateId !== 'string' || !PROGRAMMATIC_TEMPLATE_BY_ID.has(proposal.templateId)) {
        return makeFailure(400, 'INVALID_PROGRAMMATIC_TEMPLATE', '程序化动效提案包含无效的模板 ID。')
      }
      clip.metadata.programmaticMotion = {
        templateId: proposal.templateId,
        engine: proposal.engine || 'motion-canvas-core',
        params: deepClone(proposal.params || {}),
        updatedAt: nowIso
      }
    }
  } else {
    return makeFailure(400, 'INVALID_REQUEST', `不支持的提案类型 "${String(proposal.kind)}"。`)
  }

  nextState.pendingMotionProposals = remainingProposals
  nextState.revision = currentRev + 1
  nextState.updatedAt = Date.now()

  if (Array.isArray(nextState.botPresence)) {
    const stillHasPendingForBot = remainingProposals.some((p) => p.botId === proposal.botId)
    nextState.botPresence = nextState.botPresence.map((entry) =>
      entry && entry.botId === proposal.botId && !stillHasPendingForBot
        ? { ...entry, status: 'idle', actionBubbleZh: '提案已采纳应用', updatedAtIso: nowIso }
        : entry
    )
  }

  const actionEvent = {
    id: `act_${stableShortHash(`approve:${proposalId}:${nowIso}`)}`,
    botId: proposal.botId || 'visual-grade-bot',
    role: proposal.role || 'visual-grade-bot',
    targetAnchor: `clip:${clipId}`,
    summaryZh: `已采纳并应用：${formatMotionProposalTitleZh(proposal)}`,
    timestampIso: nowIso,
    proposalId
  }
  const existingActions = Array.isArray(nextState.botActions) ? nextState.botActions : []
  nextState.botActions = [...existingActions.slice(-49), actionEvent]

  return {
    ok: true,
    committed: true,
    decision: 'approve',
    proposalId,
    operation: proposal.operation,
    trackId,
    clipId,
    revision: nextState.revision,
    appliedClip: deepClone(clip),
    proposal: deepClone(proposal),
    messageZh: `已采纳并应用：${formatMotionProposalTitleZh(proposal)}（修订 v${nextState.revision}）。`,
    state: nextState
  }
}
