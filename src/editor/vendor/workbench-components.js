/* Bundled offline from IcestoneTech/video-studio-core@5f052caeb5a9e3919c7d02f8705109caceea3f6b (@ovs/workbench-ui) */
import { J as St, n as ea, q as ta, K as jt, f as Le, x as Vt, u as yt, M as aa, N as sa, Q as na, U as ia, e as Mt, X as at, Y as ot, Z as Ft, _ as Et, $ as ra, a0 as Ht, a1 as oa, a2 as la, a3 as Kt, a4 as da, a5 as ca, a6 as ua, a7 as ma, a8 as pa, a9 as ha, aa as ba, ab as va, ac as xa, ad as ga, ae as fa, af as gt } from "./core-schema.js";
import { r as d, j as e } from "./react-vendor.js";
import { c as Na, e as ja, N as ya, g as ka, r as Ca, W as wa, p as Sa } from "./ovs-engines.js";
const _a = Na();
function kt(t) {
  const s = /* @__PURE__ */ new Set(), n = [];
  for (const i of [...t, ..._a])
    s.has(i.id) || (s.add(i.id), n.push(i));
  return n;
}
function Dt(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: ja(t) };
  } catch (s) {
    return s instanceof ya ? {
      ok: !1,
      errorCode: s.code,
      errorMessage: s.message,
      nodeIds: s.nodeIds
    } : {
      ok: !1,
      errorCode: "UNKNOWN_ERROR",
      errorMessage: s instanceof Error ? s.message : String(s),
      nodeIds: []
    };
  }
}
function At() {
  return new wa();
}
function ps(t) {
  return Sa(t);
}
function Ot(t) {
  const s = t.width ?? 320, n = t.height ?? 180, i = ka(s, n, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = kt(t.luts);
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: i,
    luts: o
  }) : Ca(
    {
      graph: t.graph,
      sourceFrame: i,
      luts: o
    },
    t.capability
  );
}
const Ia = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Zt = null;
function Gt(t, s = {}) {
  const n = s.videoCodec ?? "h264_videotoolbox", i = s.container ?? (n === "prores_ks" ? "mov" : "mp4");
  return {
    container: i,
    videoCodec: n,
    audioCodec: s.audioCodec ?? (n === "prores_ks" ? "pcm_s16le" : "aac"),
    width: s.width ?? t.settings.width,
    height: s.height ?? t.settings.height,
    fps: s.fps ?? t.settings.fps,
    bitrateKbps: s.bitrateKbps ?? 18e3,
    pixelFormat: s.pixelFormat ?? (n === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: s.outputFileName ?? `${t.id}-rev${t.revision}.${i}`
  };
}
function $a(t, s, n) {
  const i = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (k) => k.kind !== "take-candidates"
  ), u = t.tracks.length - o.length, c = o.reduce(
    (k, T) => k + T.clips.length,
    0
  ), y = t.tracks.reduce((k, T) => k + T.clips.length, 0);
  if (s === "otio") {
    const k = Rt(t, "otio", n);
    return {
      format: s,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: k,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: y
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
        { label: "Clips", value: String(y) },
        { label: "Schema", value: `OTIO ${k.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (s === "fcpxml") {
    const k = Rt(t, "fcpxml", n);
    return {
      format: s,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: k,
          nonLeakagePolicy: {
            committedTracks: o.length,
            committedClips: c,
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
        { label: "Committed Clips", value: String(c) },
        {
          label: "Excluded Take Tracks",
          value: String(u)
        }
      ]
    };
  }
  const p = Gt(t, n.localRender), f = n.alphaMode ?? "none", v = n.outputDir ?? ".work/renders";
  return {
    format: s,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: p.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: v,
        alphaMode: f,
        localRender: p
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
      { label: "Codec", value: p.videoCodec },
      { label: "Container", value: p.container },
      { label: "Alpha", value: f }
    ]
  };
}
function Ta(t, s, n = {}) {
  const i = n.provider !== void 0 ? n.provider : Zt;
  if (!i)
    return $a(t, s, n);
  const o = `${t.id}-rev${t.revision}`;
  if (s === "otio") {
    const p = i.serializeProjectToOtio(t, {
      schemaVersion: n.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: n.otio?.includeTakeCandidates ?? !0,
      includeMarkers: n.otio?.includeMarkers ?? !0,
      prettyPrint: n.otio?.prettyPrint ?? !0
    }), f = i.validateOtioDocument(p.json);
    return {
      format: s,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: p.json,
      validationValid: f.valid,
      validationIssues: f.issues.map((v) => `${v.path}: ${v.message}`),
      warnings: p.warnings,
      metrics: [
        { label: "Tracks", value: String(f.summary.trackCount) },
        { label: "Clips", value: String(f.summary.clipCount) },
        { label: "Gaps", value: String(f.summary.gapCount) },
        { label: "Markers", value: String(f.summary.markerCount) }
      ]
    };
  }
  if (s === "fcpxml") {
    const p = i.exportProjectToFcpxml(t, {
      version: n.fcpxml?.version ?? "1.10",
      targetApp: n.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: n.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: n.fcpxml?.includeSubtitles ?? !0
    }), f = i.validateFcpxmlDocument(
      p.xml,
      t
    );
    return {
      format: s,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: p.xml,
      validationValid: f.valid,
      validationIssues: f.issues.map((v) => `${v.path}: ${v.message}`),
      warnings: p.warnings,
      metrics: [
        { label: "Resources", value: String(p.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            p.summary.committedVideoClips + p.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(p.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(p.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const u = i.createDefaultLocalRenderSpec(
    t,
    n.localRender
  ), c = i.planFfmpegRender(t, u, {
    outputDir: n.outputDir ?? ".work/renders",
    alphaMode: n.alphaMode
  }), y = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${c.outputPath}`,
    `# Codec: ${c.videoCodec} (${c.pixelFormat}, alpha=${c.alphaMode}) + ${c.audioCodec}`,
    `# Duration: ${c.durationSeconds.toFixed(2)}s @ ${c.fps} fps (${c.width}x${c.height})`,
    "",
    c.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(c.args, null, 2)
  ];
  return {
    format: s,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: u.outputFileName,
    mimeType: "text/plain",
    content: y.join(`
`),
    validationValid: c.args.length > 0 && c.executable === "ffmpeg",
    validationIssues: [],
    warnings: c.warnings,
    metrics: [
      { label: "Codec", value: c.videoCodec },
      { label: "Pixel Format", value: c.pixelFormat },
      { label: "Alpha", value: c.alphaMode },
      { label: "argv Tokens", value: String(c.args.length) }
    ]
  };
}
function Rt(t, s, n = {}) {
  const i = n.id ?? `exp_${s}_${t.exportManifests.length + 1}`, o = n.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (s === "otio")
    return St.parse({
      id: i,
      projectId: t.id,
      projectRevision: t.revision,
      format: "otio",
      otio: {
        schemaVersion: n.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: n.otio?.includeTakeCandidates ?? !0,
        includeMarkers: n.otio?.includeMarkers ?? !0,
        prettyPrint: n.otio?.prettyPrint ?? !0
      },
      createdAt: o
    });
  if (s === "fcpxml")
    return St.parse({
      id: i,
      projectId: t.id,
      projectRevision: t.revision,
      format: "fcpxml",
      fcpxml: {
        version: n.fcpxml?.version ?? "1.10",
        targetApp: n.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: n.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: n.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: o
    });
  const u = n.provider !== void 0 ? n.provider : Zt, c = u ? u.createDefaultLocalRenderSpec(t, n.localRender) : Gt(t, n.localRender);
  return St.parse({
    id: i,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: o
  });
}
function Ma(t, s) {
  const n = yt(t), i = yt(s);
  return n.num === i.num && n.den === i.den;
}
function $t(t, s) {
  return Ma(t.rate, s) ? { value: t.value, rate: s } : Vt(t, s, "nearest");
}
function hs(t) {
  if (!t.selectedClipId) return null;
  for (const s of t.tracks) {
    const n = s.clips.find((i) => i.id === t.selectedClipId);
    if (n) return n;
  }
  return null;
}
function Qe(t, s) {
  return $t(t.sourceRange.duration, s).value;
}
function Fa(t, s = 15) {
  const n = t.settings.fps, i = Math.max(1, Math.round(n));
  let o = i * s;
  for (const u of t.tracks)
    for (const c of u.clips) {
      const y = c.timelineStart.value + Qe(c, n);
      y > o && (o = y);
    }
  return Math.max(i, o);
}
function Ea(t) {
  const s = t.settings.fps, n = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const o of i.markers)
        if (o.kind === "beat" && o.beat) {
          const u = $t(o.time, s);
          u.value >= 0 && n.push({
            id: o.beat.id,
            frame: u.value,
            time: u,
            isDownbeat: o.beat.isDownbeat,
            strength: o.beat.strength,
            barIndex: o.beat.barIndex,
            beatIndex: o.beat.beatIndex,
            trackId: i.id,
            clipId: null
          });
        }
      for (const o of i.clips) {
        if (!o.enabled) continue;
        const u = $t(o.sourceRange.duration, s);
        for (const c of o.beatMarkers) {
          if (c.time.value < 0 || ea(c.time, u) > 0) continue;
          const y = ta(o.timelineStart, c.time, s);
          y.value >= 0 && n.push({
            id: c.id,
            frame: y.value,
            time: y,
            isDownbeat: c.isDownbeat,
            strength: c.strength,
            barIndex: c.barIndex,
            beatIndex: c.beatIndex,
            trackId: i.id,
            clipId: o.id
          });
        }
      }
    }
  return n.sort((i, o) => i.frame !== o.frame ? i.frame - o.frame : i.isDownbeat !== o.isDownbeat ? i.isDownbeat ? -1 : 1 : i.strength !== o.strength ? o.strength - i.strength : i.id.localeCompare(o.id)), n;
}
function Da(t, s, n) {
  const i = Math.max(1, Math.round(s)), o = n >= 2 ? 1 : n >= 1 ? 2 : 3, u = i * o, c = Math.max(1, Math.round(u / 4)), y = [];
  for (let p = 0; p <= t; p += c) {
    const f = p % u === 0;
    y.push({
      frame: p,
      pct: Math.min(100, p / Math.max(1, t) * 100),
      label: f ? jt(Le(p, s)) : "",
      isMajor: f
    });
  }
  return y;
}
function Aa(t, s = 48) {
  let n = 2166136261;
  for (let u = 0; u < t.length; u++)
    n ^= t.charCodeAt(u), n = Math.imul(n, 16777619);
  const i = [], o = Math.max(8, s);
  for (let u = 0; u < o; u++) {
    n = Math.imul(n ^ u + 1, 1664525) + 1013904223;
    const c = (n >>> 0) % 1e3 / 1e3, y = 0.5 + 0.5 * Math.sin(u / o * Math.PI * 6), p = 0.2 + (0.45 * c + 0.3 * y);
    i.push(Number(Math.min(0.95, Math.max(0.18, p)).toFixed(3)));
  }
  return i;
}
function bs(t) {
  return aa(t);
}
function vs(t, s) {
  return sa(t, s);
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
}), gs = Object.freeze([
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
function fs(t, s = 120, n = 48e3) {
  const i = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, s)), u = Math.round(i * n), c = new Float32Array(u), y = Math.round(60 / o * n), p = Math.round(0.025 * n);
  for (let f = 0; f < u; f += y) {
    const v = Math.min(u, f + p);
    for (let k = f; k < v; k += 1) {
      const T = 1 - (k - f) / p, H = (k - f) / n;
      c[k] = 0.85 * T * Math.sin(2 * Math.PI * 120 * H);
    }
  }
  return c;
}
function Oa(t, s) {
  const n = s?.liveSyncPhase;
  return n === "sync_error" ? "dot-error" : n === "proposals_pending" || n === "bots_active" ? "dot-active" : n === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Ra(t, s, n, i, o, u) {
  if (u > 0)
    return `Orca Bots · Needs Me ${u}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const c = n?.liveSyncPhase;
  return c === "bots_active" || i > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(i, n?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(i, n?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : s?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : s?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : s?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Pa(t, s) {
  const n = s?.status ?? "not_connected", i = s?.branch ? ` · ${s.branch}` : "", o = s?.pendingChangeSummary?.length ?? 0;
  switch (n) {
    case "bound_clean":
      return {
        label: `GitHub${i || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: o > 0 ? `GitHub${i} · ${o}` : `GitHub${i || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function Ns({
  projectName: t,
  locale: s,
  carrierMode: n = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: o = null,
  splitCompareOpen: u = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: y,
  orcaHostProbe: p,
  activeBotCount: f,
  pendingProposalCount: v,
  pendingNeedsMeCount: k = 0,
  githubBinding: T,
  orcaPopoverOpen: H,
  githubPopoverOpen: K,
  systemPopoverOpen: z,
  onRenameProject: I,
  onToggleOrcaPopover: M,
  onToggleGitHubPopover: D,
  onToggleSplitCompare: P,
  onTogglePluginProposals: W,
  onOpenExportModal: $,
  onToggleLocale: x,
  onToggleSystemPopover: _
}) {
  const [G, B] = d.useState(!1), [h, b] = d.useState(t), q = () => {
    B(!1);
    const te = h.trim();
    te && te !== t ? I(te) : b(t);
  }, oe = Oa(p, y), le = Ra(
    s,
    p,
    y,
    f,
    v,
    k
  ), U = Pa(s, T), se = v + k;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": n,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          G ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: h,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (te) => b(te.target.value),
              onBlur: q,
              onKeyDown: (te) => {
                te.key === "Enter" && q(), te.key === "Escape" && (b(t), B(!1));
              },
              autoFocus: !0
            }
          ) : /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-title-btn",
              "data-testid": "topbar-project-title",
              title: s === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
              onClick: () => {
                b(t), B(!0);
              },
              children: /* @__PURE__ */ e.jsx("span", { className: "aio-title-text", children: t })
            }
          )
        ] }),
        n === "orca-plugin" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-controls", "data-testid": "plugin-topbar-controls", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "aio-pill-btn ovs-readonly-group-badge",
              "data-topbar-control": "orca-group-badge",
              "data-testid": "plugin-orca-group-badge",
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${oe}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  i ?? "Orca 原生协作群",
                  o ? ` · ★ ${o}` : ""
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${c ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": c,
              "aria-haspopup": "dialog",
              onClick: W,
              children: /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${se})` : `Proposals / Needs Me (${se})` })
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
              onClick: P,
              children: s === "zh-CN" ? "分屏对比" : "Split Compare"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: $,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${z ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": z,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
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
              className: `aio-pill-btn ${H ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": H,
              "aria-haspopup": "dialog",
              onClick: M,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${oe}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: le })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${K ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": K,
              "aria-haspopup": "dialog",
              onClick: D,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${U.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: U.label })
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
              onClick: $,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-pill-btn aio-locale-btn",
              "data-topbar-control": "locale",
              "data-testid": "topbar-locale-toggle",
              "aria-label": s === "zh-CN" ? "切换语言" : "Switch language",
              onClick: x,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${z ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": z,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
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
function za(t, s, n) {
  const i = n?.x ?? 0.5, o = n?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + s * 110 + i * 80),
      y: Math.round(555 + o * 24)
    };
  const u = Ba[t] ?? { x: 480 + s * 90, y: 260 };
  return {
    x: Math.round(u.x + (i - 0.5) * 90),
    y: Math.round(u.y + (o - 0.5) * 40)
  };
}
function La(t, s, n) {
  if (t && typeof t.querySelector == "function") {
    const i = s.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (o) {
      const u = t.getBoundingClientRect(), c = o.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const y = s.relativeOffset?.x ?? 0.5, p = s.relativeOffset?.y ?? 0.5, f = c.left - u.left + c.width * y, v = c.top - u.top + c.height * p, k = Math.max(24, u.width - 320), T = Math.max(24, u.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(k, f))),
          y: Math.round(Math.max(12, Math.min(T, v)))
        };
      }
    }
  }
  return za(s.targetAnchor, n, s.relativeOffset);
}
function qt(t, s) {
  const n = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(n))
    return !0;
  const i = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return s - n <= i;
}
function js({
  presence: t,
  containerRef: s,
  hidden: n = !1,
  nowMs: i
}) {
  const [o, u] = d.useState(
    () => i ?? Date.now()
  ), [c, y] = d.useState(0), p = i ?? o;
  d.useEffect(() => {
    if (i !== void 0 || t.length === 0) return;
    u(Date.now());
    const v = setInterval(() => {
      u(Date.now());
    }, 1e3);
    return () => clearInterval(v);
  }, [i, t]), d.useEffect(() => {
    if (typeof window > "u") return;
    const v = () => y((T) => T + 1);
    window.addEventListener("resize", v);
    const k = typeof requestAnimationFrame == "function" ? requestAnimationFrame(v) : null;
    return () => {
      window.removeEventListener("resize", v), k !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(k);
    };
  }, [t, n]);
  const f = d.useMemo(
    () => t.filter((v) => qt(v, p)).map((v, k) => ({
      bot: v,
      point: La(s?.current, v, k)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, p, s, c]
  );
  return n || f.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: f.map(({ bot: v, point: k }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${v.status}`,
          "data-testid": `bot-cursor-${v.botId}`,
          "data-bot-role": v.role,
          "data-target-anchor": v.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${k.x}px, ${k.y}px, 0)`,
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
                    fill: v.colorHex,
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
                  background: v.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: v.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: v.actionBubbleZh })
                ]
              }
            )
          ]
        },
        v.botId
      ))
    }
  );
}
const Ua = 8;
function Bt(t) {
  let s = !0, n = !1;
  const i = () => {
    n || (n = !0, t.onEndTransaction?.());
  }, o = (p) => {
    s && t.onMove(p);
  }, u = () => {
    t.windowTarget.removeEventListener("pointermove", o), t.windowTarget.removeEventListener("pointerup", y), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (s) {
      s = !1, u();
      try {
        t.onAbort();
      } finally {
        i();
      }
    }
  }, y = () => {
    if (s) {
      s = !1, u();
      try {
        t.onCommit();
      } catch (p) {
        t.onCommitError?.(p);
      } finally {
        i();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", o), t.windowTarget.addEventListener("pointerup", y), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => s,
    dispose: () => {
      c();
    }
  };
}
function Va() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (s, n, i) => s === "Enter" ? t ? !1 : (t = !0, n(), !0) : s === "Escape" ? t ? !1 : (t = !0, i(), !0) : !1,
    handleExplicitSave: (s) => t ? !1 : (t = !0, s(), !0),
    handleBlur: (s, n) => t || s ? !1 : (t = !0, n(), !0)
  };
}
function Ha(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const s = t.tagName;
  return s === "INPUT" || s === "TEXTAREA" || s === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Ka(t, s) {
  const n = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, i = /* @__PURE__ */ new Map();
  for (const o of t) {
    n[o.kind] += 1;
    const u = n[o.kind];
    if (o.kind === "video") {
      const c = `V${u}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? u === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (o.kind === "take-candidates") {
      const c = `T${u}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (o.kind === "audio") {
      const c = `A${u}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? u === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${u}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
      });
    }
  }
  return i;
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
function Ga(t, s) {
  const n = Math.max(1, Qe(t, s)), o = Math.max(0, t.sourceRange.startTime.value) + n;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, c);
  }
  const u = t.metadata?.mediaDurationFrames;
  return typeof u == "number" && Number.isFinite(u) && u > 0 ? Math.max(o, Math.round(u)) : o;
}
function qa(t, s) {
  const n = t >= 0 ? "+" : "", i = (t / Math.max(1, s)).toFixed(2);
  return `${n}${t}f / ${n}${i}s`;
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
function ys({
  locale: t,
  project: s,
  tracks: n,
  playhead: i,
  selectedClipId: o,
  botPresence: u,
  botActions: c,
  canUndo: y = !1,
  canRedo: p = !1,
  lastTimelineError: f = null,
  nowMs: v,
  onSelectClip: k,
  onScrubPlayhead: T,
  onSplitAtPlayhead: H,
  onSplitClipAtFrame: K,
  onMoveClip: z,
  onTrimClip: I,
  onRippleDeleteClip: M,
  onCloseTrackGaps: D,
  onSnapCutsToBeats: P,
  onToggleTrackSolo: W,
  onToggleTrackMute: $,
  onToggleTrackLock: x,
  onAddVideoTrack: _,
  onAddAudioTrack: G,
  onInsertMediaClip: B,
  onUpsertSubtitleCue: h,
  onUndo: b,
  onRedo: q,
  onBeginTimelineTransaction: oe,
  onEndTimelineTransaction: le
}) {
  const [U, se] = d.useState("select"), [te, g] = d.useState(!0), [de, ue] = d.useState(1), [ge, F] = d.useState(!1), [Q, ce] = d.useState(null), [ye, ke] = d.useState(
    null
  ), [_e, $e] = d.useState(null), [Fe, Ce] = d.useState(null), [Pe, Ue] = d.useState(null), [Xe, Ve] = d.useState(
    () => v ?? Date.now()
  ), me = d.useRef(null), ve = d.useRef(null), pe = d.useRef(null), ne = d.useRef(null);
  ne.current = _e;
  const X = d.useRef(null);
  X.current = Fe;
  const we = d.useRef(
    Va()
  ), he = d.useRef(null), Ee = d.useRef(null), Ie = v ?? Xe;
  d.useEffect(() => {
    if (v !== void 0 || u.length === 0) return;
    Ve(Date.now());
    const r = setInterval(() => {
      Ve(Date.now());
    }, 1e3);
    return () => clearInterval(r);
  }, [v, u]), d.useEffect(() => () => {
    he.current?.dispose(), he.current = null, ve.current && clearTimeout(ve.current), pe.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(pe.current);
  }, []);
  const xe = d.useCallback((r) => {
    Ue(r), ve.current && clearTimeout(ve.current), ve.current = setTimeout(() => {
      Ue(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!f) {
      Ee.current = null;
      return;
    }
    f !== Ee.current && (Ee.current = f, xe(f));
  }, [f, xe]);
  const A = s.settings.fps, ee = Fa(s, 15), m = d.useMemo(
    () => n.reduce((r, N) => r + N.clips.length, 0),
    [n]
  ) === 0, l = d.useMemo(
    () => Ka(n, t),
    [n, t]
  ), S = d.useMemo(() => Ea(s), [s]), O = d.useMemo(
    () => S.filter((r) => r.isDownbeat).map((r) => r.frame),
    [S]
  ), be = d.useMemo(
    () => na(s),
    [s]
  ), st = d.useMemo(
    () => Da(ee, A, de),
    [ee, A, de]
  ), Ge = Math.min(
    100,
    Math.max(0, i.value / Math.max(1, ee) * 100)
  ), Ye = d.useCallback(
    (r) => {
      const N = r && r > 0 ? r : me.current?.getBoundingClientRect().width || 960, j = Math.max(1, ee / Math.max(1, A));
      return Math.max(10, N / j);
    },
    [ee, A]
  ), et = d.useCallback(
    (r) => {
      const N = [];
      for (const j of n)
        for (const R of j.clips) {
          if (r && R.id === r) continue;
          const L = R.timelineStart.value, ie = L + Qe(R, A);
          N.push(L, ie);
        }
      return N;
    },
    [n, A]
  ), Ae = d.useCallback(
    (r, N) => ia({
      rawFrame: r,
      snappingEnabled: te,
      snapTolerancePx: Ua,
      zoomPxPerSec: Ye(N?.laneWidthPx),
      fps: A,
      playheadFrame: N?.excludePlayhead ? -1 : i.value,
      clipEdgeFrames: et(N?.excludeClipId),
      downbeatFrames: O
    }),
    [
      te,
      Ye,
      A,
      i.value,
      et,
      O
    ]
  ), Be = d.useCallback(
    (r) => r ? n.find((N) => N.clips.some((j) => j.id === r)) ?? null : null,
    [n]
  ), fe = d.useCallback(
    (r) => {
      if (!r || !r.locked) return !1;
      const j = l.get(r.id)?.shortLabel ?? r.name;
      return xe(
        t === "zh-CN" ? `「${j}」轨道已锁定，请先解锁后再编辑` : `Track "${j}" is locked. Unlock it before editing.`
      ), !0;
    },
    [l, xe, t]
  ), lt = d.useCallback(() => {
    if (!o) return;
    const r = Be(o);
    fe(r) || H(o);
  }, [o, Be, fe, H]), dt = d.useCallback(() => {
    if (!o || !M) return;
    const r = Be(o);
    fe(r) || (M(o), xe(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    M,
    Be,
    fe,
    xe,
    t
  ]), ht = d.useCallback(() => {
    const r = Be(o), N = r && r.kind === "video" ? r : n.find((j) => j.kind === "video") ?? n[0];
    N && (fe(N) || D(N.id));
  }, [o, Be, n, fe, D]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const r = (N) => {
      if (Ha(N.target)) return;
      const j = N.key.toLowerCase();
      if ((N.metaKey || N.ctrlKey) && j === "b") {
        N.preventDefault(), lt();
        return;
      }
      if (!(N.metaKey || N.ctrlKey || N.altKey)) {
        if (N.shiftKey && j === "z") {
          N.preventDefault(), ue(1);
          return;
        }
        if (j === "a" || j === "v") {
          N.preventDefault(), se("select"), ce(null);
          return;
        }
        if (j === "b") {
          N.preventDefault(), se("blade");
          return;
        }
        if (j === "n") {
          N.preventDefault(), g((R) => !R);
          return;
        }
        (N.key === "Delete" || N.key === "Backspace") && o && M && (N.preventDefault(), dt());
      }
    };
    return window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r);
  }, [
    lt,
    dt,
    o,
    M
  ]);
  const nt = d.useCallback(
    (r, N) => {
      const j = Math.max(1, N.width), R = Math.min(1, Math.max(0, (r - N.left) / j)), L = Math.round(R * ee), ie = Ae(L, {
        excludePlayhead: !0,
        laneWidthPx: j
      });
      ke(ie.guideFrame), T(Le(ie.frame, A));
    },
    [ee, Ae, T, A]
  ), bt = (r) => {
    if (r.button !== 0) return;
    const N = me.current;
    if (!N) return;
    r.preventDefault(), he.current?.dispose(), he.current = null;
    let j = null;
    const R = () => {
      pe.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(pe.current), pe.current = null), j = null;
    }, L = () => {
      pe.current = null, !(j === null || !me.current) && (nt(j, me.current.getBoundingClientRect()), j = null);
    }, ie = Bt({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: oe,
      onEndTransaction: () => {
        he.current = null, le?.();
      },
      onMove: (w) => {
        j = w.clientX, typeof requestAnimationFrame == "function" ? pe.current === null && (pe.current = requestAnimationFrame(L)) : L();
      },
      onCommit: () => {
        const w = j;
        R(), w !== null && me.current && nt(w, me.current.getBoundingClientRect()), ke(null);
      },
      onAbort: () => {
        R(), ke(null);
      },
      onCommitError: (w) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", w);
      }
    });
    he.current = ie;
    try {
      const w = N.getBoundingClientRect();
      nt(r.clientX, w);
    } catch (w) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", w), ie.dispose();
    }
  }, qe = (r, N, j, R) => {
    if (r.button !== 0 || U === "blade" && N === "move" || (r.stopPropagation(), fe(j))) return;
    he.current?.dispose(), he.current = null;
    const ie = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), w = Math.max(1, ie?.width ?? 960), Y = R.timelineStart.value, Ne = Math.max(1, Qe(R, A)), Se = Y + Ne, ze = Math.max(0, R.sourceRange.startTime.value), Je = Ga(R, A);
    let Re = 0, V;
    if (j.kind === "video" || j.kind === "subtitle")
      for (const Z of j.clips) {
        if (Z.id === R.id) continue;
        const a = Z.timelineStart.value, C = a + Qe(Z, A);
        C <= Y && C > Re && (Re = C), a >= Se && (V === void 0 || a < V) && (V = a);
      }
    k(R.id);
    const re = {
      kind: N,
      clipId: R.id,
      sourceTrackId: j.id,
      sourceTrackKind: j.kind,
      startClientX: r.clientX,
      origStartFrame: Y,
      origDurationFrames: Ne,
      origSourceInFrame: ze,
      mediaDurationFrames: Je,
      minNeighborStartFrame: Re,
      maxNeighborEndFrame: V,
      laneWidthPx: w,
      currentStartFrame: Y,
      currentDurationFrames: Ne,
      targetTrackId: j.id,
      targetTrackKind: j.kind,
      deltaFrames: 0
    };
    $e(re), ne.current = re;
    const ae = (Z) => {
      const a = ne.current;
      if (!a) return;
      const C = Z.clientX - a.startClientX, J = Math.round(C / a.laneWidthPx * ee);
      if (a.kind === "move") {
        const E = Math.max(0, a.origStartFrame + J), je = Ae(E, {
          excludeClipId: a.clipId,
          laneWidthPx: a.laneWidthPx
        });
        ke(je.guideFrame);
        let Me = a.targetTrackId, Ze = a.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Yt = document.elementsFromPoint(
            Z.clientX,
            Z.clientY
          );
          for (const Jt of Yt) {
            const Tt = Jt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Tt) {
              const wt = n.find((Qt) => Qt.id === Tt);
              wt && (Me = wt.id, Ze = wt.kind);
              break;
            }
          }
        }
        const mt = {
          ...a,
          currentStartFrame: je.frame,
          targetTrackId: Me,
          targetTrackKind: Ze,
          deltaFrames: je.frame - a.origStartFrame
        };
        ne.current = mt, $e(mt);
      } else if (a.kind === "trim-in") {
        const E = a.origStartFrame + J, je = Ae(E, {
          excludeClipId: a.clipId,
          laneWidthPx: a.laneWidthPx
        }), Me = Et({
          edge: "in",
          currentStartFrame: a.origStartFrame,
          currentEndFrame: a.origStartFrame + a.origDurationFrames,
          currentSourceInFrame: a.origSourceInFrame,
          currentSourceOutFrame: a.origSourceInFrame + a.origDurationFrames,
          mediaDurationFrames: a.mediaDurationFrames,
          requestedFrame: je.frame,
          fps: A,
          minStartFrame: a.minNeighborStartFrame
        });
        ke(je.snapped ? Me.clampedFrame : null);
        const Ze = {
          ...a,
          currentStartFrame: Me.nextStartFrame,
          currentDurationFrames: Me.nextEndFrame - Me.nextStartFrame,
          deltaFrames: Me.nextStartFrame - a.origStartFrame
        };
        ne.current = Ze, $e(Ze);
      } else {
        const E = a.origStartFrame + a.origDurationFrames, je = E + J, Me = Ae(je, {
          excludeClipId: a.clipId,
          laneWidthPx: a.laneWidthPx
        }), Ze = Et({
          edge: "out",
          currentStartFrame: a.origStartFrame,
          currentEndFrame: E,
          currentSourceInFrame: a.origSourceInFrame,
          currentSourceOutFrame: a.origSourceInFrame + a.origDurationFrames,
          mediaDurationFrames: a.mediaDurationFrames,
          requestedFrame: Me.frame,
          fps: A,
          maxEndFrame: a.maxNeighborEndFrame
        });
        ke(Me.snapped ? Ze.clampedFrame : null);
        const mt = {
          ...a,
          currentDurationFrames: Ze.nextEndFrame - Ze.nextStartFrame,
          deltaFrames: Ze.nextEndFrame - E
        };
        ne.current = mt, $e(mt);
      }
    }, Te = Bt({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: oe,
      onEndTransaction: () => {
        he.current = null, le?.();
      },
      onMove: ae,
      onAbort: () => {
        ne.current = null, $e(null), ke(null);
      },
      onCommit: () => {
        const Z = ne.current;
        if (ne.current = null, $e(null), ke(null), !!Z)
          if (Z.kind === "move") {
            const a = n.find(
              (C) => C.id === Z.targetTrackId
            );
            a && a.kind !== Z.sourceTrackKind ? xe(
              t === "zh-CN" ? `「${zt(Z.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${Z.sourceTrackKind} clip onto ${a.kind} track`
            ) : a && a.locked ? fe(a) : z && (Z.currentStartFrame !== Z.origStartFrame || Z.targetTrackId !== Z.sourceTrackId) && z(
              Z.clipId,
              Z.targetTrackId,
              Le(Z.currentStartFrame, A)
            );
          } else Z.kind === "trim-in" && I ? Z.deltaFrames !== 0 && I(
            Z.clipId,
            "in",
            Le(Z.deltaFrames, A)
          ) : Z.kind === "trim-out" && I && Z.deltaFrames !== 0 && I(
            Z.clipId,
            "out",
            Le(Z.deltaFrames, A)
          );
      },
      onCommitError: (Z) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", Z), xe(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    he.current = Te;
  }, vt = (r, N) => {
    const j = N.timelineStart.value, R = Math.max(1, Qe(N, A)), L = j + R, w = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let Y;
    if (w && w.width > 0) {
      const ze = Math.min(
        1,
        Math.max(0, (r.clientX - w.left) / w.width)
      );
      Y = Math.round(ze * ee);
    } else
      Y = Math.round(j + R / 2);
    const Ne = Ae(Y, {
      excludeClipId: N.id,
      laneWidthPx: w?.width
    }), Se = Ft(A);
    return R >= Se * 2 ? Math.min(L - Se, Math.max(j + Se, Ne.frame)) : Math.min(L - 1, Math.max(j + 1, Ne.frame));
  }, xt = (r, N, j) => {
    if (U === "blade") {
      if (r.stopPropagation(), fe(N)) return;
      const R = j.timelineStart.value, L = Math.max(1, Qe(j, A)), ie = R + L, w = Ft(A), Y = Q && Q.clipId === j.id ? Q.frame : vt(r, j);
      if (L < w * 2 || Y - R < w || ie - Y < w) {
        xe(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${w} 帧` : `Cannot split: both resulting segments must be at least ${w} frames`
        ), ce(null);
        return;
      }
      K ? K(j.id, Y) : (T(Le(Y, A)), H(j.id)), ce(null);
      return;
    }
    k(j.id);
  }, We = (r, N, j) => {
    if (!B) return;
    const R = r.kind === "audio" ? "audio" : "video", L = N ? n.find((w) => w.id === N) : (() => {
      const w = n.filter((Ne) => Ne.kind === R);
      return w.find((Ne) => !Ne.locked) ?? w[0];
    })();
    if (!L) return;
    if (L.kind !== R) {
      xe(
        t === "zh-CN" ? `「${r.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${zt(L.kind)}」轨道` : `Incompatible track kind for ${r.label}`
      );
      return;
    }
    if (fe(L)) return;
    B(L.id, {
      mediaAssetId: r.mediaAssetId,
      label: r.label,
      kind: r.kind,
      atFrame: j ?? i.value,
      durationFrames: Math.min(r.durationFrames, Math.round(A * 4)),
      mode: "insert"
    });
    const ie = l.get(L.id);
    xe(
      t === "zh-CN" ? `已将素材插入到 ${ie?.shortLabel ?? L.name}` : `Inserted media onto ${ie?.shortLabel ?? L.name}`
    );
  }, it = (r, N) => {
    r.preventDefault();
    const j = r.dataTransfer?.getData("application/x-ovs-media");
    if (j)
      try {
        const R = JSON.parse(j), L = r.currentTarget.getBoundingClientRect(), ie = L.width > 0 ? Math.min(1, Math.max(0, (r.clientX - L.left) / L.width)) : 0, w = Math.round(ie * ee);
        We(R, N.id, w);
      } catch {
      }
  }, Oe = d.useCallback(() => {
    const r = X.current;
    if (!r || !h) {
      X.current = null, Ce(null);
      return;
    }
    const N = r.text.trim();
    if (!N) {
      X.current = null, Ce(null);
      return;
    }
    const j = Math.max(0, Math.round(r.startFrame)), R = Math.max(j + 1, Math.round(r.endFrame));
    X.current = null, Ce(null), h(r.trackId, r.clipId, {
      id: r.cueId,
      range: Mt(
        Le(j, A),
        Le(R - j, A)
      ),
      text: N
    });
  }, [h, A]), tt = d.useCallback(() => {
    X.current = null, Ce(null);
  }, []), ct = (r) => {
    if (fe(r) || !h) return;
    const N = r.clips[0];
    if (!N) return;
    const j = Math.max(0, i.value), R = Math.max(12, Math.round(A * 2)), L = `cue_custom_${Date.now().toString(36).slice(-5)}`, ie = {
      id: L,
      range: Mt(
        Le(j, A),
        Le(R, A)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    h(r.id, N.id, ie), we.current.open();
    const w = {
      trackId: r.id,
      clipId: N.id,
      cueId: L,
      text: ie.text,
      startFrame: j,
      endFrame: j + R
    };
    X.current = w, Ce(w);
  }, rt = u.filter(
    (r) => qt(r, Ie)
  ), Ke = c.slice(-3).reverse(), De = Ke.length > 0 ? Ke.map((r) => ({
    id: r.id,
    name: at[r.role].displayNameZh,
    color: at[r.role].colorHex,
    text: r.summaryZh
  })) : rt.map((r) => ({
    id: r.botId,
    name: r.displayNameZh,
    color: r.colorHex,
    text: r.actionBubbleZh
  })), ut = (r) => rt.find((N) => N.targetAnchor === r) ?? null, Ct = (r) => {
    const N = Aa(r.id, 36), j = N.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${j} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: N.map((R, L) => {
          const ie = Math.max(2, R * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: L * 4 + 0.5,
              y: (14 - ie) / 2,
              width: 2.5,
              height: ie,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            L
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${U === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": U,
      "data-snapping-enabled": te ? "true" : "false",
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: t === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: De.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: t === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : De.map((r) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Pe && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Pe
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
                  className: `aio-tool-btn ${U === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": U === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    se("select"), ce(null);
                  },
                  children: t === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${U === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": U === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => se("blade"),
                  children: t === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${te ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": te,
                title: "磁吸对齐开关 (N)",
                onClick: () => g((r) => !r),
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
                disabled: m || !o,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: lt,
                children: t === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: m || !o || !M,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: dt,
                children: t === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: m,
                onClick: ht,
                children: t === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: m,
                onClick: P,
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
                disabled: !y || !b,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => b?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !p || !q,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => q?.(),
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ge ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": ge,
                onClick: () => F((r) => !r),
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
                children: jt(i)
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
                max: ee,
                step: 1,
                value: i.value,
                onChange: (r) => T(Le(Number(r.target.value), A))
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
                  value: de,
                  onChange: (r) => ue(Number(r.target.value))
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(de * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => ue(1),
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] })
          ] })
        ] }),
        ge && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: be.map((r) => {
            const N = ot(r.label), j = (r.durationFrames / Math.max(1, A)).toFixed(1);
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
                      onClick: () => We(r),
                      children: t === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              r.mediaAssetId
            );
          }) })
        ] }),
        m && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: t === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: de > 1 ? `${Math.round(de * 100)}%` : "100%" },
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
                    ref: me,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": ee,
                    "aria-valuenow": i.value,
                    tabIndex: 0,
                    onPointerDown: bt,
                    children: [
                      st.map((r) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${r.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${r.pct}%` },
                          children: r.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: r.label })
                        },
                        r.frame
                      )),
                      ye !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, ye / Math.max(1, ee) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${Ge}%` },
                          title: jt(i)
                        }
                      )
                    ]
                  }
                )
              ] }),
              n.map((r) => {
                const N = l.get(r.id), j = N?.anchor ?? `track:${r.id}`, R = N?.shortLabel ?? r.name, L = ut(j), ie = _e !== null && _e.kind === "move" && _e.targetTrackId === r.id && _e.sourceTrackId !== r.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${r.locked ? "aio-track-locked" : ""} ${ie ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${r.id}`,
                    "data-track-id": r.id,
                    "data-track-kind": r.kind,
                    "data-track-locked": r.locked ? "true" : "false",
                    "data-ovs-target": j,
                    style: L ? {
                      boxShadow: `inset 0 0 0 1.5px ${L.colorHex}`,
                      background: `${L.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: R }),
                          L && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${j}`,
                              style: { background: L.colorHex },
                              children: L.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          r.kind === "subtitle" && h && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => ct(r),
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
                              onClick: () => W?.(r.id),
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
                              onClick: () => $(r.id),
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
                              onClick: () => x(r.id),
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
                          onDragOver: (w) => w.preventDefault(),
                          onDrop: (w) => it(w, r),
                          onMouseLeave: () => {
                            Q?.trackId === r.id && ce(null);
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
                            S.filter((w) => w.isDownbeat).map((w) => {
                              const Y = Math.min(
                                100,
                                w.frame / Math.max(1, ee) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${Y}%` },
                                  "aria-hidden": "true"
                                },
                                `${r.id}-${w.id}`
                              );
                            }),
                            ye !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, ye / Math.max(1, ee) * 100)}%`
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
                                  left: `${Math.min(100, Q.frame / Math.max(1, ee) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${Ge}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            r.kind === "subtitle" ? r.clips.flatMap(
                              (w) => w.subtitleCues.map((Y) => {
                                const Ne = Y.range.startTime.value, Se = Math.max(1, Y.range.duration.value), ze = Ne / Math.max(1, ee) * 100, Je = Math.max(
                                  8,
                                  Se / Math.max(1, ee) * 100
                                ), Re = Fe !== null && Fe.cueId === Y.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Re ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${Y.id}`,
                                    style: {
                                      left: `${ze}%`,
                                      width: `${Je}%`,
                                      opacity: r.muted ? 0.45 : 1
                                    },
                                    onClick: () => k(w.id),
                                    onDoubleClick: (V) => {
                                      if (V.stopPropagation(), fe(r)) return;
                                      we.current.open();
                                      const re = {
                                        trackId: r.id,
                                        clipId: w.id,
                                        cueId: Y.id,
                                        text: Y.text,
                                        startFrame: Ne,
                                        endFrame: Ne + Se
                                      };
                                      X.current = re, Ce(re);
                                    },
                                    children: Re ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (V) => V.stopPropagation(),
                                        onPointerDown: (V) => V.stopPropagation(),
                                        onBlur: (V) => {
                                          const re = V.relatedTarget, ae = !!(re && V.currentTarget.contains(re));
                                          we.current.handleBlur(
                                            ae,
                                            Oe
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
                                              value: Fe.text,
                                              onChange: (V) => {
                                                const re = V.target.value;
                                                Ce((ae) => {
                                                  const Te = ae ? { ...ae, text: re } : null;
                                                  return X.current = Te, Te;
                                                });
                                              },
                                              onKeyDown: (V) => {
                                                (V.key === "Enter" || V.key === "Escape") && (V.preventDefault(), we.current.handleKeyDown(
                                                  V.key,
                                                  Oe,
                                                  tt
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
                                              value: Fe.startFrame,
                                              onChange: (V) => {
                                                const re = Number(V.target.value);
                                                Ce((ae) => {
                                                  const Te = ae ? { ...ae, startFrame: re } : null;
                                                  return X.current = Te, Te;
                                                });
                                              },
                                              onKeyDown: (V) => {
                                                (V.key === "Enter" || V.key === "Escape") && (V.preventDefault(), we.current.handleKeyDown(
                                                  V.key,
                                                  Oe,
                                                  tt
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
                                              value: Fe.endFrame,
                                              onChange: (V) => {
                                                const re = Number(V.target.value);
                                                Ce((ae) => {
                                                  const Te = ae ? { ...ae, endFrame: re } : null;
                                                  return X.current = Te, Te;
                                                });
                                              },
                                              onKeyDown: (V) => {
                                                (V.key === "Enter" || V.key === "Escape") && (V.preventDefault(), we.current.handleKeyDown(
                                                  V.key,
                                                  Oe,
                                                  tt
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
                                                we.current.handleExplicitSave(
                                                  Oe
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
                                        children: Y.text
                                      }
                                    )
                                  },
                                  Y.id
                                );
                              })
                            ) : r.clips.map((w) => {
                              const Y = _e?.clipId === w.id, Ne = Y ? _e.currentStartFrame : w.timelineStart.value, Se = Y ? _e.currentDurationFrames : Math.max(1, Qe(w, A)), ze = Ne / Math.max(1, ee) * 100, Je = Math.max(
                                4,
                                Se / Math.max(1, ee) * 100
                              ), Re = w.id === o, V = `clip:${w.id}`, re = ut(V);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Re,
                                  "data-testid": `timeline-clip-${w.id}`,
                                  "data-clip-start-frame": Ne,
                                  "data-clip-duration-frames": Se,
                                  "data-ovs-target": V,
                                  className: `timeline-clip ${Za(r.kind)} ${Re ? "clip-selected" : ""} ${Y ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${ze}%`,
                                    width: `${Je}%`,
                                    opacity: r.muted ? 0.45 : 1,
                                    ...re ? {
                                      borderColor: re.colorHex,
                                      boxShadow: `0 0 0 1.5px ${re.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (ae) => qe(ae, "move", r, w),
                                  onMouseMove: (ae) => {
                                    if (U !== "blade" || r.locked) return;
                                    const Te = vt(ae, w);
                                    ce({
                                      trackId: r.id,
                                      clipId: w.id,
                                      frame: Te
                                    });
                                  },
                                  onClick: (ae) => xt(ae, r, w),
                                  onKeyDown: (ae) => {
                                    (ae.key === "Enter" || ae.key === " ") && (ae.preventDefault(), k(w.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${w.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ae) => qe(ae, "trim-in", r, w)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: w.name }),
                                      re && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${w.id}`,
                                          style: { background: re.colorHex },
                                          children: re.displayNameZh
                                        }
                                      )
                                    ] }),
                                    r.kind === "audio" && Ct(w),
                                    Y && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: qa(_e.deltaFrames, A)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${w.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ae) => qe(ae, "trim-out", r, w)
                                      }
                                    )
                                  ]
                                },
                                w.id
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
function Xa(t, s) {
  return s ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Wt({
  locale: t,
  card: s,
  activePlan: n,
  conflictSession: i,
  autoApprovePolicy: o,
  conflictAuditLog: u,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: y,
  onSelectOption: p,
  onFreeformReply: f,
  onToggleSplitComparePatch: v,
  onToggleAutoApprovePolicy: k,
  onRollbackConflictAudit: T
}) {
  const [H, K] = d.useState(""), [z, I] = d.useState({}), M = Wa[s.triggerKind], D = o ?? ra, P = [...s.options].sort((h, b) => h.recommended && !b.recommended ? -1 : !h.recommended && b.recommended ? 1 : 0), W = n ? Math.round(
    n.steps.reduce((h, b) => {
      const q = z[b.stepId], oe = q?.enabledByUser ?? b.enabledByUser, le = !!q?.downgradeToLocal;
      return !oe || le || b.routeTier !== "external_paid_hero" ? h : h + b.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, $ = (h) => {
    h.preventDefault();
    const b = H.trim();
    b && (f(s, b), K(""));
  }, x = i?.candidates[0] ?? null, _ = ot(s.pausedNodeId), G = new Set(c), B = (u ?? []).filter(
    (h) => !G.has(h.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${M.toneClass}`,
      "data-testid": `needs-me-card-${s.triggerKind}`,
      "data-decision-id": s.decisionId,
      "data-paused-node": s.pausedNodeId,
      "data-orca-needs-you-sync": s.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": M.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? M.badgeZh : M.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${_}` : `Paused: ${_}` })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: s.contextSummaryZh }),
        s.triggerKind === "pre_generation_cost_approval" && n && /* @__PURE__ */ e.jsxs(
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
                    (W ?? n.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  n.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: n.steps.map((h) => {
                const b = z[h.stepId], q = b?.enabledByUser ?? h.enabledByUser, oe = !!b?.downgradeToLocal, le = Xa(h, oe);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${q ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${h.stepId}`,
                    "data-route-tier": oe ? "local_zero_cost" : h.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: q,
                            onChange: (U) => I((se) => ({
                              ...se,
                              [h.stepId]: {
                                ...se[h.stepId],
                                enabledByUser: U.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: h.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${le.cls}`, children: le.label }),
                        h.routeTier === "external_paid_hero" && !oe && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${h.stepId}`,
                            onClick: () => I((U) => ({
                              ...U,
                              [h.stepId]: {
                                ...U[h.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  h.stepId
                );
              }) })
            ]
          }
        ),
        s.triggerKind === "budget_cap_exceeded" && /* @__PURE__ */ e.jsxs(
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
        s.triggerKind === "multi_bot_conflict_decision" && i && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              i.cascadingConflict && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                i.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              i.status === "all_fail_qc" && i.failingQcItemsZh && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ e.jsx("ul", { children: i.failingQcItemsZh.map((h) => /* @__PURE__ */ e.jsx("li", { children: h }, h)) })
              ] }),
              x && i.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    x.score.weightedTotal,
                    " 分"
                  ] }),
                  v && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${y === x.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => v(
                        x.candidateId,
                        x.patchPayload
                      ),
                      children: y === x.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: x.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: x.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: x.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: x.score.narrativeIntegrityScore
                  }
                ].map((h) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: h.label }),
                    /* @__PURE__ */ e.jsx("span", { children: h.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${h.val}%` }
                    }
                  ) })
                ] }, h.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: i.candidates.map((h, b) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${h.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      b + 1,
                      " ",
                      h.origin === "hybrid_merged" ? "融合最优" : h.authorBotIds.map((q) => ot(q)).join(" + "),
                      " · ",
                      h.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      h.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                h.candidateId
              )) }),
              k && /* @__PURE__ */ e.jsx(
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
                        checked: D.mode === "authorized_bot_auto",
                        onChange: (h) => k(h.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      D.mode === "authorized_bot_auto" ? `开启 · >=${D.minOutcomeScore}分且领先+${D.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              B.length > 0 && T && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: B.slice(-2).map((h, b) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  b + 1,
                  " · ",
                  h.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${h.auditId}`,
                    onClick: () => T(h.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, h.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: s.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: P.map((h) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${h.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${h.optionId}`,
            "data-action-type": h.actionType,
            onClick: () => p(s, h, z),
            children: h.labelZh
          },
          h.optionId
        )) }),
        s.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: $, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${s.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: H,
              onChange: (h) => K(h.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const Ya = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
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
  return at[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Lt(t) {
  const s = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(s) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(s) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(s) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(s) ? "project" : "file";
}
function es(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function ks({
  locale: t,
  demoBusy: s,
  demoStatusMessage: n,
  pendingPatches: i,
  takeProposals: o,
  activeComparePatchId: u,
  activeCompareCandidateId: c = null,
  guardrailMessage: y,
  permissionMode: p = "ask_before_generating",
  budgetGuard: f = Kt,
  costLedger: v = [],
  activeExecutionPlan: k = null,
  pendingNeedsMeCards: T = [],
  conflictSessions: H = [],
  autoApprovePolicy: K,
  conflictAuditLog: z = [],
  rolledBackAuditIds: I = [],
  initialCostLedgerOpen: M = !1,
  roomTitle: D = null,
  roomMode: P = "local_builtin_studio",
  orcaConnected: W = !1,
  discoveredBots: $,
  defaultResponderBotId: x = "director-bot",
  roomMessages: _ = [],
  harnessManifest: G,
  continueInOrcaNote: B = null,
  queuedFollowUps: h = [],
  initialTeamMenuOpen: b = !1,
  initialMoreMenuOpen: q = !1,
  initialMembersPopoverOpen: oe = !1,
  onSetDefaultResponderBotId: le,
  onOpenManageBotsDrawer: U,
  onOpenImportOrcaGroupWizard: se,
  onOpenCreateTeamTemplateWizard: te,
  onContinueInOrca: g,
  onSendRoomMessage: de,
  onInterruptTurn: ue,
  onQueueFollowUp: ge,
  onRunFourBotDemo: F,
  onSendInstruction: Q,
  onAcceptPatch: ce,
  onRetryPatch: ye,
  onRejectPatch: ke,
  onToggleComparePatch: _e,
  onPromoteTakeProposal: $e,
  onChangePermissionMode: Fe,
  onUpdateBudgetCap: Ce,
  onSelectNeedsMeOption: Pe,
  onFreeformNeedsMeReply: Ue,
  onToggleSplitCompareCandidate: Xe,
  onToggleAutoApprovePolicy: Ve,
  onRollbackConflictAudit: me,
  shotRoutingPreview: ve = null,
  onOpenModelSettings: pe
}) {
  const [ne, X] = d.useState(""), [we, he] = d.useState(b), [Ee, Ie] = d.useState(q), [xe, A] = d.useState(
    oe
  ), [ee, He] = d.useState(M), [m, l] = d.useState([]), [S, O] = d.useState(!1), [be, st] = d.useState(""), [Ge, Ye] = d.useState(!1), [et, Ae] = d.useState(!1), [Be, fe] = d.useState(!1), [lt, dt] = d.useState({}), ht = d.useRef(null), nt = d.useRef(null), bt = d.useRef(null), qe = d.useRef(null), vt = Ht(v), xt = $ && $.length > 0 ? $ : oa(x), We = P === "orca_linked_group" ? xt.filter(
    (a) => a.origin === "orca_real_bot" && (a.linkState === "linked_ready" || a.linkState === "needs_mcp_setup")
  ) : xt.filter((a) => a.origin === "builtin_local_perspective"), it = We.filter(
    (a) => a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused
  ).length, Oe = it > 0 ? "orca_linked_group" : "local_builtin_studio", tt = We.find((a) => a.botId === x) ?? We[0] ?? null, ct = G ?? la({
    roomMode: Oe,
    orcaConnected: W,
    linkedBotCount: it
  }), rt = [..._].reverse().find(
    (a) => a.turnTrace && (a.turnTrace.state === "working" || a.turnTrace.state === "thinking" || a.turnTrace.state === "queued")
  ), Ke = () => {
    he(!1), Ie(!1), A(!1);
  }, De = () => {
    O(!1), fe(!1), Ye(!1), Ae(!1), He(!1);
  }, ut = we || Ee || xe || S || Be || Ge || et || ee;
  d.useEffect(() => {
    if (!ut) return;
    const a = (J) => {
      J.key === "Escape" && (Ke(), De());
    }, C = (J) => {
      const E = J.target;
      if (E instanceof Node) {
        if (!ht.current?.contains(E)) {
          Ke(), De();
          return;
        }
        nt.current?.contains(E) || Ke(), bt.current?.contains(E) || De();
      }
    };
    return document.addEventListener("keydown", a), document.addEventListener("mousedown", C), () => {
      document.removeEventListener("keydown", a), document.removeEventListener("mousedown", C);
    };
  }, [ut]);
  const Ct = (a) => {
    a && (a.style.height = "auto", a.style.height = `${Math.min(120, Math.max(40, a.scrollHeight))}px`);
  }, r = (a) => {
    X(a), a.startsWith("/") ? (Ye(!0), fe(!1), Ae(!1), He(!1)) : Ye(!1), /(?:^|\s)@[^\s"]*$/.test(a) ? (fe(!0), Ae(!1), He(!1)) : fe(!1);
  }, N = (a) => {
    const C = a.trim().replace(/^["']|["']$/g, "");
    if (!C) return;
    const J = C.split(/[/\\]/).pop() ?? C, E = {
      attachmentId: `att_${Date.now()}_${m.length + 1}`,
      kind: Lt(J),
      filePath: C,
      displayName: J
    };
    l(
      (je) => je.some((Me) => Me.filePath === C) ? je : [...je, E]
    ), st(""), O(!1);
  }, j = (a) => {
    a.preventDefault();
    const C = Array.from(a.dataTransfer?.files ?? []);
    if (C.length === 0) return;
    const J = C.map((E, je) => ({
      attachmentId: `att_drop_${Date.now()}_${je}`,
      kind: Lt(E.name),
      filePath: E.path || `/dropped/${E.name}`,
      displayName: E.name,
      ...E.type ? { mimeType: E.type } : {},
      ...Number.isFinite(E.size) ? { sizeBytes: E.size } : {}
    }));
    l((E) => [...E, ...J]);
  }, R = (a = !1) => {
    const C = ne.trim();
    if (!(!C && m.length === 0)) {
      if (a && ge) {
        ge(C), X(""), qe.current && (qe.current.style.height = "auto");
        return;
      }
      de ? de({
        content: C,
        ...m.length > 0 ? { attachments: m } : {}
      }) : Q(C), X(""), l([]), De(), qe.current && (qe.current.style.height = "auto");
    }
  }, L = (a) => {
    a.preventDefault(), R(!1);
  }, ie = (a) => {
    a.key === "Enter" && !a.shiftKey && !a.nativeEvent.isComposing && (a.preventDefault(), R(!!rt));
  }, w = (a) => {
    const C = a.displayName.replace(/\s+/g, ""), J = ne.replace(
      /(?:^|\s)@[^\s"]*$/,
      (E) => E.startsWith(" ") ? ` @${C} ` : `@${C} `
    );
    X(
      J === ne ? `${ne}@${C} ` : J
    ), fe(!1);
  }, Y = (a) => {
    dt((C) => ({
      ...C,
      [a]: !C[a]
    }));
  }, Ne = () => {
    Fe?.(p === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, Se = tt ? tt.displayName : "分镜导演", ze = ct.mcpServers[0], Je = D?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Re = Oe === "orca_linked_group" ? `${it} 位真实 Bot 已连接 · 默认负责人：${Se}` : `本地协作模式 · 默认负责人：${Se}（连接 Orca 后可切换真实团队）`, V = new Set(I), re = [...z].reverse().find((a) => !V.has(a.auditId)), ae = i.length > 0 || o.length > 0, Te = _.length > 0 || T.length > 0 || !!(ve && ve.length > 0) || !!(re && me), Z = `$${vt.toFixed(2)}/$${es(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: ht,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Oe,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: nt,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Oe === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Oe === "orca_linked_group" ? "green" : "muted",
                    title: Re,
                    "aria-label": Re
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: Je, children: Je }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": xe,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Se}）`,
                    onClick: () => {
                      const a = !xe;
                      Ke(), A(a);
                    },
                    children: [
                      We.length,
                      " 人"
                    ]
                  }
                ),
                T.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      T.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${we ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": we,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !we;
                      Ke(), he(a);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Ee ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Ee,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !Ee;
                      Ke(), Ie(a);
                    },
                    children: "···"
                  }
                )
              ] }),
              xe && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-members-popover",
                  "data-testid": "room-member-bar",
                  role: "list",
                  "aria-label": "协作成员列表",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-header-popover-head", children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "协作成员（默认：★ ",
                        Se,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Oe === "orca_linked_group" ? `${it} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    We.map((a) => {
                      const C = a.botId === tt?.botId, J = a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused, E = J ? "dot-ok" : a.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${C ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${a.botId}`,
                          "data-origin": a.origin,
                          "data-link-state": a.linkState,
                          "data-default-lead": String(C),
                          "data-online-dot": J ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${E}`,
                                  "data-testid": `member-dot-${a.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: a.displayName })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${C ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${a.botId}`,
                                title: C ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${a.displayName}）`,
                                "aria-label": `设 ${a.displayName} 为默认负责人`,
                                "aria-pressed": C,
                                onClick: () => {
                                  le?.(a.botId), A(!1);
                                },
                                children: C ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        a.botId
                      );
                    })
                  ]
                }
              ),
              we && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-header-menu",
                  "data-testid": "room-team-menu-popover",
                  role: "menu",
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-import-orca-group-btn",
                        onClick: () => {
                          he(!1), se?.();
                        },
                        children: "导入已有团队"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-create-team-template-btn",
                        onClick: () => {
                          he(!1), te?.();
                        },
                        children: "从模板创建团队"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-manage-studio-bots-btn",
                        onClick: () => {
                          he(!1), U?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "continue-in-orca-btn",
                        onClick: () => {
                          he(!1), g?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    ze && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ze.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: ze.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Ee && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-header-menu",
                  "data-testid": "room-more-menu-popover",
                  role: "menu",
                  children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-header-menu-section-label", children: "示例场景体验" }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-4bot-demo",
                        disabled: s,
                        onClick: () => {
                          Ie(!1), F("brand-15s-flagship");
                        },
                        children: "15s 品牌大片"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-tech-unboxing",
                        disabled: s,
                        onClick: () => {
                          Ie(!1), F("tech-unboxing-15s");
                        },
                        children: "科技新品开箱快剪 15s"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-mood-color",
                        disabled: s,
                        onClick: () => {
                          Ie(!1), F("mood-color-demo");
                        },
                        children: "情绪氛围短片调色演示"
                      }
                    ),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-header-menu-divider" }),
                    /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-cost-ledger-btn",
                        onClick: () => {
                          Ie(!1), De(), He((a) => !a);
                        },
                        children: [
                          "费用账本（",
                          Z,
                          "）"
                        ]
                      }
                    ),
                    pe && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          Ie(!1), pe();
                        },
                        children: "模型与密钥设置"
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            onClick: Ke,
            children: [
              B && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: B
                }
              ),
              n && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "bots-hub-status",
                  "data-banner-tone": "info",
                  children: n
                }
              ),
              y && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: y
                }
              ),
              !Te && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Ya.map((a) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      de ? de({ content: a }) : Q(a);
                    },
                    children: a
                  },
                  a
                )) })
              ] }),
              _.map((a) => {
                const C = a.turnTrace, J = !!lt[a.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${a.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${a.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: a.senderName }),
                        C && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${C.state}`,
                            "data-testid": `turn-state-pill-${a.messageId}`,
                            children: Ja[C.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: a.content }),
                      a.attachments && a.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: a.attachments.map((E) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        E.displayName
                      ] }, E.attachmentId)) }),
                      C?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${a.messageId}`,
                          children: [
                            "💭 ",
                            C.thinkingSummary
                          ]
                        }
                      ),
                      C && C.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${a.messageId}`,
                            "aria-expanded": J,
                            onClick: () => Y(a.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                C.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: J ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        J && /* @__PURE__ */ e.jsx(
                          "ul",
                          {
                            className: "ovs-tool-calls-list",
                            "data-testid": `turn-tool-calls-drawer-${a.messageId}`,
                            children: C.toolCalls.map((E) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                                /* @__PURE__ */ e.jsx("code", { children: E.toolName }),
                                /* @__PURE__ */ e.jsxs("span", { children: [
                                  Math.round(E.durationMs),
                                  "ms"
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                                "参数：",
                                E.argsPreview
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                                "结果：",
                                E.outputSummary
                              ] })
                            ] }, E.callId))
                          }
                        )
                      ] }),
                      C?.artifactLinks && C.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${a.messageId}`,
                          children: C.artifactLinks.map((E) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            E.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            E.labelZh
                          ] }, E.artifactId))
                        }
                      ),
                      C && (C.state === "working" || C.state === "thinking" || C.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${a.messageId}`,
                          onClick: () => ue?.(a.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  a.messageId
                );
              }),
              ve && ve.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        ve.reduce((a, C) => a + C.estimatedCostUsd, 0).toFixed(2)
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: ve.map((a, C) => {
                      const J = a.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${C + 1}`,
                          "data-channel": a.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              C + 1,
                              " 镜 ·",
                              " ",
                              a.shotSemanticClass === "title_typography" ? "标题字卡" : a.shotSemanticClass === "infographic_motion" ? "数据动效" : a.shotSemanticClass === "brand_endcard" ? "品牌落版" : a.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: J ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: J ? "本地动效 / AE · $0.00" : `${a.selectedModelIds.map((E) => ot(E)).join(" + ")} · $${a.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        a.shotId
                      );
                    }) })
                  ]
                }
              ),
              T.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: T.map((a) => {
                const C = a.conflictId ? H.find(
                  (E) => E.conflictId === a.conflictId
                ) ?? null : null, J = (a.planId && k?.planId === a.planId, k);
                return /* @__PURE__ */ e.jsx(
                  Wt,
                  {
                    locale: t,
                    card: a,
                    activePlan: J,
                    conflictSession: C,
                    autoApprovePolicy: K,
                    conflictAuditLog: z,
                    rolledBackAuditIds: I,
                    activeCompareCandidateId: c,
                    onSelectOption: (E, je, Me) => Pe?.(E, je, Me),
                    onFreeformReply: (E, je) => Ue?.(E, je),
                    onToggleSplitComparePatch: Xe,
                    onToggleAutoApprovePolicy: Ve,
                    onRollbackConflictAudit: me
                  },
                  a.decisionId
                );
              }) }),
              re && me && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      re.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      re.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => me(re.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Te && ae && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + o.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((a) => {
                    const C = Qa(a.authorBotId), J = u === a.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${a.patchId}`,
                        style: { borderLeftColor: C.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${C.colorHex}26`,
                                  color: C.colorHex,
                                  borderColor: `${C.colorHex}66`
                                },
                                children: C.displayNameZh
                              }
                            ),
                            /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: a.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${a.patchId}`,
                                onClick: () => ce(a.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${J ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${a.patchId}`,
                                onClick: () => _e(a.patchId),
                                children: J ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${a.patchId}`,
                                onClick: () => ye(a.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${a.patchId}`,
                                onClick: () => ke(a.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      a.patchId
                    );
                  }),
                  o.slice(0, 3).map((a) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${a.takeId}`,
                      style: {
                        borderLeftColor: at["director-bot"].colorHex
                      },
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
                              children: at["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: a.label }),
                        /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${a.takeId}`,
                            onClick: () => $e(a.clipId, a.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    a.id
                  ))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            ref: bt,
            className: "ovs-composer-dock",
            "data-testid": "bot-chat-form",
            onSubmit: L,
            onDragOver: (a) => a.preventDefault(),
            onDrop: j,
            children: [
              ee && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        f.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        Z
                      ] })
                    ] }),
                    Ce && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((a) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${f.runCostCapUsd === a.run ? "aio-btn-active" : ""}`,
                          onClick: () => Ce(a.run, a.proj),
                          children: a.label
                        },
                        a.label
                      )),
                      pe && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: pe,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    v.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: v.slice(-6).map((a) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        ot(a.stepId),
                        " ·",
                        " ",
                        ot(a.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (a.actualCostUsd ?? a.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, a.entryId)) })
                  ]
                }
              ),
              S && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-harness-inline-popover ovs-composer-upward-popover",
                  "data-testid": "harness-attach-popover",
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "text",
                        className: "aio-chat-input",
                        "data-testid": "harness-attach-path-input",
                        placeholder: "粘贴素材绝对路径（如 /Users/demo/hero.mp4）或直接拖入文件",
                        value: be,
                        onChange: (a) => st(a.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => N(be),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              Be && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: We.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${a.botId}`,
                      onClick: () => w(a),
                      children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          "@",
                          a.displayName
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { children: a.specialtySummary })
                      ]
                    },
                    a.botId
                  ))
                }
              ),
              Ge && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: ct.slashCommands.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${a.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${a.command.slice(1)}`,
                      disabled: !a.available,
                      onClick: () => {
                        X(`${a.command} `), Ye(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: a.command }),
                          /* @__PURE__ */ e.jsx("span", { children: a.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: a.available ? a.descriptionZh : a.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    a.command
                  ))
                }
              ),
              et && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: ct.installedSkills.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${a.skillId}`,
                      onClick: () => {
                        X(a.triggerPromptZh), Ae(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("strong", { children: a.labelZh }),
                        /* @__PURE__ */ e.jsx("span", { children: a.descriptionZh })
                      ]
                    },
                    a.skillId
                  ))
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-card", children: [
                m.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: m.map((a) => /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${a.attachmentId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            a.kind === "image" ? "🖼️" : a.kind === "video" ? "🎞️" : a.kind === "audio" ? "🎵" : "📄",
                            " ",
                            a.displayName
                          ] }),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${a.displayName}`,
                              onClick: () => l(
                                (C) => C.filter(
                                  (J) => J.attachmentId !== a.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      a.attachmentId
                    ))
                  }
                ),
                h.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      h.length,
                      "）：",
                      h[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: qe,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Se}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ne,
                    onChange: (a) => {
                      r(a.target.value), Ct(a.target);
                    },
                    onKeyDown: ie
                  }
                ),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-composer-toolbar",
                    "data-testid": "harness-composer-toolbar",
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-toolbar-left", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${S ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const a = !S;
                              De(), O(a);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Be ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const a = !Be;
                              De(), fe(a);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ge ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const a = !Ge;
                              De(), Ye(a);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${et ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const a = !et;
                              De(), Ae(a);
                            },
                            children: "✦"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${p === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": p,
                            "aria-pressed": p === "generate_without_asking",
                            title: p === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: Ne,
                            children: p === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${ee ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": ee,
                            title: `点击展开费用账本（单次上限 $${f.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const a = !ee;
                              De(), He(a);
                            },
                            children: Z
                          }
                        ),
                        rt ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => ue?.(rt.messageId),
                              children: "■"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-send-btn",
                              "data-testid": "harness-queue-followup-btn",
                              "aria-label": "队列追问",
                              title: "加入追问队列",
                              onClick: () => R(!0),
                              children: "↵"
                            }
                          )
                        ] }) : /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "submit",
                            className: "ovs-composer-send-btn",
                            "data-testid": "bot-chat-send-btn",
                            "aria-label": t === "zh-CN" ? "发送" : "Send",
                            title: "发送 (Enter)",
                            children: "↑"
                          }
                        )
                      ] })
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  );
}
const ft = 480, Nt = 270;
function _t(t, s) {
  const n = yt(t.rate), i = yt(s);
  return n.num === i.num && n.den === i.den ? t.value : Vt(t, s, "nearest").value;
}
function ts(t, s, n) {
  const i = Number.isFinite(n) && n > 0 ? n : 24, o = Math.max(0, _t(s, i)), u = t.filter((f) => f.kind === "subtitle");
  if (u.length === 0) return [];
  const c = u.some((f) => f.solo), y = u.filter(
    (f) => !f.muted && (!c || f.solo)
  ), p = [];
  for (const f of y)
    for (const v of f.clips)
      if (v.enabled)
        for (const k of v.subtitleCues) {
          if (!k.text || k.text.trim().length === 0) continue;
          const T = Math.max(0, _t(k.range.startTime, i)), H = Math.max(1, _t(k.range.duration, i)), K = T + H;
          T <= o && o < K && p.push(k);
        }
  return p;
}
function Cs({
  locale: t,
  project: s,
  activeClip: n,
  activeGraph: i,
  luts: o,
  playhead: u,
  isPlaying: c,
  canUndo: y,
  canRedo: p,
  cursorsHidden: f,
  splitCompareOpen: v,
  splitPositionPct: k,
  comparePatch: T,
  onTogglePlay: H,
  onUndo: K,
  onRedo: z,
  onToggleCursorsHidden: I,
  onToggleSplitCompare: M,
  onChangeSplitPosition: D
}) {
  const [P, W] = d.useState("16:9"), [$, x] = d.useState(!1), _ = d.useRef(null), G = d.useRef(null), B = d.useRef(null), h = d.useRef(null), b = d.useRef(null), [q, oe] = d.useState(!1), le = d.useMemo(() => kt(o), [o]), U = d.useMemo(
    () => ts(
      s.tracks,
      u,
      s.settings.fps
    ),
    [s.tracks, u, s.settings.fps]
  ), se = d.useMemo(() => {
    if (!v || !i)
      return null;
    const F = T ?? {
      patchId: "preview_split_synthetic",
      authorBotId: "visual-grade-bot",
      mode: "human_confirmed_apply",
      expectedRevision: s.revision,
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
      const Q = da(s, {
        ...F,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: Q.nodeGraphs.find((ye) => ye.id === i.id) ?? Q.nodeGraphs[0] ?? i,
        luts: kt(Q.luts),
        label: F.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: i,
        luts: le,
        label: F.summaryZh ?? "Bot 新方案"
      };
    }
  }, [v, i, T, s, le]);
  d.useEffect(() => {
    let F = !1;
    const Q = At(), ce = At();
    return h.current = Q, b.current = ce, Promise.all([
      Q.initialize(G.current),
      ce.initialize(B.current)
    ]).then(() => {
      F || oe(!0);
    }), () => {
      F = !0, Q.dispose(), ce.dispose(), h.current = null, b.current = null;
    };
  }, []), d.useEffect(() => {
    !q || !i || !Dt(i)?.ok || (Ot({
      graph: i,
      luts: le,
      activeClip: n,
      playhead: u,
      width: ft,
      height: Nt,
      renderer: h.current ?? void 0
    }), v && se && B.current && (b.current?.attachFallbackCanvas(B.current), Dt(se.graph)?.ok && Ot({
      graph: se.graph,
      luts: se.luts,
      activeClip: n,
      playhead: u,
      width: ft,
      height: Nt,
      renderer: b.current ?? void 0
    })));
  }, [
    q,
    i,
    le,
    n,
    u,
    v,
    se
  ]);
  const te = (F) => {
    const Q = _.current;
    if (!Q) return;
    const ce = Q.getBoundingClientRect();
    if (ce.width <= 0) return;
    const ye = Math.round(
      Math.max(0, Math.min(100, (F - ce.left) / ce.width * 100))
    );
    D(ye);
  }, g = (F) => {
    if (x(!0), typeof F.currentTarget.setPointerCapture == "function")
      try {
        F.currentTarget.setPointerCapture(F.pointerId);
      } catch {
      }
    te(F.clientX);
  }, de = (F) => {
    $ && te(F.clientX);
  }, ue = (F) => {
    if ($ && (x(!1), typeof F.currentTarget.releasePointerCapture == "function"))
      try {
        F.currentTarget.releasePointerCapture(F.pointerId);
      } catch {
      }
  }, ge = Math.max(0, Math.min(100, k));
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "aio-preview-stage",
      "data-testid": "zone-preview-stage",
      "data-ovs-target": "zone:preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-head", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: n?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-head-right", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${v ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": v,
                onClick: M,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !f,
                onClick: I,
                children: f ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: _,
              className: `aio-viewport-frame aio-aspect-${P.replace(":", "-")}`,
              "data-testid": "preview-viewport-frame",
              children: [
                /* @__PURE__ */ e.jsx(
                  "canvas",
                  {
                    ref: G,
                    width: ft,
                    height: Nt,
                    className: "aio-preview-canvas",
                    "data-testid": "compositor-preview-canvas",
                    "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                  }
                ),
                U.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "aio-preview-subtitle-overlay",
                    "data-testid": "preview-subtitle-overlay",
                    "aria-live": "polite",
                    children: U.map((F) => /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "aio-preview-subtitle-line",
                        "data-testid": `preview-subtitle-cue-${F.id}`,
                        children: F.text
                      },
                      F.id
                    ))
                  }
                ),
                v && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "aio-split-compare-overlay",
                    "data-testid": "split-compare-overlay",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-split-after-clip",
                          style: { clipPath: `inset(0 0 0 ${ge}%)` },
                          children: /* @__PURE__ */ e.jsx(
                            "canvas",
                            {
                              ref: B,
                              width: ft,
                              height: Nt,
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
                          "aria-valuenow": ge,
                          tabIndex: 0,
                          style: { left: `${ge}%` },
                          onPointerDown: g,
                          onPointerMove: de,
                          onPointerUp: ue,
                          onPointerCancel: ue,
                          onKeyDown: (F) => {
                            F.key === "ArrowLeft" ? (F.preventDefault(), D(Math.max(0, ge - 5))) : F.key === "ArrowRight" && (F.preventDefault(), D(Math.min(100, ge + 5)));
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
          v && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: ge,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (F) => D(Number(F.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              ge,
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
                disabled: !y,
                title: "撤销 (Cmd+Z)",
                onClick: K,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !p,
                title: "重做 (Cmd+Shift+Z)",
                onClick: z,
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
                onClick: H,
                children: c ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: jt(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((F) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${P === F ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${F}`,
              onClick: () => W(F),
              children: F
            },
            F
          )) })
        ] })
      ]
    }
  );
}
function ws({
  locale: t,
  open: s,
  project: n,
  activeClip: i,
  activeGraph: o,
  luts: u,
  onToggleOpen: c,
  onUpdateColorGrade: y,
  onUpdateLut3d: p,
  onUpdateAudioMix: f,
  onSnapCutsToBeats: v,
  onApplyMotionTemplate: k,
  onUpdateSubtitleCue: T
}) {
  const [H, K] = d.useState(
    Pt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), z = o?.nodes.find((b) => b.kind === "color_grade"), I = o?.nodes.find((b) => b.kind === "lut_3d"), M = z && z.kind === "color_grade" ? z.params : ca, D = kt(u), P = n.audioMixSpec, W = P && P.targetLufs <= -15 ? -16 : -14, $ = P?.ducking.enabled ?? !0, x = P?.ducking.attenuationDb ?? -8, _ = n.tracks.find((b) => b.kind === "subtitle"), G = _?.clips[0] ?? null, B = G?.subtitleCues[0] ?? null, h = (b) => {
    !o || !z || z.kind !== "color_grade" || y(o.id, z.id, {
      ...M,
      ...b
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${s ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": s,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: c,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: s ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: t === "zh-CN" ? "Pro 检查器（Bots 托管中）" : "Pro Inspector (Bots)" })
            ]
          }
        ),
        s && /* @__PURE__ */ e.jsxs(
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
                    M.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: M.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (b) => h({ exposure: Number(b.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    M.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: M.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (b) => h({ contrast: Number(b.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    M.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: M.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (b) => h({ saturation: Number(b.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    M.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: M.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (b) => h({ temperature: Number(b.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    M.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: M.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (b) => {
                        const q = Number(b.target.value);
                        h({ lift: [q, q, q] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    M.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: M.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (b) => {
                        const q = Number(b.target.value);
                        h({ gamma: [q, q, q] });
                      }
                    }
                  )
                ] }),
                I && I.kind === "lut_3d" && o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: I.params.lutId ?? "__none__",
                        onChange: (b) => p(
                          o.id,
                          I.id,
                          b.target.value === "__none__" ? null : b.target.value,
                          I.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          D.map((b) => /* @__PURE__ */ e.jsx("option", { value: b.id, children: b.title }, b.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(I.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: I.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (b) => p(
                          o.id,
                          I.id,
                          I.params.lutId,
                          Number(b.target.value)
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
                      className: `btn btn-secondary btn-compact ${W === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-14, $, x),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${W === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-16, $, x),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: $,
                      onChange: (b) => f(
                        W,
                        b.target.checked,
                        x
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    x,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: v,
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
                      value: H,
                      onChange: (b) => K(b.target.value),
                      children: Pt.map((b) => /* @__PURE__ */ e.jsx("option", { value: b.id, children: b.name }, b.id))
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      disabled: !i,
                      onClick: () => {
                        i && k(i.id, H);
                      },
                      children: "套用"
                    }
                  )
                ] }),
                _ && G && B && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      value: B.text,
                      onChange: (b) => T(_.id, G.id, {
                        ...B,
                        text: b.target.value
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
const as = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Ss({
  open: t,
  locale: s,
  projectName: n,
  orcaHostProbe: i,
  orcaConnection: o,
  botPresence: u,
  boundProjectPath: c,
  probing: y,
  onClose: p,
  onRecheckHost: f,
  onOpenOrcaApp: v,
  onBindAndWatchProject: k,
  onCopyText: T
}) {
  const [H, K] = d.useState(null), [z, I] = d.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const M = i?.status ?? "not_installed", D = i?.installPluginCommand ?? ua, P = c ?? o?.boundProjectPath ?? null, W = o?.liveSyncPhase ?? (P ? "watching" : "unbound"), $ = async () => {
    const _ = await T(D);
    K(
      _ ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${D}`
    );
  }, x = async () => {
    let _ = P;
    _ || (_ = await k());
    const G = _ ?? "/Users/creator/Projects/brand-promo.ovs.json", B = ma({
      projectFilePath: G,
      projectName: n,
      userIntentZh: z.trim() || "请四位 Bot 协同优化当前视频工程"
    }), h = await T(B);
    K(
      h ? `已复制多 Bot 协作指令（已嵌入工程路径：${G}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": M,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: i?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: p,
              children: "×"
            }
          )
        ] }),
        M === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: D }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void $(),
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
              disabled: y,
              onClick: f,
              children: y ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        M === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-open-app-btn",
                onClick: v,
                children: "一键打开 Orca"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: y,
                onClick: f,
                children: y ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        M === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: D }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void $(),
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
              disabled: y,
              onClick: f,
              children: y ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        M === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: as[W] ?? W })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (_) => {
              const G = at[_], B = u.find((h) => h.role === _);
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
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: B ? B.status === "waiting_approval" ? "待采纳" : B.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, _);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: P ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: z,
                onChange: (_) => I(_.target.value)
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
                  k().then((_) => {
                    _ && K(`已绑定并开启 Live Sync：${_}`);
                  });
                },
                children: P ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void x(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        H && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: H })
      ]
    }
  );
}
const ss = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Xt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function ns(t, s) {
  const n = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", i = `${s ?? ""} ${n}`.replace(/`/g, "").trim(), o = i.toUpperCase(), u = i.toLowerCase();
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
  const c = n.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !c || Xt.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
}
function pt(t, s) {
  const n = s.repoSlug.trim(), i = s.commitMessage.trim(), o = s.branchName.trim();
  switch (t) {
    case "init_backup":
      return {
        ...i ? { commitMessage: i } : {},
        ...n ? { repoFullName: n } : {}
      };
    case "connect_repo":
      return {
        ...n ? { repoFullName: n } : {},
        ...i ? { commitMessage: i } : {}
      };
    case "commit_version":
      return {
        ...i ? { commitMessage: i } : {}
      };
    case "create_variant_branch":
      return {
        branchName: o || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: i || "剪辑方案评审 PR"
      };
  }
}
function _s({
  open: t,
  locale: s,
  githubBinding: n,
  boundProjectPath: i,
  busy: o,
  statusMessage: u,
  onClose: c,
  onBindProject: y,
  onRunAction: p
}) {
  const [f, v] = d.useState(n?.repoFullName ?? ""), [k, T] = d.useState("variant/warm-cut"), [H, K] = d.useState("保存 15s 品牌大片剪辑版本"), z = d.useRef(n?.repoFullName);
  if (d.useEffect(() => {
    const $ = n?.repoFullName;
    $ && $ !== z.current && (z.current = $, v((x) => x.trim().length === 0 ? $ : x));
  }, [n?.repoFullName]), !t) return null;
  const I = n?.status ?? "not_connected", M = n?.pendingChangeSummary ?? [], D = {
    repoSlug: f,
    commitMessage: H,
    branchName: k
  }, P = n?.repoFullName ? `ovs-offline://github.com/${n.repoFullName}` : null, W = u ? Xt.test(u) ? ns(u) : u.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": I,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: ss[I] ?? I })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: c,
              children: "×"
            }
          )
        ] }),
        I === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: n?.authGuidanceText ? n.authGuidanceText.replace(/`/g, "") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                "请在终端运行 ",
                /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }),
                " ",
                "完成官方登录。工作台绝不采集、输入或保存任何明文 Token。"
              ] }) }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) })
            ]
          }
        ),
        !i && /* @__PURE__ */ e.jsxs(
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
                y && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: o,
                    onClick: () => void y(),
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
          i && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: i,
                children: i
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: n?.repoFullName ?? "未关联" })
          ] }),
          P && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: P })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: n?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              M.length,
              " 项"
            ] })
          ] }),
          n?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: n.lastCommitSha.slice(0, 10) })
          ] }),
          n?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: n.openPrUrl })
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
                value: f,
                onChange: ($) => v($.target.value)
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
                value: H,
                onChange: ($) => K($.target.value)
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
                value: k,
                onChange: ($) => T($.target.value)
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
              onClick: () => p(
                "init_backup",
                pt("init_backup", D)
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
              onClick: () => p(
                "connect_repo",
                pt("connect_repo", D)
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
              onClick: () => p(
                "commit_version",
                pt("commit_version", D)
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
              onClick: () => p(
                "create_variant_branch",
                pt("create_variant_branch", D)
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
              onClick: () => p(
                "open_review_pr",
                pt("open_review_pr", D)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        W && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: W
          }
        )
      ]
    }
  );
}
function Is({
  open: t,
  locale: s,
  revision: n,
  invariantsValid: i,
  boundProjectPath: o,
  diagnostics: u,
  statusNote: c,
  onClose: y,
  onOpenProjectFile: p,
  onSaveProjectFile: f,
  onOpenModelSettings: v
}) {
  return t ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: y,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          p && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: p,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: f,
              children: "保存工程"
            }
          ),
          v && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                y(), v();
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
              n
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: i ? "正常" : "需要修复" })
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
        c && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: c })
      ]
    }
  ) : null;
}
const is = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function $s({
  project: t,
  open: s,
  initialFormat: n = "otio",
  manifests: i = t.exportManifests,
  outputDir: o = ".work/renders",
  provider: u,
  onClose: c,
  onPlanExport: y
}) {
  const [p, f] = d.useState(n), [v, k] = d.useState(!0), [T, H] = d.useState(!0), [K, z] = d.useState(
    "relative"
  ), [I, M] = d.useState("h264_videotoolbox"), [D, P] = d.useState(!1), W = I === "prores_ks" && D, $ = d.useMemo(
    () => Ta(t, p, {
      otio: { includeTakeCandidates: v },
      fcpxml: { includeSubtitles: T, mediaPathMode: K },
      localRender: {
        videoCodec: I,
        container: I === "prores_ks" ? "mov" : "mp4",
        audioCodec: I === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${I === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: W ? "straight" : "none",
      outputDir: o,
      provider: u
    }),
    [
      t,
      p,
      v,
      T,
      K,
      I,
      W,
      o,
      u
    ]
  );
  return s ? /* @__PURE__ */ e.jsx(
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
                      i.length,
                      " queued manifest(s)"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${$.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: $.validationValid ? "Validated" : "Validation Failed"
                      }
                    ),
                    c && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: c,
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
                children: Ia.map((x) => {
                  const _ = x.format === p;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": _,
                      className: `btn ${_ ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => f(x.format),
                      children: x.label
                    },
                    x.format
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
                  p === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: v,
                        onChange: (x) => k(x.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  p === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: T,
                          onChange: (x) => H(x.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: K,
                          onChange: (x) => z(
                            x.target.value === "absolute" ? "absolute" : "relative"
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
                  p === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: I,
                          onChange: (x) => M(
                            x.target.value
                          ),
                          children: is.map((x) => /* @__PURE__ */ e.jsx("option", { value: x.value, children: x.label }, x.value))
                        }
                      )
                    ] }),
                    I === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: D,
                          onChange: (x) => P(x.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              $.metrics.map((x) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                x.label,
                ": ",
                x.value
              ] }, x.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                $.fileName
              ] })
            ] }),
            $.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: $.warnings.map((x, _) => /* @__PURE__ */ e.jsx("div", { children: x }, _))
              }
            ),
            $.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: $.validationIssues.map((x, _) => /* @__PURE__ */ e.jsx("div", { children: x }, _))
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
                children: $.content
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
                    $.title,
                    " (",
                    $.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: y && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !$.validationValid,
                      onClick: () => y(p),
                      children: [
                        "Queue ",
                        p.toUpperCase(),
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
const rs = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], It = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
};
function os(t) {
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
function Ts({
  open: t,
  locale: s,
  modelPoolConfig: n = ha,
  budgetGuard: i = Kt,
  costLedger: o = [],
  cycleSpentUsd: u,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: y,
  initialEncryptionAvailable: p = !0,
  onClose: f,
  onUpdateModelPool: v,
  onUpdateBudgetGuard: k,
  onListVaultSecrets: T,
  onUpsertVaultSecret: H,
  onDeleteVaultSecret: K,
  onVerifyVaultSecret: z
}) {
  const [I, M] = d.useState("fal"), [D, P] = d.useState(y ?? []), [W, $] = d.useState(
    p
  ), [x, _] = d.useState(""), [G, B] = d.useState(!1), [h, b] = d.useState(null), [q, oe] = d.useState(!1), [le, U] = d.useState(""), [se, te] = d.useState(""), [g, de] = d.useState(
    "video"
  ), [ue, ge] = d.useState("0.28"), [F, Q] = d.useState(
    null
  ), [ce, ye] = d.useState(
    i.runCostCapUsd.toFixed(2)
  ), [ke, _e] = d.useState(
    i.projectCostCapUsd.toFixed(2)
  ), [$e, Fe] = d.useState(
    i.cycleCostCapUsd.toFixed(2)
  ), [Ce, Pe] = d.useState(
    i.cyclePeriod
  ), [Ue, Xe] = d.useState(null);
  d.useEffect(() => {
    ye(i.runCostCapUsd.toFixed(2)), _e(i.projectCostCapUsd.toFixed(2)), Fe(i.cycleCostCapUsd.toFixed(2)), Pe(i.cyclePeriod);
  }, [
    i.runCostCapUsd,
    i.projectCostCapUsd,
    i.cycleCostCapUsd,
    i.cyclePeriod
  ]), d.useEffect(() => {
    if (!t || !T) return;
    let l = !0;
    return T().then((S) => {
      l && ($(S.encryptionAvailable), P(S.records));
    }).catch(() => {
    }), () => {
      l = !1;
    };
  }, [t, T]);
  const Ve = d.useMemo(
    () => pa(
      n.customFalEndpoints,
      va
    ),
    [n.customFalEndpoints]
  ), me = d.useMemo(
    () => Ht(o),
    [o]
  ), ve = Math.max(u ?? 0, me), pe = d.useMemo(
    () => ba({
      budgetGuard: i,
      runSpentUsd: c,
      projectSpentUsd: me,
      cycleSpentUsd: ve
    }),
    [i, c, me, ve]
  );
  if (!t) return null;
  const ne = D.find((l) => l.providerId === I) ?? null, X = async () => {
    if (!T) return;
    const l = await T();
    $(l.encryptionAvailable), P(l.records);
  }, we = async () => {
    const l = x.trim();
    if (!l) {
      b("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!H) {
      b("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    B(!0), b(null);
    try {
      const S = await H({
        providerId: I,
        rawApiKey: l
      });
      _(""), b(S.messageZh), S.ok && S.record ? P((O) => [
        ...O.filter((be) => be.providerId !== S.record.providerId),
        S.record
      ]) : await X();
    } finally {
      B(!1);
    }
  }, he = async () => {
    if (!z) {
      b("当前预览环境未连接连通性测试通道。");
      return;
    }
    B(!0), b(null);
    try {
      const l = await z(I);
      b(l.messageZh), l.record ? P((S) => [
        ...S.filter((O) => O.providerId !== l.record.providerId),
        l.record
      ]) : await X();
    } finally {
      B(!1);
    }
  }, Ee = async () => {
    if (K) {
      B(!0), b(null);
      try {
        await K(I), P(
          (l) => l.filter((S) => S.providerId !== I)
        ), _(""), b(`已清除 ${I} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        B(!1);
      }
    }
  }, Ie = (l) => {
    const O = n.enabledModelIds.includes(l) ? n.enabledModelIds.filter((be) => be !== l) : [...n.enabledModelIds, l];
    v({ enabledModelIds: O });
  }, xe = () => {
    Q(null);
    const l = le.trim().toLowerCase();
    if (!xa(l)) {
      Q(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const S = Number(ue);
    if (!Number.isFinite(S) || S < 0 || S > 100) {
      Q("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const O = ga.parse({
      modelId: l,
      displayName: se.trim() || `自定义 · ${l}`,
      modality: g,
      isCustomEndpoint: !0,
      supportsImageToVideo: g === "video",
      estimatedUnitCostUsd: S,
      typicalLatencySec: g === "video" ? 30 : 6,
      strengthTags: g === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), be = [
      ...n.customFalEndpoints.filter(
        (Ge) => Ge.modelId !== O.modelId
      ),
      O
    ], st = n.enabledModelIds.includes(O.modelId) ? n.enabledModelIds : [...n.enabledModelIds, O.modelId];
    v({
      customFalEndpoints: be,
      enabledModelIds: st
    }), U(""), te(""), oe(!1);
  }, A = (l) => {
    v(l === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : l === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, ee = () => {
    const l = Number(ce), S = Number(ke), O = Number($e), be = fa.safeParse({
      ...i,
      runCostCapUsd: l,
      projectCostCapUsd: S,
      cycleCostCapUsd: O,
      cyclePeriod: Ce,
      autoFallbackToAskOnCap: !0
    });
    if (!be.success) {
      Xe({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    k(be.data), Xe({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${be.data.runCostCapUsd.toFixed(2)} / 工程 $${be.data.projectCostCapUsd.toFixed(2)} / ${It[be.data.cyclePeriod]} $${be.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, He = n.defaultDispatchMode === "single" ? "single" : n.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", m = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: pe.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: pe.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${It[pe.cyclePeriod]}）`,
      usage: pe.cycle
    }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": s === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings",
      "data-testid": "model-gateway-settings-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: s === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings" }),
            /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "硬件加密保存云端密钥 · 按镜头语义 $0.00 本地动效优先 · 三档消费额度实时熔断" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-model-settings-btn",
              "aria-label": "关闭模型与密钥设置",
              onClick: f,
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
                      className: `ovs-vault-hw-badge ${W ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: W ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: rs.map((l) => {
                  const S = D.find((O) => O.providerId === l.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": I === l.id,
                      "data-testid": `vault-provider-tab-${l.id}`,
                      className: `ovs-provider-tab ${I === l.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        M(l.id), _(""), b(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: l.labelZh }),
                        S && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    l.id
                  );
                }) }),
                ne ? /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-vault-stored-row",
                    "data-testid": `vault-stored-record-${ne.providerId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                        /* @__PURE__ */ e.jsx(
                          "code",
                          {
                            className: "ovs-masked-key-preview",
                            "data-testid": "vault-masked-preview",
                            children: ne.maskedPreview
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: ne.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                      ] }),
                      (() => {
                        const l = os(
                          ne.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${l.tone}`,
                            "data-testid": "vault-verify-status",
                            children: l.text
                          }
                        );
                      })()
                    ]
                  }
                ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                  "当前未配置 ",
                  I,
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
                      placeholder: I === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${I} API Key（硬件加密，永不写入工程文件）`,
                      value: x,
                      onChange: (l) => _(l.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: G,
                      onClick: () => void we(),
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
                      onClick: () => void he(),
                      children: "测试连通"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-delete-key-btn",
                      disabled: G || !ne,
                      onClick: () => void Ee(),
                      children: "清除"
                    }
                  )
                ] }),
                h && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-settings-feedback",
                    role: "status",
                    "data-testid": "vault-feedback",
                    children: h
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
                        checked: n.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (l) => v({
                          preferMotionGraphicForGraphics: l.target.checked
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
                      ].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${l.id}`,
                          className: `ovs-mode-pill ${He === l.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => A(l.id),
                          children: l.label
                        },
                        l.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Ve.map((l) => {
                  const S = n.enabledModelIds.includes(
                    l.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${S ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${l.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: S,
                            onChange: () => Ie(l.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: l.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              l.modality === "image" ? "图像" : "视频",
                              l.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: l.modelId,
                                children: l.modelId
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              l.estimatedUnitCostUsd !== null ? `约 $${l.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              l.typicalLatencySec,
                              "s"
                            ] })
                          ] })
                        ] })
                      ]
                    },
                    l.modelId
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
                        oe((l) => !l), Q(null);
                      },
                      children: "+ 添加自定义 fal-ai/... 模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "已勾选 ",
                    n.enabledModelIds.length,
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
                          onChange: (l) => U(l.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: se,
                          onChange: (l) => te(l.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: g,
                          onChange: (l) => de(l.target.value),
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
                          value: ue,
                          onChange: (l) => ge(l.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: xe,
                          children: "确认添加"
                        }
                      ),
                      F && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: F })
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
                      children: ["daily", "weekly", "monthly"].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${l}`,
                          className: `ovs-mode-pill ${Ce === l ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Pe(l),
                          children: It[l]
                        },
                        l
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
                        value: ce,
                        onChange: (l) => ye(l.target.value)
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
                        value: ke,
                        onChange: (l) => _e(l.target.value)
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
                        value: $e,
                        onChange: (l) => Fe(l.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: ee,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Ue && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Ue.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Ue.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: m.map(({ key: l, labelZh: S, usage: O }) => {
                  const be = Math.min(100, Math.round(O.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${l}`,
                      "data-tone": O.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: S }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            O.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            O.capUsd.toFixed(2),
                            " · 剩余 $",
                            O.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${O.tone}`,
                            style: { width: `${be}%` }
                          }
                        ) })
                      ]
                    },
                    l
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
function Ms({
  open: t,
  locale: s,
  discoveredBots: n,
  defaultResponderBotId: i,
  probeDurationMs: o,
  refreshing: u = !1,
  statusMessage: c = null,
  statusTone: y = "info",
  handoffPromptText: p = null,
  onClose: f,
  onRefresh: v,
  onAuthorizeBot: k,
  onSetDefaultLead: T,
  onProposeNewBot: H,
  onCopyPrompt: K
}) {
  const [z, I] = d.useState(!1), [M, D] = d.useState(!1), [P, W] = d.useState(!1), [$, x] = d.useState(!1), [_, G] = d.useState("VideoDirectorBot"), [B, h] = d.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (!t) return null;
  const b = n.filter((g) => g.origin === "orca_real_bot"), q = b.filter(
    (g) => g.linkState === "linked_ready" || g.linkState === "needs_mcp_setup"
  ), oe = b.filter(
    (g) => g.linkState === "capable_unbound"
  ), le = b.filter(
    (g) => g.linkState === "unrelated_hidden"
  ), U = n.filter(
    (g) => g.origin === "builtin_local_perspective"
  ), se = (g) => {
    g.preventDefault();
    const de = _.trim(), ue = B.trim();
    !de || !ue || (x(!1), H(de, ue));
  }, te = (g) => {
    const de = g.hostLabel ?? (g.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${g.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${g.botId}`,
        children: de
      }
    );
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": s === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: s === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "自动发现本机及已配对主机上的视频协作 Bot，其他项目 Bot 默认折叠隔离" })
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
                onClick: v,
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
        c && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${y}`,
            role: y === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": y,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: c }),
              p && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": P,
                    onClick: () => W((g) => !g),
                    children: P ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                P && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: p
                    }
                  ),
                  K && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      onClick: () => {
                        K(p), x(!0);
                      },
                      children: $ ? "已重新复制 ✓" : "重新复制指令"
                    }
                  )
                ] })
              ] })
            ]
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: q.length })
                ] }),
                q.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: U.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: q.map((g) => {
                  const de = g.botId === i, ue = g.linkState === "linked_ready" && !g.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${g.botId}`,
                      "data-link-state": g.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ue ? "dot-ok" : g.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: g.displayName }),
                              te(g),
                              de && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              g.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              g.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: g.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          g.linkState === "linked_ready" && !de && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${g.botId}`,
                              onClick: () => T(g.botId),
                              children: "设为默认"
                            }
                          ),
                          g.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${g.botId}`,
                              onClick: () => k(g.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${g.botId}`,
                              onClick: () => k(g.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    g.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: oe.length })
                ] }),
                oe.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: oe.map((g) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${g.botId}`,
                    "data-link-state": g.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: g.displayName }),
                            te(g),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: g.signals.hasVideoStudioMcp ? "视频工具已就绪" : g.signals.installedOvsSkills.length > 0 ? `含 ${g.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: g.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${g.botId}`,
                          onClick: () => k(
                            g.botId,
                            "bind",
                            !g.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  g.botId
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
                    "aria-expanded": z,
                    onClick: () => I((g) => !g),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        le.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: z ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                z && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: le.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : le.map((g) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${g.botId}`,
                        "data-link-state": g.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: g.displayName }),
                                te(g),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: g.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${g.botId}`,
                              onClick: () => k(g.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      g.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: M ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: se,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: _,
                    onChange: (g) => G(g.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: B,
                    onChange: (g) => h(g.target.value)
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
                    children: "复制创建指令并打开 Orca"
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
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const Ut = Object.freeze({
  queued: { label: "待创建", cls: "ovs-prov-state-queued" },
  awaiting_bot_chat_handoff: {
    label: "待在 Orca 中确认创建",
    cls: "ovs-prov-state-handoff"
  },
  offered_pending_approval: {
    label: "待在 Orca 中确认创建",
    cls: "ovs-prov-state-handoff"
  },
  created_missing_mcp: {
    label: "已创建 · 待绑定工具",
    cls: "ovs-prov-state-missing-mcp"
  },
  ready_linked: { label: "已创建并绑定", cls: "ovs-prov-state-ready" },
  declined_or_failed: {
    label: "未完成创建",
    cls: "ovs-prov-state-declined"
  }
});
function Fs({
  open: t,
  initialTab: s = "import-group",
  locale: n,
  provisioningMode: i,
  existingGroups: o,
  loadingGroups: u = !1,
  busy: c = !1,
  provisioningResult: y = null,
  statusMessage: p = null,
  statusTone: f = "info",
  errorMessage: v = null,
  onClose: k,
  onRefreshGroups: T,
  onImportGroup: H,
  onProvisionTemplate: K,
  onRefreshTemplateStatus: z,
  onCopyGuidedSetup: I
}) {
  const [M, D] = d.useState(s), [P, W] = d.useState(
    () => o[0]?.groupId ?? ""
  ), [$, x] = d.useState(""), [_, G] = d.useState(!0), [B, h] = d.useState(!1), [b, q] = d.useState(""), [oe, le] = d.useState("ai-ad-4bot-crew"), U = d.useMemo(
    () => gt.find(
      (m) => m.templateId === oe
    ) ?? gt[0],
    [oe]
  ), [se, te] = d.useState(
    U.defaultGroupName
  ), [g, de] = d.useState(""), [ue, ge] = d.useState(
    () => U.members.map((m) => m.roleKey)
  ), [F, Q] = d.useState(
    () => Object.fromEntries(
      U.members.map((m) => [m.roleKey, m.defaultName])
    )
  ), [ce, ye] = d.useState(
    () => U.members.find((m) => m.isDefaultLead)?.roleKey ?? U.members[0].roleKey
  ), [ke, _e] = d.useState(!1), [$e, Fe] = d.useState(!1), [Ce, Pe] = d.useState(!1);
  d.useEffect(() => {
    t && D(s);
  }, [t, s]), d.useEffect(() => {
    if (o.length === 0) {
      W(""), x("");
      return;
    }
    const l = o.some(
      (O) => O.groupId === P
    ) ? o.find((O) => O.groupId === P) : o[0];
    W(l.groupId);
    const S = l.members.find((O) => O.botId === $)?.botId ?? l.members.find((O) => O.hasVideoStudioMcp)?.botId ?? l.members[0]?.botId ?? "";
    x(S);
  }, [o, P, $]);
  const Ue = (m) => {
    const l = gt.find(
      (S) => S.templateId === m
    );
    l && (le(l.templateId), te(l.defaultGroupName), ge(l.members.map((S) => S.roleKey)), Q(
      Object.fromEntries(l.members.map((S) => [S.roleKey, S.defaultName]))
    ), ye(
      l.members.find((S) => S.isDefaultLead)?.roleKey ?? l.members[0].roleKey
    ), Pe(!1));
  }, Xe = (m) => {
    ge((l) => {
      if (l.includes(m)) {
        if (l.length <= 1) return l;
        const S = l.filter((O) => O !== m);
        return ce === m && S[0] && ye(S[0]), S;
      }
      return [...l, m];
    });
  };
  if (!t) return null;
  const Ve = o.filter(
    (m) => m.isVideoStudioCapable !== !1
  ), me = o.filter(
    (m) => m.isVideoStudioCapable === !1
  ), ve = b.trim().toLowerCase(), pe = ve ? me.map((m) => ({
    ...m,
    members: m.members.filter(
      (l) => l.displayName.toLowerCase().includes(ve) || l.specialtySummary.toLowerCase().includes(ve)
    )
  })).filter(
    (m) => m.name.toLowerCase().includes(ve) || m.members.length > 0
  ) : me, ne = Ve.length > 0 ? B ? [...Ve, ...pe] : Ve : B ? pe : [], X = ne.find((m) => m.groupId === P) ?? ne[0] ?? null, we = () => {
    X && H({
      groupId: X.groupId,
      groupName: X.name,
      memberBotIds: X.members.map((m) => m.botId),
      defaultResponderBotId: $ || X.members[0]?.botId || null,
      attachMissingMcp: _
    });
  }, he = () => {
    const m = {};
    for (const S of ue) {
      const O = (F[S] ?? "").trim();
      O && (m[S] = O);
    }
    const l = g.trim();
    Pe(!1), K({
      templateId: U.templateId,
      groupName: se.trim() || U.defaultGroupName,
      selectedRoleKeys: [...ue],
      memberNameOverrides: m,
      defaultLeadRoleKey: ce,
      ...l ? { worktreeSelector: l } : {},
      attachMissingMcp: !0
    });
  }, Ee = () => {
    const m = U.members.filter((l) => ue.includes(l.roleKey)).map((l) => ({
      roleKey: l.roleKey,
      requestedName: (F[l.roleKey] ?? l.defaultName).trim(),
      isDefaultLead: l.roleKey === ce
    }));
    z({
      templateId: U.templateId,
      groupName: se.trim() || U.defaultGroupName,
      memberRequests: m,
      attachMissingMcp: !0
    });
  }, Ie = y?.botPromptText ?? y?.guidedGroupSetupPayload?.starterPromptZh ?? null, xe = () => {
    Ie && (I?.(Ie), Pe(!0));
  }, A = y?.memberStatuses ?? [], ee = A.filter(
    (m) => m.state === "ready_linked"
  ).length, He = A.length;
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": n === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": i,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: n === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "导入已有视频协作团队，或按预设模板快速组建专属编队" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-drawer-head-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-team-wizard-btn",
              "aria-label": "关闭",
              onClick: k,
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
              "aria-selected": M === "import-group",
              className: `ovs-wizard-tab-btn ${M === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => D("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": M === "create-template",
              className: `ovs-wizard-tab-btn ${M === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => D("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        p && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${f}`,
            role: f === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": f,
            children: p
          }
        ),
        v && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: v
          }
        ),
        M === "import-group" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-team-wizard-body",
            "data-testid": "team-wizard-import-panel",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "VideoStudio 协作团队与可用 Bots" }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  me.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    B && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目 Bot…",
                        value: b,
                        onChange: (m) => q(m.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": B,
                        onClick: () => h((m) => !m),
                        children: B ? "收起其他项目编队" : `展开其他项目编队 (${me.length})`
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "team-wizard-refresh-groups-btn",
                      disabled: u,
                      onClick: T,
                      children: u ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              ne.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-import-empty",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现可导入的视频协作团队" }),
                    /* @__PURE__ */ e.jsx("p", { className: "ovs-bots-empty-note", children: "你可以刷新发现本机与已配对主机上的 Bot，或切换到「从模板创建团队」快速组建专属编队。" }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-template-btn",
                        onClick: () => D("create-template"),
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
                    children: ne.map((m) => {
                      const l = X?.groupId === m.groupId;
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${l ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${m.groupId}`,
                          "aria-pressed": l,
                          onClick: () => {
                            W(m.groupId);
                            const S = m.members.find((O) => O.hasVideoStudioMcp)?.botId ?? m.members[0]?.botId ?? "";
                            x(S);
                          },
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: m.name }),
                              /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                m.members.length,
                                " 位成员"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.members.map((S) => S.displayName).join(" · ") })
                          ]
                        },
                        m.groupId
                      );
                    })
                  }
                ),
                X && /* @__PURE__ */ e.jsxs(
                  "section",
                  {
                    className: "ovs-bots-section",
                    "data-testid": "team-wizard-group-preview",
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          "成员预览：",
                          X.name
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: "点击星标切换默认负责人" })
                      ] }),
                      /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: X.members.map((m) => {
                        const l = m.botId === $, S = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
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
                                    /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: `ovs-host-badge ${m.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                        "data-testid": `team-wizard-host-badge-${m.botId}`,
                                        children: S
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: `ovs-signal-tag ${m.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                                        children: m.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                                      }
                                    )
                                  ] }),
                                  /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.specialtySummary })
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: `ovs-crown-btn ${l ? "ovs-crown-active" : ""}`,
                                  "data-testid": `team-wizard-pick-lead-${m.botId}`,
                                  "aria-pressed": l,
                                  onClick: () => x(m.botId),
                                  children: l ? "★ 默认负责人" : "☆ 设为默认"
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
                        /* @__PURE__ */ e.jsx("span", { children: "自动为成员绑定视频工作台工具" })
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: c || !X,
                    onClick: we,
                    children: c ? "正在接入本工程…" : "一键接入本工程"
                  }
                ) })
              ] })
            ]
          }
        ),
        M === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: gt.map((m) => {
                    const l = m.templateId === U.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${l ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${m.templateId}`,
                        "aria-pressed": l,
                        onClick: () => Ue(m.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: m.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              m.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: m.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: m.members.map((S) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: S.isDefaultLead ? `★ ${S.defaultName}` : S.defaultName }, S.roleKey)) })
                        ]
                      },
                      m.templateId
                    );
                  })
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "ovs-wizard-disclosure-btn",
                  "data-testid": "team-wizard-advanced-toggle",
                  "aria-expanded": ke,
                  onClick: () => _e((m) => !m),
                  children: ke ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              ke && /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "ovs-bots-section",
                  "data-testid": "team-wizard-advanced-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-form-row", children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "team-wizard-group-name-input",
                            value: se,
                            onChange: (m) => te(m.target.value),
                            placeholder: "输入团队名称"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: "绑定工作区（可选）" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "team-wizard-worktree-input",
                            value: g,
                            onChange: (m) => de(m.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: U.members.map((m) => {
                      const l = ue.includes(m.roleKey), S = m.roleKey === ce;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${l ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${m.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${m.roleKey}`,
                                checked: l,
                                onChange: () => Xe(m.roleKey)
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
                                    disabled: !l,
                                    value: F[m.roleKey] ?? m.defaultName,
                                    onChange: (O) => Q((be) => ({
                                      ...be,
                                      [m.roleKey]: O.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !l,
                                    className: `ovs-crown-btn ${S ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${m.roleKey}`,
                                    onClick: () => ye(m.roleKey),
                                    children: S ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.purposeOneLine })
                            ] })
                          ] })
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
                    disabled: c || ue.length === 0,
                    onClick: he,
                    children: c ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: c,
                    onClick: Ee,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              A.length > 0 && /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "ovs-bots-section",
                  "data-testid": "team-wizard-handoff-status",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-readiness-summary-bar", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成员创建与绑定进度" }),
                      /* @__PURE__ */ e.jsxs(
                        "span",
                        {
                          className: "aio-soft-pill",
                          "data-testid": "team-wizard-readiness-progress",
                          children: [
                            "已就绪 ",
                            ee,
                            " / ",
                            He
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: A.map((m) => {
                      const l = Ut[m.state] ?? Ut.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${m.roleKey}`,
                          "data-approval-state": m.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: m.isDefaultLead ? `★ ${m.displayName}` : m.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${l.cls}`, children: l.label })
                          ]
                        },
                        m.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Ie && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": $e,
                    onClick: () => Fe((m) => !m),
                    children: $e ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                $e && /* @__PURE__ */ e.jsxs(
                  "section",
                  {
                    className: "ovs-bots-section ovs-guided-setup-card",
                    style: { marginTop: 8 },
                    "data-testid": "team-wizard-guided-setup-card",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "pre",
                        {
                          className: "ovs-guided-prompt-pre",
                          "data-testid": "team-wizard-prompt-preview",
                          children: Ie
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          onClick: xe,
                          children: Ce ? "已重新复制 ✓" : "重新复制指令"
                        }
                      ) })
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ] })
    }
  );
}
function ls(t) {
  return at[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Es({
  open: t,
  locale: s,
  pendingPatches: n,
  pendingNeedsMeCards: i,
  activeExecutionPlan: o,
  conflictSessions: u,
  autoApprovePolicy: c,
  conflictAuditLog: y,
  rolledBackAuditIds: p,
  activeComparePatchId: f,
  activeCompareCandidateId: v,
  onClose: k,
  onAcceptPatch: T,
  onRejectPatch: H,
  onToggleComparePatch: K,
  onSelectNeedsMeOption: z,
  onFreeformNeedsMeReply: I,
  onToggleSplitCompareCandidate: M,
  onToggleAutoApprovePolicy: D,
  onRollbackConflictAudit: P
}) {
  if (!t) return null;
  const W = new Set(p), $ = [...y].reverse().find((x) => !W.has(x.auditId));
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover ovs-plugin-proposals-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "待采纳提案与待确认事项" : "Proposals & Needs Me",
      "data-testid": "plugin-proposals-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "待采纳提案 / Needs Me" : "Proposals / Needs Me" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: "来自 Orca 协作群聊的提案与待决策项，可一键分屏对比、采纳或回滚" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              "data-testid": "close-plugin-proposals-btn",
              onClick: k,
              children: "×"
            }
          )
        ] }),
        i.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: i.map((x) => {
              const _ = x.conflictId ? u.find((G) => G.conflictId === x.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Wt,
                {
                  locale: s,
                  card: x,
                  activePlan: o,
                  conflictSession: _,
                  autoApprovePolicy: c,
                  conflictAuditLog: y,
                  rolledBackAuditIds: p,
                  activeCompareCandidateId: v,
                  onSelectOption: z,
                  onFreeformReply: I,
                  onToggleSplitComparePatch: M,
                  onToggleAutoApprovePolicy: D,
                  onRollbackConflictAudit: P
                },
                x.decisionId
              );
            })
          }
        ),
        $ && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                $.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => P($.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        n.length === 0 && i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: n.map((x) => {
          const _ = ls(x.authorBotId), G = f === x.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${x.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: x.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${x.patchId}`,
                      onClick: () => T(x.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${G ? "aio-btn-active" : ""}`,
                      onClick: () => K(x.patchId),
                      children: G ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => H(x.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            x.patchId
          );
        }) })
      ]
    }
  );
}
export {
  Ns as A,
  _a as B,
  gs as D,
  $s as E,
  _s as G,
  xs as I,
  js as M,
  Ss as O,
  Es as P,
  Is as S,
  Fs as T,
  Pt as W,
  bs as a,
  Ta as b,
  Rt as c,
  Fa as d,
  vs as e,
  hs as f,
  ks as g,
  Cs as h,
  qt as i,
  ws as j,
  ys as k,
  Ts as l,
  Ms as m,
  ns as n,
  ps as p,
  Ot as r,
  fs as s
};
