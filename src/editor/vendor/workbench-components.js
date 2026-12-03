/* Bundled offline from IcestoneTech/video-studio-core@eb211af5d9947ff3c0dde619d7c34da786564b94 (@ovs/workbench-ui) */
import { J as St, n as ea, q as ta, K as ft, f as Re, x as Vt, u as Nt, M as aa, N as sa, Q as na, U as ia, e as Mt, X as et, Y as st, Z as Ft, _ as Et, $ as ra, a0 as Ht, a1 as oa, a2 as la, a3 as Kt, a4 as da, a5 as ca, a6 as ua, a7 as ma, a8 as pa, a9 as ha, aa as ba, ab as xa, ac as va, ad as ga, ae as fa, af as xt } from "./core-schema.js";
import { r as c, j as e } from "./react-vendor.js";
import { c as Na, e as ja, N as ya, g as ka, r as Ca, W as wa, p as Sa } from "./ovs-engines.js";
const Ia = Na();
function jt(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...t, ...Ia])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function At(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: ja(t) };
  } catch (a) {
    return a instanceof ya ? {
      ok: !1,
      errorCode: a.code,
      errorMessage: a.message,
      nodeIds: a.nodeIds
    } : {
      ok: !1,
      errorCode: "UNKNOWN_ERROR",
      errorMessage: a instanceof Error ? a.message : String(a),
      nodeIds: []
    };
  }
}
function Dt() {
  return new wa();
}
function ms(t) {
  return Sa(t);
}
function Ot(t) {
  const a = t.width ?? 320, s = t.height ?? 180, n = ka(a, s, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = jt(t.luts);
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: n,
    luts: o
  }) : Ca(
    {
      graph: t.graph,
      sourceFrame: n,
      luts: o
    },
    t.capability
  );
}
const _a = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Zt = null;
function Gt(t, a = {}) {
  const s = a.videoCodec ?? "h264_videotoolbox", n = a.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: n,
    videoCodec: s,
    audioCodec: a.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: a.width ?? t.settings.width,
    height: a.height ?? t.settings.height,
    fps: a.fps ?? t.settings.fps,
    bitrateKbps: a.bitrateKbps ?? 18e3,
    pixelFormat: a.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: a.outputFileName ?? `${t.id}-rev${t.revision}.${n}`
  };
}
function $a(t, a, s) {
  const n = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (y) => y.kind !== "take-candidates"
  ), u = t.tracks.length - o.length, d = o.reduce(
    (y, $) => y + $.clips.length,
    0
  ), f = t.tracks.reduce((y, $) => y + $.clips.length, 0);
  if (a === "otio") {
    const y = Rt(t, "otio", s);
    return {
      format: a,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${n}.otio`,
      mimeType: "application/json",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: y,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: f
          }
        },
        null,
        2
      ),
      validationValid: !0,
      validationIssues: [],
      warnings: [
        "Stage-A seam preview active; register @ovs/export-interop via registerExportInteropProvider() to render full OTIO 0.16 JSON."
      ],
      metrics: [
        { label: "Tracks", value: String(t.tracks.length) },
        { label: "Clips", value: String(f) },
        { label: "Schema", value: `OTIO ${y.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const y = Rt(t, "fcpxml", s);
    return {
      format: a,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${n}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: y,
          nonLeakagePolicy: {
            committedTracks: o.length,
            committedClips: d,
            excludedTakeCandidateTracks: u
          }
        },
        null,
        2
      ),
      validationValid: !0,
      validationIssues: [],
      warnings: [
        "Stage-A seam preview active; register @ovs/export-interop via registerExportInteropProvider() to render full FCPXML v1.10 XML."
      ],
      metrics: [
        { label: "Committed Tracks", value: String(o.length) },
        { label: "Committed Clips", value: String(d) },
        {
          label: "Excluded Take Tracks",
          value: String(u)
        }
      ]
    };
  }
  const b = Gt(t, s.localRender), g = s.alphaMode ?? "none", x = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: b.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: x,
        alphaMode: g,
        localRender: b
      },
      null,
      2
    ),
    validationValid: !0,
    validationIssues: [],
    warnings: [
      "Stage-A seam preview active; register @ovs/export-interop via registerExportInteropProvider() to generate deterministic FFmpeg argv[]."
    ],
    metrics: [
      { label: "Codec", value: b.videoCodec },
      { label: "Container", value: b.container },
      { label: "Alpha", value: g }
    ]
  };
}
function Ta(t, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : Zt;
  if (!n)
    return $a(t, a, s);
  const o = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const b = n.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), g = n.validateOtioDocument(b.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: b.json,
      validationValid: g.valid,
      validationIssues: g.issues.map((x) => `${x.path}: ${x.message}`),
      warnings: b.warnings,
      metrics: [
        { label: "Tracks", value: String(g.summary.trackCount) },
        { label: "Clips", value: String(g.summary.clipCount) },
        { label: "Gaps", value: String(g.summary.gapCount) },
        { label: "Markers", value: String(g.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const b = n.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), g = n.validateFcpxmlDocument(
      b.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: b.xml,
      validationValid: g.valid,
      validationIssues: g.issues.map((x) => `${x.path}: ${x.message}`),
      warnings: b.warnings,
      metrics: [
        { label: "Resources", value: String(b.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            b.summary.committedVideoClips + b.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(b.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(b.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const u = n.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), d = n.planFfmpegRender(t, u, {
    outputDir: s.outputDir ?? ".work/renders",
    alphaMode: s.alphaMode
  }), f = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${d.outputPath}`,
    `# Codec: ${d.videoCodec} (${d.pixelFormat}, alpha=${d.alphaMode}) + ${d.audioCodec}`,
    `# Duration: ${d.durationSeconds.toFixed(2)}s @ ${d.fps} fps (${d.width}x${d.height})`,
    "",
    d.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(d.args, null, 2)
  ];
  return {
    format: a,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: u.outputFileName,
    mimeType: "text/plain",
    content: f.join(`
`),
    validationValid: d.args.length > 0 && d.executable === "ffmpeg",
    validationIssues: [],
    warnings: d.warnings,
    metrics: [
      { label: "Codec", value: d.videoCodec },
      { label: "Pixel Format", value: d.pixelFormat },
      { label: "Alpha", value: d.alphaMode },
      { label: "argv Tokens", value: String(d.args.length) }
    ]
  };
}
function Rt(t, a, s = {}) {
  const n = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, o = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return St.parse({
      id: n,
      projectId: t.id,
      projectRevision: t.revision,
      format: "otio",
      otio: {
        schemaVersion: s.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
        includeMarkers: s.otio?.includeMarkers ?? !0,
        prettyPrint: s.otio?.prettyPrint ?? !0
      },
      createdAt: o
    });
  if (a === "fcpxml")
    return St.parse({
      id: n,
      projectId: t.id,
      projectRevision: t.revision,
      format: "fcpxml",
      fcpxml: {
        version: s.fcpxml?.version ?? "1.10",
        targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: o
    });
  const u = s.provider !== void 0 ? s.provider : Zt, d = u ? u.createDefaultLocalRenderSpec(t, s.localRender) : Gt(t, s.localRender);
  return St.parse({
    id: n,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: d,
    createdAt: o
  });
}
function Ma(t, a) {
  const s = Nt(t), n = Nt(a);
  return s.num === n.num && s.den === n.den;
}
function $t(t, a) {
  return Ma(t.rate, a) ? { value: t.value, rate: a } : Vt(t, a, "nearest");
}
function ps(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((n) => n.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function qe(t, a) {
  return $t(t.sourceRange.duration, a).value;
}
function Fa(t, a = 15) {
  const s = t.settings.fps, n = Math.max(1, Math.round(s));
  let o = n * a;
  for (const u of t.tracks)
    for (const d of u.clips) {
      const f = d.timelineStart.value + qe(d, s);
      f > o && (o = f);
    }
  return Math.max(n, o);
}
function Ea(t) {
  const a = t.settings.fps, s = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const o of n.markers)
        if (o.kind === "beat" && o.beat) {
          const u = $t(o.time, a);
          u.value >= 0 && s.push({
            id: o.beat.id,
            frame: u.value,
            time: u,
            isDownbeat: o.beat.isDownbeat,
            strength: o.beat.strength,
            barIndex: o.beat.barIndex,
            beatIndex: o.beat.beatIndex,
            trackId: n.id,
            clipId: null
          });
        }
      for (const o of n.clips) {
        if (!o.enabled) continue;
        const u = $t(o.sourceRange.duration, a);
        for (const d of o.beatMarkers) {
          if (d.time.value < 0 || ea(d.time, u) > 0) continue;
          const f = ta(o.timelineStart, d.time, a);
          f.value >= 0 && s.push({
            id: d.id,
            frame: f.value,
            time: f,
            isDownbeat: d.isDownbeat,
            strength: d.strength,
            barIndex: d.barIndex,
            beatIndex: d.beatIndex,
            trackId: n.id,
            clipId: o.id
          });
        }
      }
    }
  return s.sort((n, o) => n.frame !== o.frame ? n.frame - o.frame : n.isDownbeat !== o.isDownbeat ? n.isDownbeat ? -1 : 1 : n.strength !== o.strength ? o.strength - n.strength : n.id.localeCompare(o.id)), s;
}
function Aa(t, a, s) {
  const n = Math.max(1, Math.round(a)), o = s >= 2 ? 1 : s >= 1 ? 2 : 3, u = n * o, d = Math.max(1, Math.round(u / 4)), f = [];
  for (let b = 0; b <= t; b += d) {
    const g = b % u === 0;
    f.push({
      frame: b,
      pct: Math.min(100, b / Math.max(1, t) * 100),
      label: g ? ft(Re(b, a)) : "",
      isMajor: g
    });
  }
  return f;
}
function Da(t, a = 48) {
  let s = 2166136261;
  for (let u = 0; u < t.length; u++)
    s ^= t.charCodeAt(u), s = Math.imul(s, 16777619);
  const n = [], o = Math.max(8, a);
  for (let u = 0; u < o; u++) {
    s = Math.imul(s ^ u + 1, 1664525) + 1013904223;
    const d = (s >>> 0) % 1e3 / 1e3, f = 0.5 + 0.5 * Math.sin(u / o * Math.PI * 6), b = 0.2 + (0.45 * d + 0.3 * f);
    n.push(Number(Math.min(0.95, Math.max(0.18, b)).toFixed(3)));
  }
  return n;
}
function hs(t) {
  return aa(t);
}
function bs(t, a) {
  return sa(t, a);
}
const Pt = Object.freeze([
  {
    id: "ovs_tpl_kinetic_title",
    name: "Kinetic Title Reveal",
    format: "ovs_native_template",
    category: "typography",
    description: "Animated commercial headline + Straight-Alpha accent bar.",
    requiredPlugins: [],
    params: [
      { id: "headline", name: "Headline Text", kind: "text", defaultValue: "BUILT FOR SPEED", required: !0 },
      { id: "subheadline", name: "Subheadline Text", kind: "text", defaultValue: "ORCA VIDEO STUDIO" },
      { id: "primaryColor", name: "Headline Color", kind: "color", defaultValue: "#F8FAFC" },
      { id: "accentColor", name: "Accent Bar Color", kind: "color", defaultValue: "#38BDF8" },
      { id: "fontSize", name: "Headline Size (px)", kind: "number", defaultValue: 92, min: 24, max: 240 },
      { id: "transparentBg", name: "Transparent Background", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_brand_lower_third",
    name: "Brand Lower Third",
    format: "ovs_native_template",
    category: "lower-third",
    description: "Broadcast speaker lower-third card with accent rail.",
    requiredPlugins: [],
    params: [
      { id: "speakerName", name: "Speaker Name", kind: "text", defaultValue: "ALEX CHEN", required: !0 },
      { id: "speakerRole", name: "Title / Role", kind: "text", defaultValue: "HEAD OF PRODUCT DESIGN" },
      { id: "brandColor", name: "Brand Accent Color", kind: "color", defaultValue: "#A78BFA" },
      { id: "textColor", name: "Text Color", kind: "color", defaultValue: "#EEF2FF" },
      { id: "offsetX", name: "Horizontal Inset (px)", kind: "number", defaultValue: 96, min: 0, max: 600 },
      { id: "showAccentRail", name: "Show Accent Rail", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_product_callout",
    name: "Product Feature Callout",
    format: "ovs_native_template",
    category: "callout",
    description: "Spec callout badge with animated target pulse dot.",
    requiredPlugins: [],
    params: [
      { id: "featureTitle", name: "Feature Title", kind: "text", defaultValue: "ANODIZED TITANIUM SHELL", required: !0 },
      { id: "badgeLabel", name: "Badge Tag", kind: "text", defaultValue: "NEW" },
      { id: "accentColor", name: "Callout Accent Color", kind: "color", defaultValue: "#34D399" },
      { id: "anchorX", name: "Target X (0-1)", kind: "number", defaultValue: 0.62, min: 0.05, max: 0.95 },
      { id: "anchorY", name: "Target Y (0-1)", kind: "number", defaultValue: 0.42, min: 0.05, max: 0.95 },
      { id: "showPulse", name: "Animate Target Pulse", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_kpi_badge",
    name: "Commercial KPI Badge",
    format: "ovs_native_template",
    category: "data-badge",
    description: "Animated count-up KPI metric pill for commercial decks.",
    requiredPlugins: [],
    params: [
      { id: "metricTarget", name: "Metric Value", kind: "number", defaultValue: 10, required: !0, min: 0, max: 1e6 },
      { id: "metricSuffix", name: "Metric Suffix", kind: "text", defaultValue: "x FASTER" },
      { id: "metricLabel", name: "Metric Subtitle", kind: "text", defaultValue: "REAL-TIME WEBGPU RENDER" },
      { id: "accentColor", name: "Badge Accent Color", kind: "color", defaultValue: "#FBBF24" },
      { id: "animateCountUp", name: "Animate Count-Up", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_brand_wipe",
    name: "Branded Directional Wipe",
    format: "ovs_native_template",
    category: "transition",
    description: "Two-tone branded transition wipe with Straight-Alpha edges.",
    requiredPlugins: [],
    params: [
      { id: "primaryColor", name: "Primary Sweep Color", kind: "color", defaultValue: "#38BDF8", required: !0 },
      { id: "secondaryColor", name: "Secondary Sweep Color", kind: "color", defaultValue: "#0F172A" },
      { id: "brandMarkText", name: "Center Sweep Label", kind: "text", defaultValue: "ORCA" },
      { id: "stripeWidthRatio", name: "Lead Stripe Ratio", kind: "number", defaultValue: 0.18, min: 0.05, max: 0.5 },
      { id: "reverseDirection", name: "Reverse Sweep Direction", kind: "boolean", defaultValue: !1 }
    ]
  },
  {
    id: "ovs_tpl_logo_endcard",
    name: "Logo Lockup & CTA Endcard",
    format: "ovs_native_template",
    category: "endcard",
    description: "Closing brand slate with logo media slot and CTA button.",
    requiredPlugins: [],
    params: [
      { id: "brandName", name: "Brand Wordmark", kind: "text", defaultValue: "ORCA VIDEO STUDIO", required: !0 },
      { id: "ctaText", name: "Call To Action", kind: "text", defaultValue: "START CREATING TODAY" },
      { id: "primaryColor", name: "Primary Brand Color", kind: "color", defaultValue: "#38BDF8" },
      { id: "backgroundColor", name: "Slate Backdrop Color", kind: "color", defaultValue: "#0C0E13" },
      { id: "logoMediaUri", name: "Logo Asset URI", kind: "media", defaultValue: "ovs://media/brand-logo.png" },
      { id: "solidBackdrop", name: "Opaque Endcard Backdrop", kind: "boolean", defaultValue: !0 }
    ]
  }
]), xs = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), vs = Object.freeze([
  {
    id: "pack_orca_hardware_launch",
    label: "Orca Titanium Launch Pack (SKU + Brand Palette)",
    summary: "Strict Product SKU + Brand Cyan/Slate Palette Lock",
    assets: [
      {
        id: "asset_orca_chassis_sku",
        kind: "product_sku",
        name: "Orca Studio Chassis SKU",
        description: "Anodized titanium studio hardware unit with cyan status ring",
        canonicalTraitTokens: [
          "anodized titanium shell",
          "chamfered bevels",
          "subtle cyan rim glow"
        ],
        referenceUris: ["ovs://assets/orca-chassis-hero.png"],
        framingAnchor: "product_hero",
        seedAnchor: 4201
      },
      {
        id: "asset_orca_brand_palette",
        kind: "brand_palette",
        name: "Orca Dark Studio Palette",
        description: "Primary dark obsidian and cyan studio lighting palette",
        canonicalTraitTokens: ["dark cyclorama", "clean specular highlights"],
        referenceUris: [],
        brandHexColors: ["#0C0E13", "#38BDF8", "#EEF2FF"]
      }
    ],
    locks: [
      {
        id: "lock_project_orca_sku",
        assetId: "asset_orca_chassis_sku",
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      },
      {
        id: "lock_project_orca_palette",
        assetId: "asset_orca_brand_palette",
        scope: "project",
        strength: "guided",
        weight: 0.85,
        enabled: !0
      }
    ]
  },
  {
    id: "pack_creator_host_portrait",
    label: "Brand Spokesperson Pack (Character + Warm Studio)",
    summary: "Strict Character Identity + Warm Editorial Look",
    assets: [
      {
        id: "asset_host_maya",
        kind: "character",
        name: "Maya — Brand Host",
        description: "Editorial host in tailored navy jacket, soft key light",
        canonicalTraitTokens: [
          "tailored navy blazer",
          "warm key light",
          "natural confident expression"
        ],
        referenceUris: ["ovs://assets/host-maya-front.png"],
        framingAnchor: "medium",
        seedAnchor: 7104
      },
      {
        id: "asset_warm_studio_palette",
        kind: "brand_palette",
        name: "Warm Editorial Palette",
        description: "Amber highlight and charcoal shadow brand palette",
        canonicalTraitTokens: ["warm tungsten accent", "matte film blacks"],
        referenceUris: [],
        brandHexColors: ["#181412", "#F59E0B", "#F8FAFC"]
      }
    ],
    locks: [
      {
        id: "lock_project_host_maya",
        assetId: "asset_host_maya",
        scope: "project",
        strength: "strict",
        weight: 0.95,
        enabled: !0
      },
      {
        id: "lock_project_warm_palette",
        assetId: "asset_warm_studio_palette",
        scope: "project",
        strength: "guided",
        weight: 0.8,
        enabled: !0
      }
    ]
  }
]);
function gs(t, a = 120, s = 48e3) {
  const n = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, a)), u = Math.round(n * s), d = new Float32Array(u), f = Math.round(60 / o * s), b = Math.round(0.025 * s);
  for (let g = 0; g < u; g += f) {
    const x = Math.min(u, g + b);
    for (let y = g; y < x; y += 1) {
      const $ = 1 - (y - g) / b, U = (y - g) / s;
      d[y] = 0.85 * $ * Math.sin(2 * Math.PI * 120 * U);
    }
  }
  return d;
}
function Oa(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Ra(t, a, s, n, o, u) {
  if (u > 0)
    return `Orca Bots · Needs Me ${u}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const d = s?.liveSyncPhase;
  return d === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : d === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : d === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Pa(t, a) {
  const s = a?.status ?? "not_connected", n = a?.branch ? ` · ${a.branch}` : "", o = a?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return {
        label: `GitHub${n || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: o > 0 ? `GitHub${n} · ${o}` : `GitHub${n || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
        dotClass: "dot-warn"
      };
    case "auth_required":
      return {
        label: t === "zh-CN" ? "GitHub · 需登录" : "GitHub · Sign In",
        dotClass: "dot-warn"
      };
    case "syncing":
      return {
        label: t === "zh-CN" ? "GitHub · 同步中" : "GitHub · Syncing",
        dotClass: "dot-active"
      };
    case "error":
      return {
        label: t === "zh-CN" ? "GitHub · 异常" : "GitHub · Error",
        dotClass: "dot-error"
      };
    case "not_connected":
    default:
      return {
        label: "GitHub",
        dotClass: "dot-muted"
      };
  }
}
function fs({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: o = null,
  splitCompareOpen: u = !1,
  pluginProposalsOpen: d = !1,
  orcaConnection: f,
  orcaHostProbe: b,
  activeBotCount: g,
  pendingProposalCount: x,
  pendingNeedsMeCount: y = 0,
  githubBinding: $,
  orcaPopoverOpen: U,
  githubPopoverOpen: Z,
  systemPopoverOpen: D,
  onRenameProject: S,
  onToggleOrcaPopover: T,
  onToggleGitHubPopover: E,
  onToggleSplitCompare: O,
  onTogglePluginProposals: V,
  onOpenExportModal: I,
  onToggleLocale: v,
  onToggleSystemPopover: _
}) {
  const [G, P] = c.useState(!1), [l, h] = c.useState(t), q = () => {
    P(!1);
    const ie = l.trim();
    ie && ie !== t ? S(ie) : h(t);
  }, Y = Oa(b, f), le = Ra(
    a,
    b,
    f,
    g,
    x,
    y
  ), te = Pa(a, $), ne = x + y;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          G ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: l,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (ie) => h(ie.target.value),
              onBlur: q,
              onKeyDown: (ie) => {
                ie.key === "Enter" && q(), ie.key === "Escape" && (h(t), P(!1));
              },
              autoFocus: !0
            }
          ) : /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-title-btn",
              "data-testid": "topbar-project-title",
              title: a === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
              onClick: () => {
                h(t), P(!0);
              },
              children: /* @__PURE__ */ e.jsx("span", { className: "aio-title-text", children: t })
            }
          )
        ] }),
        s === "orca-plugin" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-controls", "data-testid": "plugin-topbar-controls", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "aio-pill-btn ovs-readonly-group-badge",
              "data-topbar-control": "orca-group-badge",
              "data-testid": "plugin-orca-group-badge",
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Y}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  n ?? "Orca 原生协作群",
                  o ? ` · ★ ${o}` : ""
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${d ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": d,
              "aria-haspopup": "dialog",
              onClick: V,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${ne})` : `Proposals / Needs Me (${ne})` })
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${u ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "split-compare",
              "data-testid": "topbar-plugin-split-compare-btn",
              "aria-pressed": u,
              onClick: O,
              children: a === "zh-CN" ? "分屏对比" : "Split Compare"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: I,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${D ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": D,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: _,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "⚙" })
              ]
            }
          )
        ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-controls", children: [
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${U ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": U,
              "aria-haspopup": "dialog",
              onClick: T,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Y}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: le })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${Z ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": Z,
              "aria-haspopup": "dialog",
              onClick: E,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${te.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: te.label })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: I,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-pill-btn aio-locale-btn",
              "data-topbar-control": "locale",
              "data-testid": "topbar-locale-toggle",
              "aria-label": a === "zh-CN" ? "切换语言" : "Switch language",
              onClick: v,
              children: a === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${D ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": D,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: _,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "⚙" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
const Ba = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function za(t, a, s) {
  const n = s?.x ?? 0.5, o = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + n * 80),
      y: Math.round(555 + o * 24)
    };
  const u = Ba[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(u.x + (n - 0.5) * 90),
    y: Math.round(u.y + (o - 0.5) * 40)
  };
}
function La(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const n = a.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (o) {
      const u = t.getBoundingClientRect(), d = o.getBoundingClientRect();
      if (d.width > 0 && d.height > 0) {
        const f = a.relativeOffset?.x ?? 0.5, b = a.relativeOffset?.y ?? 0.5, g = d.left - u.left + d.width * f, x = d.top - u.top + d.height * b, y = Math.max(24, u.width - 320), $ = Math.max(24, u.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(y, g))),
          y: Math.round(Math.max(12, Math.min($, x)))
        };
      }
    }
  }
  return za(a.targetAnchor, s, a.relativeOffset);
}
function qt(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= n;
}
function Ns({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: n
}) {
  const [o, u] = c.useState(
    () => n ?? Date.now()
  ), [d, f] = c.useState(0), b = n ?? o;
  c.useEffect(() => {
    if (n !== void 0 || t.length === 0) return;
    u(Date.now());
    const x = setInterval(() => {
      u(Date.now());
    }, 1e3);
    return () => clearInterval(x);
  }, [n, t]), c.useEffect(() => {
    if (typeof window > "u") return;
    const x = () => f(($) => $ + 1);
    window.addEventListener("resize", x);
    const y = typeof requestAnimationFrame == "function" ? requestAnimationFrame(x) : null;
    return () => {
      window.removeEventListener("resize", x), y !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(y);
    };
  }, [t, s]);
  const g = c.useMemo(
    () => t.filter((x) => qt(x, b)).map((x, y) => ({
      bot: x,
      point: La(a?.current, x, y)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, b, a, d]
  );
  return s || g.length === 0 ? null : /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "multi-bot-cursor-layer",
      "data-testid": "multi-bot-cursor-layer",
      "aria-hidden": "true",
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 40
      },
      children: g.map(({ bot: x, point: y }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${x.status}`,
          "data-testid": `bot-cursor-${x.botId}`,
          "data-bot-role": x.role,
          "data-target-anchor": x.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${y.x}px, ${y.y}px, 0)`,
            transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
            willChange: "transform"
          },
          children: [
            /* @__PURE__ */ e.jsx(
              "svg",
              {
                width: "16",
                height: "18",
                viewBox: "0 0 16 18",
                fill: "none",
                style: {
                  display: "block",
                  pointerEvents: "none",
                  filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.45))"
                },
                children: /* @__PURE__ */ e.jsx(
                  "path",
                  {
                    d: "M1 1L14 7.5L8.2 9.4L6.3 15.5L1 1Z",
                    fill: x.colorHex,
                    stroke: "#ffffff",
                    strokeWidth: "1.25",
                    strokeLinejoin: "round"
                  }
                )
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "bot-cursor-pill",
                style: {
                  pointerEvents: "none",
                  background: x.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: x.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: x.actionBubbleZh })
                ]
              }
            )
          ]
        },
        x.botId
      ))
    }
  );
}
const Ua = 8;
function Bt(t) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, o = (b) => {
    a && t.onMove(b);
  }, u = () => {
    t.windowTarget.removeEventListener("pointermove", o), t.windowTarget.removeEventListener("pointerup", f), t.windowTarget.removeEventListener("pointercancel", d), t.windowTarget.removeEventListener("blur", d), t.windowTarget.removeEventListener("lostpointercapture", d), t.captureTarget?.removeEventListener("lostpointercapture", d);
  }, d = () => {
    if (a) {
      a = !1, u();
      try {
        t.onAbort();
      } finally {
        n();
      }
    }
  }, f = () => {
    if (a) {
      a = !1, u();
      try {
        t.onCommit();
      } catch (b) {
        t.onCommitError?.(b);
      } finally {
        n();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", o), t.windowTarget.addEventListener("pointerup", f), t.windowTarget.addEventListener("pointercancel", d), t.windowTarget.addEventListener("blur", d), t.windowTarget.addEventListener("lostpointercapture", d), t.captureTarget?.addEventListener("lostpointercapture", d), {
    isActive: () => a,
    dispose: () => {
      d();
    }
  };
}
function Va() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (a, s, n) => a === "Enter" ? t ? !1 : (t = !0, s(), !0) : a === "Escape" ? t ? !1 : (t = !0, n(), !0) : !1,
    handleExplicitSave: (a) => t ? !1 : (t = !0, a(), !0),
    handleBlur: (a, s) => t || a ? !1 : (t = !0, s(), !0)
  };
}
function Ha(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Ka(t, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, n = /* @__PURE__ */ new Map();
  for (const o of t) {
    s[o.kind] += 1;
    const u = s[o.kind];
    if (o.kind === "video") {
      const d = `V${u}`;
      n.set(o.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: a === "zh-CN" ? u === 1 ? "V1 主画面" : `${d} 叠加画面` : `${d} Video`
      });
    } else if (o.kind === "take-candidates") {
      const d = `T${u}`;
      n.set(o.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: a === "zh-CN" ? `${d} 候选镜头` : `${d} Takes`
      });
    } else if (o.kind === "audio") {
      const d = `A${u}`;
      n.set(o.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: a === "zh-CN" ? u === 1 ? "A1 音乐节拍" : `${d} 辅助音频` : `${d} Audio`
      });
    } else {
      const d = `S${u}`;
      n.set(o.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: a === "zh-CN" ? `${d} 字幕轨` : `${d} Captions`
      });
    }
  }
  return n;
}
function Za(t) {
  switch (t) {
    case "video":
      return "clip-video";
    case "take-candidates":
      return "clip-takes";
    case "audio":
      return "clip-audio";
    case "subtitle":
      return "clip-subtitle";
  }
}
function Ga(t, a) {
  const s = Math.max(1, qe(t, a)), o = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const d = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, d);
  }
  const u = t.metadata?.mediaDurationFrames;
  return typeof u == "number" && Number.isFinite(u) && u > 0 ? Math.max(o, Math.round(u)) : o;
}
function qa(t, a) {
  const s = t >= 0 ? "+" : "", n = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${n}s`;
}
function zt(t) {
  switch (t) {
    case "video":
      return "视频";
    case "take-candidates":
      return "候选镜头";
    case "audio":
      return "音频";
    case "subtitle":
      return "字幕";
  }
}
function js({
  locale: t,
  project: a,
  tracks: s,
  playhead: n,
  selectedClipId: o,
  botPresence: u,
  botActions: d,
  canUndo: f = !1,
  canRedo: b = !1,
  lastTimelineError: g = null,
  nowMs: x,
  onSelectClip: y,
  onScrubPlayhead: $,
  onSplitAtPlayhead: U,
  onSplitClipAtFrame: Z,
  onMoveClip: D,
  onTrimClip: S,
  onRippleDeleteClip: T,
  onCloseTrackGaps: E,
  onSnapCutsToBeats: O,
  onToggleTrackSolo: V,
  onToggleTrackMute: I,
  onToggleTrackLock: v,
  onAddVideoTrack: _,
  onAddAudioTrack: G,
  onInsertMediaClip: P,
  onUpsertSubtitleCue: l,
  onUndo: h,
  onRedo: q,
  onBeginTimelineTransaction: Y,
  onEndTimelineTransaction: le
}) {
  const [te, ne] = c.useState("select"), [ie, ce] = c.useState(!0), [Ce, _e] = c.useState(1), [me, M] = c.useState(!1), [Q, de] = c.useState(null), [fe, we] = c.useState(
    null
  ), [Ne, je] = c.useState(null), [Se, pe] = c.useState(null), [he, Pe] = c.useState(null), [Ke, Ee] = c.useState(
    () => x ?? Date.now()
  ), be = c.useRef(null), $e = c.useRef(null), xe = c.useRef(null), m = c.useRef(null);
  m.current = Ne;
  const w = c.useRef(null);
  w.current = Se;
  const L = c.useRef(
    Va()
  ), K = c.useRef(null), ve = c.useRef(null), Be = x ?? Ke;
  c.useEffect(() => {
    if (x !== void 0 || u.length === 0) return;
    Ee(Date.now());
    const r = setInterval(() => {
      Ee(Date.now());
    }, 1e3);
    return () => clearInterval(r);
  }, [x, u]), c.useEffect(() => () => {
    K.current?.dispose(), K.current = null, $e.current && clearTimeout($e.current), xe.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(xe.current);
  }, []);
  const ye = c.useCallback((r) => {
    Pe(r), $e.current && clearTimeout($e.current), $e.current = setTimeout(() => {
      Pe(null);
    }, 3200);
  }, []);
  c.useEffect(() => {
    if (!g) {
      ve.current = null;
      return;
    }
    g !== ve.current && (ve.current = g, ye(g));
  }, [g, ye]);
  const A = a.settings.fps, re = Fa(a, 15), Ue = c.useMemo(
    () => s.reduce((r, N) => r + N.clips.length, 0),
    [s]
  ) === 0, p = c.useMemo(
    () => Ka(s, t),
    [s, t]
  ), W = c.useMemo(() => Ea(a), [a]), X = c.useMemo(
    () => W.filter((r) => r.isDownbeat).map((r) => r.frame),
    [W]
  ), ge = c.useMemo(
    () => na(a),
    [a]
  ), Te = c.useMemo(
    () => Aa(re, A, Ce),
    [re, A, Ce]
  ), tt = Math.min(
    100,
    Math.max(0, n.value / Math.max(1, re) * 100)
  ), ut = c.useCallback(
    (r) => {
      const N = r && r > 0 ? r : be.current?.getBoundingClientRect().width || 960, j = Math.max(1, re / Math.max(1, A));
      return Math.max(10, N / j);
    },
    [re, A]
  ), mt = c.useCallback(
    (r) => {
      const N = [];
      for (const j of s)
        for (const R of j.clips) {
          if (r && R.id === r) continue;
          const z = R.timelineStart.value, oe = z + qe(R, A);
          N.push(z, oe);
        }
      return N;
    },
    [s, A]
  ), Ve = c.useCallback(
    (r, N) => ia({
      rawFrame: r,
      snappingEnabled: ie,
      snapTolerancePx: Ua,
      zoomPxPerSec: ut(N?.laneWidthPx),
      fps: A,
      playheadFrame: N?.excludePlayhead ? -1 : n.value,
      clipEdgeFrames: mt(N?.excludeClipId),
      downbeatFrames: X
    }),
    [
      ie,
      ut,
      A,
      n.value,
      mt,
      X
    ]
  ), Me = c.useCallback(
    (r) => r ? s.find((N) => N.clips.some((j) => j.id === r)) ?? null : null,
    [s]
  ), Ie = c.useCallback(
    (r) => {
      if (!r || !r.locked) return !1;
      const j = p.get(r.id)?.shortLabel ?? r.name;
      return ye(
        t === "zh-CN" ? `「${j}」轨道已锁定，请先解锁后再编辑` : `Track "${j}" is locked. Unlock it before editing.`
      ), !0;
    },
    [p, ye, t]
  ), ze = c.useCallback(() => {
    if (!o) return;
    const r = Me(o);
    Ie(r) || U(o);
  }, [o, Me, Ie, U]), We = c.useCallback(() => {
    if (!o || !T) return;
    const r = Me(o);
    Ie(r) || (T(o), ye(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    T,
    Me,
    Ie,
    ye,
    t
  ]), it = c.useCallback(() => {
    const r = Me(o), N = r && r.kind === "video" ? r : s.find((j) => j.kind === "video") ?? s[0];
    N && (Ie(N) || E(N.id));
  }, [o, Me, s, Ie, E]);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const r = (N) => {
      if (Ha(N.target)) return;
      const j = N.key.toLowerCase();
      if ((N.metaKey || N.ctrlKey) && j === "b") {
        N.preventDefault(), ze();
        return;
      }
      if (!(N.metaKey || N.ctrlKey || N.altKey)) {
        if (N.shiftKey && j === "z") {
          N.preventDefault(), _e(1);
          return;
        }
        if (j === "a" || j === "v") {
          N.preventDefault(), ne("select"), de(null);
          return;
        }
        if (j === "b") {
          N.preventDefault(), ne("blade");
          return;
        }
        if (j === "n") {
          N.preventDefault(), ce((R) => !R);
          return;
        }
        (N.key === "Delete" || N.key === "Backspace") && o && T && (N.preventDefault(), We());
      }
    };
    return window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r);
  }, [
    ze,
    We,
    o,
    T
  ]);
  const at = c.useCallback(
    (r, N) => {
      const j = Math.max(1, N.width), R = Math.min(1, Math.max(0, (r - N.left) / j)), z = Math.round(R * re), oe = Ve(z, {
        excludePlayhead: !0,
        laneWidthPx: j
      });
      we(oe.guideFrame), $(Re(oe.frame, A));
    },
    [re, Ve, $, A]
  ), yt = (r) => {
    if (r.button !== 0) return;
    const N = be.current;
    if (!N) return;
    r.preventDefault(), K.current?.dispose(), K.current = null;
    let j = null;
    const R = () => {
      xe.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(xe.current), xe.current = null), j = null;
    }, z = () => {
      xe.current = null, !(j === null || !be.current) && (at(j, be.current.getBoundingClientRect()), j = null);
    }, oe = Bt({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: Y,
      onEndTransaction: () => {
        K.current = null, le?.();
      },
      onMove: (C) => {
        j = C.clientX, typeof requestAnimationFrame == "function" ? xe.current === null && (xe.current = requestAnimationFrame(z)) : z();
      },
      onCommit: () => {
        const C = j;
        R(), C !== null && be.current && at(C, be.current.getBoundingClientRect()), we(null);
      },
      onAbort: () => {
        R(), we(null);
      },
      onCommitError: (C) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", C);
      }
    });
    K.current = oe;
    try {
      const C = N.getBoundingClientRect();
      at(r.clientX, C);
    } catch (C) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", C), oe.dispose();
    }
  }, rt = (r, N, j, R) => {
    if (r.button !== 0 || te === "blade" && N === "move" || (r.stopPropagation(), Ie(j))) return;
    K.current?.dispose(), K.current = null;
    const oe = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), C = Math.max(1, oe?.width ?? 960), ee = R.timelineStart.value, ke = Math.max(1, qe(R, A)), De = ee + ke, Ye = Math.max(0, R.sourceRange.startTime.value), lt = Ga(R, A);
    let He = 0, H;
    if (j.kind === "video" || j.kind === "subtitle")
      for (const J of j.clips) {
        if (J.id === R.id) continue;
        const F = J.timelineStart.value, Je = F + qe(J, A);
        Je <= ee && Je > He && (He = Je), F >= De && (H === void 0 || F < H) && (H = F);
      }
    y(R.id);
    const ue = {
      kind: N,
      clipId: R.id,
      sourceTrackId: j.id,
      sourceTrackKind: j.kind,
      startClientX: r.clientX,
      origStartFrame: ee,
      origDurationFrames: ke,
      origSourceInFrame: Ye,
      mediaDurationFrames: lt,
      minNeighborStartFrame: He,
      maxNeighborEndFrame: H,
      laneWidthPx: C,
      currentStartFrame: ee,
      currentDurationFrames: ke,
      targetTrackId: j.id,
      targetTrackKind: j.kind,
      deltaFrames: 0
    };
    je(ue), m.current = ue;
    const se = (J) => {
      const F = m.current;
      if (!F) return;
      const Je = J.clientX - F.startClientX, Ct = Math.round(Je / F.laneWidthPx * re);
      if (F.kind === "move") {
        const Qe = Math.max(0, F.origStartFrame + Ct), Ge = Ve(Qe, {
          excludeClipId: F.clipId,
          laneWidthPx: F.laneWidthPx
        });
        we(Ge.guideFrame);
        let Oe = F.targetTrackId, Le = F.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Yt = document.elementsFromPoint(
            J.clientX,
            J.clientY
          );
          for (const Jt of Yt) {
            const Tt = Jt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Tt) {
              const wt = s.find((Qt) => Qt.id === Tt);
              wt && (Oe = wt.id, Le = wt.kind);
              break;
            }
          }
        }
        const dt = {
          ...F,
          currentStartFrame: Ge.frame,
          targetTrackId: Oe,
          targetTrackKind: Le,
          deltaFrames: Ge.frame - F.origStartFrame
        };
        m.current = dt, je(dt);
      } else if (F.kind === "trim-in") {
        const Qe = F.origStartFrame + Ct, Ge = Ve(Qe, {
          excludeClipId: F.clipId,
          laneWidthPx: F.laneWidthPx
        }), Oe = Et({
          edge: "in",
          currentStartFrame: F.origStartFrame,
          currentEndFrame: F.origStartFrame + F.origDurationFrames,
          currentSourceInFrame: F.origSourceInFrame,
          currentSourceOutFrame: F.origSourceInFrame + F.origDurationFrames,
          mediaDurationFrames: F.mediaDurationFrames,
          requestedFrame: Ge.frame,
          fps: A,
          minStartFrame: F.minNeighborStartFrame
        });
        we(Ge.snapped ? Oe.clampedFrame : null);
        const Le = {
          ...F,
          currentStartFrame: Oe.nextStartFrame,
          currentDurationFrames: Oe.nextEndFrame - Oe.nextStartFrame,
          deltaFrames: Oe.nextStartFrame - F.origStartFrame
        };
        m.current = Le, je(Le);
      } else {
        const Qe = F.origStartFrame + F.origDurationFrames, Ge = Qe + Ct, Oe = Ve(Ge, {
          excludeClipId: F.clipId,
          laneWidthPx: F.laneWidthPx
        }), Le = Et({
          edge: "out",
          currentStartFrame: F.origStartFrame,
          currentEndFrame: Qe,
          currentSourceInFrame: F.origSourceInFrame,
          currentSourceOutFrame: F.origSourceInFrame + F.origDurationFrames,
          mediaDurationFrames: F.mediaDurationFrames,
          requestedFrame: Oe.frame,
          fps: A,
          maxEndFrame: F.maxNeighborEndFrame
        });
        we(Oe.snapped ? Le.clampedFrame : null);
        const dt = {
          ...F,
          currentDurationFrames: Le.nextEndFrame - Le.nextStartFrame,
          deltaFrames: Le.nextEndFrame - Qe
        };
        m.current = dt, je(dt);
      }
    }, Fe = Bt({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: Y,
      onEndTransaction: () => {
        K.current = null, le?.();
      },
      onMove: se,
      onAbort: () => {
        m.current = null, je(null), we(null);
      },
      onCommit: () => {
        const J = m.current;
        if (m.current = null, je(null), we(null), !!J)
          if (J.kind === "move") {
            const F = s.find(
              (Je) => Je.id === J.targetTrackId
            );
            F && F.kind !== J.sourceTrackKind ? ye(
              t === "zh-CN" ? `「${zt(J.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${J.sourceTrackKind} clip onto ${F.kind} track`
            ) : F && F.locked ? Ie(F) : D && (J.currentStartFrame !== J.origStartFrame || J.targetTrackId !== J.sourceTrackId) && D(
              J.clipId,
              J.targetTrackId,
              Re(J.currentStartFrame, A)
            );
          } else J.kind === "trim-in" && S ? J.deltaFrames !== 0 && S(
            J.clipId,
            "in",
            Re(J.deltaFrames, A)
          ) : J.kind === "trim-out" && S && J.deltaFrames !== 0 && S(
            J.clipId,
            "out",
            Re(J.deltaFrames, A)
          );
      },
      onCommitError: (J) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", J), ye(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    K.current = Fe;
  }, pt = (r, N) => {
    const j = N.timelineStart.value, R = Math.max(1, qe(N, A)), z = j + R, C = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ee;
    if (C && C.width > 0) {
      const Ye = Math.min(
        1,
        Math.max(0, (r.clientX - C.left) / C.width)
      );
      ee = Math.round(Ye * re);
    } else
      ee = Math.round(j + R / 2);
    const ke = Ve(ee, {
      excludeClipId: N.id,
      laneWidthPx: C?.width
    }), De = Ft(A);
    return R >= De * 2 ? Math.min(z - De, Math.max(j + De, ke.frame)) : Math.min(z - 1, Math.max(j + 1, ke.frame));
  }, ht = (r, N, j) => {
    if (te === "blade") {
      if (r.stopPropagation(), Ie(N)) return;
      const R = j.timelineStart.value, z = Math.max(1, qe(j, A)), oe = R + z, C = Ft(A), ee = Q && Q.clipId === j.id ? Q.frame : pt(r, j);
      if (z < C * 2 || ee - R < C || oe - ee < C) {
        ye(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${C} 帧` : `Cannot split: both resulting segments must be at least ${C} frames`
        ), de(null);
        return;
      }
      Z ? Z(j.id, ee) : ($(Re(ee, A)), U(j.id)), de(null);
      return;
    }
    y(j.id);
  }, bt = (r, N, j) => {
    if (!P) return;
    const R = r.kind === "audio" ? "audio" : "video", z = N ? s.find((C) => C.id === N) : (() => {
      const C = s.filter((ke) => ke.kind === R);
      return C.find((ke) => !ke.locked) ?? C[0];
    })();
    if (!z) return;
    if (z.kind !== R) {
      ye(
        t === "zh-CN" ? `「${r.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${zt(z.kind)}」轨道` : `Incompatible track kind for ${r.label}`
      );
      return;
    }
    if (Ie(z)) return;
    P(z.id, {
      mediaAssetId: r.mediaAssetId,
      label: r.label,
      kind: r.kind,
      atFrame: j ?? n.value,
      durationFrames: Math.min(r.durationFrames, Math.round(A * 4)),
      mode: "insert"
    });
    const oe = p.get(z.id);
    ye(
      t === "zh-CN" ? `已将素材插入到 ${oe?.shortLabel ?? z.name}` : `Inserted media onto ${oe?.shortLabel ?? z.name}`
    );
  }, kt = (r, N) => {
    r.preventDefault();
    const j = r.dataTransfer?.getData("application/x-ovs-media");
    if (j)
      try {
        const R = JSON.parse(j), z = r.currentTarget.getBoundingClientRect(), oe = z.width > 0 ? Math.min(1, Math.max(0, (r.clientX - z.left) / z.width)) : 0, C = Math.round(oe * re);
        bt(R, N.id, C);
      } catch {
      }
  }, Xe = c.useCallback(() => {
    const r = w.current;
    if (!r || !l) {
      w.current = null, pe(null);
      return;
    }
    const N = r.text.trim();
    if (!N) {
      w.current = null, pe(null);
      return;
    }
    const j = Math.max(0, Math.round(r.startFrame)), R = Math.max(j + 1, Math.round(r.endFrame));
    w.current = null, pe(null), l(r.trackId, r.clipId, {
      id: r.cueId,
      range: Mt(
        Re(j, A),
        Re(R - j, A)
      ),
      text: N
    });
  }, [l, A]), Ze = c.useCallback(() => {
    w.current = null, pe(null);
  }, []), ot = (r) => {
    if (Ie(r) || !l) return;
    const N = r.clips[0];
    if (!N) return;
    const j = Math.max(0, n.value), R = Math.max(12, Math.round(A * 2)), z = `cue_custom_${Date.now().toString(36).slice(-5)}`, oe = {
      id: z,
      range: Mt(
        Re(j, A),
        Re(R, A)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    l(r.id, N.id, oe), L.current.open();
    const C = {
      trackId: r.id,
      clipId: N.id,
      cueId: z,
      text: oe.text,
      startFrame: j,
      endFrame: j + R
    };
    w.current = C, pe(C);
  }, i = u.filter(
    (r) => qt(r, Be)
  ), k = d.slice(-3).reverse(), ae = k.length > 0 ? k.map((r) => ({
    id: r.id,
    name: et[r.role].displayNameZh,
    color: et[r.role].colorHex,
    text: r.summaryZh
  })) : i.map((r) => ({
    id: r.botId,
    name: r.displayNameZh,
    color: r.colorHex,
    text: r.actionBubbleZh
  })), B = (r) => i.find((N) => N.targetAnchor === r) ?? null, Ae = (r) => {
    const N = Da(r.id, 36), j = N.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${j} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: N.map((R, z) => {
          const oe = Math.max(2, R * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: z * 4 + 0.5,
              y: (14 - oe) / 2,
              width: 2.5,
              height: oe,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            z
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${te === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": te,
      "data-snapping-enabled": ie ? "true" : "false",
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: t === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: ae.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: t === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : ae.map((r) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: r.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("strong", { children: r.name }),
                /* @__PURE__ */ e.jsx("span", { children: r.text })
              ] }, r.id)) }),
              he && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: he
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar", "data-testid": "timeline-toolbar", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-left", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-tool-segmented", role: "group", "aria-label": "剪辑工具", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${te === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": te === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    ne("select"), de(null);
                  },
                  children: t === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${te === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": te === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => ne("blade"),
                  children: t === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${ie ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": ie,
                title: "磁吸对齐开关 (N)",
                onClick: () => ce((r) => !r),
                children: t === "zh-CN" ? "N 磁吸" : "N Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-split-btn",
                disabled: Ue || !o,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: ze,
                children: t === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Ue || !o || !T,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: We,
                children: t === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Ue,
                onClick: it,
                children: t === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Ue,
                onClick: O,
                children: t === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !f || !h,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => h?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !b || !q,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => q?.(),
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${me ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": me,
                onClick: () => M((r) => !r),
                children: t === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "aio-timecode-readout",
                "data-testid": "timeline-timecode",
                children: ft(n)
              }
            ),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                className: "aio-sr-scrub-input",
                "data-testid": "timeline-scrub-range",
                "aria-label": "播放头帧位置",
                min: 0,
                max: re,
                step: 1,
                value: n.value,
                onChange: (r) => $(Re(Number(r.target.value), A))
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-zoom-group", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "range",
                  className: "aio-zoom-slider",
                  "data-testid": "timeline-zoom-slider",
                  "aria-label": "时间轴缩放",
                  min: 0.5,
                  max: 4,
                  step: 0.25,
                  value: Ce,
                  onChange: (r) => _e(Number(r.target.value))
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(Ce * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => _e(1),
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] })
          ] })
        ] }),
        me && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: ge.map((r) => {
            const N = st(r.label), j = (r.durationFrames / Math.max(1, A)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (R) => {
                  R.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(r)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: N }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    j,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${r.mediaAssetId}`,
                      onClick: () => bt(r),
                      children: t === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              r.mediaAssetId
            );
          }) })
        ] }),
        Ue && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: t === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: Ce > 1 ? `${Math.round(Ce * 100)}%` : "100%" },
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-ruler-row", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-ruler-corner", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-add-track-btn",
                      "data-testid": "timeline-add-video-track-btn",
                      title: "新增视频叠加轨 (V2)",
                      disabled: !_,
                      onClick: () => _?.(),
                      children: "+V"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-add-track-btn",
                      "data-testid": "timeline-add-audio-track-btn",
                      title: "新增辅助音频轨 (A2)",
                      disabled: !G,
                      onClick: () => G?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: be,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": re,
                    "aria-valuenow": n.value,
                    tabIndex: 0,
                    onPointerDown: yt,
                    children: [
                      Te.map((r) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${r.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${r.pct}%` },
                          children: r.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: r.label })
                        },
                        r.frame
                      )),
                      fe !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, fe / Math.max(1, re) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${tt}%` },
                          title: ft(n)
                        }
                      )
                    ]
                  }
                )
              ] }),
              s.map((r) => {
                const N = p.get(r.id), j = N?.anchor ?? `track:${r.id}`, R = N?.shortLabel ?? r.name, z = B(j), oe = Ne !== null && Ne.kind === "move" && Ne.targetTrackId === r.id && Ne.sourceTrackId !== r.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${r.locked ? "aio-track-locked" : ""} ${oe ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${r.id}`,
                    "data-track-id": r.id,
                    "data-track-kind": r.kind,
                    "data-track-locked": r.locked ? "true" : "false",
                    "data-ovs-target": j,
                    style: z ? {
                      boxShadow: `inset 0 0 0 1.5px ${z.colorHex}`,
                      background: `${z.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: R }),
                          z && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${j}`,
                              style: { background: z.colorHex },
                              children: z.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          r.kind === "subtitle" && l && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => ot(r),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${r.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${r.id}`,
                              "aria-pressed": r.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => V?.(r.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${r.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${r.id}`,
                              "aria-pressed": r.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => I(r.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${r.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${r.id}`,
                              "aria-pressed": r.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => v(r.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${r.id}`,
                          onDragOver: (C) => C.preventDefault(),
                          onDrop: (C) => kt(C, r),
                          onMouseLeave: () => {
                            Q?.trackId === r.id && de(null);
                          },
                          children: [
                            r.locked && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${r.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            W.filter((C) => C.isDownbeat).map((C) => {
                              const ee = Math.min(
                                100,
                                C.frame / Math.max(1, re) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ee}%` },
                                  "aria-hidden": "true"
                                },
                                `${r.id}-${C.id}`
                              );
                            }),
                            fe !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, fe / Math.max(1, re) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Q && Q.trackId === r.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Q.frame / Math.max(1, re) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${tt}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            r.kind === "subtitle" ? r.clips.flatMap(
                              (C) => C.subtitleCues.map((ee) => {
                                const ke = ee.range.startTime.value, De = Math.max(1, ee.range.duration.value), Ye = ke / Math.max(1, re) * 100, lt = Math.max(
                                  8,
                                  De / Math.max(1, re) * 100
                                ), He = Se !== null && Se.cueId === ee.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${He ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${ee.id}`,
                                    style: {
                                      left: `${Ye}%`,
                                      width: `${lt}%`,
                                      opacity: r.muted ? 0.45 : 1
                                    },
                                    onClick: () => y(C.id),
                                    onDoubleClick: (H) => {
                                      if (H.stopPropagation(), Ie(r)) return;
                                      L.current.open();
                                      const ue = {
                                        trackId: r.id,
                                        clipId: C.id,
                                        cueId: ee.id,
                                        text: ee.text,
                                        startFrame: ke,
                                        endFrame: ke + De
                                      };
                                      w.current = ue, pe(ue);
                                    },
                                    children: He ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (H) => H.stopPropagation(),
                                        onPointerDown: (H) => H.stopPropagation(),
                                        onBlur: (H) => {
                                          const ue = H.relatedTarget, se = !!(ue && H.currentTarget.contains(ue));
                                          L.current.handleBlur(
                                            se,
                                            Xe
                                          );
                                        },
                                        children: [
                                          /* @__PURE__ */ e.jsx(
                                            "input",
                                            {
                                              type: "text",
                                              className: "aio-subtitle-inline-input",
                                              "data-testid": "subtitle-inline-text-input",
                                              autoFocus: !0,
                                              value: Se.text,
                                              onChange: (H) => {
                                                const ue = H.target.value;
                                                pe((se) => {
                                                  const Fe = se ? { ...se, text: ue } : null;
                                                  return w.current = Fe, Fe;
                                                });
                                              },
                                              onKeyDown: (H) => {
                                                (H.key === "Enter" || H.key === "Escape") && (H.preventDefault(), L.current.handleKeyDown(
                                                  H.key,
                                                  Xe,
                                                  Ze
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ e.jsx(
                                            "input",
                                            {
                                              type: "number",
                                              className: "aio-subtitle-frame-input",
                                              "data-testid": "subtitle-inline-start-input",
                                              "aria-label": "入点帧",
                                              min: 0,
                                              value: Se.startFrame,
                                              onChange: (H) => {
                                                const ue = Number(H.target.value);
                                                pe((se) => {
                                                  const Fe = se ? { ...se, startFrame: ue } : null;
                                                  return w.current = Fe, Fe;
                                                });
                                              },
                                              onKeyDown: (H) => {
                                                (H.key === "Enter" || H.key === "Escape") && (H.preventDefault(), L.current.handleKeyDown(
                                                  H.key,
                                                  Xe,
                                                  Ze
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ e.jsx(
                                            "input",
                                            {
                                              type: "number",
                                              className: "aio-subtitle-frame-input",
                                              "data-testid": "subtitle-inline-end-input",
                                              "aria-label": "出点帧",
                                              min: 1,
                                              value: Se.endFrame,
                                              onChange: (H) => {
                                                const ue = Number(H.target.value);
                                                pe((se) => {
                                                  const Fe = se ? { ...se, endFrame: ue } : null;
                                                  return w.current = Fe, Fe;
                                                });
                                              },
                                              onKeyDown: (H) => {
                                                (H.key === "Enter" || H.key === "Escape") && (H.preventDefault(), L.current.handleKeyDown(
                                                  H.key,
                                                  Xe,
                                                  Ze
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ e.jsx(
                                            "button",
                                            {
                                              type: "button",
                                              className: "aio-sub-save-btn",
                                              "data-testid": "subtitle-inline-save-btn",
                                              onClick: () => {
                                                L.current.handleExplicitSave(
                                                  Xe
                                                );
                                              },
                                              children: "完成"
                                            }
                                          )
                                        ]
                                      }
                                    ) : /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-sub-cue-text",
                                        title: "双击行内编辑字幕内容与起止帧",
                                        children: ee.text
                                      }
                                    )
                                  },
                                  ee.id
                                );
                              })
                            ) : r.clips.map((C) => {
                              const ee = Ne?.clipId === C.id, ke = ee ? Ne.currentStartFrame : C.timelineStart.value, De = ee ? Ne.currentDurationFrames : Math.max(1, qe(C, A)), Ye = ke / Math.max(1, re) * 100, lt = Math.max(
                                4,
                                De / Math.max(1, re) * 100
                              ), He = C.id === o, H = `clip:${C.id}`, ue = B(H);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": He,
                                  "data-testid": `timeline-clip-${C.id}`,
                                  "data-clip-start-frame": ke,
                                  "data-clip-duration-frames": De,
                                  "data-ovs-target": H,
                                  className: `timeline-clip ${Za(r.kind)} ${He ? "clip-selected" : ""} ${ee ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${Ye}%`,
                                    width: `${lt}%`,
                                    opacity: r.muted ? 0.45 : 1,
                                    ...ue ? {
                                      borderColor: ue.colorHex,
                                      boxShadow: `0 0 0 1.5px ${ue.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (se) => rt(se, "move", r, C),
                                  onMouseMove: (se) => {
                                    if (te !== "blade" || r.locked) return;
                                    const Fe = pt(se, C);
                                    de({
                                      trackId: r.id,
                                      clipId: C.id,
                                      frame: Fe
                                    });
                                  },
                                  onClick: (se) => ht(se, r, C),
                                  onKeyDown: (se) => {
                                    (se.key === "Enter" || se.key === " ") && (se.preventDefault(), y(C.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${C.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (se) => rt(se, "trim-in", r, C)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: C.name }),
                                      ue && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${C.id}`,
                                          style: { background: ue.colorHex },
                                          children: ue.displayNameZh
                                        }
                                      )
                                    ] }),
                                    r.kind === "audio" && Ae(C),
                                    ee && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: qa(Ne.deltaFrames, A)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${C.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (se) => rt(se, "trim-out", r, C)
                                      }
                                    )
                                  ]
                                },
                                C.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  r.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}
const Wa = {
  pre_generation_cost_approval: {
    badgeZh: "Needs Me · 预算确认",
    badgeEn: "Needs Me · Cost Approval",
    toneClass: "needs-me-tone-cost"
  },
  budget_cap_exceeded: {
    badgeZh: "Needs Me · 预算熔断",
    badgeEn: "Needs Me · Budget Cap",
    toneClass: "needs-me-tone-cap"
  },
  destructive_edit_guard: {
    badgeZh: "Needs Me · 不可逆保护",
    badgeEn: "Needs Me · Destructive Guard",
    toneClass: "needs-me-tone-warn"
  },
  multi_bot_conflict_decision: {
    badgeZh: "Needs Me · 多 Bot 冲突仲裁",
    badgeEn: "Needs Me · Conflict Decision",
    toneClass: "needs-me-tone-conflict"
  }
};
function Xa(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Wt({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: n,
  autoApprovePolicy: o,
  conflictAuditLog: u,
  rolledBackAuditIds: d = [],
  activeCompareCandidateId: f,
  onSelectOption: b,
  onFreeformReply: g,
  onToggleSplitComparePatch: x,
  onToggleAutoApprovePolicy: y,
  onRollbackConflictAudit: $
}) {
  const [U, Z] = c.useState(""), [D, S] = c.useState({}), T = Wa[a.triggerKind], E = o ?? ra, O = [...a.options].sort((l, h) => l.recommended && !h.recommended ? -1 : !l.recommended && h.recommended ? 1 : 0), V = s ? Math.round(
    s.steps.reduce((l, h) => {
      const q = D[h.stepId], Y = q?.enabledByUser ?? h.enabledByUser, le = !!q?.downgradeToLocal;
      return !Y || le || h.routeTier !== "external_paid_hero" ? l : l + h.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, I = (l) => {
    l.preventDefault();
    const h = U.trim();
    h && (g(a, h), Z(""));
  }, v = n?.candidates[0] ?? null, _ = st(a.pausedNodeId), G = new Set(d), P = (u ?? []).filter(
    (l) => !G.has(l.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${T.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": T.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? T.badgeZh : T.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${_}` : `Paused: ${_}` })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: a.contextSummaryZh }),
        a.triggerKind === "pre_generation_cost_approval" && s && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-plan-table",
            "data-testid": "needs-me-cost-breakdown",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "needs-me-plan-totals", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "预计本次花费：",
                  /* @__PURE__ */ e.jsxs("strong", { children: [
                    "$",
                    (V ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((l) => {
                const h = D[l.stepId], q = h?.enabledByUser ?? l.enabledByUser, Y = !!h?.downgradeToLocal, le = Xa(l, Y);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${q ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${l.stepId}`,
                    "data-route-tier": Y ? "local_zero_cost" : l.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: q,
                            onChange: (te) => S((ne) => ({
                              ...ne,
                              [l.stepId]: {
                                ...ne[l.stepId],
                                enabledByUser: te.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: l.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${le.cls}`, children: le.label }),
                        l.routeTier === "external_paid_hero" && !Y && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${l.stepId}`,
                            onClick: () => S((te) => ({
                              ...te,
                              [l.stepId]: {
                                ...te[l.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  l.stepId
                );
              }) })
            ]
          }
        ),
        a.triggerKind === "budget_cap_exceeded" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-cap-banner",
            role: "alert",
            "data-testid": "needs-me-budget-cap-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "已触发预算保护熔断 · 自动切回“生成前先询问”" }),
              /* @__PURE__ */ e.jsx("span", { children: "已完成步骤已自动缓存保留，重试或继续绝不重复扣费。" })
            ]
          }
        ),
        a.triggerKind === "multi_bot_conflict_decision" && n && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              n.cascadingConflict && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                n.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              n.status === "all_fail_qc" && n.failingQcItemsZh && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ e.jsx("ul", { children: n.failingQcItemsZh.map((l) => /* @__PURE__ */ e.jsx("li", { children: l }, l)) })
              ] }),
              v && n.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    v.score.weightedTotal,
                    " 分"
                  ] }),
                  x && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${f === v.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => x(
                        v.candidateId,
                        v.patchPayload
                      ),
                      children: f === v.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: v.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: v.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: v.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: v.score.narrativeIntegrityScore
                  }
                ].map((l) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: l.label }),
                    /* @__PURE__ */ e.jsx("span", { children: l.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${l.val}%` }
                    }
                  ) })
                ] }, l.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map((l, h) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${l.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      h + 1,
                      " ",
                      l.origin === "hybrid_merged" ? "融合最优" : l.authorBotIds.map((q) => st(q)).join(" + "),
                      " · ",
                      l.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      l.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                l.candidateId
              )) }),
              y && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "needs-me-policy-row",
                  "data-testid": "conflict-auto-approve-policy-row",
                  children: /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        "data-testid": "conflict-auto-approve-toggle",
                        checked: E.mode === "authorized_bot_auto",
                        onChange: (l) => y(l.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      E.mode === "authorized_bot_auto" ? `开启 · >=${E.minOutcomeScore}分且领先+${E.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              P.length > 0 && $ && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: P.slice(-2).map((l, h) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  h + 1,
                  " · ",
                  l.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${l.auditId}`,
                    onClick: () => $(l.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, l.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: O.map((l) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${l.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${l.optionId}`,
            "data-action-type": l.actionType,
            onClick: () => b(a, l, D),
            children: l.labelZh
          },
          l.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: I, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: U,
              onChange: (l) => Z(l.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const Ya = [
  "把画面调暖一点",
  "副歌重拍再卡紧一点",
  "更新片尾中文品牌字幕",
  "提交到 GitHub"
], Ja = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Qa(t) {
  return et[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Lt(t) {
  const a = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(a) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(a) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(a) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(a) ? "project" : "file";
}
function ys({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: n,
  takeProposals: o,
  activeComparePatchId: u,
  activeCompareCandidateId: d = null,
  guardrailMessage: f,
  permissionMode: b = "ask_before_generating",
  budgetGuard: g = Kt,
  costLedger: x = [],
  activeExecutionPlan: y = null,
  pendingNeedsMeCards: $ = [],
  conflictSessions: U = [],
  autoApprovePolicy: Z,
  conflictAuditLog: D = [],
  rolledBackAuditIds: S = [],
  initialCostLedgerOpen: T = !1,
  roomMode: E = "local_builtin_studio",
  orcaConnected: O = !1,
  discoveredBots: V,
  defaultResponderBotId: I = "director-bot",
  roomMessages: v = [],
  harnessManifest: _,
  continueInOrcaNote: G = null,
  queuedFollowUps: P = [],
  onSetDefaultResponderBotId: l,
  onOpenManageBotsDrawer: h,
  onOpenImportOrcaGroupWizard: q,
  onOpenCreateTeamTemplateWizard: Y,
  onContinueInOrca: le,
  onSendRoomMessage: te,
  onInterruptTurn: ne,
  onQueueFollowUp: ie,
  onRunFourBotDemo: ce,
  onSendInstruction: Ce,
  onAcceptPatch: _e,
  onRetryPatch: me,
  onRejectPatch: M,
  onToggleComparePatch: Q,
  onPromoteTakeProposal: de,
  onChangePermissionMode: fe,
  onUpdateBudgetCap: we,
  onTriggerDemoCostApproval: Ne,
  onTriggerDemoConflict: je,
  onTriggerDemoBudgetCap: Se,
  onSelectNeedsMeOption: pe,
  onFreeformNeedsMeReply: he,
  onToggleSplitCompareCandidate: Pe,
  onToggleAutoApprovePolicy: Ke,
  onRollbackConflictAudit: Ee,
  shotRoutingPreview: be = null,
  onOpenModelSettings: $e,
  onTriggerShotRoutingPreview: xe
}) {
  const [m, w] = c.useState(""), [L, K] = c.useState(T), [ve, Be] = c.useState([]), [ye, A] = c.useState(!1), [re, nt] = c.useState(""), [Ue, p] = c.useState(!1), [W, X] = c.useState(!1), [ge, Te] = c.useState(!1), [tt, ut] = c.useState({}), mt = Ht(x), Ve = V && V.length > 0 ? V : oa(I), Me = E === "orca_linked_group" ? Ve.filter(
    (i) => i.origin === "orca_real_bot" && (i.linkState === "linked_ready" || i.linkState === "needs_mcp_setup")
  ) : Ve.filter((i) => i.origin === "builtin_local_perspective"), Ie = Me.filter(
    (i) => i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused
  ).length, ze = Ie > 0 ? "orca_linked_group" : "local_builtin_studio", We = Me.find((i) => i.botId === I) ?? Me[0] ?? null, it = _ ?? la({
    roomMode: ze,
    orcaConnected: O,
    linkedBotCount: Ie
  }), at = [...v].reverse().find(
    (i) => i.turnTrace && (i.turnTrace.state === "working" || i.turnTrace.state === "thinking" || i.turnTrace.state === "queued")
  ), yt = (i) => {
    w(i), i.startsWith("/") ? (p(!0), Te(!1), X(!1)) : p(!1), /(?:^|\s)@[^\s"]*$/.test(i) ? (Te(!0), X(!1)) : Te(!1);
  }, rt = (i) => {
    const k = i.trim().replace(/^["']|["']$/g, "");
    if (!k) return;
    const ae = k.split(/[/\\]/).pop() ?? k, B = {
      attachmentId: `att_${Date.now()}_${ve.length + 1}`,
      kind: Lt(ae),
      filePath: k,
      displayName: ae
    };
    Be(
      (Ae) => Ae.some((r) => r.filePath === k) ? Ae : [...Ae, B]
    ), nt(""), A(!1);
  }, pt = (i) => {
    i.preventDefault();
    const k = Array.from(i.dataTransfer?.files ?? []);
    if (k.length === 0) return;
    const ae = k.map((B, Ae) => ({
      attachmentId: `att_drop_${Date.now()}_${Ae}`,
      kind: Lt(B.name),
      filePath: B.path || `/dropped/${B.name}`,
      displayName: B.name,
      ...B.type ? { mimeType: B.type } : {},
      ...Number.isFinite(B.size) ? { sizeBytes: B.size } : {}
    }));
    Be((B) => [...B, ...ae]);
  }, ht = (i = !1) => {
    const k = m.trim();
    if (!(!k && ve.length === 0)) {
      if (i && ie) {
        ie(k), w("");
        return;
      }
      te ? te({
        content: k,
        ...ve.length > 0 ? { attachments: ve } : {}
      }) : Ce(k), w(""), Be([]), p(!1), Te(!1), X(!1);
    }
  }, bt = (i) => {
    i.preventDefault(), ht(!1);
  }, kt = (i) => {
    const k = i.displayName.replace(/\s+/g, ""), ae = m.replace(
      /(?:^|\s)@[^\s"]*$/,
      (B) => B.startsWith(" ") ? ` @${k} ` : `@${k} `
    );
    w(ae === m ? `${m}@${k} ` : ae), Te(!1);
  }, Xe = (i) => {
    ut((k) => ({
      ...k,
      [i]: !k[i]
    }));
  }, Ze = We ? We.displayName : "分镜导演", ot = it.mcpServers[0];
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: "aio-left-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ze,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
          /* @__PURE__ */ e.jsx("h2", { children: t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-head-badges", children: [
            $.length > 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "aio-needs-me-pill",
                "data-testid": "needs-me-counter-pill",
                children: [
                  "Needs Me ",
                  $.length
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: `ovs-room-honest-pill ${ze === "orca_linked_group" ? "ovs-room-pill-live" : "ovs-room-pill-offline"}`,
                "data-testid": "room-honest-status-badge",
                "data-room-mode": ze,
                children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${ze === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { children: ze === "orca_linked_group" ? `${Ie} 位真实 Bot 在线` : "内置本地视角（0-MCP 离线模式）" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-top-actions", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-chip-btn aio-chip-accent",
              "data-testid": "open-import-orca-group-btn",
              onClick: q,
              children: "引入已有 Orca Group"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-chip-btn aio-chip-accent",
              "data-testid": "open-create-team-template-btn",
              onClick: Y,
              children: "从模板创建团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-chip-btn",
              "data-testid": "open-manage-studio-bots-btn",
              onClick: h,
              children: "管理可联动 Bots"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-chip-btn",
              "data-testid": "continue-in-orca-btn",
              onClick: le,
              children: "在 Orca 中续接"
            }
          ),
          ot && /* @__PURE__ */ e.jsx(
            "span",
            {
              className: `ovs-mcp-status-pill ${ot.status === "ready" ? "ovs-mcp-ready" : "ovs-mcp-offline"}`,
              "data-testid": "harness-mcp-status-pill",
              children: ot.status === "ready" ? "视频工具已就绪" : "本地引擎离线可用"
            }
          )
        ] }),
        G && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner",
            role: "status",
            "data-testid": "continue-in-orca-feedback",
            children: G
          }
        ),
        /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "ovs-member-bar",
            "data-testid": "room-member-bar",
            role: "list",
            "aria-label": "协作成员列表",
            children: Me.map((i) => {
              const k = i.botId === We?.botId, ae = i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused, B = ae ? "dot-ok" : i.paused ? "dot-warn" : "dot-muted";
              return /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: `ovs-member-chip ${k ? "ovs-member-chip-lead" : ""}`,
                  role: "listitem",
                  "data-testid": `room-member-${i.botId}`,
                  "data-origin": i.origin,
                  "data-link-state": i.linkState,
                  "data-default-lead": String(k),
                  "data-online-dot": ae ? "green" : "muted",
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `aio-status-dot ${B}`,
                        "data-testid": `member-dot-${i.botId}`,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: i.displayName }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `ovs-crown-btn ${k ? "ovs-crown-active" : ""}`,
                        "data-testid": `set-default-lead-${i.botId}`,
                        title: k ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${i.displayName}）`,
                        "aria-label": `设 ${i.displayName} 为默认负责人`,
                        "aria-pressed": k,
                        onClick: () => l?.(i.botId),
                        children: k ? "★ 默认" : "☆"
                      }
                    )
                  ]
                },
                i.botId
              );
            })
          }
        ),
        v.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "ovs-room-message-stream",
            "data-testid": "collab-room-messages",
            children: v.slice(-4).map((i) => {
              const k = i.turnTrace, ae = !!tt[i.messageId];
              return /* @__PURE__ */ e.jsxs(
                "article",
                {
                  className: `ovs-room-bubble ${i.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                  "data-testid": `room-msg-${i.messageId}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: i.senderName }),
                      k && /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-turn-state-pill ovs-turn-state-${k.state}`,
                          "data-testid": `turn-state-pill-${i.messageId}`,
                          children: Ja[k.state]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: i.content }),
                    i.attachments && i.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: i.attachments.map((B) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                      "📎 ",
                      B.displayName
                    ] }, B.attachmentId)) }),
                    k?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-thinking-summary",
                        "data-testid": `turn-thinking-${i.messageId}`,
                        children: [
                          "💭 ",
                          k.thinkingSummary
                        ]
                      }
                    ),
                    k && k.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                      /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-tool-calls-toggle",
                          "data-testid": `turn-tool-calls-toggle-${i.messageId}`,
                          "aria-expanded": ae,
                          onClick: () => Xe(i.messageId),
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              "工具调用记录 (",
                              k.toolCalls.length,
                              ")"
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { children: ae ? "收起 ▲" : "展开 ▼" })
                          ]
                        }
                      ),
                      ae && /* @__PURE__ */ e.jsx(
                        "ul",
                        {
                          className: "ovs-tool-calls-list",
                          "data-testid": `turn-tool-calls-drawer-${i.messageId}`,
                          children: k.toolCalls.map((B) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                              /* @__PURE__ */ e.jsx("code", { children: B.toolName }),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                Math.round(B.durationMs),
                                "ms"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                              "参数：",
                              B.argsPreview
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                              "结果：",
                              B.outputSummary
                            ] })
                          ] }, B.callId))
                        }
                      )
                    ] }),
                    k?.artifactLinks && k.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "ovs-artifact-links-row",
                        "data-testid": `turn-artifacts-${i.messageId}`,
                        children: k.artifactLinks.map((B) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                          B.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                          B.labelZh
                        ] }, B.artifactId))
                      }
                    ),
                    k && (k.state === "working" || k.state === "thinking" || k.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `turn-stop-btn-${i.messageId}`,
                        onClick: () => ne?.(i.messageId),
                        children: "中断本次执行"
                      }
                    ) })
                  ]
                },
                i.messageId
              );
            })
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "aio-chat-box",
            "data-testid": "bot-chat-form",
            onSubmit: bt,
            onDragOver: (i) => i.preventDefault(),
            onDrop: pt,
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "ovs-composer-head", children: /* @__PURE__ */ e.jsx("label", { className: "aio-chat-label", htmlFor: "ovs-bot-chat-input", children: t === "zh-CN" ? `群聊派单（默认负责人：★ ${Ze}）` : `Group Composer (Lead: ${Ze})` }) }),
              /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-perm-toggle",
                  role: "group",
                  "aria-label": "执行权限模式",
                  "data-testid": "execution-permission-toggle",
                  "data-permission-mode": b,
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `aio-perm-btn ${b === "ask_before_generating" ? "aio-perm-btn-active" : ""}`,
                        "data-testid": "permission-mode-ask",
                        "aria-pressed": b === "ask_before_generating",
                        onClick: () => fe?.("ask_before_generating"),
                        children: "✋ 生成前先询问（默认）"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `aio-perm-btn ${b === "generate_without_asking" ? "aio-perm-btn-auto" : ""}`,
                        "data-testid": "permission-mode-auto",
                        "aria-pressed": b === "generate_without_asking",
                        onClick: () => fe?.("generate_without_asking"),
                        children: ">> 全自动连续执行"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-cost-guard-bar", "data-testid": "cost-guard-summary", children: [
                /* @__PURE__ */ e.jsxs("span", { className: "aio-cost-guard-text", children: [
                  "本次上限 $",
                  g.runCostCapUsd.toFixed(2),
                  " · 工程已花 $",
                  mt.toFixed(2),
                  " / $",
                  g.projectCostCapUsd.toFixed(2)
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-ledger-toggle-btn ${L ? "aio-btn-active" : ""}`,
                    "data-testid": "cost-ledger-toggle",
                    "aria-expanded": L,
                    onClick: () => K((i) => !i),
                    children: "费用账本"
                  }
                )
              ] }),
              L && /* @__PURE__ */ e.jsxs("div", { className: "aio-cost-ledger-panel", "data-testid": "cost-ledger-panel", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                  /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "重试上限 ",
                    g.maxRetriesPerStep,
                    " 次 · 超限自动熔断"
                  ] })
                ] }),
                we && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                  [
                    { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                    { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                    { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                  ].map((i) => /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `aio-chip-btn ${g.runCostCapUsd === i.run ? "aio-btn-active" : ""}`,
                      onClick: () => we(i.run, i.proj),
                      children: i.label
                    },
                    i.label
                  )),
                  $e && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-chip-btn aio-chip-accent",
                      "data-testid": "ledger-open-model-settings-btn",
                      onClick: $e,
                      children: "模型与密钥设置"
                    }
                  )
                ] }),
                x.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: x.slice(-6).map((i) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                    st(i.stepId),
                    " ·",
                    " ",
                    st(i.providerId)
                  ] }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                    "$",
                    (i.actualCostUsd ?? i.estimatedCostUsd).toFixed(2)
                  ] })
                ] }, i.entryId)) })
              ] }),
              ve.length > 0 && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-attachment-chip-row",
                  "data-testid": "room-attachments-bar",
                  children: ve.map((i) => /* @__PURE__ */ e.jsxs(
                    "span",
                    {
                      className: "ovs-attachment-chip",
                      "data-testid": `room-attachment-chip-${i.attachmentId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          i.kind === "image" ? "🖼️" : i.kind === "video" ? "🎞️" : i.kind === "audio" ? "🎵" : "📄",
                          " ",
                          i.displayName
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "ovs-chip-remove-btn",
                            "aria-label": `移除附件 ${i.displayName}`,
                            onClick: () => Be(
                              (k) => k.filter((ae) => ae.attachmentId !== i.attachmentId)
                            ),
                            children: "×"
                          }
                        )
                      ]
                    },
                    i.attachmentId
                  ))
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-harness-toolbar", "data-testid": "harness-composer-toolbar", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn",
                    "data-testid": "harness-attach-file-btn",
                    onClick: () => {
                      A((i) => !i), p(!1), X(!1), Te(!1);
                    },
                    children: "📎 附件"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn",
                    "data-testid": "harness-mention-btn",
                    onClick: () => {
                      Te((i) => !i), p(!1), X(!1), A(!1);
                    },
                    children: "@ 点名"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn",
                    "data-testid": "harness-slash-btn",
                    onClick: () => {
                      p((i) => !i), Te(!1), X(!1), A(!1);
                    },
                    children: "/ 指令"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn",
                    "data-testid": "harness-skills-btn",
                    onClick: () => {
                      X((i) => !i), p(!1), Te(!1), A(!1);
                    },
                    children: "✦ 技能"
                  }
                )
              ] }),
              ye && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-harness-inline-popover",
                  "data-testid": "harness-attach-popover",
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "text",
                        className: "aio-chat-input",
                        "data-testid": "harness-attach-path-input",
                        placeholder: "粘贴素材绝对路径（如 /Users/demo/hero.mp4）或直接拖入文件",
                        value: re,
                        onChange: (i) => nt(i.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => rt(re),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              ge && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: Me.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${i.botId}`,
                      onClick: () => kt(i),
                      children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          "@",
                          i.displayName
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { children: i.specialtySummary })
                      ]
                    },
                    i.botId
                  ))
                }
              ),
              Ue && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: it.slashCommands.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${i.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${i.command.slice(1)}`,
                      disabled: !i.available,
                      onClick: () => {
                        w(`${i.command} `), p(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: i.command }),
                          /* @__PURE__ */ e.jsx("span", { children: i.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: i.available ? i.descriptionZh : i.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    i.command
                  ))
                }
              ),
              W && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: it.installedSkills.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${i.skillId}`,
                      onClick: () => {
                        w(i.triggerPromptZh), X(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("strong", { children: i.labelZh }),
                        /* @__PURE__ */ e.jsx("span", { children: i.descriptionZh })
                      ]
                    },
                    i.skillId
                  ))
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-chat-input-row", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    id: "ovs-bot-chat-input",
                    type: "text",
                    className: "aio-chat-input",
                    "data-testid": "bot-chat-input",
                    placeholder: t === "zh-CN" ? `直接发送将由 ${Ze} 接单汇总（@ 点名，/ 指令）` : `Message routes to ${Ze} (@ mention, / command)`,
                    value: m,
                    onChange: (i) => yt(i.target.value)
                  }
                ),
                at ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "harness-interrupt-btn",
                      onClick: () => ne?.(at.messageId),
                      children: "中断"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "harness-queue-followup-btn",
                      onClick: () => ht(!0),
                      children: "队列追问"
                    }
                  )
                ] }) : /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "submit",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "bot-chat-send-btn",
                    children: t === "zh-CN" ? "派发" : "Send"
                  }
                )
              ] }),
              P.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-queued-followups",
                  "data-testid": "harness-queued-followups",
                  children: [
                    "排队追问（",
                    P.length,
                    "）：",
                    P[0]
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-quick-chips", children: [
                Ya.map((i) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn",
                    onClick: () => Ce(i),
                    children: i
                  },
                  i
                )),
                Ne && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-cost-approval",
                    onClick: Ne,
                    children: "精修预算评估"
                  }
                ),
                je && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-conflict",
                    onClick: je,
                    children: "多 Bot 冲突仲裁"
                  }
                ),
                Se && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-budget-cap",
                    onClick: Se,
                    children: "预算熔断演练"
                  }
                ),
                xe && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-shot-routing",
                    onClick: xe,
                    children: "镜头选模演练"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-starter-stack", children: [
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: "aio-hero-starter-card",
              "data-testid": "starter-card-4bot-demo",
              disabled: a,
              onClick: () => ce("brand-15s-flagship"),
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "aio-starter-eyebrow", children: t === "zh-CN" ? "一键零配置体验" : "1-Click Offline Demo" }),
                /* @__PURE__ */ e.jsx("strong", { className: "aio-starter-title", children: a ? "4 位 Bot 正在协同生成中…" : "《体验 4 Bot 协同生成 15s 品牌大片》" }),
                /* @__PURE__ */ e.jsx("span", { className: "aio-starter-desc", children: t === "zh-CN" ? "分镜 · 调色 · 节拍卡点 · 字幕同步上线，实时观看 4 色指针协作" : "Watch 4 colored Bot cursors edit shots, grade, beats & captions live" })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-template-row", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-mini-template-card",
                "data-testid": "starter-card-tech-unboxing",
                disabled: a,
                onClick: () => ce("tech-unboxing-15s"),
                children: /* @__PURE__ */ e.jsx("span", { children: "《科技新品开箱快剪 15s》" })
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-mini-template-card",
                "data-testid": "starter-card-mood-color",
                disabled: a,
                onClick: () => ce("mood-color-demo"),
                children: /* @__PURE__ */ e.jsx("span", { children: "《情绪氛围短片调色演示》" })
              }
            )
          ] }),
          s && /* @__PURE__ */ e.jsx(
            "div",
            {
              className: "aio-hub-banner",
              role: "status",
              "data-testid": "bots-hub-status",
              children: s
            }
          )
        ] }),
        be && be.length > 0 && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-shot-routing-card",
            "data-testid": "shot-routing-preview-card",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                  "合计预估 $",
                  be.reduce((i, k) => i + k.estimatedCostUsd, 0).toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: be.map((i, k) => {
                const ae = i.chosenChannel === "local_motion_graphic_ae";
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-shot-routing-row",
                    "data-testid": `shot-routing-row-${k + 1}`,
                    "data-channel": i.chosenChannel,
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                        "第 ",
                        k + 1,
                        " 镜 ·",
                        " ",
                        i.shotSemanticClass === "title_typography" ? "标题字卡" : i.shotSemanticClass === "infographic_motion" ? "数据动效" : i.shotSemanticClass === "brand_endcard" ? "品牌落版" : i.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                      ] }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: ae ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                          children: ae ? "本地动效 / AE · $0.00" : `${i.selectedModelIds.map((B) => st(B)).join(" + ")} · $${i.estimatedCostUsd.toFixed(2)}`
                        }
                      )
                    ]
                  },
                  i.shotId
                );
              }) })
            ]
          }
        ),
        f && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": "bot-guardrail-alert",
            children: f
          }
        ),
        $.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: $.map((i) => {
          const k = i.conflictId ? U.find((B) => B.conflictId === i.conflictId) ?? null : null, ae = (i.planId && y?.planId === i.planId, y);
          return /* @__PURE__ */ e.jsx(
            Wt,
            {
              locale: t,
              card: i,
              activePlan: ae,
              conflictSession: k,
              autoApprovePolicy: Z,
              conflictAuditLog: D,
              rolledBackAuditIds: S,
              activeCompareCandidateId: d,
              onSelectOption: (B, Ae, r) => pe?.(B, Ae, r),
              onFreeformReply: (B, Ae) => he?.(B, Ae),
              onToggleSplitComparePatch: Pe,
              onToggleAutoApprovePolicy: Ke,
              onRollbackConflictAudit: Ee
            },
            i.decisionId
          );
        }) }),
        (() => {
          const i = new Set(S), k = [...D].reverse().find((ae) => !i.has(ae.auditId));
          return !k || !Ee ? null : /* @__PURE__ */ e.jsxs("div", { className: "aio-audit-rollback-bar", "data-testid": "conflict-audit-rollback-bar", children: [
            /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
              "最近仲裁：",
              k.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
              " ",
              "(",
              k.scoreDeltaSummary,
              ")"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "conflict-audit-rollback-btn",
                onClick: () => Ee(k.auditId),
                children: "一键撤销"
              }
            )
          ] });
        })(),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
            /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "提案收件箱" : "Proposal Inbox" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: n.length + o.length })
          ] }),
          n.length === 0 && o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: t === "zh-CN" ? "暂无待确认提案。点击上方 4 Bot 大片卡片或输入一句话指令开始创作。" : "No pending proposals yet. Run a starter card or send a Bot prompt." }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
            n.map((i) => {
              const k = Qa(i.authorBotId), ae = u === i.patchId;
              return /* @__PURE__ */ e.jsxs(
                "article",
                {
                  className: "aio-proposal-card",
                  "data-testid": `proposal-card-${i.patchId}`,
                  style: { borderLeftColor: k.colorHex },
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "aio-bot-tag",
                          style: {
                            background: `${k.colorHex}26`,
                            color: k.colorHex,
                            borderColor: `${k.colorHex}66`
                          },
                          children: k.displayNameZh
                        }
                      ),
                      /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                    ] }),
                    /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: i.summaryZh ?? "Bot 参数调整提案" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `proposal-accept-${i.patchId}`,
                          onClick: () => _e(i.patchId),
                          children: "采纳"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `btn btn-secondary btn-compact ${ae ? "aio-btn-active" : ""}`,
                          "data-testid": `proposal-compare-${i.patchId}`,
                          onClick: () => Q(i.patchId),
                          children: ae ? "退出对比" : "分屏对比"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `proposal-retry-${i.patchId}`,
                          onClick: () => me(i.patchId),
                          children: "重来"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `proposal-reject-${i.patchId}`,
                          onClick: () => M(i.patchId),
                          children: "忽略"
                        }
                      )
                    ] })
                  ]
                },
                i.patchId
              );
            }),
            o.slice(0, 3).map((i) => /* @__PURE__ */ e.jsxs(
              "article",
              {
                className: "aio-proposal-card",
                "data-testid": `take-proposal-card-${i.takeId}`,
                style: { borderLeftColor: et["director-bot"].colorHex },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "aio-bot-tag",
                        style: {
                          background: "rgba(79, 70, 229, 0.16)",
                          color: "#a5b4fc",
                          borderColor: "rgba(79, 70, 229, 0.45)"
                        },
                        children: et["director-bot"].displayNameZh
                      }
                    ),
                    /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                  ] }),
                  /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: i.label }),
                  /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `take-proposal-accept-${i.takeId}`,
                      onClick: () => de(i.clipId, i.takeId),
                      children: "采纳替换"
                    }
                  ) })
                ]
              },
              i.id
            ))
          ] })
        ] })
      ]
    }
  );
}
const vt = 480, gt = 270;
function It(t, a) {
  const s = Nt(t.rate), n = Nt(a);
  return s.num === n.num && s.den === n.den ? t.value : Vt(t, a, "nearest").value;
}
function es(t, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, o = Math.max(0, It(a, n)), u = t.filter((g) => g.kind === "subtitle");
  if (u.length === 0) return [];
  const d = u.some((g) => g.solo), f = u.filter(
    (g) => !g.muted && (!d || g.solo)
  ), b = [];
  for (const g of f)
    for (const x of g.clips)
      if (x.enabled)
        for (const y of x.subtitleCues) {
          if (!y.text || y.text.trim().length === 0) continue;
          const $ = Math.max(0, It(y.range.startTime, n)), U = Math.max(1, It(y.range.duration, n)), Z = $ + U;
          $ <= o && o < Z && b.push(y);
        }
  return b;
}
function ks({
  locale: t,
  project: a,
  activeClip: s,
  activeGraph: n,
  luts: o,
  playhead: u,
  isPlaying: d,
  canUndo: f,
  canRedo: b,
  cursorsHidden: g,
  splitCompareOpen: x,
  splitPositionPct: y,
  comparePatch: $,
  onTogglePlay: U,
  onUndo: Z,
  onRedo: D,
  onToggleCursorsHidden: S,
  onToggleSplitCompare: T,
  onChangeSplitPosition: E
}) {
  const [O, V] = c.useState("16:9"), [I, v] = c.useState(!1), _ = c.useRef(null), G = c.useRef(null), P = c.useRef(null), l = c.useRef(null), h = c.useRef(null), [q, Y] = c.useState(!1), le = c.useMemo(() => jt(o), [o]), te = c.useMemo(
    () => es(
      a.tracks,
      u,
      a.settings.fps
    ),
    [a.tracks, u, a.settings.fps]
  ), ne = c.useMemo(() => {
    if (!x || !n)
      return null;
    const M = $ ?? {
      patchId: "preview_split_synthetic",
      authorBotId: "visual-grade-bot",
      mode: "human_confirmed_apply",
      expectedRevision: a.revision,
      gradeParams: {
        exposure: 0.28,
        contrast: 1.2,
        saturation: 1.18,
        temperature: 0.34,
        lutStrength: 0.9
      },
      summaryZh: "Bot 电影暖调增强方案"
    };
    try {
      const Q = da(a, {
        ...M,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: Q.nodeGraphs.find((fe) => fe.id === n.id) ?? Q.nodeGraphs[0] ?? n,
        luts: jt(Q.luts),
        label: M.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: n,
        luts: le,
        label: M.summaryZh ?? "Bot 新方案"
      };
    }
  }, [x, n, $, a, le]);
  c.useEffect(() => {
    let M = !1;
    const Q = Dt(), de = Dt();
    return l.current = Q, h.current = de, Promise.all([
      Q.initialize(G.current),
      de.initialize(P.current)
    ]).then(() => {
      M || Y(!0);
    }), () => {
      M = !0, Q.dispose(), de.dispose(), l.current = null, h.current = null;
    };
  }, []), c.useEffect(() => {
    !q || !n || !At(n)?.ok || (Ot({
      graph: n,
      luts: le,
      activeClip: s,
      playhead: u,
      width: vt,
      height: gt,
      renderer: l.current ?? void 0
    }), x && ne && P.current && (h.current?.attachFallbackCanvas(P.current), At(ne.graph)?.ok && Ot({
      graph: ne.graph,
      luts: ne.luts,
      activeClip: s,
      playhead: u,
      width: vt,
      height: gt,
      renderer: h.current ?? void 0
    })));
  }, [
    q,
    n,
    le,
    s,
    u,
    x,
    ne
  ]);
  const ie = (M) => {
    const Q = _.current;
    if (!Q) return;
    const de = Q.getBoundingClientRect();
    if (de.width <= 0) return;
    const fe = Math.round(
      Math.max(0, Math.min(100, (M - de.left) / de.width * 100))
    );
    E(fe);
  }, ce = (M) => {
    if (v(!0), typeof M.currentTarget.setPointerCapture == "function")
      try {
        M.currentTarget.setPointerCapture(M.pointerId);
      } catch {
      }
    ie(M.clientX);
  }, Ce = (M) => {
    I && ie(M.clientX);
  }, _e = (M) => {
    if (I && (v(!1), typeof M.currentTarget.releasePointerCapture == "function"))
      try {
        M.currentTarget.releasePointerCapture(M.pointerId);
      } catch {
      }
  }, me = Math.max(0, Math.min(100, y));
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "aio-preview-stage",
      "data-testid": "zone-preview-stage",
      "data-ovs-target": "zone:preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-head", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: s?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-head-right", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${x ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": x,
                onClick: T,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !g,
                onClick: S,
                children: g ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: _,
              className: `aio-viewport-frame aio-aspect-${O.replace(":", "-")}`,
              "data-testid": "preview-viewport-frame",
              children: [
                /* @__PURE__ */ e.jsx(
                  "canvas",
                  {
                    ref: G,
                    width: vt,
                    height: gt,
                    className: "aio-preview-canvas",
                    "data-testid": "compositor-preview-canvas",
                    "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                  }
                ),
                te.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "aio-preview-subtitle-overlay",
                    "data-testid": "preview-subtitle-overlay",
                    "aria-live": "polite",
                    children: te.map((M) => /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "aio-preview-subtitle-line",
                        "data-testid": `preview-subtitle-cue-${M.id}`,
                        children: M.text
                      },
                      M.id
                    ))
                  }
                ),
                x && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "aio-split-compare-overlay",
                    "data-testid": "split-compare-overlay",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-split-after-clip",
                          style: { clipPath: `inset(0 0 0 ${me}%)` },
                          children: /* @__PURE__ */ e.jsx(
                            "canvas",
                            {
                              ref: P,
                              width: vt,
                              height: gt,
                              className: "aio-preview-canvas aio-preview-canvas-after",
                              "data-testid": "split-compare-after-canvas"
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ e.jsx("span", { className: "aio-split-badge aio-split-badge-left", children: t === "zh-CN" ? "修改前" : "Before" }),
                      /* @__PURE__ */ e.jsx("span", { className: "aio-split-badge aio-split-badge-right", children: t === "zh-CN" ? "Bot 新方案" : "Bot Proposal" }),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-split-divider",
                          "data-testid": "split-compare-divider",
                          role: "separator",
                          "aria-orientation": "vertical",
                          "aria-label": t === "zh-CN" ? "拖动分屏对比线" : "Drag split compare divider",
                          "aria-valuemin": 0,
                          "aria-valuemax": 100,
                          "aria-valuenow": me,
                          tabIndex: 0,
                          style: { left: `${me}%` },
                          onPointerDown: ce,
                          onPointerMove: Ce,
                          onPointerUp: _e,
                          onPointerCancel: _e,
                          onKeyDown: (M) => {
                            M.key === "ArrowLeft" ? (M.preventDefault(), E(Math.max(0, me - 5))) : M.key === "ArrowRight" && (M.preventDefault(), E(Math.min(100, me + 5)));
                          },
                          children: /* @__PURE__ */ e.jsx("span", { className: "aio-split-handle", "aria-hidden": "true", children: "↔" })
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          x && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: me,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (M) => E(Number(M.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              me,
              "%）"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-transport-bar", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-transport-left", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-undo-btn",
                disabled: !f,
                title: "撤销 (Cmd+Z)",
                onClick: Z,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !b,
                title: "重做 (Cmd+Shift+Z)",
                onClick: D,
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-transport-center", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "preview-play-btn",
                onClick: U,
                children: d ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ft(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((M) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${O === M ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${M}`,
              onClick: () => V(M),
              children: M
            },
            M
          )) })
        ] })
      ]
    }
  );
}
function Cs({
  locale: t,
  open: a,
  project: s,
  activeClip: n,
  activeGraph: o,
  luts: u,
  onToggleOpen: d,
  onUpdateColorGrade: f,
  onUpdateLut3d: b,
  onUpdateAudioMix: g,
  onSnapCutsToBeats: x,
  onApplyMotionTemplate: y,
  onUpdateSubtitleCue: $
}) {
  const [U, Z] = c.useState(
    Pt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), D = o?.nodes.find((h) => h.kind === "color_grade"), S = o?.nodes.find((h) => h.kind === "lut_3d"), T = D && D.kind === "color_grade" ? D.params : ca, E = jt(u), O = s.audioMixSpec, V = O && O.targetLufs <= -15 ? -16 : -14, I = O?.ducking.enabled ?? !0, v = O?.ducking.attenuationDb ?? -8, _ = s.tracks.find((h) => h.kind === "subtitle"), G = _?.clips[0] ?? null, P = G?.subtitleCues[0] ?? null, l = (h) => {
    !o || !D || D.kind !== "color_grade" || f(o.id, D.id, {
      ...T,
      ...h
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${a ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": a,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: d,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: a ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: t === "zh-CN" ? "Pro 检查器（Bots 托管中）" : "Pro Inspector (Bots)" })
            ]
          }
        ),
        a && /* @__PURE__ */ e.jsxs(
          "div",
          {
            id: "ovs-pro-inspector-body",
            className: "aio-pro-body",
            "data-testid": "pro-inspector-body",
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: t === "zh-CN" ? "默认由 4 位 Bot 全权代管参数，你也可以随时在此手动微调。" : "Managed by Bots by default — adjust any parameter manually below." }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    T.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: T.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (h) => l({ exposure: Number(h.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    T.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: T.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (h) => l({ contrast: Number(h.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    T.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: T.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (h) => l({ saturation: Number(h.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    T.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: T.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (h) => l({ temperature: Number(h.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    T.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: T.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (h) => {
                        const q = Number(h.target.value);
                        l({ lift: [q, q, q] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    T.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: T.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (h) => {
                        const q = Number(h.target.value);
                        l({ gamma: [q, q, q] });
                      }
                    }
                  )
                ] }),
                S && S.kind === "lut_3d" && o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: S.params.lutId ?? "__none__",
                        onChange: (h) => b(
                          o.id,
                          S.id,
                          h.target.value === "__none__" ? null : h.target.value,
                          S.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          E.map((h) => /* @__PURE__ */ e.jsx("option", { value: h.id, children: h.title }, h.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(S.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: S.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (h) => b(
                          o.id,
                          S.id,
                          S.params.lutId,
                          Number(h.target.value)
                        )
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "音频响度与节拍" : "Audio & Beats" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${V === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => g(-14, I, v),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${V === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => g(-16, I, v),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: I,
                      onChange: (h) => g(
                        V,
                        h.target.checked,
                        v
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    v,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: x,
                    children: "重新对齐音频节拍点"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "动态模板与字幕" : "Motion & Subtitles" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "select",
                    {
                      className: "aio-text-input",
                      value: U,
                      onChange: (h) => Z(h.target.value),
                      children: Pt.map((h) => /* @__PURE__ */ e.jsx("option", { value: h.id, children: h.name }, h.id))
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      disabled: !n,
                      onClick: () => {
                        n && y(n.id, U);
                      },
                      children: "套用"
                    }
                  )
                ] }),
                _ && G && P && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      value: P.text,
                      onChange: (h) => $(_.id, G.id, {
                        ...P,
                        text: h.target.value
                      })
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
const ts = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function ws({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: n,
  orcaConnection: o,
  botPresence: u,
  boundProjectPath: d,
  probing: f,
  onClose: b,
  onRecheckHost: g,
  onOpenOrcaApp: x,
  onBindAndWatchProject: y,
  onCopyText: $
}) {
  const [U, Z] = c.useState(null), [D, S] = c.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const T = n?.status ?? "not_installed", E = n?.installPluginCommand ?? ua, O = d ?? o?.boundProjectPath ?? null, V = o?.liveSyncPhase ?? (O ? "watching" : "unbound"), I = async () => {
    const _ = await $(E);
    Z(
      _ ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${E}`
    );
  }, v = async () => {
    let _ = O;
    _ || (_ = await y());
    const G = _ ?? "/Users/creator/Projects/brand-promo.ovs.json", P = ma({
      projectFilePath: G,
      projectName: s,
      userIntentZh: D.trim() || "请四位 Bot 协同优化当前视频工程"
    }), l = await $(P);
    Z(
      l ? `已复制多 Bot 协作指令（已嵌入工程路径：${G}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": T,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: n?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: b,
              children: "×"
            }
          )
        ] }),
        T === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "安装 Orca 桌面端，解锁真实多 Bots 协同" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "当前未检测到本机 Orca 桌面端。",
            /* @__PURE__ */ e.jsx("strong", { children: "本地剪辑、调色、导出与 4 Bot 本地演示仍可 100% 离线使用" }),
            "，无需安装即可开始创作。"
          ] }),
          /* @__PURE__ */ e.jsxs("ol", { className: "aio-step-list", children: [
            /* @__PURE__ */ e.jsxs("li", { children: [
              "前往官方渠道安装并启动 Orca 桌面端（",
              /* @__PURE__ */ e.jsx("code", { children: "/Applications/Orca.app" }),
              "）"
            ] }),
            /* @__PURE__ */ e.jsxs("li", { children: [
              "安装视频工作台协同插件（保留 Orca 原生 ",
              /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
              " 权限确认）："
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: E }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void I(),
                children: "复制命令"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-popover-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "orca-recheck-btn",
              disabled: f,
              onClick: g,
              children: f ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        T === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-open-app-btn",
                onClick: x,
                children: "一键打开 Orca"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: f,
                onClick: g,
                children: f ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        T === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: E }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void I(),
                children: "复制安装命令"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-popover-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "orca-recheck-btn",
              disabled: f,
              onClick: g,
              children: f ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        T === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: ts[V] ?? V })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (_) => {
              const G = et[_], P = u.find((l) => l.role === _);
              return /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: G.colorHex },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: G.displayNameZh }),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: P ? P.status === "waiting_approval" ? "待采纳" : P.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, _);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: O ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: D,
                onChange: (_) => S(_.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  y().then((_) => {
                    _ && Z(`已绑定并开启 Live Sync：${_}`);
                  });
                },
                children: O ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void v(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        U && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: U })
      ]
    }
  );
}
const as = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Xt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function ss(t, a) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", n = `${a ?? ""} ${s}`.replace(/`/g, "").trim(), o = n.toUpperCase(), u = n.toLowerCase();
  if (o.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (o.includes("UNTRUSTED_REPO_PATH") || o.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (o.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (o.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (o.includes("AUTH_REQUIRED") || u.includes("not logged into any github hosts") || u.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (o.includes("REMOTE_CONFLICT") || u.includes("non-fast-forward") || u.includes("fetch first") || u.includes("updates were rejected") || u.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (o.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (o.includes("INVALID_BRANCH_NAME"))
    return u.includes("directly from") || u.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (o.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (o.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (o.includes("ETIMEDOUT") || o.includes("ECONNREFUSED") || u.includes("timed out") || u.includes("timeout") || u.includes("could not resolve host") || u.includes("failed to connect") || u.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (o.includes("GH_COMMAND_FAILED") || o.includes("GIT_COMMAND_FAILED"))
    return u.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const d = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !d || Xt.test(d) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : d;
}
function ct(t, a) {
  const s = a.repoSlug.trim(), n = a.commitMessage.trim(), o = a.branchName.trim();
  switch (t) {
    case "init_backup":
      return {
        ...n ? { commitMessage: n } : {},
        ...s ? { repoFullName: s } : {}
      };
    case "connect_repo":
      return {
        ...s ? { repoFullName: s } : {},
        ...n ? { commitMessage: n } : {}
      };
    case "commit_version":
      return {
        ...n ? { commitMessage: n } : {}
      };
    case "create_variant_branch":
      return {
        branchName: o || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: n || "剪辑方案评审 PR"
      };
  }
}
function Ss({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: n,
  busy: o,
  statusMessage: u,
  onClose: d,
  onBindProject: f,
  onRunAction: b
}) {
  const [g, x] = c.useState(s?.repoFullName ?? ""), [y, $] = c.useState("variant/warm-cut"), [U, Z] = c.useState("保存 15s 品牌大片剪辑版本"), D = c.useRef(s?.repoFullName);
  if (c.useEffect(() => {
    const I = s?.repoFullName;
    I && I !== D.current && (D.current = I, x((v) => v.trim().length === 0 ? I : v));
  }, [s?.repoFullName]), !t) return null;
  const S = s?.status ?? "not_connected", T = s?.pendingChangeSummary ?? [], E = {
    repoSlug: g,
    commitMessage: U,
    branchName: y
  }, O = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, V = u ? Xt.test(u) ? ss(u) : u.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": S,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: as[S] ?? S })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: d,
              children: "×"
            }
          )
        ] }),
        S === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: s?.authGuidanceText ? s.authGuidanceText.replace(/`/g, "") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                "请在终端运行 ",
                /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }),
                " ",
                "完成官方登录。工作台绝不采集、输入或保存任何明文 Token。"
              ] }) }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) })
            ]
          }
        ),
        !n && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-onboarding-card aio-github-guide",
            "data-testid": "github-two-step-guide",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第一步：保存独立工程目录" }),
                /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
                  "将工程保存到专属文件夹（默认位于",
                  " ",
                  /* @__PURE__ */ e.jsx("code", { children: "~/Documents/OrcaVideoStudio/项目名/" }),
                  "），自动配置",
                  " ",
                  /* @__PURE__ */ e.jsx("code", { children: ".gitignore" }),
                  " 排除大型媒体文件并开启实时同步。"
                ] }),
                f && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: o,
                    onClick: () => void f(),
                    children: "保存独立工程目录"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第二步：连接或创建 GitHub 仓库" }),
                /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
                  "保存完成后，填写下方 ",
                  /* @__PURE__ */ e.jsx("code", { children: "owner/repo" }),
                  " ",
                  "即可绑定已有仓库或自动创建私有仓库并推送版本。"
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          n && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: n,
                children: n
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: s?.repoFullName ?? "未关联" })
          ] }),
          O && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: O })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: s?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              T.length,
              " 项"
            ] })
          ] }),
          s?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: s.lastCommitSha.slice(0, 10) })
          ] }),
          s?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: s.openPrUrl })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "仓库标识（owner/repo，不存在将自动创建私有仓库）" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-repo-input",
                placeholder: "例如 IcestoneTech/brand-promo-project",
                value: g,
                onChange: (I) => x(I.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "提交说明" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                value: U,
                onChange: (I) => Z(I.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-branch-input",
                value: y,
                onChange: (I) => $(I.target.value)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-action-grid", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-init-backup",
              disabled: o,
              onClick: () => b(
                "init_backup",
                ct("init_backup", E)
              ),
              children: "初始化安全备份"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-connect-repo",
              disabled: o,
              onClick: () => b(
                "connect_repo",
                ct("connect_repo", E)
              ),
              children: "绑定/创建远程仓库"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "github-action-commit-version",
              disabled: o,
              onClick: () => b(
                "commit_version",
                ct("commit_version", E)
              ),
              children: "提交当前版本"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-create-branch",
              disabled: o,
              onClick: () => b(
                "create_variant_branch",
                ct("create_variant_branch", E)
              ),
              children: "新建剪辑变体分支"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-open-pr",
              disabled: o,
              onClick: () => b(
                "open_review_pr",
                ct("open_review_pr", E)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        V && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: V
          }
        )
      ]
    }
  );
}
function Is({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: n,
  boundProjectPath: o,
  diagnostics: u,
  statusNote: d,
  onClose: f,
  onOpenProjectFile: b,
  onSaveProjectFile: g,
  onOpenModelSettings: x
}) {
  return t ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: f,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          b && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: b,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          g && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: g,
              children: "保存工程"
            }
          ),
          x && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                f(), x();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: o ?? "未保存到磁盘" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修订版本" }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "Rev ",
              s
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: n ? "正常" : "需要修复" })
          ] }),
          u && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: u.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: u.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                u.platform,
                " / ",
                u.arch
              ] })
            ] })
          ] })
        ] }),
        d && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: d })
      ]
    }
  ) : null;
}
const ns = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function _s({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: n = t.exportManifests,
  outputDir: o = ".work/renders",
  provider: u,
  onClose: d,
  onPlanExport: f
}) {
  const [b, g] = c.useState(s), [x, y] = c.useState(!0), [$, U] = c.useState(!0), [Z, D] = c.useState(
    "relative"
  ), [S, T] = c.useState("h264_videotoolbox"), [E, O] = c.useState(!1), V = S === "prores_ks" && E, I = c.useMemo(
    () => Ta(t, b, {
      otio: { includeTakeCandidates: x },
      fcpxml: { includeSubtitles: $, mediaPathMode: Z },
      localRender: {
        videoCodec: S,
        container: S === "prores_ks" ? "mov" : "mp4",
        audioCodec: S === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${S === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: V ? "straight" : "none",
      outputDir: o,
      provider: u
    }),
    [
      t,
      b,
      x,
      $,
      Z,
      S,
      V,
      o,
      u
    ]
  );
  return a ? /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "export-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Export & Conform Interop Preview",
      "data-testid": "export-modal",
      style: {
        position: "fixed",
        inset: 0,
        background: "rgba(6, 9, 15, 0.72)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        zIndex: 50
      },
      children: /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "export-modal-card",
          style: {
            width: "min(860px, 100%)",
            maxHeight: "88vh",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            background: "var(--bg-panel, #141821)",
            border: "1px solid var(--border-subtle, #283044)",
            borderRadius: 12,
            padding: 18,
            color: "var(--text-primary, #eef2ff)",
            overflow: "hidden"
          },
          children: [
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsxs("h2", { style: { margin: 0, fontSize: 16 }, children: [
                      "Export & Conform — ",
                      t.name
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: [
                      t.settings.width,
                      "x",
                      t.settings.height,
                      " ·",
                      " ",
                      t.settings.fps,
                      " fps · Rev ",
                      t.revision,
                      " ·",
                      " ",
                      n.length,
                      " queued manifest(s)"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${I.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: I.validationValid ? "Validated" : "Validation Failed"
                      }
                    ),
                    d && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: d,
                        "aria-label": "Close export modal",
                        children: "Close"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsx(
              "div",
              {
                role: "tablist",
                "aria-label": "Export target format",
                style: { display: "flex", gap: 8, flexWrap: "wrap" },
                children: _a.map((v) => {
                  const _ = v.format === b;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": _,
                      className: `btn ${_ ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => g(v.format),
                      children: v.label
                    },
                    v.format
                  );
                })
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 14,
                  alignItems: "center",
                  padding: "8px 10px",
                  background: "var(--bg-elevated, #1b2130)",
                  borderRadius: 8,
                  fontSize: 12
                },
                children: [
                  b === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: x,
                        onChange: (v) => y(v.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  b === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: $,
                          onChange: (v) => U(v.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: Z,
                          onChange: (v) => D(
                            v.target.value === "absolute" ? "absolute" : "relative"
                          ),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "relative", children: "Relative (./media/...)" }),
                            /* @__PURE__ */ e.jsx("option", { value: "absolute", children: "Absolute (file:///...)" })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "Zero Take-Candidate Spine Leakage Guard Active" })
                  ] }),
                  b === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: S,
                          onChange: (v) => T(
                            v.target.value
                          ),
                          children: ns.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.value, children: v.label }, v.value))
                        }
                      )
                    ] }),
                    S === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: E,
                          onChange: (v) => O(v.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              I.metrics.map((v) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                v.label,
                ": ",
                v.value
              ] }, v.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                I.fileName
              ] })
            ] }),
            I.warnings.length > 0 && /* @__PURE__ */ e.jsx(
              "div",
              {
                role: "note",
                style: {
                  fontSize: 12,
                  padding: "6px 10px",
                  borderRadius: 6,
                  background: "rgba(251, 191, 36, 0.12)",
                  color: "var(--accent-amber, #fbbf24)"
                },
                children: I.warnings.map((v, _) => /* @__PURE__ */ e.jsx("div", { children: v }, _))
              }
            ),
            I.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
              "div",
              {
                role: "alert",
                style: {
                  fontSize: 12,
                  padding: "6px 10px",
                  borderRadius: 6,
                  background: "rgba(248, 113, 113, 0.15)",
                  color: "var(--accent-danger, #f87171)"
                },
                children: I.validationIssues.map((v, _) => /* @__PURE__ */ e.jsx("div", { children: v }, _))
              }
            ),
            /* @__PURE__ */ e.jsx(
              "pre",
              {
                "data-testid": "export-preview-code",
                style: {
                  margin: 0,
                  flex: 1,
                  minHeight: 220,
                  maxHeight: 360,
                  overflow: "auto",
                  padding: 12,
                  borderRadius: 8,
                  background: "#0a0c10",
                  border: "1px solid var(--border-subtle, #283044)",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: 11,
                  lineHeight: 1.45
                },
                children: I.content
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10
                },
                children: [
                  /* @__PURE__ */ e.jsxs("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: [
                    I.title,
                    " (",
                    I.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: f && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !I.validationValid,
                      onClick: () => f(b),
                      children: [
                        "Queue ",
                        b.toUpperCase(),
                        " Export"
                      ]
                    }
                  ) })
                ]
              }
            )
          ]
        }
      )
    }
  ) : null;
}
const is = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], _t = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
};
function rs(t) {
  switch (t) {
    case "ok":
      return { text: "连通正常", tone: "ok" };
    case "invalid_key":
      return { text: "密钥无效", tone: "error" };
    case "network_error":
      return { text: "网络异常", tone: "warn" };
    case "unverified":
    default:
      return { text: "未检测", tone: "muted" };
  }
}
function $s({
  open: t,
  locale: a,
  modelPoolConfig: s = ha,
  budgetGuard: n = Kt,
  costLedger: o = [],
  cycleSpentUsd: u,
  currentRunSpentUsd: d = 0,
  initialVaultRecords: f,
  initialEncryptionAvailable: b = !0,
  onClose: g,
  onUpdateModelPool: x,
  onUpdateBudgetGuard: y,
  onListVaultSecrets: $,
  onUpsertVaultSecret: U,
  onDeleteVaultSecret: Z,
  onVerifyVaultSecret: D
}) {
  const [S, T] = c.useState("fal"), [E, O] = c.useState(f ?? []), [V, I] = c.useState(
    b
  ), [v, _] = c.useState(""), [G, P] = c.useState(!1), [l, h] = c.useState(null), [q, Y] = c.useState(!1), [le, te] = c.useState(""), [ne, ie] = c.useState(""), [ce, Ce] = c.useState(
    "video"
  ), [_e, me] = c.useState("0.28"), [M, Q] = c.useState(
    null
  ), [de, fe] = c.useState(
    n.runCostCapUsd.toFixed(2)
  ), [we, Ne] = c.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [je, Se] = c.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [pe, he] = c.useState(
    n.cyclePeriod
  ), [Pe, Ke] = c.useState(null);
  c.useEffect(() => {
    fe(n.runCostCapUsd.toFixed(2)), Ne(n.projectCostCapUsd.toFixed(2)), Se(n.cycleCostCapUsd.toFixed(2)), he(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), c.useEffect(() => {
    if (!t || !$) return;
    let p = !0;
    return $().then((W) => {
      p && (I(W.encryptionAvailable), O(W.records));
    }).catch(() => {
    }), () => {
      p = !1;
    };
  }, [t, $]);
  const Ee = c.useMemo(
    () => pa(
      s.customFalEndpoints,
      xa
    ),
    [s.customFalEndpoints]
  ), be = c.useMemo(
    () => Ht(o),
    [o]
  ), $e = Math.max(u ?? 0, be), xe = c.useMemo(
    () => ba({
      budgetGuard: n,
      runSpentUsd: d,
      projectSpentUsd: be,
      cycleSpentUsd: $e
    }),
    [n, d, be, $e]
  );
  if (!t) return null;
  const m = E.find((p) => p.providerId === S) ?? null, w = async () => {
    if (!$) return;
    const p = await $();
    I(p.encryptionAvailable), O(p.records);
  }, L = async () => {
    const p = v.trim();
    if (!p) {
      h("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!U) {
      h("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    P(!0), h(null);
    try {
      const W = await U({
        providerId: S,
        rawApiKey: p
      });
      _(""), h(W.messageZh), W.ok && W.record ? O((X) => [
        ...X.filter((ge) => ge.providerId !== W.record.providerId),
        W.record
      ]) : await w();
    } finally {
      P(!1);
    }
  }, K = async () => {
    if (!D) {
      h("当前预览环境未连接连通性测试通道。");
      return;
    }
    P(!0), h(null);
    try {
      const p = await D(S);
      h(p.messageZh), p.record ? O((W) => [
        ...W.filter((X) => X.providerId !== p.record.providerId),
        p.record
      ]) : await w();
    } finally {
      P(!1);
    }
  }, ve = async () => {
    if (Z) {
      P(!0), h(null);
      try {
        await Z(S), O(
          (p) => p.filter((W) => W.providerId !== S)
        ), _(""), h(`已清除 ${S} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        P(!1);
      }
    }
  }, Be = (p) => {
    const X = s.enabledModelIds.includes(p) ? s.enabledModelIds.filter((ge) => ge !== p) : [...s.enabledModelIds, p];
    x({ enabledModelIds: X });
  }, ye = () => {
    Q(null);
    const p = le.trim().toLowerCase();
    if (!va(p)) {
      Q(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const W = Number(_e);
    if (!Number.isFinite(W) || W < 0 || W > 100) {
      Q("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const X = ga.parse({
      modelId: p,
      displayName: ne.trim() || `自定义 · ${p}`,
      modality: ce,
      isCustomEndpoint: !0,
      supportsImageToVideo: ce === "video",
      estimatedUnitCostUsd: W,
      typicalLatencySec: ce === "video" ? 30 : 6,
      strengthTags: ce === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), ge = [
      ...s.customFalEndpoints.filter(
        (tt) => tt.modelId !== X.modelId
      ),
      X
    ], Te = s.enabledModelIds.includes(X.modelId) ? s.enabledModelIds : [...s.enabledModelIds, X.modelId];
    x({
      customFalEndpoints: ge,
      enabledModelIds: Te
    }), te(""), ie(""), Y(!1);
  }, A = (p) => {
    x(p === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : p === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, re = () => {
    const p = Number(de), W = Number(we), X = Number(je), ge = fa.safeParse({
      ...n,
      runCostCapUsd: p,
      projectCostCapUsd: W,
      cycleCostCapUsd: X,
      cyclePeriod: pe,
      autoFallbackToAskOnCap: !0
    });
    if (!ge.success) {
      Ke({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    y(ge.data), Ke({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${ge.data.runCostCapUsd.toFixed(2)} / 工程 $${ge.data.projectCostCapUsd.toFixed(2)} / ${_t[ge.data.cyclePeriod]} $${ge.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, nt = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Ue = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: xe.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: xe.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${_t[xe.cyclePeriod]}）`,
      usage: xe.cycle
    }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": a === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings",
      "data-testid": "model-gateway-settings-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: a === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings" }),
            /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "硬件加密保存云端密钥 · 按镜头语义 $0.00 本地动效优先 · 三档消费额度实时熔断" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-model-settings-btn",
              "aria-label": "关闭模型与密钥设置",
              onClick: g,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-body", children: [
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-settings-section",
              "data-testid": "settings-section-vault",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
                  /* @__PURE__ */ e.jsx("h4", { children: "1. 加密 API 密钥（macOS Keychain 硬件加密 · 永不入库）" }),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `ovs-vault-hw-badge ${V ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: V ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: is.map((p) => {
                  const W = E.find((X) => X.providerId === p.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": S === p.id,
                      "data-testid": `vault-provider-tab-${p.id}`,
                      className: `ovs-provider-tab ${S === p.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        T(p.id), _(""), h(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: p.labelZh }),
                        W && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    p.id
                  );
                }) }),
                m ? /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-vault-stored-row",
                    "data-testid": `vault-stored-record-${m.providerId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                        /* @__PURE__ */ e.jsx(
                          "code",
                          {
                            className: "ovs-masked-key-preview",
                            "data-testid": "vault-masked-preview",
                            children: m.maskedPreview
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: m.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                      ] }),
                      (() => {
                        const p = rs(
                          m.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${p.tone}`,
                            "data-testid": "vault-verify-status",
                            children: p.text
                          }
                        );
                      })()
                    ]
                  }
                ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                  "当前未配置 ",
                  S,
                  " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-input-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "password",
                      className: "ovs-settings-input",
                      "data-testid": "vault-key-password-input",
                      autoComplete: "off",
                      spellCheck: !1,
                      placeholder: S === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${S} API Key（硬件加密，永不写入工程文件）`,
                      value: v,
                      onChange: (p) => _(p.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: G,
                      onClick: () => void L(),
                      children: "加密保存"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-verify-key-btn",
                      disabled: G,
                      onClick: () => void K(),
                      children: "测试连通"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-delete-key-btn",
                      disabled: G || !m,
                      onClick: () => void ve(),
                      children: "清除"
                    }
                  )
                ] }),
                l && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-settings-feedback",
                    role: "status",
                    "data-testid": "vault-feedback",
                    children: l
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-settings-section",
              "data-testid": "settings-section-model-pool",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
                  /* @__PURE__ */ e.jsx("h4", { children: "2. 多选模型池（Agent 按镜头语义按需选模）" }),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "ovs-locked-ae-badge",
                      "data-testid": "locked-local-ae-badge",
                      children: "🔒 本地动效 / AE 引擎（$0.00 优先 · 锁定常开）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-pool-controls-row", children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-checkbox-inline", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: s.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (p) => x({
                          preferMotionGraphicForGraphics: p.target.checked
                        })
                      }
                    ),
                    /* @__PURE__ */ e.jsx("span", { children: "标题字卡 / 数据图表 / 品牌落版强制优先本地动效（$0.00）" })
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-compare-mode-group",
                      role: "group",
                      "aria-label": "并发对比模式",
                      "data-testid": "compare-mode-selector",
                      children: [
                        { id: "single", label: "单模型" },
                        { id: "compare_2", label: "2 路对比" },
                        { id: "compare_3", label: "3 路对比" }
                      ].map((p) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${p.id}`,
                          className: `ovs-mode-pill ${nt === p.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => A(p.id),
                          children: p.label
                        },
                        p.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Ee.map((p) => {
                  const W = s.enabledModelIds.includes(
                    p.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${W ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${p.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: W,
                            onChange: () => Be(p.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: p.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              p.modality === "image" ? "图像" : "视频",
                              p.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: p.modelId,
                                children: p.modelId
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              p.estimatedUnitCostUsd !== null ? `约 $${p.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              p.typicalLatencySec,
                              "s"
                            ] })
                          ] })
                        ] })
                      ]
                    },
                    p.modelId
                  );
                }) }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      onClick: () => {
                        Y((p) => !p), Q(null);
                      },
                      children: "+ 添加自定义 fal-ai/... 模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "已勾选 ",
                    s.enabledModelIds.length,
                    " 个云端模型（Agent 严禁越权调用未勾选模型）"
                  ] })
                ] }),
                q && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-custom-endpoint-form",
                    "data-testid": "custom-endpoint-form",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-id-input",
                          placeholder: "端点 ID（例如 fal-ai/seedance-pro/v1）",
                          value: le,
                          onChange: (p) => te(p.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ne,
                          onChange: (p) => ie(p.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: ce,
                          onChange: (p) => Ce(p.target.value),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "video", children: "视频模型" }),
                            /* @__PURE__ */ e.jsx("option", { value: "image", children: "图像模型" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "number",
                          step: "0.01",
                          min: "0",
                          max: "100",
                          className: "ovs-settings-input ovs-input-narrow",
                          "data-testid": "custom-endpoint-cost-input",
                          value: _e,
                          onChange: (p) => me(p.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: ye,
                          children: "确认添加"
                        }
                      ),
                      M && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: M })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-settings-section",
              "data-testid": "settings-section-budget-caps",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
                  /* @__PURE__ */ e.jsx("h4", { children: "3. 自定义三档消费额度上限（超限自动熔断 · 0 超支）" }),
                  /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-cycle-period-group",
                      role: "group",
                      "aria-label": "统计周期",
                      "data-testid": "cycle-period-selector",
                      children: ["daily", "weekly", "monthly"].map((p) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${p}`,
                          className: `ovs-mode-pill ${pe === p ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => he(p),
                          children: _t[p]
                        },
                        p
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-cap-inputs-grid", children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-cap-field", children: [
                    /* @__PURE__ */ e.jsx("span", { children: "单次任务上限 ($)" }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "number",
                        step: "0.10",
                        min: "0.10",
                        max: "100.00",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-run-cap",
                        value: de,
                        onChange: (p) => fe(p.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-cap-field", children: [
                    /* @__PURE__ */ e.jsx("span", { children: "当前工程上限 ($)" }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "number",
                        step: "0.50",
                        min: "0.10",
                        max: "100000",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-project-cap",
                        value: we,
                        onChange: (p) => Ne(p.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-cap-field", children: [
                    /* @__PURE__ */ e.jsx("span", { children: "周期累计上限 ($)" }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "number",
                        step: "1.00",
                        min: "0.10",
                        max: "100000",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-cycle-cap",
                        value: je,
                        onChange: (p) => Se(p.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: re,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Pe && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Pe.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Pe.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Ue.map(({ key: p, labelZh: W, usage: X }) => {
                  const ge = Math.min(100, Math.round(X.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${p}`,
                      "data-tone": X.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: W }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            X.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            X.capUsd.toFixed(2),
                            " · 剩余 $",
                            X.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${X.tone}`,
                            style: { width: `${ge}%` }
                          }
                        ) })
                      ]
                    },
                    p
                  );
                }) })
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function Ts({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: n,
  probeDurationMs: o,
  refreshing: u = !1,
  statusMessage: d = null,
  onClose: f,
  onRefresh: b,
  onAuthorizeBot: g,
  onSetDefaultLead: x,
  onProposeNewBot: y
}) {
  const [$, U] = c.useState(!1), [Z, D] = c.useState(!1), [S, T] = c.useState("VideoDirectorBot"), [E, O] = c.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (!t) return null;
  const V = s.filter((l) => l.origin === "orca_real_bot"), I = V.filter(
    (l) => l.linkState === "linked_ready" || l.linkState === "needs_mcp_setup"
  ), v = V.filter(
    (l) => l.linkState === "capable_unbound"
  ), _ = V.filter(
    (l) => l.linkState === "unrelated_hidden"
  ), G = s.filter(
    (l) => l.origin === "builtin_local_perspective"
  ), P = (l) => {
    l.preventDefault();
    const h = S.trim(), q = E.trim();
    !h || !q || y(h, q);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": a === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: a === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "基于三信号能力发现（视频工具服务 · 专属技能 · 角色声明），自动隔离无关工程 Bot" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-drawer-head-actions", children: [
            o !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(o),
                  "ms"
                ]
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "manage-bots-refresh-btn",
                disabled: u,
                onClick: b,
                children: u ? "刷新中…" : "刷新发现"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "data-testid": "close-manage-bots-drawer-btn",
                "aria-label": "关闭",
                onClick: f,
                children: "×"
              }
            )
          ] })
        ] }),
        d && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner",
            role: "status",
            "data-testid": "manage-bots-status-banner",
            children: d
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-body", children: [
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-bots-section",
              "data-testid": "manage-bots-section-linked",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
                  /* @__PURE__ */ e.jsx("strong", { children: "已绑定本工程" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: I.length })
                ] }),
                I.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: G.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（0-MCP 离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: I.map((l) => {
                  const h = l.botId === n, q = l.linkState === "linked_ready" && !l.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${l.botId}`,
                      "data-link-state": l.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${q ? "dot-ok" : l.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: l.displayName }),
                              h && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              l.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              l.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: l.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          l.linkState === "linked_ready" && !h && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${l.botId}`,
                              onClick: () => x(l.botId),
                              children: "设为默认"
                            }
                          ),
                          l.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${l.botId}`,
                              onClick: () => g(l.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${l.botId}`,
                              onClick: () => g(l.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    l.botId
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-bots-section",
              "data-testid": "manage-bots-section-capable",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
                  /* @__PURE__ */ e.jsx("strong", { children: "具备 VideoStudio 能力 · 可一键加入" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: v.length })
                ] }),
                v.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮在 Orca 中提议新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: v.map((l) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${l.botId}`,
                    "data-link-state": l.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: l.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: l.signals.hasVideoStudioMcp ? "视频工具已就绪" : l.signals.installedOvsSkills.length > 0 ? `含 ${l.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: l.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${l.botId}`,
                          onClick: () => g(
                            l.botId,
                            "bind",
                            !l.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  l.botId
                )) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-bots-section ovs-bots-section-muted",
              "data-testid": "manage-bots-section-unrelated",
              children: [
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-unrelated-collapse-btn",
                    "data-testid": "toggle-unrelated-bots-btn",
                    "aria-expanded": $,
                    onClick: () => U((l) => !l),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        _.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: $ ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                $ && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: _.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : _.map((l) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${l.botId}`,
                        "data-link-state": l.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: l.displayName }),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: l.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${l.botId}`,
                              onClick: () => g(l.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      l.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: Z ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: P,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: S,
                    onChange: (l) => T(l.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（将通过 --offer 提交给 Orca 原生确认卡）",
                    value: E,
                    onChange: (l) => O(l.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-actions", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "submit",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "confirm-propose-new-bot-btn",
                    children: "发起 Orca 原生确认卡"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: () => D(!1),
                    children: "取消"
                  }
                )
              ] })
            ]
          }
        ) : /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "btn btn-primary btn-compact",
            "data-testid": "propose-new-studio-bot-btn",
            onClick: () => D(!0),
            children: "提议新建专属 Bot（打开 Orca 原生确认卡）"
          }
        ) })
      ] })
    }
  );
}
const Ut = Object.freeze({
  queued: { label: "排队中", cls: "ovs-prov-state-queued" },
  offered_pending_approval: {
    label: "待你在 Orca 点击同意",
    cls: "ovs-prov-state-pending"
  },
  created_missing_mcp: {
    label: "已创建·待挂 MCP",
    cls: "ovs-prov-state-missing-mcp"
  },
  ready_linked: { label: "已就绪并绑定", cls: "ovs-prov-state-ready" },
  declined_or_failed: {
    label: "已拒绝·可重试",
    cls: "ovs-prov-state-declined"
  }
});
function Ms({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: n,
  existingGroups: o,
  loadingGroups: u = !1,
  busy: d = !1,
  provisioningResult: f = null,
  statusMessage: b = null,
  errorMessage: g = null,
  onClose: x,
  onRefreshGroups: y,
  onImportGroup: $,
  onProvisionTemplate: U,
  onRefreshTemplateStatus: Z,
  onCopyGuidedSetup: D,
  onOpenOrcaApp: S
}) {
  const [T, E] = c.useState(a), [O, V] = c.useState(
    () => o[0]?.groupId ?? ""
  ), [I, v] = c.useState(""), [_, G] = c.useState(!0), [P, l] = c.useState(!1), [h, q] = c.useState("ai-ad-4bot-crew"), Y = c.useMemo(
    () => xt.find(
      (m) => m.templateId === h
    ) ?? xt[0],
    [h]
  ), [le, te] = c.useState(
    Y.defaultGroupName
  ), [ne, ie] = c.useState(""), [ce, Ce] = c.useState(
    () => Y.members.map((m) => m.roleKey)
  ), [_e, me] = c.useState(
    () => Object.fromEntries(
      Y.members.map((m) => [m.roleKey, m.defaultName])
    )
  ), [M, Q] = c.useState(
    () => Y.members.find((m) => m.isDefaultLead)?.roleKey ?? Y.members[0].roleKey
  ), [de, fe] = c.useState(!1);
  c.useEffect(() => {
    t && E(a);
  }, [t, a]), c.useEffect(() => {
    if (o.length === 0) {
      V(""), v("");
      return;
    }
    const w = o.some(
      (K) => K.groupId === O
    ) ? o.find((K) => K.groupId === O) : o[0];
    V(w.groupId);
    const L = w.members.find((K) => K.botId === I)?.botId ?? w.members.find((K) => K.hasVideoStudioMcp)?.botId ?? w.members[0]?.botId ?? "";
    v(L);
  }, [o, O, I]);
  const we = (m) => {
    const w = xt.find(
      (L) => L.templateId === m
    );
    w && (q(w.templateId), te(w.defaultGroupName), Ce(w.members.map((L) => L.roleKey)), me(
      Object.fromEntries(w.members.map((L) => [L.roleKey, L.defaultName]))
    ), Q(
      w.members.find((L) => L.isDefaultLead)?.roleKey ?? w.members[0].roleKey
    ), fe(!1));
  }, Ne = (m) => {
    Ce((w) => {
      if (w.includes(m)) {
        if (w.length <= 1) return w;
        const L = w.filter((K) => K !== m);
        return M === m && L[0] && Q(L[0]), L;
      }
      return [...w, m];
    });
  };
  if (!t) return null;
  const je = o.filter(
    (m) => m.isVideoStudioCapable !== !1
  ), Se = o.filter(
    (m) => m.isVideoStudioCapable === !1
  ), pe = je.length > 0 ? P ? [...je, ...Se] : je : o, he = o.find((m) => m.groupId === O) ?? pe[0] ?? null, Pe = new Map(
    (f?.memberStatuses ?? []).map((m) => [m.roleKey, m])
  ), Ke = () => {
    he && $({
      groupId: he.groupId,
      groupName: he.name,
      memberBotIds: he.members.map((m) => m.botId),
      defaultResponderBotId: I || he.members[0]?.botId || null,
      attachMissingMcp: _
    });
  }, Ee = (m) => {
    const w = {};
    for (const K of ce) {
      const ve = (_e[K] ?? "").trim();
      ve && (w[K] = ve);
    }
    const L = ne.trim();
    U({
      templateId: Y.templateId,
      groupName: le.trim() || Y.defaultGroupName,
      selectedRoleKeys: [...ce],
      memberNameOverrides: w,
      defaultLeadRoleKey: M,
      ...L ? { worktreeSelector: L } : {},
      attachMissingMcp: !0,
      ...m && m.length > 0 ? { retryRoleKeys: m } : {}
    });
  }, be = () => {
    const m = Y.members.filter((w) => ce.includes(w.roleKey)).map((w) => ({
      roleKey: w.roleKey,
      requestedName: (_e[w.roleKey] ?? w.defaultName).trim(),
      isDefaultLead: w.roleKey === M
    }));
    Z({
      templateId: Y.templateId,
      groupName: le.trim() || Y.defaultGroupName,
      memberRequests: m,
      attachMissingMcp: !0
    });
  }, $e = () => {
    const m = f?.guidedGroupSetupPayload?.starterPromptZh;
    m && (D?.(m), fe(!0));
  }, xe = n === "native_host_cli" ? "Mode A：原生直连" : "Mode B：安全桥接（宿主开放后自动升级）";
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": s === "zh-CN" ? "Orca 创作团队向导" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": n,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-title-row", children: [
              /* @__PURE__ */ e.jsx("h3", { children: s === "zh-CN" ? "Orca 创作团队配置向导" : "Orca Team Provisioning" }),
              /* @__PURE__ */ e.jsx(
                "span",
                {
                  className: `ovs-mode-badge ${n === "native_host_cli" ? "ovs-mode-badge-native" : "ovs-mode-badge-bridge"}`,
                  "data-testid": "team-wizard-mode-badge",
                  children: xe
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接引入已有 Orca 群聊，或按预设视频团队模板在 Orca 中发起原生创建（--offer 审批 · 绝不读写私库）" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-drawer-head-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-team-wizard-btn",
              "aria-label": "关闭",
              onClick: x,
              children: "×"
            }
          ) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-tabs", role: "tablist", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": T === "import-group",
              className: `ovs-wizard-tab-btn ${T === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => E("import-group"),
              children: "引入已有 Orca Group"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": T === "create-template",
              className: `ovs-wizard-tab-btn ${T === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => E("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        b && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner",
            role: "status",
            "data-testid": "team-wizard-status-banner",
            children: b
          }
        ),
        g && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner ovs-wizard-error-banner",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            children: g
          }
        ),
        T === "import-group" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-team-wizard-body",
            "data-testid": "team-wizard-import-panel",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "可选 Orca 协作群 / 真实 Bot 编队" }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  Se.length > 0 && je.length > 0 && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-chip-btn",
                      "data-testid": "team-wizard-toggle-other-groups-btn",
                      onClick: () => l((m) => !m),
                      children: P ? "隐藏其他项目编队" : `展开其他项目编队 (${Se.length})`
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "team-wizard-refresh-groups-btn",
                      disabled: u,
                      onClick: y,
                      children: u ? "探测中…" : "刷新群列表"
                    }
                  )
                ] })
              ] }),
              pe.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-import-empty",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未检测到可引入的已有 Orca 群聊或真实 Bot" }),
                    /* @__PURE__ */ e.jsx("p", { className: "ovs-bots-empty-note", children: "你可以先在 Orca 中创建协作群，或直接切换到「从模板创建团队」一键按广告/短片/品牌精修编队发起创建。" }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-template-btn",
                        onClick: () => E("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-group-selector-list",
                    "data-testid": "team-wizard-group-list",
                    children: pe.map((m) => {
                      const w = he?.groupId === m.groupId;
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${w ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${m.groupId}`,
                          "aria-pressed": w,
                          onClick: () => {
                            V(m.groupId);
                            const L = m.members.find((K) => K.hasVideoStudioMcp)?.botId ?? m.members[0]?.botId ?? "";
                            v(L);
                          },
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: m.name }),
                              /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                m.members.length,
                                " 位成员"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.members.map((L) => L.displayName).join(" · ") })
                          ]
                        },
                        m.groupId
                      );
                    })
                  }
                ),
                he && /* @__PURE__ */ e.jsxs(
                  "section",
                  {
                    className: "ovs-bots-section",
                    "data-testid": "team-wizard-group-preview",
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          "成员能力预览：",
                          he.name
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: "请选择默认负责人（★ Lead）" })
                      ] }),
                      /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: he.members.map((m) => {
                        const w = m.botId === I;
                        return /* @__PURE__ */ e.jsxs(
                          "li",
                          {
                            className: "ovs-bot-row",
                            "data-testid": `team-wizard-member-row-${m.botId}`,
                            children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `aio-status-dot ${m.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                                    "aria-hidden": "true"
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                    /* @__PURE__ */ e.jsx("strong", { children: m.displayName }),
                                    /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: m.agent }),
                                    /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: `ovs-signal-tag ${m.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                                        children: m.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                                      }
                                    ),
                                    m.installedOvsSkills.length > 0 && /* @__PURE__ */ e.jsxs("span", { className: "ovs-state-badge", children: [
                                      m.installedOvsSkills.length,
                                      " 项视频技能"
                                    ] })
                                  ] }),
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.specialtySummary })
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: `ovs-crown-btn ${w ? "ovs-crown-active" : ""}`,
                                  "data-testid": `team-wizard-pick-lead-${m.botId}`,
                                  "aria-pressed": w,
                                  onClick: () => v(m.botId),
                                  children: w ? "★ 默认负责人" : "☆ 设为默认"
                                }
                              ) })
                            ]
                          },
                          m.botId
                        );
                      }) }),
                      /* @__PURE__ */ e.jsxs("label", { className: "ovs-wizard-checkbox-row", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "team-wizard-attach-mcp-checkbox",
                            checked: _,
                            onChange: (m) => G(m.target.checked)
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { children: "为尚未挂载视频工具的成员自动执行安全绑定（video-studio MCP）" })
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-footer-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      "data-testid": "team-wizard-import-submit-btn",
                      disabled: d || !he,
                      onClick: Ke,
                      children: d ? "正在绑定团队…" : "一键引入并绑定当前工程"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary",
                      onClick: x,
                      children: "取消"
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        T === "create-template" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-team-wizard-body",
            "data-testid": "team-wizard-template-panel",
            children: [
              /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-template-grid",
                  "data-testid": "team-wizard-template-grid",
                  children: xt.map((m) => {
                    const w = m.templateId === Y.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${w ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${m.templateId}`,
                        "aria-pressed": w,
                        onClick: () => we(m.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: m.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              m.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: m.summaryZh }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-budget", children: [
                            "建议上限：单次 $",
                            m.recommendedBudgetCapUsd.perTask.toFixed(2),
                            " ",
                            "/ 工程 $",
                            m.recommendedBudgetCapUsd.project.toFixed(2)
                          ] })
                        ]
                      },
                      m.templateId
                    );
                  })
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-form-row", children: [
                /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsx("span", { children: "团队群名称" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": "team-wizard-group-name-input",
                      value: le,
                      onChange: (m) => te(m.target.value),
                      placeholder: "输入团队群名称"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsx("span", { children: "绑定 Worktree（可选）" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      "data-testid": "team-wizard-worktree-input",
                      value: ne,
                      onChange: (m) => ie(m.target.value),
                      placeholder: "例如：feat/brand-spot（留空则不绑定）"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "ovs-bots-section",
                  "data-testid": "team-wizard-template-members",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
                      /* @__PURE__ */ e.jsxs("strong", { children: [
                        "角色编排与审批进度（已选 ",
                        ce.length,
                        " /",
                        " ",
                        Y.members.length,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: "勾选角色、自定义名称并指定默认负责人" })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Y.members.map((m) => {
                      const w = ce.includes(m.roleKey), L = m.roleKey === M, K = Pe.get(m.roleKey), ve = K ? Ut[K.state] : Ut.queued;
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${w ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${m.roleKey}`,
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": `team-member-toggle-${m.roleKey}`,
                                  checked: w,
                                  onChange: () => Ne(m.roleKey)
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                                /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                  /* @__PURE__ */ e.jsx(
                                    "input",
                                    {
                                      type: "text",
                                      className: "aio-text-input ovs-member-name-input",
                                      "data-testid": `team-member-name-input-${m.roleKey}`,
                                      disabled: !w,
                                      value: _e[m.roleKey] ?? m.defaultName,
                                      onChange: (Be) => me((ye) => ({
                                        ...ye,
                                        [m.roleKey]: Be.target.value
                                      }))
                                    }
                                  ),
                                  /* @__PURE__ */ e.jsx(
                                    "button",
                                    {
                                      type: "button",
                                      disabled: !w,
                                      className: `ovs-crown-btn ${L ? "ovs-crown-active" : ""}`,
                                      "data-testid": `team-member-lead-btn-${m.roleKey}`,
                                      onClick: () => Q(m.roleKey),
                                      children: L ? "★ 默认" : "☆"
                                    }
                                  ),
                                  /* @__PURE__ */ e.jsx(
                                    "span",
                                    {
                                      className: `ovs-prov-state-badge ${ve.cls}`,
                                      "data-testid": `team-member-status-${m.roleKey}`,
                                      "data-approval-state": K?.state ?? "queued",
                                      children: ve.label
                                    }
                                  )
                                ] }),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.purposeOneLine }),
                                K?.errorMessageZh && /* @__PURE__ */ e.jsx("span", { className: "ovs-member-error-note", children: K.errorMessageZh })
                              ] })
                            ] }),
                            K?.state === "declined_or_failed" && /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `team-member-retry-${m.roleKey}`,
                                disabled: d,
                                onClick: () => Ee([m.roleKey]),
                                children: "单成员重试"
                              }
                            ) })
                          ]
                        },
                        m.roleKey
                      );
                    }) })
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-footer-actions", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-provision-btn",
                    disabled: d || ce.length === 0,
                    onClick: () => Ee(),
                    children: d ? "正在向 Orca 发起创建…" : "开始在 Orca 发起创建（--offer）"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: d,
                    onClick: be,
                    children: "刷新审批状态"
                  }
                )
              ] }),
              f?.guidedGroupSetupPayload && /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "ovs-bots-section ovs-guided-setup-card",
                  "data-testid": "team-wizard-guided-setup-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
                      /* @__PURE__ */ e.jsxs("strong", { children: [
                        "Mode B 建群引导：",
                        f.guidedGroupSetupPayload.suggestedGroupName
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: "不读取 Orca 私库 · 复制后在 Orca 一键建群" })
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "pre",
                      {
                        className: "ovs-guided-prompt-pre",
                        "data-testid": "team-wizard-guided-prompt-text",
                        children: f.guidedGroupSetupPayload.starterPromptZh
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-footer-actions", children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          onClick: $e,
                          children: de ? "已复制建群引导 ✓" : "复制建群引导"
                        }
                      ),
                      S && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-open-orca-btn",
                          onClick: S,
                          children: "打开 Orca"
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        )
      ] })
    }
  );
}
function os(t) {
  return et[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Fs({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: n,
  activeExecutionPlan: o,
  conflictSessions: u,
  autoApprovePolicy: d,
  conflictAuditLog: f,
  rolledBackAuditIds: b,
  activeComparePatchId: g,
  activeCompareCandidateId: x,
  onClose: y,
  onAcceptPatch: $,
  onRejectPatch: U,
  onToggleComparePatch: Z,
  onSelectNeedsMeOption: D,
  onFreeformNeedsMeReply: S,
  onToggleSplitCompareCandidate: T,
  onToggleAutoApprovePolicy: E,
  onRollbackConflictAudit: O
}) {
  if (!t) return null;
  const V = new Set(b), I = [...f].reverse().find((v) => !V.has(v.auditId));
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover ovs-plugin-proposals-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "待采纳提案与待确认事项" : "Proposals & Needs Me",
      "data-testid": "plugin-proposals-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "待采纳提案 / Needs Me" : "Proposals / Needs Me" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: "来自 Orca 协作群聊的提案与待决策项，可一键分屏对比、采纳或回滚" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              "data-testid": "close-plugin-proposals-btn",
              onClick: y,
              children: "×"
            }
          )
        ] }),
        n.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: n.map((v) => {
              const _ = v.conflictId ? u.find((G) => G.conflictId === v.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Wt,
                {
                  locale: a,
                  card: v,
                  activePlan: o,
                  conflictSession: _,
                  autoApprovePolicy: d,
                  conflictAuditLog: f,
                  rolledBackAuditIds: b,
                  activeCompareCandidateId: x,
                  onSelectOption: D,
                  onFreeformReply: S,
                  onToggleSplitComparePatch: T,
                  onToggleAutoApprovePolicy: E,
                  onRollbackConflictAudit: O
                },
                v.decisionId
              );
            })
          }
        ),
        I && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                I.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => O(I.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((v) => {
          const _ = os(v.authorBotId), G = g === v.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${v.patchId}`,
              style: { borderLeftColor: _.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${_.colorHex}26`,
                        color: _.colorHex,
                        borderColor: `${_.colorHex}66`
                      },
                      children: _.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: v.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${v.patchId}`,
                      onClick: () => $(v.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${G ? "aio-btn-active" : ""}`,
                      onClick: () => Z(v.patchId),
                      children: G ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => U(v.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            v.patchId
          );
        }) })
      ]
    }
  );
}
export {
  fs as A,
  Ia as B,
  vs as D,
  _s as E,
  Ss as G,
  xs as I,
  Ns as M,
  ws as O,
  Fs as P,
  Is as S,
  Ms as T,
  Pt as W,
  hs as a,
  Ta as b,
  Rt as c,
  Fa as d,
  bs as e,
  ps as f,
  ys as g,
  ks as h,
  qt as i,
  Cs as j,
  js as k,
  $s as l,
  Ts as m,
  ss as n,
  ms as p,
  Ot as r,
  gs as s
};
