/* Bundled offline from IcestoneTech/video-studio-core@2fc2bc6a74b6f78d802e7a3e8338eb7c74737d4f (@ovs/workbench-ui) */
import { J as gt, n as Ut, q as Vt, K as ut, f as we, x as Ht, u as yt, M as Zt, N as Gt, Q as Kt, U as qt, e as kt, X as Ze, Y as Xe, Z as Ct, _ as Wt, $ as Xt, a0 as Tt, a1 as Yt, a2 as Jt, a3 as Et, a4 as Qt, a5 as ea, a6 as ta, a7 as aa, a8 as sa, a9 as na, aa as ia, ab as ra, ac as oa, ad as la, ae as da } from "./core-schema.js";
import { r as u, j as e } from "./react-vendor.js";
import { c as ca, e as ua, N as ma, g as pa, r as ha, W as ba, p as xa } from "./ovs-engines.js";
const va = ca();
function mt(t) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const r of [...t, ...va])
    n.has(r.id) || (n.add(r.id), s.push(r));
  return s;
}
function wt(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: ua(t) };
  } catch (n) {
    return n instanceof ma ? {
      ok: !1,
      errorCode: n.code,
      errorMessage: n.message,
      nodeIds: n.nodeIds
    } : {
      ok: !1,
      errorCode: "UNKNOWN_ERROR",
      errorMessage: n instanceof Error ? n.message : String(n),
      nodeIds: []
    };
  }
}
function _t() {
  return new ba();
}
function es(t) {
  return xa(t);
}
function St(t) {
  const n = t.width ?? 320, s = t.height ?? 180, r = pa(n, s, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = mt(t.luts);
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: r,
    luts: o
  }) : ha(
    {
      graph: t.graph,
      sourceFrame: r,
      luts: o
    },
    t.capability
  );
}
const ga = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let At = null;
function Dt(t, n = {}) {
  const s = n.videoCodec ?? "h264_videotoolbox", r = n.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: r,
    videoCodec: s,
    audioCodec: n.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: n.width ?? t.settings.width,
    height: n.height ?? t.settings.height,
    fps: n.fps ?? t.settings.fps,
    bitrateKbps: n.bitrateKbps ?? 18e3,
    pixelFormat: n.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: n.outputFileName ?? `${t.id}-rev${t.revision}.${r}`
  };
}
function fa(t, n, s) {
  const r = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (j) => j.kind !== "take-candidates"
  ), d = t.tracks.length - o.length, c = o.reduce(
    (j, S) => j + S.clips.length,
    0
  ), N = t.tracks.reduce((j, S) => j + S.clips.length, 0);
  if (n === "otio") {
    const j = It(t, "otio", s);
    return {
      format: n,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${r}.otio`,
      mimeType: "application/json",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: j,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: N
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
        { label: "Clips", value: String(N) },
        { label: "Schema", value: `OTIO ${j.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const j = It(t, "fcpxml", s);
    return {
      format: n,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${r}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: j,
          nonLeakagePolicy: {
            committedTracks: o.length,
            committedClips: c,
            excludedTakeCandidateTracks: d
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
          value: String(d)
        }
      ]
    };
  }
  const g = Dt(t, s.localRender), f = s.alphaMode ?? "none", v = s.outputDir ?? ".work/renders";
  return {
    format: n,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: g.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: v,
        alphaMode: f,
        localRender: g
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
      { label: "Codec", value: g.videoCodec },
      { label: "Container", value: g.container },
      { label: "Alpha", value: f }
    ]
  };
}
function Na(t, n, s = {}) {
  const r = s.provider !== void 0 ? s.provider : At;
  if (!r)
    return fa(t, n, s);
  const o = `${t.id}-rev${t.revision}`;
  if (n === "otio") {
    const g = r.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), f = r.validateOtioDocument(g.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: g.json,
      validationValid: f.valid,
      validationIssues: f.issues.map((v) => `${v.path}: ${v.message}`),
      warnings: g.warnings,
      metrics: [
        { label: "Tracks", value: String(f.summary.trackCount) },
        { label: "Clips", value: String(f.summary.clipCount) },
        { label: "Gaps", value: String(f.summary.gapCount) },
        { label: "Markers", value: String(f.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const g = r.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), f = r.validateFcpxmlDocument(
      g.xml,
      t
    );
    return {
      format: n,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: g.xml,
      validationValid: f.valid,
      validationIssues: f.issues.map((v) => `${v.path}: ${v.message}`),
      warnings: g.warnings,
      metrics: [
        { label: "Resources", value: String(g.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            g.summary.committedVideoClips + g.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(g.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(g.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const d = r.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), c = r.planFfmpegRender(t, d, {
    outputDir: s.outputDir ?? ".work/renders",
    alphaMode: s.alphaMode
  }), N = [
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
    format: n,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: d.outputFileName,
    mimeType: "text/plain",
    content: N.join(`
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
function It(t, n, s = {}) {
  const r = s.id ?? `exp_${n}_${t.exportManifests.length + 1}`, o = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return gt.parse({
      id: r,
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
  if (n === "fcpxml")
    return gt.parse({
      id: r,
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
  const d = s.provider !== void 0 ? s.provider : At, c = d ? d.createDefaultLocalRenderSpec(t, s.localRender) : Dt(t, s.localRender);
  return gt.parse({
    id: r,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: o
  });
}
function ja(t, n) {
  const s = yt(t), r = yt(n);
  return s.num === r.num && s.den === r.den;
}
function Nt(t, n) {
  return ja(t.rate, n) ? { value: t.value, rate: n } : Ht(t, n, "nearest");
}
function ts(t) {
  if (!t.selectedClipId) return null;
  for (const n of t.tracks) {
    const s = n.clips.find((r) => r.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function He(t, n) {
  return Nt(t.sourceRange.duration, n).value;
}
function ya(t, n = 15) {
  const s = t.settings.fps, r = Math.max(1, Math.round(s));
  let o = r * n;
  for (const d of t.tracks)
    for (const c of d.clips) {
      const N = c.timelineStart.value + He(c, s);
      N > o && (o = N);
    }
  return Math.max(r, o);
}
function ka(t) {
  const n = t.settings.fps, s = [];
  for (const r of t.tracks)
    if (r.kind === "audio") {
      for (const o of r.markers)
        if (o.kind === "beat" && o.beat) {
          const d = Nt(o.time, n);
          d.value >= 0 && s.push({
            id: o.beat.id,
            frame: d.value,
            time: d,
            isDownbeat: o.beat.isDownbeat,
            strength: o.beat.strength,
            barIndex: o.beat.barIndex,
            beatIndex: o.beat.beatIndex,
            trackId: r.id,
            clipId: null
          });
        }
      for (const o of r.clips) {
        if (!o.enabled) continue;
        const d = Nt(o.sourceRange.duration, n);
        for (const c of o.beatMarkers) {
          if (c.time.value < 0 || Ut(c.time, d) > 0) continue;
          const N = Vt(o.timelineStart, c.time, n);
          N.value >= 0 && s.push({
            id: c.id,
            frame: N.value,
            time: N,
            isDownbeat: c.isDownbeat,
            strength: c.strength,
            barIndex: c.barIndex,
            beatIndex: c.beatIndex,
            trackId: r.id,
            clipId: o.id
          });
        }
      }
    }
  return s.sort((r, o) => r.frame !== o.frame ? r.frame - o.frame : r.isDownbeat !== o.isDownbeat ? r.isDownbeat ? -1 : 1 : r.strength !== o.strength ? o.strength - r.strength : r.id.localeCompare(o.id)), s;
}
function Ca(t, n, s) {
  const r = Math.max(1, Math.round(n)), o = s >= 2 ? 1 : s >= 1 ? 2 : 3, d = r * o, c = Math.max(1, Math.round(d / 4)), N = [];
  for (let g = 0; g <= t; g += c) {
    const f = g % d === 0;
    N.push({
      frame: g,
      pct: Math.min(100, g / Math.max(1, t) * 100),
      label: f ? ut(we(g, n)) : "",
      isMajor: f
    });
  }
  return N;
}
function wa(t, n = 48) {
  let s = 2166136261;
  for (let d = 0; d < t.length; d++)
    s ^= t.charCodeAt(d), s = Math.imul(s, 16777619);
  const r = [], o = Math.max(8, n);
  for (let d = 0; d < o; d++) {
    s = Math.imul(s ^ d + 1, 1664525) + 1013904223;
    const c = (s >>> 0) % 1e3 / 1e3, N = 0.5 + 0.5 * Math.sin(d / o * Math.PI * 6), g = 0.2 + (0.45 * c + 0.3 * N);
    r.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return r;
}
function as(t) {
  return Zt(t);
}
function ss(t, n) {
  return Gt(t, n);
}
const $t = Object.freeze([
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
]), ns = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), is = Object.freeze([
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
function rs(t, n = 120, s = 48e3) {
  const r = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, n)), d = Math.round(r * s), c = new Float32Array(d), N = Math.round(60 / o * s), g = Math.round(0.025 * s);
  for (let f = 0; f < d; f += N) {
    const v = Math.min(d, f + g);
    for (let j = f; j < v; j += 1) {
      const S = 1 - (j - f) / g, z = (j - f) / s;
      c[j] = 0.85 * S * Math.sin(2 * Math.PI * 120 * z);
    }
  }
  return c;
}
function _a(t, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Sa(t, n, s, r, o, d) {
  if (d > 0)
    return `Orca Bots · Needs Me ${d}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const c = s?.liveSyncPhase;
  return c === "bots_active" || r > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(r, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(r, s?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Ia(t, n) {
  const s = n?.status ?? "not_connected", r = n?.branch ? ` · ${n.branch}` : "", o = n?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return {
        label: `GitHub${r || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: o > 0 ? `GitHub${r} · ${o}` : `GitHub${r || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function os({
  projectName: t,
  locale: n,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: r = null,
  defaultResponderName: o = null,
  splitCompareOpen: d = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: N,
  orcaHostProbe: g,
  activeBotCount: f,
  pendingProposalCount: v,
  pendingNeedsMeCount: j = 0,
  githubBinding: S,
  orcaPopoverOpen: z,
  githubPopoverOpen: V,
  systemPopoverOpen: F,
  onRenameProject: y,
  onToggleOrcaPopover: $,
  onToggleGitHubPopover: A,
  onToggleSplitCompare: O,
  onTogglePluginProposals: P,
  onOpenExportModal: C,
  onToggleLocale: x,
  onToggleSystemPopover: k
}) {
  const [B, M] = u.useState(!1), [l, b] = u.useState(t), L = () => {
    M(!1);
    const se = l.trim();
    se && se !== t ? y(se) : b(t);
  }, ae = _a(g, N), Z = Sa(
    n,
    g,
    N,
    f,
    v,
    j
  ), q = Ia(n, S), ee = v + j;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          B ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: l,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (se) => b(se.target.value),
              onBlur: L,
              onKeyDown: (se) => {
                se.key === "Enter" && L(), se.key === "Escape" && (b(t), M(!1));
              },
              autoFocus: !0
            }
          ) : /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-title-btn",
              "data-testid": "topbar-project-title",
              title: n === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
              onClick: () => {
                b(t), M(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${ae}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  r ?? "Orca 原生协作群",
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
              onClick: P,
              children: /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? `待采纳提案 / Needs Me (${ee})` : `Proposals / Needs Me (${ee})` })
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${d ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "split-compare",
              "data-testid": "topbar-plugin-split-compare-btn",
              "aria-pressed": d,
              onClick: O,
              children: n === "zh-CN" ? "分屏对比" : "Split Compare"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: C,
              children: n === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${F ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": F,
              "aria-haspopup": "dialog",
              title: n === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: k,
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
              className: `aio-pill-btn ${z ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": z,
              "aria-haspopup": "dialog",
              onClick: $,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${ae}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: Z })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${V ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": V,
              "aria-haspopup": "dialog",
              onClick: A,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${q.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: q.label })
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
              onClick: C,
              children: n === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-pill-btn aio-locale-btn",
              "data-topbar-control": "locale",
              "data-testid": "topbar-locale-toggle",
              "aria-label": n === "zh-CN" ? "切换语言" : "Switch language",
              onClick: x,
              children: n === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${F ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": F,
              "aria-haspopup": "dialog",
              title: n === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: k,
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
const $a = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Fa(t, n, s) {
  const r = s?.x ?? 0.5, o = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + n * 110 + r * 80),
      y: Math.round(555 + o * 24)
    };
  const d = $a[t] ?? { x: 480 + n * 90, y: 260 };
  return {
    x: Math.round(d.x + (r - 0.5) * 90),
    y: Math.round(d.y + (o - 0.5) * 40)
  };
}
function Ma(t, n, s) {
  if (t && typeof t.querySelector == "function") {
    const r = n.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (o) {
      const d = t.getBoundingClientRect(), c = o.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const N = n.relativeOffset?.x ?? 0.5, g = n.relativeOffset?.y ?? 0.5, f = c.left - d.left + c.width * N, v = c.top - d.top + c.height * g, j = Math.max(24, d.width - 320), S = Math.max(24, d.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(j, f))),
          y: Math.round(Math.max(12, Math.min(S, v)))
        };
      }
    }
  }
  return Fa(n.targetAnchor, s, n.relativeOffset);
}
function Ot(t, n) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const r = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return n - s <= r;
}
function ls({
  presence: t,
  containerRef: n,
  hidden: s = !1,
  nowMs: r
}) {
  const [o, d] = u.useState(
    () => r ?? Date.now()
  ), [c, N] = u.useState(0), g = r ?? o;
  u.useEffect(() => {
    if (r !== void 0 || t.length === 0) return;
    d(Date.now());
    const v = setInterval(() => {
      d(Date.now());
    }, 1e3);
    return () => clearInterval(v);
  }, [r, t]), u.useEffect(() => {
    if (typeof window > "u") return;
    const v = () => N((S) => S + 1);
    window.addEventListener("resize", v);
    const j = typeof requestAnimationFrame == "function" ? requestAnimationFrame(v) : null;
    return () => {
      window.removeEventListener("resize", v), j !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(j);
    };
  }, [t, s]);
  const f = u.useMemo(
    () => t.filter((v) => Ot(v, g)).map((v, j) => ({
      bot: v,
      point: Ma(n?.current, v, j)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, g, n, c]
  );
  return s || f.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: f.map(({ bot: v, point: j }) => /* @__PURE__ */ e.jsxs(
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
            transform: `translate3d(${j.x}px, ${j.y}px, 0)`,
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
const Ta = 8;
function Ea(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const n = t.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Aa(t, n) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, r = /* @__PURE__ */ new Map();
  for (const o of t) {
    s[o.kind] += 1;
    const d = s[o.kind];
    if (o.kind === "video") {
      const c = `V${d}`;
      r.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? d === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (o.kind === "take-candidates") {
      const c = `T${d}`;
      r.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (o.kind === "audio") {
      const c = `A${d}`;
      r.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? d === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${d}`;
      r.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
      });
    }
  }
  return r;
}
function Da(t) {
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
function Oa(t, n) {
  const s = Math.max(1, He(t, n)), o = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, c);
  }
  const d = t.metadata?.mediaDurationFrames;
  return typeof d == "number" && Number.isFinite(d) && d > 0 ? Math.max(o, Math.round(d)) : o;
}
function Ra(t, n) {
  const s = t >= 0 ? "+" : "", r = (t / Math.max(1, n)).toFixed(2);
  return `${s}${t}f / ${s}${r}s`;
}
function Ft(t) {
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
function ds({
  locale: t,
  project: n,
  tracks: s,
  playhead: r,
  selectedClipId: o,
  botPresence: d,
  botActions: c,
  canUndo: N = !1,
  canRedo: g = !1,
  nowMs: f,
  onSelectClip: v,
  onScrubPlayhead: j,
  onSplitAtPlayhead: S,
  onSplitClipAtFrame: z,
  onMoveClip: V,
  onTrimClip: F,
  onRippleDeleteClip: y,
  onCloseTrackGaps: $,
  onSnapCutsToBeats: A,
  onToggleTrackSolo: O,
  onToggleTrackMute: P,
  onToggleTrackLock: C,
  onAddVideoTrack: x,
  onAddAudioTrack: k,
  onInsertMediaClip: B,
  onUpsertSubtitleCue: M,
  onUndo: l,
  onRedo: b,
  onBeginTimelineTransaction: L,
  onEndTimelineTransaction: ae
}) {
  const [Z, q] = u.useState("select"), [ee, se] = u.useState(!0), [oe, _e] = u.useState(1), [le, D] = u.useState(!1), [W, Q] = u.useState(null), [me, xe] = u.useState(
    null
  ), [ue, ye] = u.useState(null), [ne, pe] = u.useState(null), [Re, Pe] = u.useState(null), [Me, Se] = u.useState(
    () => f ?? Date.now()
  ), ve = u.useRef(null), ge = u.useRef(null), he = u.useRef(null), te = u.useRef(null);
  te.current = ue;
  const fe = f ?? Me;
  u.useEffect(() => {
    if (f !== void 0 || d.length === 0) return;
    Se(Date.now());
    const a = setInterval(() => {
      Se(Date.now());
    }, 1e3);
    return () => clearInterval(a);
  }, [f, d]), u.useEffect(() => () => {
    ge.current && clearTimeout(ge.current), he.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(he.current);
  }, []);
  const Ne = u.useCallback((a) => {
    Pe(a), ge.current && clearTimeout(ge.current), ge.current = setTimeout(() => {
      Pe(null);
    }, 3200);
  }, []), T = n.settings.fps, G = ya(n, 15), be = u.useMemo(
    () => s.reduce((a, h) => a + h.clips.length, 0),
    [s]
  ) === 0, Te = u.useMemo(
    () => Aa(s, t),
    [s, t]
  ), De = u.useMemo(() => ka(n), [n]), Ge = u.useMemo(
    () => De.filter((a) => a.isDownbeat).map((a) => a.frame),
    [De]
  ), je = u.useMemo(
    () => Kt(n),
    [n]
  ), Ye = u.useMemo(
    () => Ca(G, T, oe),
    [G, T, oe]
  ), m = Math.min(
    100,
    Math.max(0, r.value / Math.max(1, G) * 100)
  ), U = u.useCallback(
    (a) => {
      const h = a && a > 0 ? a : ve.current?.getBoundingClientRect().width || 960, p = Math.max(1, G / Math.max(1, T));
      return Math.max(10, h / p);
    },
    [G, T]
  ), R = u.useCallback(
    (a) => {
      const h = [];
      for (const p of s)
        for (const w of p.clips) {
          if (a && w.id === a) continue;
          const E = w.timelineStart.value, J = E + He(w, T);
          h.push(E, J);
        }
      return h;
    },
    [s, T]
  ), Y = u.useCallback(
    (a, h) => qt({
      rawFrame: a,
      snappingEnabled: ee,
      snapTolerancePx: Ta,
      zoomPxPerSec: U(h?.laneWidthPx),
      fps: T,
      playheadFrame: h?.excludePlayhead ? -1 : r.value,
      clipEdgeFrames: R(h?.excludeClipId),
      downbeatFrames: Ge
    }),
    [
      ee,
      U,
      T,
      r.value,
      R,
      Ge
    ]
  ), Ie = u.useCallback(
    (a) => a ? s.find((h) => h.clips.some((p) => p.id === a)) ?? null : null,
    [s]
  ), de = u.useCallback(
    (a) => {
      if (!a || !a.locked) return !1;
      const p = Te.get(a.id)?.shortLabel ?? a.name;
      return Ne(
        t === "zh-CN" ? `「${p}」轨道已锁定，请先解锁后再编辑` : `Track "${p}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Te, Ne, t]
  ), Ke = u.useCallback(() => {
    if (!o) return;
    const a = Ie(o);
    de(a) || S(o);
  }, [o, Ie, de, S]), Ee = u.useCallback(() => {
    if (!o || !y) return;
    const a = Ie(o);
    de(a) || (y(o), Ne(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    y,
    Ie,
    de,
    Ne,
    t
  ]), Je = u.useCallback(() => {
    const a = Ie(o), h = a && a.kind === "video" ? a : s.find((p) => p.kind === "video") ?? s[0];
    h && (de(h) || $(h.id));
  }, [o, Ie, s, de, $]);
  u.useEffect(() => {
    if (typeof window > "u") return;
    const a = (h) => {
      if (Ea(h.target)) return;
      const p = h.key.toLowerCase();
      if ((h.metaKey || h.ctrlKey) && p === "b") {
        h.preventDefault(), Ke();
        return;
      }
      if (!(h.metaKey || h.ctrlKey || h.altKey)) {
        if (h.shiftKey && p === "z") {
          h.preventDefault(), _e(1);
          return;
        }
        if (p === "a" || p === "v") {
          h.preventDefault(), q("select"), Q(null);
          return;
        }
        if (p === "b") {
          h.preventDefault(), q("blade");
          return;
        }
        if (p === "n") {
          h.preventDefault(), se((w) => !w);
          return;
        }
        (h.key === "Delete" || h.key === "Backspace") && o && y && (h.preventDefault(), Ee());
      }
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [
    Ke,
    Ee,
    o,
    y
  ]);
  const $e = u.useCallback(
    (a, h) => {
      const p = Math.max(1, h.width), w = Math.min(1, Math.max(0, (a - h.left) / p)), E = Math.round(w * G), J = Y(E, {
        excludePlayhead: !0,
        laneWidthPx: p
      });
      xe(J.guideFrame), j(we(J.frame, T));
    },
    [G, Y, j, T]
  ), Qe = (a) => {
    if (a.button !== 0) return;
    const h = ve.current;
    if (!h) return;
    a.preventDefault(), L?.();
    const p = h.getBoundingClientRect();
    $e(a.clientX, p);
    let w = null;
    const E = () => {
      he.current = null, !(w === null || !ve.current) && ($e(w, ve.current.getBoundingClientRect()), w = null);
    }, J = (K) => {
      w = K.clientX, typeof requestAnimationFrame == "function" ? he.current === null && (he.current = requestAnimationFrame(E)) : E();
    }, _ = () => {
      window.removeEventListener("pointermove", J), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), w !== null && ve.current && $e(w, ve.current.getBoundingClientRect()), xe(null), ae?.();
    };
    window.addEventListener("pointermove", J), window.addEventListener("pointerup", _), window.addEventListener("pointercancel", _);
  }, Be = (a, h, p, w) => {
    if (a.button !== 0 || Z === "blade" && h === "move" || (a.stopPropagation(), de(p))) return;
    const J = a.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), _ = Math.max(1, J?.width ?? 960), K = w.timelineStart.value, re = Math.max(1, He(w, T)), ke = K + re, ze = Math.max(0, w.sourceRange.startTime.value), at = Oa(w, T);
    let Ae = 0, X;
    if (p.kind === "video" || p.kind === "subtitle")
      for (const H of p.clips) {
        if (H.id === w.id) continue;
        const I = H.timelineStart.value, Ue = I + He(H, T);
        Ue <= K && Ue > Ae && (Ae = Ue), I >= ke && (X === void 0 || I < X) && (X = I);
      }
    v(w.id), L?.();
    const ie = {
      kind: h,
      clipId: w.id,
      sourceTrackId: p.id,
      sourceTrackKind: p.kind,
      startClientX: a.clientX,
      origStartFrame: K,
      origDurationFrames: re,
      origSourceInFrame: ze,
      mediaDurationFrames: at,
      minNeighborStartFrame: Ae,
      maxNeighborEndFrame: X,
      laneWidthPx: _,
      currentStartFrame: K,
      currentDurationFrames: re,
      targetTrackId: p.id,
      targetTrackKind: p.kind,
      deltaFrames: 0
    };
    ye(ie), te.current = ie;
    const ce = (H) => {
      const I = te.current;
      if (!I) return;
      const Ue = H.clientX - I.startClientX, xt = Math.round(Ue / I.laneWidthPx * G);
      if (I.kind === "move") {
        const Ve = Math.max(0, I.origStartFrame + xt), Oe = Y(Ve, {
          excludeClipId: I.clipId,
          laneWidthPx: I.laneWidthPx
        });
        xe(Oe.guideFrame);
        let Ce = I.targetTrackId, Fe = I.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Bt = document.elementsFromPoint(
            H.clientX,
            H.clientY
          );
          for (const Lt of Bt) {
            const jt = Lt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (jt) {
              const vt = s.find((zt) => zt.id === jt);
              vt && (Ce = vt.id, Fe = vt.kind);
              break;
            }
          }
        }
        const st = {
          ...I,
          currentStartFrame: Oe.frame,
          targetTrackId: Ce,
          targetTrackKind: Fe,
          deltaFrames: Oe.frame - I.origStartFrame
        };
        te.current = st, ye(st);
      } else if (I.kind === "trim-in") {
        const Ve = I.origStartFrame + xt, Oe = Y(Ve, {
          excludeClipId: I.clipId,
          laneWidthPx: I.laneWidthPx
        }), Ce = Ct({
          edge: "in",
          currentStartFrame: I.origStartFrame,
          currentEndFrame: I.origStartFrame + I.origDurationFrames,
          currentSourceInFrame: I.origSourceInFrame,
          currentSourceOutFrame: I.origSourceInFrame + I.origDurationFrames,
          mediaDurationFrames: I.mediaDurationFrames,
          requestedFrame: Oe.frame,
          fps: T,
          minStartFrame: I.minNeighborStartFrame
        });
        xe(Oe.snapped ? Ce.clampedFrame : null);
        const Fe = {
          ...I,
          currentStartFrame: Ce.nextStartFrame,
          currentDurationFrames: Ce.nextEndFrame - Ce.nextStartFrame,
          deltaFrames: Ce.nextStartFrame - I.origStartFrame
        };
        te.current = Fe, ye(Fe);
      } else {
        const Ve = I.origStartFrame + I.origDurationFrames, Oe = Ve + xt, Ce = Y(Oe, {
          excludeClipId: I.clipId,
          laneWidthPx: I.laneWidthPx
        }), Fe = Ct({
          edge: "out",
          currentStartFrame: I.origStartFrame,
          currentEndFrame: Ve,
          currentSourceInFrame: I.origSourceInFrame,
          currentSourceOutFrame: I.origSourceInFrame + I.origDurationFrames,
          mediaDurationFrames: I.mediaDurationFrames,
          requestedFrame: Ce.frame,
          fps: T,
          maxEndFrame: I.maxNeighborEndFrame
        });
        xe(Ce.snapped ? Fe.clampedFrame : null);
        const st = {
          ...I,
          currentDurationFrames: Fe.nextEndFrame - Fe.nextStartFrame,
          deltaFrames: Fe.nextEndFrame - Ve
        };
        te.current = st, ye(st);
      }
    }, We = () => {
      window.removeEventListener("pointermove", ce), window.removeEventListener("pointerup", We), window.removeEventListener("pointercancel", We);
      const H = te.current;
      if (te.current = null, ye(null), xe(null), H)
        if (H.kind === "move") {
          const I = s.find(
            (Ue) => Ue.id === H.targetTrackId
          );
          I && I.kind !== H.sourceTrackKind ? Ne(
            t === "zh-CN" ? `「${Ft(H.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${H.sourceTrackKind} clip onto ${I.kind} track`
          ) : I && I.locked ? de(I) : V && (H.currentStartFrame !== H.origStartFrame || H.targetTrackId !== H.sourceTrackId) && V(
            H.clipId,
            H.targetTrackId,
            we(H.currentStartFrame, T)
          );
        } else H.kind === "trim-in" && F ? H.deltaFrames !== 0 && F(
          H.clipId,
          "in",
          we(H.deltaFrames, T)
        ) : H.kind === "trim-out" && F && H.deltaFrames !== 0 && F(
          H.clipId,
          "out",
          we(H.deltaFrames, T)
        );
      ae?.();
    };
    window.addEventListener("pointermove", ce), window.addEventListener("pointerup", We), window.addEventListener("pointercancel", We);
  }, et = (a, h) => {
    const p = h.timelineStart.value, w = Math.max(1, He(h, T)), E = p + w, _ = a.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let K;
    if (_ && _.width > 0) {
      const ze = Math.min(
        1,
        Math.max(0, (a.clientX - _.left) / _.width)
      );
      K = Math.round(ze * G);
    } else
      K = Math.round(p + w / 2);
    const re = Y(K, {
      excludeClipId: h.id,
      laneWidthPx: _?.width
    }), ke = Wt(T);
    return w >= ke * 2 ? Math.min(E - ke, Math.max(p + ke, re.frame)) : Math.min(E - 1, Math.max(p + 1, re.frame));
  }, pt = (a, h, p) => {
    if (Z === "blade") {
      if (a.stopPropagation(), de(h)) return;
      const w = W && W.clipId === p.id ? W.frame : et(a, p);
      z ? z(p.id, w) : (j(we(w, T)), S(p.id)), Q(null);
      return;
    }
    v(p.id);
  }, rt = (a, h, p) => {
    if (!B) return;
    const w = a.kind === "audio" ? "audio" : "video", E = h ? s.find((_) => _.id === h) : (() => {
      const _ = s.filter((re) => re.kind === w);
      return _.find((re) => !re.locked) ?? _[0];
    })();
    if (!E) return;
    if (E.kind !== w) {
      Ne(
        t === "zh-CN" ? `「${a.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Ft(E.kind)}」轨道` : `Incompatible track kind for ${a.label}`
      );
      return;
    }
    if (de(E)) return;
    B(E.id, {
      mediaAssetId: a.mediaAssetId,
      label: a.label,
      kind: a.kind,
      atFrame: p ?? r.value,
      durationFrames: Math.min(a.durationFrames, Math.round(T * 4)),
      mode: "insert"
    });
    const J = Te.get(E.id);
    Ne(
      t === "zh-CN" ? `已将素材插入到 ${J?.shortLabel ?? E.name}` : `Inserted media onto ${J?.shortLabel ?? E.name}`
    );
  }, ht = (a, h) => {
    a.preventDefault();
    const p = a.dataTransfer?.getData("application/x-ovs-media");
    if (p)
      try {
        const w = JSON.parse(p), E = a.currentTarget.getBoundingClientRect(), J = E.width > 0 ? Math.min(1, Math.max(0, (a.clientX - E.left) / E.width)) : 0, _ = Math.round(J * G);
        rt(w, h.id, _);
      } catch {
      }
  }, tt = u.useCallback(() => {
    if (!ne || !M) {
      pe(null);
      return;
    }
    const a = ne.text.trim();
    if (!a) {
      pe(null);
      return;
    }
    const h = Math.max(0, Math.round(ne.startFrame)), p = Math.max(h + 1, Math.round(ne.endFrame));
    M(ne.trackId, ne.clipId, {
      id: ne.cueId,
      range: kt(
        we(h, T),
        we(p - h, T)
      ),
      text: a
    }), pe(null);
  }, [ne, M, T]), bt = (a) => {
    if (de(a) || !M) return;
    const h = a.clips[0];
    if (!h) return;
    const p = Math.max(0, r.value), w = Math.max(12, Math.round(T * 2)), E = `cue_custom_${Date.now().toString(36).slice(-5)}`, J = {
      id: E,
      range: kt(
        we(p, T),
        we(w, T)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    M(a.id, h.id, J), pe({
      trackId: a.id,
      clipId: h.id,
      cueId: E,
      text: J.text,
      startFrame: p,
      endFrame: p + w
    });
  }, ot = d.filter(
    (a) => Ot(a, fe)
  ), lt = c.slice(-3).reverse(), Le = lt.length > 0 ? lt.map((a) => ({
    id: a.id,
    name: Ze[a.role].displayNameZh,
    color: Ze[a.role].colorHex,
    text: a.summaryZh
  })) : ot.map((a) => ({
    id: a.botId,
    name: a.displayNameZh,
    color: a.colorHex,
    text: a.actionBubbleZh
  })), qe = (a) => ot.find((h) => h.targetAnchor === a) ?? null, i = (a) => {
    const h = wa(a.id, 36), p = h.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${p} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: h.map((w, E) => {
          const J = Math.max(2, w * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: E * 4 + 0.5,
              y: (14 - J) / 2,
              width: 2.5,
              height: J,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            E
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${Z === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": Z,
      "data-snapping-enabled": ee ? "true" : "false",
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: t === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Le.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: t === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : Le.map((a) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: a.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("strong", { children: a.name }),
                /* @__PURE__ */ e.jsx("span", { children: a.text })
              ] }, a.id)) }),
              Re && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Re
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
                  className: `aio-tool-btn ${Z === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": Z === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    q("select"), Q(null);
                  },
                  children: t === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${Z === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": Z === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => q("blade"),
                  children: t === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${ee ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": ee,
                title: "磁吸对齐开关 (N)",
                onClick: () => se((a) => !a),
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
                disabled: be || !o,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Ke,
                children: t === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: be || !o || !y,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Ee,
                children: t === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: be,
                onClick: Je,
                children: t === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: be,
                onClick: A,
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
                disabled: !N || !l,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => l?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !g || !b,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => b?.(),
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${le ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": le,
                onClick: () => D((a) => !a),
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
                children: ut(r)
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
                max: G,
                step: 1,
                value: r.value,
                onChange: (a) => j(we(Number(a.target.value), T))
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
                  value: oe,
                  onChange: (a) => _e(Number(a.target.value))
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(oe * 100),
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
        le && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: je.map((a) => {
            const h = Xe(a.label), p = (a.durationFrames / Math.max(1, T)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (w) => {
                  w.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(a)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: h }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    p,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${a.mediaAssetId}`,
                      onClick: () => rt(a),
                      children: t === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              a.mediaAssetId
            );
          }) })
        ] }),
        be && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: t === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: oe > 1 ? `${Math.round(oe * 100)}%` : "100%" },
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
                      disabled: !x,
                      onClick: () => x?.(),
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
                      disabled: !k,
                      onClick: () => k?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: ve,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": G,
                    "aria-valuenow": r.value,
                    tabIndex: 0,
                    onPointerDown: Qe,
                    children: [
                      Ye.map((a) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${a.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${a.pct}%` },
                          children: a.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: a.label })
                        },
                        a.frame
                      )),
                      me !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, me / Math.max(1, G) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${m}%` },
                          title: ut(r)
                        }
                      )
                    ]
                  }
                )
              ] }),
              s.map((a) => {
                const h = Te.get(a.id), p = h?.anchor ?? `track:${a.id}`, w = h?.shortLabel ?? a.name, E = qe(p), J = ue !== null && ue.kind === "move" && ue.targetTrackId === a.id && ue.sourceTrackId !== a.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${a.locked ? "aio-track-locked" : ""} ${J ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${a.id}`,
                    "data-track-id": a.id,
                    "data-track-kind": a.kind,
                    "data-track-locked": a.locked ? "true" : "false",
                    "data-ovs-target": p,
                    style: E ? {
                      boxShadow: `inset 0 0 0 1.5px ${E.colorHex}`,
                      background: `${E.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: w }),
                          E && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${p}`,
                              style: { background: E.colorHex },
                              children: E.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          a.kind === "subtitle" && M && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => bt(a),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${a.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${a.id}`,
                              "aria-pressed": a.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => O?.(a.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${a.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${a.id}`,
                              "aria-pressed": a.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => P(a.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${a.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${a.id}`,
                              "aria-pressed": a.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => C(a.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${a.id}`,
                          onDragOver: (_) => _.preventDefault(),
                          onDrop: (_) => ht(_, a),
                          onMouseLeave: () => {
                            W?.trackId === a.id && Q(null);
                          },
                          children: [
                            a.locked && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${a.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            De.filter((_) => _.isDownbeat).map((_) => {
                              const K = Math.min(
                                100,
                                _.frame / Math.max(1, G) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${K}%` },
                                  "aria-hidden": "true"
                                },
                                `${a.id}-${_.id}`
                              );
                            }),
                            me !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, me / Math.max(1, G) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            W && W.trackId === a.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, W.frame / Math.max(1, G) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${m}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            a.kind === "subtitle" ? a.clips.flatMap(
                              (_) => _.subtitleCues.map((K) => {
                                const re = K.range.startTime.value, ke = Math.max(1, K.range.duration.value), ze = re / Math.max(1, G) * 100, at = Math.max(
                                  8,
                                  ke / Math.max(1, G) * 100
                                ), Ae = ne !== null && ne.cueId === K.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Ae ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${K.id}`,
                                    style: {
                                      left: `${ze}%`,
                                      width: `${at}%`,
                                      opacity: a.muted ? 0.45 : 1
                                    },
                                    onClick: () => v(_.id),
                                    onDoubleClick: (X) => {
                                      X.stopPropagation(), !de(a) && pe({
                                        trackId: a.id,
                                        clipId: _.id,
                                        cueId: K.id,
                                        text: K.text,
                                        startFrame: re,
                                        endFrame: re + ke
                                      });
                                    },
                                    children: Ae ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (X) => X.stopPropagation(),
                                        onPointerDown: (X) => X.stopPropagation(),
                                        children: [
                                          /* @__PURE__ */ e.jsx(
                                            "input",
                                            {
                                              type: "text",
                                              className: "aio-subtitle-inline-input",
                                              "data-testid": "subtitle-inline-text-input",
                                              autoFocus: !0,
                                              value: ne.text,
                                              onChange: (X) => pe(
                                                (ie) => ie ? { ...ie, text: X.target.value } : null
                                              ),
                                              onKeyDown: (X) => {
                                                X.key === "Enter" ? (X.preventDefault(), tt()) : X.key === "Escape" && (X.preventDefault(), pe(null));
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
                                              value: ne.startFrame,
                                              onChange: (X) => pe(
                                                (ie) => ie ? {
                                                  ...ie,
                                                  startFrame: Number(X.target.value)
                                                } : null
                                              )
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
                                              value: ne.endFrame,
                                              onChange: (X) => pe(
                                                (ie) => ie ? {
                                                  ...ie,
                                                  endFrame: Number(X.target.value)
                                                } : null
                                              )
                                            }
                                          ),
                                          /* @__PURE__ */ e.jsx(
                                            "button",
                                            {
                                              type: "button",
                                              className: "aio-sub-save-btn",
                                              "data-testid": "subtitle-inline-save-btn",
                                              onClick: tt,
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
                                        children: K.text
                                      }
                                    )
                                  },
                                  K.id
                                );
                              })
                            ) : a.clips.map((_) => {
                              const K = ue?.clipId === _.id, re = K ? ue.currentStartFrame : _.timelineStart.value, ke = K ? ue.currentDurationFrames : Math.max(1, He(_, T)), ze = re / Math.max(1, G) * 100, at = Math.max(
                                4,
                                ke / Math.max(1, G) * 100
                              ), Ae = _.id === o, X = `clip:${_.id}`, ie = qe(X);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Ae,
                                  "data-testid": `timeline-clip-${_.id}`,
                                  "data-clip-start-frame": re,
                                  "data-clip-duration-frames": ke,
                                  "data-ovs-target": X,
                                  className: `timeline-clip ${Da(a.kind)} ${Ae ? "clip-selected" : ""} ${K ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${ze}%`,
                                    width: `${at}%`,
                                    opacity: a.muted ? 0.45 : 1,
                                    ...ie ? {
                                      borderColor: ie.colorHex,
                                      boxShadow: `0 0 0 1.5px ${ie.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (ce) => Be(ce, "move", a, _),
                                  onMouseMove: (ce) => {
                                    if (Z !== "blade" || a.locked) return;
                                    const We = et(ce, _);
                                    Q({
                                      trackId: a.id,
                                      clipId: _.id,
                                      frame: We
                                    });
                                  },
                                  onClick: (ce) => pt(ce, a, _),
                                  onKeyDown: (ce) => {
                                    (ce.key === "Enter" || ce.key === " ") && (ce.preventDefault(), v(_.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${_.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ce) => Be(ce, "trim-in", a, _)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: _.name }),
                                      ie && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${_.id}`,
                                          style: { background: ie.colorHex },
                                          children: ie.displayNameZh
                                        }
                                      )
                                    ] }),
                                    a.kind === "audio" && i(_),
                                    K && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Ra(ue.deltaFrames, T)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${_.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ce) => Be(ce, "trim-out", a, _)
                                      }
                                    )
                                  ]
                                },
                                _.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  a.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}
const Pa = {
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
function Ba(t, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Rt({
  locale: t,
  card: n,
  activePlan: s,
  conflictSession: r,
  autoApprovePolicy: o,
  conflictAuditLog: d,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: N,
  onSelectOption: g,
  onFreeformReply: f,
  onToggleSplitComparePatch: v,
  onToggleAutoApprovePolicy: j,
  onRollbackConflictAudit: S
}) {
  const [z, V] = u.useState(""), [F, y] = u.useState({}), $ = Pa[n.triggerKind], A = o ?? Xt, O = [...n.options].sort((l, b) => l.recommended && !b.recommended ? -1 : !l.recommended && b.recommended ? 1 : 0), P = s ? Math.round(
    s.steps.reduce((l, b) => {
      const L = F[b.stepId], ae = L?.enabledByUser ?? b.enabledByUser, Z = !!L?.downgradeToLocal;
      return !ae || Z || b.routeTier !== "external_paid_hero" ? l : l + b.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, C = (l) => {
    l.preventDefault();
    const b = z.trim();
    b && (f(n, b), V(""));
  }, x = r?.candidates[0] ?? null, k = Xe(n.pausedNodeId), B = new Set(c), M = (d ?? []).filter(
    (l) => !B.has(l.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${$.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": $.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? $.badgeZh : $.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${k}` : `Paused: ${k}` })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: n.contextSummaryZh }),
        n.triggerKind === "pre_generation_cost_approval" && s && /* @__PURE__ */ e.jsxs(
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
                    (P ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((l) => {
                const b = F[l.stepId], L = b?.enabledByUser ?? l.enabledByUser, ae = !!b?.downgradeToLocal, Z = Ba(l, ae);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${L ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${l.stepId}`,
                    "data-route-tier": ae ? "local_zero_cost" : l.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: L,
                            onChange: (q) => y((ee) => ({
                              ...ee,
                              [l.stepId]: {
                                ...ee[l.stepId],
                                enabledByUser: q.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: l.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${Z.cls}`, children: Z.label }),
                        l.routeTier === "external_paid_hero" && !ae && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${l.stepId}`,
                            onClick: () => y((q) => ({
                              ...q,
                              [l.stepId]: {
                                ...q[l.stepId],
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
        n.triggerKind === "budget_cap_exceeded" && /* @__PURE__ */ e.jsxs(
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
        n.triggerKind === "multi_bot_conflict_decision" && r && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              r.cascadingConflict && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                r.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              r.status === "all_fail_qc" && r.failingQcItemsZh && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ e.jsx("ul", { children: r.failingQcItemsZh.map((l) => /* @__PURE__ */ e.jsx("li", { children: l }, l)) })
              ] }),
              x && r.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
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
                      className: `btn btn-secondary btn-compact ${N === x.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => v(
                        x.candidateId,
                        x.patchPayload
                      ),
                      children: N === x.candidateId ? "退出分屏对比" : "分屏对比"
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: r.candidates.map((l, b) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${l.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      b + 1,
                      " ",
                      l.origin === "hybrid_merged" ? "融合最优" : l.authorBotIds.map((L) => Xe(L)).join(" + "),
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
              j && /* @__PURE__ */ e.jsx(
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
                        checked: A.mode === "authorized_bot_auto",
                        onChange: (l) => j(l.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      A.mode === "authorized_bot_auto" ? `开启 · >=${A.minOutcomeScore}分且领先+${A.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              M.length > 0 && S && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: M.slice(-2).map((l, b) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  b + 1,
                  " · ",
                  l.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${l.auditId}`,
                    onClick: () => S(l.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, l.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: O.map((l) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${l.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${l.optionId}`,
            "data-action-type": l.actionType,
            onClick: () => g(n, l, F),
            children: l.labelZh
          },
          l.optionId
        )) }),
        n.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: C, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "或直接输入中文指令，例如：只跑本地免费通道 / 采纳融合方案",
              value: z,
              onChange: (l) => V(l.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const La = [
  "把画面调暖一点",
  "副歌重拍再卡紧一点",
  "更新片尾中文品牌字幕",
  "提交到 GitHub"
], za = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Ua(t) {
  return Ze[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Mt(t) {
  const n = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(n) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(n) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(n) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(n) ? "project" : "file";
}
function cs({
  locale: t,
  demoBusy: n,
  demoStatusMessage: s,
  pendingPatches: r,
  takeProposals: o,
  activeComparePatchId: d,
  activeCompareCandidateId: c = null,
  guardrailMessage: N,
  permissionMode: g = "ask_before_generating",
  budgetGuard: f = Et,
  costLedger: v = [],
  activeExecutionPlan: j = null,
  pendingNeedsMeCards: S = [],
  conflictSessions: z = [],
  autoApprovePolicy: V,
  conflictAuditLog: F = [],
  rolledBackAuditIds: y = [],
  initialCostLedgerOpen: $ = !1,
  roomMode: A = "local_builtin_studio",
  orcaConnected: O = !1,
  discoveredBots: P,
  defaultResponderBotId: C = "director-bot",
  roomMessages: x = [],
  harnessManifest: k,
  continueInOrcaNote: B = null,
  queuedFollowUps: M = [],
  onSetDefaultResponderBotId: l,
  onOpenManageBotsDrawer: b,
  onContinueInOrca: L,
  onSendRoomMessage: ae,
  onInterruptTurn: Z,
  onQueueFollowUp: q,
  onRunFourBotDemo: ee,
  onSendInstruction: se,
  onAcceptPatch: oe,
  onRetryPatch: _e,
  onRejectPatch: le,
  onToggleComparePatch: D,
  onPromoteTakeProposal: W,
  onChangePermissionMode: Q,
  onUpdateBudgetCap: me,
  onTriggerDemoCostApproval: xe,
  onTriggerDemoConflict: ue,
  onTriggerDemoBudgetCap: ye,
  onSelectNeedsMeOption: ne,
  onFreeformNeedsMeReply: pe,
  onToggleSplitCompareCandidate: Re,
  onToggleAutoApprovePolicy: Pe,
  onRollbackConflictAudit: Me,
  shotRoutingPreview: Se = null,
  onOpenModelSettings: ve,
  onTriggerShotRoutingPreview: ge
}) {
  const [he, te] = u.useState(""), [fe, Ne] = u.useState($), [T, G] = u.useState([]), [it, be] = u.useState(!1), [Te, De] = u.useState(""), [Ge, je] = u.useState(!1), [Ye, m] = u.useState(!1), [U, R] = u.useState(!1), [Y, Ie] = u.useState({}), de = Tt(v), Ke = P && P.length > 0 ? P : Yt(C), Ee = A === "orca_linked_group" ? Ke.filter(
    (i) => i.origin === "orca_real_bot" && (i.linkState === "linked_ready" || i.linkState === "needs_mcp_setup")
  ) : Ke.filter((i) => i.origin === "builtin_local_perspective"), Je = Ee.filter(
    (i) => i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused
  ).length, $e = Je > 0 ? "orca_linked_group" : "local_builtin_studio", Qe = Ee.find((i) => i.botId === C) ?? Ee[0] ?? null, Be = k ?? Jt({
    roomMode: $e,
    orcaConnected: O,
    linkedBotCount: Je
  }), et = [...x].reverse().find(
    (i) => i.turnTrace && (i.turnTrace.state === "working" || i.turnTrace.state === "thinking" || i.turnTrace.state === "queued")
  ), pt = (i) => {
    te(i), i.startsWith("/") ? (je(!0), R(!1), m(!1)) : je(!1), /(?:^|\s)@[^\s"]*$/.test(i) ? (R(!0), m(!1)) : R(!1);
  }, rt = (i) => {
    const a = i.trim().replace(/^["']|["']$/g, "");
    if (!a) return;
    const h = a.split(/[/\\]/).pop() ?? a, p = {
      attachmentId: `att_${Date.now()}_${T.length + 1}`,
      kind: Mt(h),
      filePath: a,
      displayName: h
    };
    G(
      (w) => w.some((E) => E.filePath === a) ? w : [...w, p]
    ), De(""), be(!1);
  }, ht = (i) => {
    i.preventDefault();
    const a = Array.from(i.dataTransfer?.files ?? []);
    if (a.length === 0) return;
    const h = a.map((p, w) => ({
      attachmentId: `att_drop_${Date.now()}_${w}`,
      kind: Mt(p.name),
      filePath: p.path || `/dropped/${p.name}`,
      displayName: p.name,
      ...p.type ? { mimeType: p.type } : {},
      ...Number.isFinite(p.size) ? { sizeBytes: p.size } : {}
    }));
    G((p) => [...p, ...h]);
  }, tt = (i = !1) => {
    const a = he.trim();
    if (!(!a && T.length === 0)) {
      if (i && q) {
        q(a), te("");
        return;
      }
      ae ? ae({
        content: a,
        ...T.length > 0 ? { attachments: T } : {}
      }) : se(a), te(""), G([]), je(!1), R(!1), m(!1);
    }
  }, bt = (i) => {
    i.preventDefault(), tt(!1);
  }, ot = (i) => {
    const a = i.displayName.replace(/\s+/g, ""), h = he.replace(
      /(?:^|\s)@[^\s"]*$/,
      (p) => p.startsWith(" ") ? ` @${a} ` : `@${a} `
    );
    te(h === he ? `${he}@${a} ` : h), R(!1);
  }, lt = (i) => {
    Ie((a) => ({
      ...a,
      [i]: !a[i]
    }));
  }, Le = Qe ? Qe.displayName : "分镜导演", qe = Be.mcpServers[0];
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: "aio-left-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": $e,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
          /* @__PURE__ */ e.jsx("h2", { children: t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-head-badges", children: [
            S.length > 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "aio-needs-me-pill",
                "data-testid": "needs-me-counter-pill",
                children: [
                  "Needs Me ",
                  S.length
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: `ovs-room-honest-pill ${$e === "orca_linked_group" ? "ovs-room-pill-live" : "ovs-room-pill-offline"}`,
                "data-testid": "room-honest-status-badge",
                "data-room-mode": $e,
                children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${$e === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { children: $e === "orca_linked_group" ? `${Je} 位真实 Bot 在线` : "内置本地视角（0-MCP 离线模式）" })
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
              className: "aio-chip-btn",
              "data-testid": "open-manage-studio-bots-btn",
              onClick: b,
              children: "管理可联动 Bots"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-chip-btn aio-chip-accent",
              "data-testid": "continue-in-orca-btn",
              onClick: L,
              children: "在 Orca 中续接"
            }
          ),
          qe && /* @__PURE__ */ e.jsx(
            "span",
            {
              className: `ovs-mcp-status-pill ${qe.status === "ready" ? "ovs-mcp-ready" : "ovs-mcp-offline"}`,
              "data-testid": "harness-mcp-status-pill",
              children: qe.status === "ready" ? "视频工具已就绪" : "本地引擎离线可用"
            }
          )
        ] }),
        B && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner",
            role: "status",
            "data-testid": "continue-in-orca-feedback",
            children: B
          }
        ),
        /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "ovs-member-bar",
            "data-testid": "room-member-bar",
            role: "list",
            "aria-label": "协作成员列表",
            children: Ee.map((i) => {
              const a = i.botId === Qe?.botId, h = i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused, p = h ? "dot-ok" : i.paused ? "dot-warn" : "dot-muted";
              return /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: `ovs-member-chip ${a ? "ovs-member-chip-lead" : ""}`,
                  role: "listitem",
                  "data-testid": `room-member-${i.botId}`,
                  "data-origin": i.origin,
                  "data-link-state": i.linkState,
                  "data-default-lead": String(a),
                  "data-online-dot": h ? "green" : "muted",
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `aio-status-dot ${p}`,
                        "data-testid": `member-dot-${i.botId}`,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: i.displayName }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `ovs-crown-btn ${a ? "ovs-crown-active" : ""}`,
                        "data-testid": `set-default-lead-${i.botId}`,
                        title: a ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${i.displayName}）`,
                        "aria-label": `设 ${i.displayName} 为默认负责人`,
                        "aria-pressed": a,
                        onClick: () => l?.(i.botId),
                        children: a ? "★ 默认" : "☆"
                      }
                    )
                  ]
                },
                i.botId
              );
            })
          }
        ),
        x.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "ovs-room-message-stream",
            "data-testid": "collab-room-messages",
            children: x.slice(-4).map((i) => {
              const a = i.turnTrace, h = !!Y[i.messageId];
              return /* @__PURE__ */ e.jsxs(
                "article",
                {
                  className: `ovs-room-bubble ${i.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                  "data-testid": `room-msg-${i.messageId}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: i.senderName }),
                      a && /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-turn-state-pill ovs-turn-state-${a.state}`,
                          "data-testid": `turn-state-pill-${i.messageId}`,
                          children: za[a.state]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: i.content }),
                    i.attachments && i.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: i.attachments.map((p) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                      "📎 ",
                      p.displayName
                    ] }, p.attachmentId)) }),
                    a?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-thinking-summary",
                        "data-testid": `turn-thinking-${i.messageId}`,
                        children: [
                          "💭 ",
                          a.thinkingSummary
                        ]
                      }
                    ),
                    a && a.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                      /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-tool-calls-toggle",
                          "data-testid": `turn-tool-calls-toggle-${i.messageId}`,
                          "aria-expanded": h,
                          onClick: () => lt(i.messageId),
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              "工具调用记录 (",
                              a.toolCalls.length,
                              ")"
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { children: h ? "收起 ▲" : "展开 ▼" })
                          ]
                        }
                      ),
                      h && /* @__PURE__ */ e.jsx(
                        "ul",
                        {
                          className: "ovs-tool-calls-list",
                          "data-testid": `turn-tool-calls-drawer-${i.messageId}`,
                          children: a.toolCalls.map((p) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                              /* @__PURE__ */ e.jsx("code", { children: p.toolName }),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                Math.round(p.durationMs),
                                "ms"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                              "参数：",
                              p.argsPreview
                            ] }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                              "结果：",
                              p.outputSummary
                            ] })
                          ] }, p.callId))
                        }
                      )
                    ] }),
                    a?.artifactLinks && a.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "ovs-artifact-links-row",
                        "data-testid": `turn-artifacts-${i.messageId}`,
                        children: a.artifactLinks.map((p) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                          p.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                          p.labelZh
                        ] }, p.artifactId))
                      }
                    ),
                    a && (a.state === "working" || a.state === "thinking" || a.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `turn-stop-btn-${i.messageId}`,
                        onClick: () => Z?.(i.messageId),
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
            onDrop: ht,
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "ovs-composer-head", children: /* @__PURE__ */ e.jsx("label", { className: "aio-chat-label", htmlFor: "ovs-bot-chat-input", children: t === "zh-CN" ? `群聊派单（默认负责人：★ ${Le}）` : `Group Composer (Lead: ${Le})` }) }),
              /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-perm-toggle",
                  role: "group",
                  "aria-label": "执行权限模式",
                  "data-testid": "execution-permission-toggle",
                  "data-permission-mode": g,
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `aio-perm-btn ${g === "ask_before_generating" ? "aio-perm-btn-active" : ""}`,
                        "data-testid": "permission-mode-ask",
                        "aria-pressed": g === "ask_before_generating",
                        onClick: () => Q?.("ask_before_generating"),
                        children: "✋ 生成前先询问（默认）"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `aio-perm-btn ${g === "generate_without_asking" ? "aio-perm-btn-auto" : ""}`,
                        "data-testid": "permission-mode-auto",
                        "aria-pressed": g === "generate_without_asking",
                        onClick: () => Q?.("generate_without_asking"),
                        children: ">> 全自动连续执行"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-cost-guard-bar", "data-testid": "cost-guard-summary", children: [
                /* @__PURE__ */ e.jsxs("span", { className: "aio-cost-guard-text", children: [
                  "本次上限 $",
                  f.runCostCapUsd.toFixed(2),
                  " · 工程已花 $",
                  de.toFixed(2),
                  " / $",
                  f.projectCostCapUsd.toFixed(2)
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-ledger-toggle-btn ${fe ? "aio-btn-active" : ""}`,
                    "data-testid": "cost-ledger-toggle",
                    "aria-expanded": fe,
                    onClick: () => Ne((i) => !i),
                    children: "费用账本"
                  }
                )
              ] }),
              fe && /* @__PURE__ */ e.jsxs("div", { className: "aio-cost-ledger-panel", "data-testid": "cost-ledger-panel", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                  /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "重试上限 ",
                    f.maxRetriesPerStep,
                    " 次 · 超限自动熔断"
                  ] })
                ] }),
                me && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                  [
                    { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                    { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                    { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                  ].map((i) => /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `aio-chip-btn ${f.runCostCapUsd === i.run ? "aio-btn-active" : ""}`,
                      onClick: () => me(i.run, i.proj),
                      children: i.label
                    },
                    i.label
                  )),
                  ve && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-chip-btn aio-chip-accent",
                      "data-testid": "ledger-open-model-settings-btn",
                      onClick: ve,
                      children: "模型与密钥设置"
                    }
                  )
                ] }),
                v.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: v.slice(-6).map((i) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                    Xe(i.stepId),
                    " ·",
                    " ",
                    Xe(i.providerId)
                  ] }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                    "$",
                    (i.actualCostUsd ?? i.estimatedCostUsd).toFixed(2)
                  ] })
                ] }, i.entryId)) })
              ] }),
              T.length > 0 && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-attachment-chip-row",
                  "data-testid": "room-attachments-bar",
                  children: T.map((i) => /* @__PURE__ */ e.jsxs(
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
                            onClick: () => G(
                              (a) => a.filter((h) => h.attachmentId !== i.attachmentId)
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
                      be((i) => !i), je(!1), m(!1), R(!1);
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
                      R((i) => !i), je(!1), m(!1), be(!1);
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
                      je((i) => !i), R(!1), m(!1), be(!1);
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
                      m((i) => !i), je(!1), R(!1), be(!1);
                    },
                    children: "✦ 技能"
                  }
                )
              ] }),
              it && /* @__PURE__ */ e.jsxs(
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
                        value: Te,
                        onChange: (i) => De(i.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => rt(Te),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              U && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: Ee.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${i.botId}`,
                      onClick: () => ot(i),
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
              Ge && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Be.slashCommands.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${i.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${i.command.slice(1)}`,
                      disabled: !i.available,
                      onClick: () => {
                        te(`${i.command} `), je(!1);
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
              Ye && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: Be.installedSkills.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${i.skillId}`,
                      onClick: () => {
                        te(i.triggerPromptZh), m(!1);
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
                    placeholder: t === "zh-CN" ? `直接发送将由 ${Le} 接单汇总（@ 点名，/ 指令）` : `Message routes to ${Le} (@ mention, / command)`,
                    value: he,
                    onChange: (i) => pt(i.target.value)
                  }
                ),
                et ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "harness-interrupt-btn",
                      onClick: () => Z?.(et.messageId),
                      children: "中断"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "harness-queue-followup-btn",
                      onClick: () => tt(!0),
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
              M.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-queued-followups",
                  "data-testid": "harness-queued-followups",
                  children: [
                    "排队追问（",
                    M.length,
                    "）：",
                    M[0]
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-quick-chips", children: [
                La.map((i) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn",
                    onClick: () => se(i),
                    children: i
                  },
                  i
                )),
                xe && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-cost-approval",
                    onClick: xe,
                    children: "精修预算评估"
                  }
                ),
                ue && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-conflict",
                    onClick: ue,
                    children: "多 Bot 冲突仲裁"
                  }
                ),
                ye && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-budget-cap",
                    onClick: ye,
                    children: "预算熔断演练"
                  }
                ),
                ge && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-shot-routing",
                    onClick: ge,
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
              disabled: n,
              onClick: () => ee("brand-15s-flagship"),
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "aio-starter-eyebrow", children: t === "zh-CN" ? "一键零配置体验" : "1-Click Offline Demo" }),
                /* @__PURE__ */ e.jsx("strong", { className: "aio-starter-title", children: n ? "4 位 Bot 正在协同生成中…" : "《体验 4 Bot 协同生成 15s 品牌大片》" }),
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
                disabled: n,
                onClick: () => ee("tech-unboxing-15s"),
                children: /* @__PURE__ */ e.jsx("span", { children: "《科技新品开箱快剪 15s》" })
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-mini-template-card",
                "data-testid": "starter-card-mood-color",
                disabled: n,
                onClick: () => ee("mood-color-demo"),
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
        Se && Se.length > 0 && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-shot-routing-card",
            "data-testid": "shot-routing-preview-card",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                  "合计预估 $",
                  Se.reduce((i, a) => i + a.estimatedCostUsd, 0).toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: Se.map((i, a) => {
                const h = i.chosenChannel === "local_motion_graphic_ae";
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-shot-routing-row",
                    "data-testid": `shot-routing-row-${a + 1}`,
                    "data-channel": i.chosenChannel,
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                        "第 ",
                        a + 1,
                        " 镜 ·",
                        " ",
                        i.shotSemanticClass === "title_typography" ? "标题字卡" : i.shotSemanticClass === "infographic_motion" ? "数据动效" : i.shotSemanticClass === "brand_endcard" ? "品牌落版" : i.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                      ] }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: h ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                          children: h ? "本地动效 / AE · $0.00" : `${i.selectedModelIds.map((p) => Xe(p)).join(" + ")} · $${i.estimatedCostUsd.toFixed(2)}`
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
        N && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": "bot-guardrail-alert",
            children: N
          }
        ),
        S.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: S.map((i) => {
          const a = i.conflictId ? z.find((p) => p.conflictId === i.conflictId) ?? null : null, h = (i.planId && j?.planId === i.planId, j);
          return /* @__PURE__ */ e.jsx(
            Rt,
            {
              locale: t,
              card: i,
              activePlan: h,
              conflictSession: a,
              autoApprovePolicy: V,
              conflictAuditLog: F,
              rolledBackAuditIds: y,
              activeCompareCandidateId: c,
              onSelectOption: (p, w, E) => ne?.(p, w, E),
              onFreeformReply: (p, w) => pe?.(p, w),
              onToggleSplitComparePatch: Re,
              onToggleAutoApprovePolicy: Pe,
              onRollbackConflictAudit: Me
            },
            i.decisionId
          );
        }) }),
        (() => {
          const i = new Set(y), a = [...F].reverse().find((h) => !i.has(h.auditId));
          return !a || !Me ? null : /* @__PURE__ */ e.jsxs("div", { className: "aio-audit-rollback-bar", "data-testid": "conflict-audit-rollback-bar", children: [
            /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
              "最近仲裁：",
              a.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
              " ",
              "(",
              a.scoreDeltaSummary,
              ")"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "conflict-audit-rollback-btn",
                onClick: () => Me(a.auditId),
                children: "一键撤销"
              }
            )
          ] });
        })(),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
            /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "提案收件箱" : "Proposal Inbox" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: r.length + o.length })
          ] }),
          r.length === 0 && o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: t === "zh-CN" ? "暂无待确认提案。点击上方 4 Bot 大片卡片或输入一句话指令开始创作。" : "No pending proposals yet. Run a starter card or send a Bot prompt." }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
            r.map((i) => {
              const a = Ua(i.authorBotId), h = d === i.patchId;
              return /* @__PURE__ */ e.jsxs(
                "article",
                {
                  className: "aio-proposal-card",
                  "data-testid": `proposal-card-${i.patchId}`,
                  style: { borderLeftColor: a.colorHex },
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "aio-bot-tag",
                          style: {
                            background: `${a.colorHex}26`,
                            color: a.colorHex,
                            borderColor: `${a.colorHex}66`
                          },
                          children: a.displayNameZh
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
                          onClick: () => oe(i.patchId),
                          children: "采纳"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `btn btn-secondary btn-compact ${h ? "aio-btn-active" : ""}`,
                          "data-testid": `proposal-compare-${i.patchId}`,
                          onClick: () => D(i.patchId),
                          children: h ? "退出对比" : "分屏对比"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `proposal-retry-${i.patchId}`,
                          onClick: () => _e(i.patchId),
                          children: "重来"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `proposal-reject-${i.patchId}`,
                          onClick: () => le(i.patchId),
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
                style: { borderLeftColor: Ze["director-bot"].colorHex },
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
                        children: Ze["director-bot"].displayNameZh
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
                      onClick: () => W(i.clipId, i.takeId),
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
const dt = 480, ct = 270;
function us({
  locale: t,
  project: n,
  activeClip: s,
  activeGraph: r,
  luts: o,
  playhead: d,
  isPlaying: c,
  canUndo: N,
  canRedo: g,
  cursorsHidden: f,
  splitCompareOpen: v,
  splitPositionPct: j,
  comparePatch: S,
  onTogglePlay: z,
  onUndo: V,
  onRedo: F,
  onToggleCursorsHidden: y,
  onToggleSplitCompare: $,
  onChangeSplitPosition: A
}) {
  const [O, P] = u.useState("16:9"), [C, x] = u.useState(!1), k = u.useRef(null), B = u.useRef(null), M = u.useRef(null), l = u.useRef(null), b = u.useRef(null), [L, ae] = u.useState(!1), Z = u.useMemo(() => mt(o), [o]), q = u.useMemo(() => {
    if (!v || !r)
      return null;
    const D = S ?? {
      patchId: "preview_split_synthetic",
      authorBotId: "visual-grade-bot",
      mode: "human_confirmed_apply",
      expectedRevision: n.revision,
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
      const W = Qt(n, {
        ...D,
        mode: "human_confirmed_apply",
        expectedRevision: n.revision
      });
      return {
        graph: W.nodeGraphs.find((me) => me.id === r.id) ?? W.nodeGraphs[0] ?? r,
        luts: mt(W.luts),
        label: D.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: r,
        luts: Z,
        label: D.summaryZh ?? "Bot 新方案"
      };
    }
  }, [v, r, S, n, Z]);
  u.useEffect(() => {
    let D = !1;
    const W = _t(), Q = _t();
    return l.current = W, b.current = Q, Promise.all([
      W.initialize(B.current),
      Q.initialize(M.current)
    ]).then(() => {
      D || ae(!0);
    }), () => {
      D = !0, W.dispose(), Q.dispose(), l.current = null, b.current = null;
    };
  }, []), u.useEffect(() => {
    !L || !r || !wt(r)?.ok || (St({
      graph: r,
      luts: Z,
      activeClip: s,
      playhead: d,
      width: dt,
      height: ct,
      renderer: l.current ?? void 0
    }), v && q && M.current && (b.current?.attachFallbackCanvas(M.current), wt(q.graph)?.ok && St({
      graph: q.graph,
      luts: q.luts,
      activeClip: s,
      playhead: d,
      width: dt,
      height: ct,
      renderer: b.current ?? void 0
    })));
  }, [
    L,
    r,
    Z,
    s,
    d,
    v,
    q
  ]);
  const ee = (D) => {
    const W = k.current;
    if (!W) return;
    const Q = W.getBoundingClientRect();
    if (Q.width <= 0) return;
    const me = Math.round(
      Math.max(0, Math.min(100, (D - Q.left) / Q.width * 100))
    );
    A(me);
  }, se = (D) => {
    if (x(!0), typeof D.currentTarget.setPointerCapture == "function")
      try {
        D.currentTarget.setPointerCapture(D.pointerId);
      } catch {
      }
    ee(D.clientX);
  }, oe = (D) => {
    C && ee(D.clientX);
  }, _e = (D) => {
    if (C && (x(!1), typeof D.currentTarget.releasePointerCapture == "function"))
      try {
        D.currentTarget.releasePointerCapture(D.pointerId);
      } catch {
      }
  }, le = Math.max(0, Math.min(100, j));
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
                className: `btn btn-secondary btn-compact ${v ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": v,
                onClick: $,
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
                onClick: y,
                children: f ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: k,
              className: `aio-viewport-frame aio-aspect-${O.replace(":", "-")}`,
              "data-testid": "preview-viewport-frame",
              children: [
                /* @__PURE__ */ e.jsx(
                  "canvas",
                  {
                    ref: B,
                    width: dt,
                    height: ct,
                    className: "aio-preview-canvas",
                    "data-testid": "compositor-preview-canvas",
                    "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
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
                          style: { clipPath: `inset(0 0 0 ${le}%)` },
                          children: /* @__PURE__ */ e.jsx(
                            "canvas",
                            {
                              ref: M,
                              width: dt,
                              height: ct,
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
                          "aria-valuenow": le,
                          tabIndex: 0,
                          style: { left: `${le}%` },
                          onPointerDown: se,
                          onPointerMove: oe,
                          onPointerUp: _e,
                          onPointerCancel: _e,
                          onKeyDown: (D) => {
                            D.key === "ArrowLeft" ? (D.preventDefault(), A(Math.max(0, le - 5))) : D.key === "ArrowRight" && (D.preventDefault(), A(Math.min(100, le + 5)));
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
                value: le,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (D) => A(Number(D.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              le,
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
                disabled: !N,
                title: "撤销 (Cmd+Z)",
                onClick: V,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !g,
                title: "重做 (Cmd+Shift+Z)",
                onClick: F,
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
                onClick: z,
                children: c ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ut(d) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((D) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${O === D ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${D}`,
              onClick: () => P(D),
              children: D
            },
            D
          )) })
        ] })
      ]
    }
  );
}
function ms({
  locale: t,
  open: n,
  project: s,
  activeClip: r,
  activeGraph: o,
  luts: d,
  onToggleOpen: c,
  onUpdateColorGrade: N,
  onUpdateLut3d: g,
  onUpdateAudioMix: f,
  onSnapCutsToBeats: v,
  onApplyMotionTemplate: j,
  onUpdateSubtitleCue: S
}) {
  const [z, V] = u.useState(
    $t[0]?.id ?? "ovs_tpl_kinetic_title"
  ), F = o?.nodes.find((b) => b.kind === "color_grade"), y = o?.nodes.find((b) => b.kind === "lut_3d"), $ = F && F.kind === "color_grade" ? F.params : ea, A = mt(d), O = s.audioMixSpec, P = O && O.targetLufs <= -15 ? -16 : -14, C = O?.ducking.enabled ?? !0, x = O?.ducking.attenuationDb ?? -8, k = s.tracks.find((b) => b.kind === "subtitle"), B = k?.clips[0] ?? null, M = B?.subtitleCues[0] ?? null, l = (b) => {
    !o || !F || F.kind !== "color_grade" || N(o.id, F.id, {
      ...$,
      ...b
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${n ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": n,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: c,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: n ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: t === "zh-CN" ? "Pro 检查器（Bots 托管中）" : "Pro Inspector (Bots)" })
            ]
          }
        ),
        n && /* @__PURE__ */ e.jsxs(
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
                    $.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: $.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (b) => l({ exposure: Number(b.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    $.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: $.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (b) => l({ contrast: Number(b.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    $.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: $.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (b) => l({ saturation: Number(b.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    $.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: $.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (b) => l({ temperature: Number(b.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    $.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: $.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (b) => {
                        const L = Number(b.target.value);
                        l({ lift: [L, L, L] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    $.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: $.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (b) => {
                        const L = Number(b.target.value);
                        l({ gamma: [L, L, L] });
                      }
                    }
                  )
                ] }),
                y && y.kind === "lut_3d" && o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: y.params.lutId ?? "__none__",
                        onChange: (b) => g(
                          o.id,
                          y.id,
                          b.target.value === "__none__" ? null : b.target.value,
                          y.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          A.map((b) => /* @__PURE__ */ e.jsx("option", { value: b.id, children: b.title }, b.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(y.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: y.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (b) => g(
                          o.id,
                          y.id,
                          y.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${P === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-14, C, x),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${P === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-16, C, x),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: C,
                      onChange: (b) => f(
                        P,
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
                      value: z,
                      onChange: (b) => V(b.target.value),
                      children: $t.map((b) => /* @__PURE__ */ e.jsx("option", { value: b.id, children: b.name }, b.id))
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      disabled: !r,
                      onClick: () => {
                        r && j(r.id, z);
                      },
                      children: "套用"
                    }
                  )
                ] }),
                k && B && M && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      value: M.text,
                      onChange: (b) => S(k.id, B.id, {
                        ...M,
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
const Va = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function ps({
  open: t,
  locale: n,
  projectName: s,
  orcaHostProbe: r,
  orcaConnection: o,
  botPresence: d,
  boundProjectPath: c,
  probing: N,
  onClose: g,
  onRecheckHost: f,
  onOpenOrcaApp: v,
  onBindAndWatchProject: j,
  onCopyText: S
}) {
  const [z, V] = u.useState(null), [F, y] = u.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const $ = r?.status ?? "not_installed", A = r?.installPluginCommand ?? ta, O = c ?? o?.boundProjectPath ?? null, P = o?.liveSyncPhase ?? (O ? "watching" : "unbound"), C = async () => {
    const k = await S(A);
    V(
      k ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${A}`
    );
  }, x = async () => {
    let k = O;
    k || (k = await j());
    const B = k ?? "/Users/creator/Projects/brand-promo.ovs.json", M = aa({
      projectFilePath: B,
      projectName: s,
      userIntentZh: F.trim() || "请四位 Bot 协同优化当前视频工程"
    }), l = await S(M);
    V(
      l ? `已复制多 Bot 协作指令（已嵌入工程路径：${B}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": $,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: r?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: g,
              children: "×"
            }
          )
        ] }),
        $ === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: A }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void C(),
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
              disabled: N,
              onClick: f,
              children: N ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        $ === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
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
                disabled: N,
                onClick: f,
                children: N ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        $ === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: A }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void C(),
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
              disabled: N,
              onClick: f,
              children: N ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        $ === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: Va[P] ?? P })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (k) => {
              const B = Ze[k], M = d.find((l) => l.role === k);
              return /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: B.colorHex },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: B.displayNameZh }),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: M ? M.status === "waiting_approval" ? "待采纳" : M.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, k);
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
                value: F,
                onChange: (k) => y(k.target.value)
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
                  j().then((k) => {
                    k && V(`已绑定并开启 Live Sync：${k}`);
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
                onClick: () => void x(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        z && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: z })
      ]
    }
  );
}
const Ha = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Pt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Za(t, n) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", r = `${n ?? ""} ${s}`.replace(/`/g, "").trim(), o = r.toUpperCase(), d = r.toLowerCase();
  if (o.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (o.includes("UNTRUSTED_REPO_PATH") || o.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (o.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (o.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (o.includes("AUTH_REQUIRED") || d.includes("not logged into any github hosts") || d.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (o.includes("REMOTE_CONFLICT") || d.includes("non-fast-forward") || d.includes("fetch first") || d.includes("updates were rejected") || d.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (o.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (o.includes("INVALID_BRANCH_NAME"))
    return d.includes("directly from") || d.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (o.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (o.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (o.includes("ETIMEDOUT") || o.includes("ECONNREFUSED") || d.includes("timed out") || d.includes("timeout") || d.includes("could not resolve host") || d.includes("failed to connect") || d.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (o.includes("GH_COMMAND_FAILED") || o.includes("GIT_COMMAND_FAILED"))
    return d.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const c = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !c || Pt.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
}
function nt(t, n) {
  const s = n.repoSlug.trim(), r = n.commitMessage.trim(), o = n.branchName.trim();
  switch (t) {
    case "init_backup":
      return {
        ...r ? { commitMessage: r } : {},
        ...s ? { repoFullName: s } : {}
      };
    case "connect_repo":
      return {
        ...s ? { repoFullName: s } : {},
        ...r ? { commitMessage: r } : {}
      };
    case "commit_version":
      return {
        ...r ? { commitMessage: r } : {}
      };
    case "create_variant_branch":
      return {
        branchName: o || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: r || "剪辑方案评审 PR"
      };
  }
}
function hs({
  open: t,
  locale: n,
  githubBinding: s,
  boundProjectPath: r,
  busy: o,
  statusMessage: d,
  onClose: c,
  onBindProject: N,
  onRunAction: g
}) {
  const [f, v] = u.useState(s?.repoFullName ?? ""), [j, S] = u.useState("variant/warm-cut"), [z, V] = u.useState("保存 15s 品牌大片剪辑版本"), F = u.useRef(s?.repoFullName);
  if (u.useEffect(() => {
    const C = s?.repoFullName;
    C && C !== F.current && (F.current = C, v((x) => x.trim().length === 0 ? C : x));
  }, [s?.repoFullName]), !t) return null;
  const y = s?.status ?? "not_connected", $ = s?.pendingChangeSummary ?? [], A = {
    repoSlug: f,
    commitMessage: z,
    branchName: j
  }, O = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, P = d ? Pt.test(d) ? Za(d) : d.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": y,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Ha[y] ?? y })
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
        y === "auth_required" && /* @__PURE__ */ e.jsxs(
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
        !r && /* @__PURE__ */ e.jsxs(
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
                N && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: o,
                    onClick: () => void N(),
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
          r && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: r,
                children: r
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
              $.length,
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
                value: f,
                onChange: (C) => v(C.target.value)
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
                value: z,
                onChange: (C) => V(C.target.value)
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
                value: j,
                onChange: (C) => S(C.target.value)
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
              onClick: () => g(
                "init_backup",
                nt("init_backup", A)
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
              onClick: () => g(
                "connect_repo",
                nt("connect_repo", A)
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
              onClick: () => g(
                "commit_version",
                nt("commit_version", A)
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
              onClick: () => g(
                "create_variant_branch",
                nt("create_variant_branch", A)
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
              onClick: () => g(
                "open_review_pr",
                nt("open_review_pr", A)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        P && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: P
          }
        )
      ]
    }
  );
}
function bs({
  open: t,
  locale: n,
  revision: s,
  invariantsValid: r,
  boundProjectPath: o,
  diagnostics: d,
  statusNote: c,
  onClose: N,
  onOpenProjectFile: g,
  onSaveProjectFile: f,
  onOpenModelSettings: v
}) {
  return t ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: N,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          g && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: g,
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
                N(), v();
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
            /* @__PURE__ */ e.jsx("span", { children: r ? "正常" : "需要修复" })
          ] }),
          d && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: d.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: d.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                d.platform,
                " / ",
                d.arch
              ] })
            ] })
          ] })
        ] }),
        c && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: c })
      ]
    }
  ) : null;
}
const Ga = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function xs({
  project: t,
  open: n,
  initialFormat: s = "otio",
  manifests: r = t.exportManifests,
  outputDir: o = ".work/renders",
  provider: d,
  onClose: c,
  onPlanExport: N
}) {
  const [g, f] = u.useState(s), [v, j] = u.useState(!0), [S, z] = u.useState(!0), [V, F] = u.useState(
    "relative"
  ), [y, $] = u.useState("h264_videotoolbox"), [A, O] = u.useState(!1), P = y === "prores_ks" && A, C = u.useMemo(
    () => Na(t, g, {
      otio: { includeTakeCandidates: v },
      fcpxml: { includeSubtitles: S, mediaPathMode: V },
      localRender: {
        videoCodec: y,
        container: y === "prores_ks" ? "mov" : "mp4",
        audioCodec: y === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${y === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: P ? "straight" : "none",
      outputDir: o,
      provider: d
    }),
    [
      t,
      g,
      v,
      S,
      V,
      y,
      P,
      o,
      d
    ]
  );
  return n ? /* @__PURE__ */ e.jsx(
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
                      r.length,
                      " queued manifest(s)"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${C.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: C.validationValid ? "Validated" : "Validation Failed"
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
                children: ga.map((x) => {
                  const k = x.format === g;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": k,
                      className: `btn ${k ? "btn-primary" : "btn-secondary"}`,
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
                  g === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: v,
                        onChange: (x) => j(x.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  g === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: S,
                          onChange: (x) => z(x.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: V,
                          onChange: (x) => F(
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
                  g === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: y,
                          onChange: (x) => $(
                            x.target.value
                          ),
                          children: Ga.map((x) => /* @__PURE__ */ e.jsx("option", { value: x.value, children: x.label }, x.value))
                        }
                      )
                    ] }),
                    y === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: A,
                          onChange: (x) => O(x.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              C.metrics.map((x) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                x.label,
                ": ",
                x.value
              ] }, x.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                C.fileName
              ] })
            ] }),
            C.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: C.warnings.map((x, k) => /* @__PURE__ */ e.jsx("div", { children: x }, k))
              }
            ),
            C.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: C.validationIssues.map((x, k) => /* @__PURE__ */ e.jsx("div", { children: x }, k))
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
                children: C.content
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
                    C.title,
                    " (",
                    C.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: N && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !C.validationValid,
                      onClick: () => N(g),
                      children: [
                        "Queue ",
                        g.toUpperCase(),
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
const Ka = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], ft = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
};
function qa(t) {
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
function vs({
  open: t,
  locale: n,
  modelPoolConfig: s = na,
  budgetGuard: r = Et,
  costLedger: o = [],
  cycleSpentUsd: d,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: N,
  initialEncryptionAvailable: g = !0,
  onClose: f,
  onUpdateModelPool: v,
  onUpdateBudgetGuard: j,
  onListVaultSecrets: S,
  onUpsertVaultSecret: z,
  onDeleteVaultSecret: V,
  onVerifyVaultSecret: F
}) {
  const [y, $] = u.useState("fal"), [A, O] = u.useState(N ?? []), [P, C] = u.useState(
    g
  ), [x, k] = u.useState(""), [B, M] = u.useState(!1), [l, b] = u.useState(null), [L, ae] = u.useState(!1), [Z, q] = u.useState(""), [ee, se] = u.useState(""), [oe, _e] = u.useState(
    "video"
  ), [le, D] = u.useState("0.28"), [W, Q] = u.useState(
    null
  ), [me, xe] = u.useState(
    r.runCostCapUsd.toFixed(2)
  ), [ue, ye] = u.useState(
    r.projectCostCapUsd.toFixed(2)
  ), [ne, pe] = u.useState(
    r.cycleCostCapUsd.toFixed(2)
  ), [Re, Pe] = u.useState(
    r.cyclePeriod
  ), [Me, Se] = u.useState(null);
  u.useEffect(() => {
    xe(r.runCostCapUsd.toFixed(2)), ye(r.projectCostCapUsd.toFixed(2)), pe(r.cycleCostCapUsd.toFixed(2)), Pe(r.cyclePeriod);
  }, [
    r.runCostCapUsd,
    r.projectCostCapUsd,
    r.cycleCostCapUsd,
    r.cyclePeriod
  ]), u.useEffect(() => {
    if (!t || !S) return;
    let m = !0;
    return S().then((U) => {
      m && (C(U.encryptionAvailable), O(U.records));
    }).catch(() => {
    }), () => {
      m = !1;
    };
  }, [t, S]);
  const ve = u.useMemo(
    () => sa(
      s.customFalEndpoints,
      ra
    ),
    [s.customFalEndpoints]
  ), ge = u.useMemo(
    () => Tt(o),
    [o]
  ), he = Math.max(d ?? 0, ge), te = u.useMemo(
    () => ia({
      budgetGuard: r,
      runSpentUsd: c,
      projectSpentUsd: ge,
      cycleSpentUsd: he
    }),
    [r, c, ge, he]
  );
  if (!t) return null;
  const fe = A.find((m) => m.providerId === y) ?? null, Ne = async () => {
    if (!S) return;
    const m = await S();
    C(m.encryptionAvailable), O(m.records);
  }, T = async () => {
    const m = x.trim();
    if (!m) {
      b("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!z) {
      b("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    M(!0), b(null);
    try {
      const U = await z({
        providerId: y,
        rawApiKey: m
      });
      k(""), b(U.messageZh), U.ok && U.record ? O((R) => [
        ...R.filter((Y) => Y.providerId !== U.record.providerId),
        U.record
      ]) : await Ne();
    } finally {
      M(!1);
    }
  }, G = async () => {
    if (!F) {
      b("当前预览环境未连接连通性测试通道。");
      return;
    }
    M(!0), b(null);
    try {
      const m = await F(y);
      b(m.messageZh), m.record ? O((U) => [
        ...U.filter((R) => R.providerId !== m.record.providerId),
        m.record
      ]) : await Ne();
    } finally {
      M(!1);
    }
  }, it = async () => {
    if (V) {
      M(!0), b(null);
      try {
        await V(y), O(
          (m) => m.filter((U) => U.providerId !== y)
        ), k(""), b(`已清除 ${y} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        M(!1);
      }
    }
  }, be = (m) => {
    const R = s.enabledModelIds.includes(m) ? s.enabledModelIds.filter((Y) => Y !== m) : [...s.enabledModelIds, m];
    v({ enabledModelIds: R });
  }, Te = () => {
    Q(null);
    const m = Z.trim().toLowerCase();
    if (!oa(m)) {
      Q(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const U = Number(le);
    if (!Number.isFinite(U) || U < 0 || U > 100) {
      Q("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const R = la.parse({
      modelId: m,
      displayName: ee.trim() || `自定义 · ${m}`,
      modality: oe,
      isCustomEndpoint: !0,
      supportsImageToVideo: oe === "video",
      estimatedUnitCostUsd: U,
      typicalLatencySec: oe === "video" ? 30 : 6,
      strengthTags: oe === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), Y = [
      ...s.customFalEndpoints.filter(
        (de) => de.modelId !== R.modelId
      ),
      R
    ], Ie = s.enabledModelIds.includes(R.modelId) ? s.enabledModelIds : [...s.enabledModelIds, R.modelId];
    v({
      customFalEndpoints: Y,
      enabledModelIds: Ie
    }), q(""), se(""), ae(!1);
  }, De = (m) => {
    v(m === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : m === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ge = () => {
    const m = Number(me), U = Number(ue), R = Number(ne), Y = da.safeParse({
      ...r,
      runCostCapUsd: m,
      projectCostCapUsd: U,
      cycleCostCapUsd: R,
      cyclePeriod: Re,
      autoFallbackToAskOnCap: !0
    });
    if (!Y.success) {
      Se({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    j(Y.data), Se({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${Y.data.runCostCapUsd.toFixed(2)} / 工程 $${Y.data.projectCostCapUsd.toFixed(2)} / ${ft[Y.data.cyclePeriod]} $${Y.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, je = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Ye = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: te.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: te.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${ft[te.cyclePeriod]}）`,
      usage: te.cycle
    }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": n === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings",
      "data-testid": "model-gateway-settings-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: n === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings" }),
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
                      className: `ovs-vault-hw-badge ${P ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: P ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Ka.map((m) => {
                  const U = A.find((R) => R.providerId === m.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": y === m.id,
                      "data-testid": `vault-provider-tab-${m.id}`,
                      className: `ovs-provider-tab ${y === m.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        $(m.id), k(""), b(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: m.labelZh }),
                        U && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    m.id
                  );
                }) }),
                fe ? /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-vault-stored-row",
                    "data-testid": `vault-stored-record-${fe.providerId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                        /* @__PURE__ */ e.jsx(
                          "code",
                          {
                            className: "ovs-masked-key-preview",
                            "data-testid": "vault-masked-preview",
                            children: fe.maskedPreview
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: fe.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                      ] }),
                      (() => {
                        const m = qa(
                          fe.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${m.tone}`,
                            "data-testid": "vault-verify-status",
                            children: m.text
                          }
                        );
                      })()
                    ]
                  }
                ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                  "当前未配置 ",
                  y,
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
                      placeholder: y === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${y} API Key（硬件加密，永不写入工程文件）`,
                      value: x,
                      onChange: (m) => k(m.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: B,
                      onClick: () => void T(),
                      children: "加密保存"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-verify-key-btn",
                      disabled: B,
                      onClick: () => void G(),
                      children: "测试连通"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-delete-key-btn",
                      disabled: B || !fe,
                      onClick: () => void it(),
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
                        onChange: (m) => v({
                          preferMotionGraphicForGraphics: m.target.checked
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
                      ].map((m) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${m.id}`,
                          className: `ovs-mode-pill ${je === m.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => De(m.id),
                          children: m.label
                        },
                        m.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: ve.map((m) => {
                  const U = s.enabledModelIds.includes(
                    m.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${U ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${m.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: U,
                            onChange: () => be(m.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: m.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              m.modality === "image" ? "图像" : "视频",
                              m.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", children: m.modelId }),
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              m.estimatedUnitCostUsd !== null ? `约 $${m.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              m.typicalLatencySec,
                              "s"
                            ] })
                          ] })
                        ] })
                      ]
                    },
                    m.modelId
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
                        ae((m) => !m), Q(null);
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
                L && /* @__PURE__ */ e.jsxs(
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
                          value: Z,
                          onChange: (m) => q(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ee,
                          onChange: (m) => se(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: oe,
                          onChange: (m) => _e(m.target.value),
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
                          value: le,
                          onChange: (m) => D(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Te,
                          children: "确认添加"
                        }
                      ),
                      W && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: W })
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
                      children: ["daily", "weekly", "monthly"].map((m) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${m}`,
                          className: `ovs-mode-pill ${Re === m ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Pe(m),
                          children: ft[m]
                        },
                        m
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
                        value: me,
                        onChange: (m) => xe(m.target.value)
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
                        value: ue,
                        onChange: (m) => ye(m.target.value)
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
                        value: ne,
                        onChange: (m) => pe(m.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Ge,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Me && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Me.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Me.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Ye.map(({ key: m, labelZh: U, usage: R }) => {
                  const Y = Math.min(100, Math.round(R.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${m}`,
                      "data-tone": R.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: U }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            R.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            R.capUsd.toFixed(2),
                            " · 剩余 $",
                            R.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${R.tone}`,
                            style: { width: `${Y}%` }
                          }
                        ) })
                      ]
                    },
                    m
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
function gs({
  open: t,
  locale: n,
  discoveredBots: s,
  defaultResponderBotId: r,
  probeDurationMs: o,
  refreshing: d = !1,
  statusMessage: c = null,
  onClose: N,
  onRefresh: g,
  onAuthorizeBot: f,
  onSetDefaultLead: v,
  onProposeNewBot: j
}) {
  const [S, z] = u.useState(!1), [V, F] = u.useState(!1), [y, $] = u.useState("VideoDirectorBot"), [A, O] = u.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (!t) return null;
  const P = s.filter((l) => l.origin === "orca_real_bot"), C = P.filter(
    (l) => l.linkState === "linked_ready" || l.linkState === "needs_mcp_setup"
  ), x = P.filter(
    (l) => l.linkState === "capable_unbound"
  ), k = P.filter(
    (l) => l.linkState === "unrelated_hidden"
  ), B = s.filter(
    (l) => l.origin === "builtin_local_perspective"
  ), M = (l) => {
    l.preventDefault();
    const b = y.trim(), L = A.trim();
    !b || !L || j(b, L);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": n === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: n === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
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
                disabled: d,
                onClick: g,
                children: d ? "刷新中…" : "刷新发现"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "data-testid": "close-manage-bots-drawer-btn",
                "aria-label": "关闭",
                onClick: N,
                children: "×"
              }
            )
          ] })
        ] }),
        c && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner",
            role: "status",
            "data-testid": "manage-bots-status-banner",
            children: c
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: C.length })
                ] }),
                C.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: B.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（0-MCP 离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: C.map((l) => {
                  const b = l.botId === r, L = l.linkState === "linked_ready" && !l.paused;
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
                              className: `aio-status-dot ${L ? "dot-ok" : l.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: l.displayName }),
                              b && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              l.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              l.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: l.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          l.linkState === "linked_ready" && !b && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${l.botId}`,
                              onClick: () => v(l.botId),
                              children: "设为默认"
                            }
                          ),
                          l.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${l.botId}`,
                              onClick: () => f(l.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${l.botId}`,
                              onClick: () => f(l.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: x.length })
                ] }),
                x.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮在 Orca 中提议新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: x.map((l) => /* @__PURE__ */ e.jsxs(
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
                          onClick: () => f(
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
                    "aria-expanded": S,
                    onClick: () => z((l) => !l),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        k.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: S ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                S && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: k.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : k.map((l) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => f(l.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: V ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: M,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: y,
                    onChange: (l) => $(l.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（将通过 --offer 提交给 Orca 原生确认卡）",
                    value: A,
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
                    onClick: () => F(!1),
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
            onClick: () => F(!0),
            children: "提议新建专属 Bot（打开 Orca 原生确认卡）"
          }
        ) })
      ] })
    }
  );
}
function Wa(t) {
  return Ze[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function fs({
  open: t,
  locale: n,
  pendingPatches: s,
  pendingNeedsMeCards: r,
  activeExecutionPlan: o,
  conflictSessions: d,
  autoApprovePolicy: c,
  conflictAuditLog: N,
  rolledBackAuditIds: g,
  activeComparePatchId: f,
  activeCompareCandidateId: v,
  onClose: j,
  onAcceptPatch: S,
  onRejectPatch: z,
  onToggleComparePatch: V,
  onSelectNeedsMeOption: F,
  onFreeformNeedsMeReply: y,
  onToggleSplitCompareCandidate: $,
  onToggleAutoApprovePolicy: A,
  onRollbackConflictAudit: O
}) {
  if (!t) return null;
  const P = new Set(g), C = [...N].reverse().find((x) => !P.has(x.auditId));
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover ovs-plugin-proposals-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "待采纳提案与待确认事项" : "Proposals & Needs Me",
      "data-testid": "plugin-proposals-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "待采纳提案 / Needs Me" : "Proposals / Needs Me" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: "来自 Orca 协作群聊的提案与待决策项，可一键分屏对比、采纳或回滚" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              "data-testid": "close-plugin-proposals-btn",
              onClick: j,
              children: "×"
            }
          )
        ] }),
        r.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: r.map((x) => {
              const k = x.conflictId ? d.find((B) => B.conflictId === x.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Rt,
                {
                  locale: n,
                  card: x,
                  activePlan: o,
                  conflictSession: k,
                  autoApprovePolicy: c,
                  conflictAuditLog: N,
                  rolledBackAuditIds: g,
                  activeCompareCandidateId: v,
                  onSelectOption: F,
                  onFreeformReply: y,
                  onToggleSplitComparePatch: $,
                  onToggleAutoApprovePolicy: A,
                  onRollbackConflictAudit: O
                },
                x.decisionId
              );
            })
          }
        ),
        C && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                C.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => O(C.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && r.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((x) => {
          const k = Wa(x.authorBotId), B = f === x.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${x.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: x.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${x.patchId}`,
                      onClick: () => S(x.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${B ? "aio-btn-active" : ""}`,
                      onClick: () => V(x.patchId),
                      children: B ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => z(x.patchId),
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
  os as A,
  va as B,
  is as D,
  xs as E,
  hs as G,
  ns as I,
  ls as M,
  ps as O,
  fs as P,
  bs as S,
  $t as W,
  as as a,
  Na as b,
  It as c,
  ya as d,
  ss as e,
  ts as f,
  cs as g,
  us as h,
  Ot as i,
  ms as j,
  ds as k,
  vs as l,
  gs as m,
  Za as n,
  es as p,
  St as r,
  rs as s
};
