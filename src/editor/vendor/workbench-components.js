/* Bundled offline from IcestoneTech/video-studio-core@ff0add219490108a8b52d8aa6dda42df15797b85 (@ovs/workbench-ui) */
import { J as St, n as ea, q as ta, K as Nt, f as Pe, x as Vt, u as jt, M as aa, N as sa, Q as na, U as ia, e as Mt, X as st, Y as ot, Z as Ft, _ as Et, $ as ra, a0 as Ht, a1 as oa, a2 as la, a3 as Kt, a4 as da, a5 as ca, a6 as ua, a7 as ma, a8 as pa, a9 as ha, aa as ba, ab as va, ac as xa, ad as ga, ae as fa, af as xt } from "./core-schema.js";
import { r as d, j as e } from "./react-vendor.js";
import { c as Na, e as ja, N as ya, g as ka, r as Ca, W as wa, p as Sa } from "./ovs-engines.js";
const _a = Na();
function yt(t) {
  const a = /* @__PURE__ */ new Set(), n = [];
  for (const i of [...t, ..._a])
    a.has(i.id) || (a.add(i.id), n.push(i));
  return n;
}
function Dt(t) {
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
function At() {
  return new wa();
}
function ps(t) {
  return Sa(t);
}
function Ot(t) {
  const a = t.width ?? 320, n = t.height ?? 180, i = ka(a, n, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = yt(t.luts);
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
function Gt(t, a = {}) {
  const n = a.videoCodec ?? "h264_videotoolbox", i = a.container ?? (n === "prores_ks" ? "mov" : "mp4");
  return {
    container: i,
    videoCodec: n,
    audioCodec: a.audioCodec ?? (n === "prores_ks" ? "pcm_s16le" : "aac"),
    width: a.width ?? t.settings.width,
    height: a.height ?? t.settings.height,
    fps: a.fps ?? t.settings.fps,
    bitrateKbps: a.bitrateKbps ?? 18e3,
    pixelFormat: a.pixelFormat ?? (n === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: a.outputFileName ?? `${t.id}-rev${t.revision}.${i}`
  };
}
function $a(t, a, n) {
  const i = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (w) => w.kind !== "take-candidates"
  ), u = t.tracks.length - o.length, c = o.reduce(
    (w, M) => w + M.clips.length,
    0
  ), C = t.tracks.reduce((w, M) => w + M.clips.length, 0);
  if (a === "otio") {
    const w = Rt(t, "otio", n);
    return {
      format: a,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: w,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: C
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
        { label: "Clips", value: String(C) },
        { label: "Schema", value: `OTIO ${w.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const w = Rt(t, "fcpxml", n);
    return {
      format: a,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: w,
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
  const h = Gt(t, n.localRender), N = n.alphaMode ?? "none", x = n.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: h.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: x,
        alphaMode: N,
        localRender: h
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
      { label: "Codec", value: h.videoCodec },
      { label: "Container", value: h.container },
      { label: "Alpha", value: N }
    ]
  };
}
function Ta(t, a, n = {}) {
  const i = n.provider !== void 0 ? n.provider : Zt;
  if (!i)
    return $a(t, a, n);
  const o = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const h = i.serializeProjectToOtio(t, {
      schemaVersion: n.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: n.otio?.includeTakeCandidates ?? !0,
      includeMarkers: n.otio?.includeMarkers ?? !0,
      prettyPrint: n.otio?.prettyPrint ?? !0
    }), N = i.validateOtioDocument(h.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: h.json,
      validationValid: N.valid,
      validationIssues: N.issues.map((x) => `${x.path}: ${x.message}`),
      warnings: h.warnings,
      metrics: [
        { label: "Tracks", value: String(N.summary.trackCount) },
        { label: "Clips", value: String(N.summary.clipCount) },
        { label: "Gaps", value: String(N.summary.gapCount) },
        { label: "Markers", value: String(N.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const h = i.exportProjectToFcpxml(t, {
      version: n.fcpxml?.version ?? "1.10",
      targetApp: n.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: n.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: n.fcpxml?.includeSubtitles ?? !0
    }), N = i.validateFcpxmlDocument(
      h.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: h.xml,
      validationValid: N.valid,
      validationIssues: N.issues.map((x) => `${x.path}: ${x.message}`),
      warnings: h.warnings,
      metrics: [
        { label: "Resources", value: String(h.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            h.summary.committedVideoClips + h.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(h.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(h.summary.excludedUnadoptedTakes)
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
  }), C = [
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
    format: a,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: u.outputFileName,
    mimeType: "text/plain",
    content: C.join(`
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
function Rt(t, a, n = {}) {
  const i = n.id ?? `exp_${a}_${t.exportManifests.length + 1}`, o = n.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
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
  if (a === "fcpxml")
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
function Ma(t, a) {
  const n = jt(t), i = jt(a);
  return n.num === i.num && n.den === i.den;
}
function $t(t, a) {
  return Ma(t.rate, a) ? { value: t.value, rate: a } : Vt(t, a, "nearest");
}
function hs(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const n = a.clips.find((i) => i.id === t.selectedClipId);
    if (n) return n;
  }
  return null;
}
function Qe(t, a) {
  return $t(t.sourceRange.duration, a).value;
}
function Fa(t, a = 15) {
  const n = t.settings.fps, i = Math.max(1, Math.round(n));
  let o = i * a;
  for (const u of t.tracks)
    for (const c of u.clips) {
      const C = c.timelineStart.value + Qe(c, n);
      C > o && (o = C);
    }
  return Math.max(i, o);
}
function Ea(t) {
  const a = t.settings.fps, n = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const o of i.markers)
        if (o.kind === "beat" && o.beat) {
          const u = $t(o.time, a);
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
        const u = $t(o.sourceRange.duration, a);
        for (const c of o.beatMarkers) {
          if (c.time.value < 0 || ea(c.time, u) > 0) continue;
          const C = ta(o.timelineStart, c.time, a);
          C.value >= 0 && n.push({
            id: c.id,
            frame: C.value,
            time: C,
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
function Da(t, a, n) {
  const i = Math.max(1, Math.round(a)), o = n >= 2 ? 1 : n >= 1 ? 2 : 3, u = i * o, c = Math.max(1, Math.round(u / 4)), C = [];
  for (let h = 0; h <= t; h += c) {
    const N = h % u === 0;
    C.push({
      frame: h,
      pct: Math.min(100, h / Math.max(1, t) * 100),
      label: N ? Nt(Pe(h, a)) : "",
      isMajor: N
    });
  }
  return C;
}
function Aa(t, a = 48) {
  let n = 2166136261;
  for (let u = 0; u < t.length; u++)
    n ^= t.charCodeAt(u), n = Math.imul(n, 16777619);
  const i = [], o = Math.max(8, a);
  for (let u = 0; u < o; u++) {
    n = Math.imul(n ^ u + 1, 1664525) + 1013904223;
    const c = (n >>> 0) % 1e3 / 1e3, C = 0.5 + 0.5 * Math.sin(u / o * Math.PI * 6), h = 0.2 + (0.45 * c + 0.3 * C);
    i.push(Number(Math.min(0.95, Math.max(0.18, h)).toFixed(3)));
  }
  return i;
}
function bs(t) {
  return aa(t);
}
function vs(t, a) {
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
function fs(t, a = 120, n = 48e3) {
  const i = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, a)), u = Math.round(i * n), c = new Float32Array(u), C = Math.round(60 / o * n), h = Math.round(0.025 * n);
  for (let N = 0; N < u; N += C) {
    const x = Math.min(u, N + h);
    for (let w = N; w < x; w += 1) {
      const M = 1 - (w - N) / h, K = (w - N) / n;
      c[w] = 0.85 * M * Math.sin(2 * Math.PI * 120 * K);
    }
  }
  return c;
}
function Oa(t, a) {
  const n = a?.liveSyncPhase;
  return n === "sync_error" ? "dot-error" : n === "proposals_pending" || n === "bots_active" ? "dot-active" : n === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Ra(t, a, n, i, o, u) {
  if (u > 0)
    return `Orca Bots · Needs Me ${u}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const c = n?.liveSyncPhase;
  return c === "bots_active" || i > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(i, n?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(i, n?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Pa(t, a) {
  const n = a?.status ?? "not_connected", i = a?.branch ? ` · ${a.branch}` : "", o = a?.pendingChangeSummary?.length ?? 0;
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
  locale: a,
  carrierMode: n = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: o = null,
  splitCompareOpen: u = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: C,
  orcaHostProbe: h,
  activeBotCount: N,
  pendingProposalCount: x,
  pendingNeedsMeCount: w = 0,
  githubBinding: M,
  orcaPopoverOpen: K,
  githubPopoverOpen: Z,
  systemPopoverOpen: L,
  onRenameProject: $,
  onToggleOrcaPopover: F,
  onToggleGitHubPopover: A,
  onToggleSplitCompare: P,
  onTogglePluginProposals: X,
  onOpenExportModal: T,
  onToggleLocale: g,
  onToggleSystemPopover: I
}) {
  const [q, B] = d.useState(!1), [b, v] = d.useState(t), W = () => {
    B(!1);
    const te = b.trim();
    te && te !== t ? $(te) : v(t);
  }, ie = Oa(h, C), re = Ra(
    a,
    h,
    C,
    N,
    x,
    w
  ), V = Pa(a, M), ae = x + w;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": n,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          q ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: b,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (te) => v(te.target.value),
              onBlur: W,
              onKeyDown: (te) => {
                te.key === "Enter" && W(), te.key === "Escape" && (v(t), B(!1));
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
                v(t), B(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${ie}`, "aria-hidden": "true" }),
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
              onClick: X,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${ae})` : `Proposals / Needs Me (${ae})` })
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
              onClick: T,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${L ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": L,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: I,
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
              className: `aio-pill-btn ${K ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": K,
              "aria-haspopup": "dialog",
              onClick: F,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${ie}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: re })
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
              onClick: A,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${V.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: V.label })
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
              onClick: T,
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
              onClick: g,
              children: a === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${L ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": L,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: I,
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
function za(t, a, n) {
  const i = n?.x ?? 0.5, o = n?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + i * 80),
      y: Math.round(555 + o * 24)
    };
  const u = Ba[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(u.x + (i - 0.5) * 90),
    y: Math.round(u.y + (o - 0.5) * 40)
  };
}
function La(t, a, n) {
  if (t && typeof t.querySelector == "function") {
    const i = a.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (o) {
      const u = t.getBoundingClientRect(), c = o.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const C = a.relativeOffset?.x ?? 0.5, h = a.relativeOffset?.y ?? 0.5, N = c.left - u.left + c.width * C, x = c.top - u.top + c.height * h, w = Math.max(24, u.width - 320), M = Math.max(24, u.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(w, N))),
          y: Math.round(Math.max(12, Math.min(M, x)))
        };
      }
    }
  }
  return za(a.targetAnchor, n, a.relativeOffset);
}
function qt(t, a) {
  const n = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(n))
    return !0;
  const i = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - n <= i;
}
function js({
  presence: t,
  containerRef: a,
  hidden: n = !1,
  nowMs: i
}) {
  const [o, u] = d.useState(
    () => i ?? Date.now()
  ), [c, C] = d.useState(0), h = i ?? o;
  d.useEffect(() => {
    if (i !== void 0 || t.length === 0) return;
    u(Date.now());
    const x = setInterval(() => {
      u(Date.now());
    }, 1e3);
    return () => clearInterval(x);
  }, [i, t]), d.useEffect(() => {
    if (typeof window > "u") return;
    const x = () => C((M) => M + 1);
    window.addEventListener("resize", x);
    const w = typeof requestAnimationFrame == "function" ? requestAnimationFrame(x) : null;
    return () => {
      window.removeEventListener("resize", x), w !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(w);
    };
  }, [t, n]);
  const N = d.useMemo(
    () => t.filter((x) => qt(x, h)).map((x, w) => ({
      bot: x,
      point: La(a?.current, x, w)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, h, a, c]
  );
  return n || N.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: N.map(({ bot: x, point: w }) => /* @__PURE__ */ e.jsxs(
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
            transform: `translate3d(${w.x}px, ${w.y}px, 0)`,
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
  let a = !0, n = !1;
  const i = () => {
    n || (n = !0, t.onEndTransaction?.());
  }, o = (h) => {
    a && t.onMove(h);
  }, u = () => {
    t.windowTarget.removeEventListener("pointermove", o), t.windowTarget.removeEventListener("pointerup", C), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (a) {
      a = !1, u();
      try {
        t.onAbort();
      } finally {
        i();
      }
    }
  }, C = () => {
    if (a) {
      a = !1, u();
      try {
        t.onCommit();
      } catch (h) {
        t.onCommitError?.(h);
      } finally {
        i();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", o), t.windowTarget.addEventListener("pointerup", C), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => a,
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
    handleKeyDown: (a, n, i) => a === "Enter" ? t ? !1 : (t = !0, n(), !0) : a === "Escape" ? t ? !1 : (t = !0, i(), !0) : !1,
    handleExplicitSave: (a) => t ? !1 : (t = !0, a(), !0),
    handleBlur: (a, n) => t || a ? !1 : (t = !0, n(), !0)
  };
}
function Ha(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Ka(t, a) {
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
        shortLabel: a === "zh-CN" ? u === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (o.kind === "take-candidates") {
      const c = `T${u}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (o.kind === "audio") {
      const c = `A${u}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? u === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${u}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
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
function Ga(t, a) {
  const n = Math.max(1, Qe(t, a)), o = Math.max(0, t.sourceRange.startTime.value) + n;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, c);
  }
  const u = t.metadata?.mediaDurationFrames;
  return typeof u == "number" && Number.isFinite(u) && u > 0 ? Math.max(o, Math.round(u)) : o;
}
function qa(t, a) {
  const n = t >= 0 ? "+" : "", i = (t / Math.max(1, a)).toFixed(2);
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
  project: a,
  tracks: n,
  playhead: i,
  selectedClipId: o,
  botPresence: u,
  botActions: c,
  canUndo: C = !1,
  canRedo: h = !1,
  lastTimelineError: N = null,
  nowMs: x,
  onSelectClip: w,
  onScrubPlayhead: M,
  onSplitAtPlayhead: K,
  onSplitClipAtFrame: Z,
  onMoveClip: L,
  onTrimClip: $,
  onRippleDeleteClip: F,
  onCloseTrackGaps: A,
  onSnapCutsToBeats: P,
  onToggleTrackSolo: X,
  onToggleTrackMute: T,
  onToggleTrackLock: g,
  onAddVideoTrack: I,
  onAddAudioTrack: q,
  onInsertMediaClip: B,
  onUpsertSubtitleCue: b,
  onUndo: v,
  onRedo: W,
  onBeginTimelineTransaction: ie,
  onEndTimelineTransaction: re
}) {
  const [V, ae] = d.useState("select"), [te, f] = d.useState(!0), [oe, de] = d.useState(1), [ge, D] = d.useState(!1), [J, le] = d.useState(null), [Ne, je] = d.useState(
    null
  ), [we, _e] = d.useState(null), [Te, ye] = d.useState(null), [De, Be] = d.useState(null), [Xe, ze] = d.useState(
    () => x ?? Date.now()
  ), ue = d.useRef(null), ve = d.useRef(null), me = d.useRef(null), se = d.useRef(null);
  se.current = we;
  const Y = d.useRef(null);
  Y.current = Te;
  const ke = d.useRef(
    Va()
  ), pe = d.useRef(null), Me = d.useRef(null), Se = x ?? Xe;
  d.useEffect(() => {
    if (x !== void 0 || u.length === 0) return;
    ze(Date.now());
    const r = setInterval(() => {
      ze(Date.now());
    }, 1e3);
    return () => clearInterval(r);
  }, [x, u]), d.useEffect(() => () => {
    pe.current?.dispose(), pe.current = null, ve.current && clearTimeout(ve.current), me.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(me.current);
  }, []);
  const xe = d.useCallback((r) => {
    Be(r), ve.current && clearTimeout(ve.current), ve.current = setTimeout(() => {
      Be(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!N) {
      Me.current = null;
      return;
    }
    N !== Me.current && (Me.current = N, xe(N));
  }, [N, xe]);
  const O = a.settings.fps, Q = Fa(a, 15), m = d.useMemo(
    () => n.reduce((r, y) => r + y.clips.length, 0),
    [n]
  ) === 0, l = d.useMemo(
    () => Ka(n, t),
    [n, t]
  ), _ = d.useMemo(() => Ea(a), [a]), R = d.useMemo(
    () => _.filter((r) => r.isDownbeat).map((r) => r.frame),
    [_]
  ), he = d.useMemo(
    () => na(a),
    [a]
  ), nt = d.useMemo(
    () => Da(Q, O, oe),
    [Q, O, oe]
  ), He = Math.min(
    100,
    Math.max(0, i.value / Math.max(1, Q) * 100)
  ), Ye = d.useCallback(
    (r) => {
      const y = r && r > 0 ? r : ue.current?.getBoundingClientRect().width || 960, k = Math.max(1, Q / Math.max(1, O));
      return Math.max(10, y / k);
    },
    [Q, O]
  ), et = d.useCallback(
    (r) => {
      const y = [];
      for (const k of n)
        for (const z of k.clips) {
          if (r && z.id === r) continue;
          const U = z.timelineStart.value, ne = U + Qe(z, O);
          y.push(U, ne);
        }
      return y;
    },
    [n, O]
  ), Ee = d.useCallback(
    (r, y) => ia({
      rawFrame: r,
      snappingEnabled: te,
      snapTolerancePx: Ua,
      zoomPxPerSec: Ye(y?.laneWidthPx),
      fps: O,
      playheadFrame: y?.excludePlayhead ? -1 : i.value,
      clipEdgeFrames: et(y?.excludeClipId),
      downbeatFrames: R
    }),
    [
      te,
      Ye,
      O,
      i.value,
      et,
      R
    ]
  ), Ae = d.useCallback(
    (r) => r ? n.find((y) => y.clips.some((k) => k.id === r)) ?? null : null,
    [n]
  ), fe = d.useCallback(
    (r) => {
      if (!r || !r.locked) return !1;
      const k = l.get(r.id)?.shortLabel ?? r.name;
      return xe(
        t === "zh-CN" ? `「${k}」轨道已锁定，请先解锁后再编辑` : `Track "${k}" is locked. Unlock it before editing.`
      ), !0;
    },
    [l, xe, t]
  ), lt = d.useCallback(() => {
    if (!o) return;
    const r = Ae(o);
    fe(r) || K(o);
  }, [o, Ae, fe, K]), dt = d.useCallback(() => {
    if (!o || !F) return;
    const r = Ae(o);
    fe(r) || (F(o), xe(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    F,
    Ae,
    fe,
    xe,
    t
  ]), ht = d.useCallback(() => {
    const r = Ae(o), y = r && r.kind === "video" ? r : n.find((k) => k.kind === "video") ?? n[0];
    y && (fe(y) || A(y.id));
  }, [o, Ae, n, fe, A]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const r = (y) => {
      if (Ha(y.target)) return;
      const k = y.key.toLowerCase();
      if ((y.metaKey || y.ctrlKey) && k === "b") {
        y.preventDefault(), lt();
        return;
      }
      if (!(y.metaKey || y.ctrlKey || y.altKey)) {
        if (y.shiftKey && k === "z") {
          y.preventDefault(), de(1);
          return;
        }
        if (k === "a" || k === "v") {
          y.preventDefault(), ae("select"), le(null);
          return;
        }
        if (k === "b") {
          y.preventDefault(), ae("blade");
          return;
        }
        if (k === "n") {
          y.preventDefault(), f((z) => !z);
          return;
        }
        (y.key === "Delete" || y.key === "Backspace") && o && F && (y.preventDefault(), dt());
      }
    };
    return window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r);
  }, [
    lt,
    dt,
    o,
    F
  ]);
  const Ke = d.useCallback(
    (r, y) => {
      const k = Math.max(1, y.width), z = Math.min(1, Math.max(0, (r - y.left) / k)), U = Math.round(z * Q), ne = Ee(U, {
        excludePlayhead: !0,
        laneWidthPx: k
      });
      je(ne.guideFrame), M(Pe(ne.frame, O));
    },
    [Q, Ee, M, O]
  ), kt = (r) => {
    if (r.button !== 0) return;
    const y = ue.current;
    if (!y) return;
    r.preventDefault(), pe.current?.dispose(), pe.current = null;
    let k = null;
    const z = () => {
      me.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(me.current), me.current = null), k = null;
    }, U = () => {
      me.current = null, !(k === null || !ue.current) && (Ke(k, ue.current.getBoundingClientRect()), k = null);
    }, ne = Bt({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: ie,
      onEndTransaction: () => {
        pe.current = null, re?.();
      },
      onMove: (S) => {
        k = S.clientX, typeof requestAnimationFrame == "function" ? me.current === null && (me.current = requestAnimationFrame(U)) : U();
      },
      onCommit: () => {
        const S = k;
        z(), S !== null && ue.current && Ke(S, ue.current.getBoundingClientRect()), je(null);
      },
      onAbort: () => {
        z(), je(null);
      },
      onCommitError: (S) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", S);
      }
    });
    pe.current = ne;
    try {
      const S = y.getBoundingClientRect();
      Ke(r.clientX, S);
    } catch (S) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", S), ne.dispose();
    }
  }, it = (r, y, k, z) => {
    if (r.button !== 0 || V === "blade" && y === "move" || (r.stopPropagation(), fe(k))) return;
    pe.current?.dispose(), pe.current = null;
    const ne = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), S = Math.max(1, ne?.width ?? 960), G = z.timelineStart.value, be = Math.max(1, Qe(z, O)), $e = G + be, Ue = Math.max(0, z.sourceRange.startTime.value), at = Ga(z, O);
    let Ie = 0, H;
    if (k.kind === "video" || k.kind === "subtitle")
      for (const p of k.clips) {
        if (p.id === z.id) continue;
        const j = p.timelineStart.value, E = j + Qe(p, O);
        E <= G && E > Ie && (Ie = E), j >= $e && (H === void 0 || j < H) && (H = j);
      }
    w(z.id);
    const ce = {
      kind: y,
      clipId: z.id,
      sourceTrackId: k.id,
      sourceTrackKind: k.kind,
      startClientX: r.clientX,
      origStartFrame: G,
      origDurationFrames: be,
      origSourceInFrame: Ue,
      mediaDurationFrames: at,
      minNeighborStartFrame: Ie,
      maxNeighborEndFrame: H,
      laneWidthPx: S,
      currentStartFrame: G,
      currentDurationFrames: be,
      targetTrackId: k.id,
      targetTrackKind: k.kind,
      deltaFrames: 0
    };
    _e(ce), se.current = ce;
    const ee = (p) => {
      const j = se.current;
      if (!j) return;
      const E = p.clientX - j.startClientX, Ce = Math.round(E / j.laneWidthPx * Q);
      if (j.kind === "move") {
        const Oe = Math.max(0, j.origStartFrame + Ce), Je = Ee(Oe, {
          excludeClipId: j.clipId,
          laneWidthPx: j.laneWidthPx
        });
        je(Je.guideFrame);
        let Re = j.targetTrackId, Ve = j.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Yt = document.elementsFromPoint(
            p.clientX,
            p.clientY
          );
          for (const Jt of Yt) {
            const Tt = Jt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Tt) {
              const wt = n.find((Qt) => Qt.id === Tt);
              wt && (Re = wt.id, Ve = wt.kind);
              break;
            }
          }
        }
        const mt = {
          ...j,
          currentStartFrame: Je.frame,
          targetTrackId: Re,
          targetTrackKind: Ve,
          deltaFrames: Je.frame - j.origStartFrame
        };
        se.current = mt, _e(mt);
      } else if (j.kind === "trim-in") {
        const Oe = j.origStartFrame + Ce, Je = Ee(Oe, {
          excludeClipId: j.clipId,
          laneWidthPx: j.laneWidthPx
        }), Re = Et({
          edge: "in",
          currentStartFrame: j.origStartFrame,
          currentEndFrame: j.origStartFrame + j.origDurationFrames,
          currentSourceInFrame: j.origSourceInFrame,
          currentSourceOutFrame: j.origSourceInFrame + j.origDurationFrames,
          mediaDurationFrames: j.mediaDurationFrames,
          requestedFrame: Je.frame,
          fps: O,
          minStartFrame: j.minNeighborStartFrame
        });
        je(Je.snapped ? Re.clampedFrame : null);
        const Ve = {
          ...j,
          currentStartFrame: Re.nextStartFrame,
          currentDurationFrames: Re.nextEndFrame - Re.nextStartFrame,
          deltaFrames: Re.nextStartFrame - j.origStartFrame
        };
        se.current = Ve, _e(Ve);
      } else {
        const Oe = j.origStartFrame + j.origDurationFrames, Je = Oe + Ce, Re = Ee(Je, {
          excludeClipId: j.clipId,
          laneWidthPx: j.laneWidthPx
        }), Ve = Et({
          edge: "out",
          currentStartFrame: j.origStartFrame,
          currentEndFrame: Oe,
          currentSourceInFrame: j.origSourceInFrame,
          currentSourceOutFrame: j.origSourceInFrame + j.origDurationFrames,
          mediaDurationFrames: j.mediaDurationFrames,
          requestedFrame: Re.frame,
          fps: O,
          maxEndFrame: j.maxNeighborEndFrame
        });
        je(Re.snapped ? Ve.clampedFrame : null);
        const mt = {
          ...j,
          currentDurationFrames: Ve.nextEndFrame - Ve.nextStartFrame,
          deltaFrames: Ve.nextEndFrame - Oe
        };
        se.current = mt, _e(mt);
      }
    }, s = Bt({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: ie,
      onEndTransaction: () => {
        pe.current = null, re?.();
      },
      onMove: ee,
      onAbort: () => {
        se.current = null, _e(null), je(null);
      },
      onCommit: () => {
        const p = se.current;
        if (se.current = null, _e(null), je(null), !!p)
          if (p.kind === "move") {
            const j = n.find(
              (E) => E.id === p.targetTrackId
            );
            j && j.kind !== p.sourceTrackKind ? xe(
              t === "zh-CN" ? `「${zt(p.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${p.sourceTrackKind} clip onto ${j.kind} track`
            ) : j && j.locked ? fe(j) : L && (p.currentStartFrame !== p.origStartFrame || p.targetTrackId !== p.sourceTrackId) && L(
              p.clipId,
              p.targetTrackId,
              Pe(p.currentStartFrame, O)
            );
          } else p.kind === "trim-in" && $ ? p.deltaFrames !== 0 && $(
            p.clipId,
            "in",
            Pe(p.deltaFrames, O)
          ) : p.kind === "trim-out" && $ && p.deltaFrames !== 0 && $(
            p.clipId,
            "out",
            Pe(p.deltaFrames, O)
          );
      },
      onCommitError: (p) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", p), xe(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    pe.current = s;
  }, Ze = (r, y) => {
    const k = y.timelineStart.value, z = Math.max(1, Qe(y, O)), U = k + z, S = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let G;
    if (S && S.width > 0) {
      const Ue = Math.min(
        1,
        Math.max(0, (r.clientX - S.left) / S.width)
      );
      G = Math.round(Ue * Q);
    } else
      G = Math.round(k + z / 2);
    const be = Ee(G, {
      excludeClipId: y.id,
      laneWidthPx: S?.width
    }), $e = Ft(O);
    return z >= $e * 2 ? Math.min(U - $e, Math.max(k + $e, be.frame)) : Math.min(U - 1, Math.max(k + 1, be.frame));
  }, rt = (r, y, k) => {
    if (V === "blade") {
      if (r.stopPropagation(), fe(y)) return;
      const z = k.timelineStart.value, U = Math.max(1, Qe(k, O)), ne = z + U, S = Ft(O), G = J && J.clipId === k.id ? J.frame : Ze(r, k);
      if (U < S * 2 || G - z < S || ne - G < S) {
        xe(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${S} 帧` : `Cannot split: both resulting segments must be at least ${S} frames`
        ), le(null);
        return;
      }
      Z ? Z(k.id, G) : (M(Pe(G, O)), K(k.id)), le(null);
      return;
    }
    w(k.id);
  }, Ge = (r, y, k) => {
    if (!B) return;
    const z = r.kind === "audio" ? "audio" : "video", U = y ? n.find((S) => S.id === y) : (() => {
      const S = n.filter((be) => be.kind === z);
      return S.find((be) => !be.locked) ?? S[0];
    })();
    if (!U) return;
    if (U.kind !== z) {
      xe(
        t === "zh-CN" ? `「${r.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${zt(U.kind)}」轨道` : `Incompatible track kind for ${r.label}`
      );
      return;
    }
    if (fe(U)) return;
    B(U.id, {
      mediaAssetId: r.mediaAssetId,
      label: r.label,
      kind: r.kind,
      atFrame: k ?? i.value,
      durationFrames: Math.min(r.durationFrames, Math.round(O * 4)),
      mode: "insert"
    });
    const ne = l.get(U.id);
    xe(
      t === "zh-CN" ? `已将素材插入到 ${ne?.shortLabel ?? U.name}` : `Inserted media onto ${ne?.shortLabel ?? U.name}`
    );
  }, ct = (r, y) => {
    r.preventDefault();
    const k = r.dataTransfer?.getData("application/x-ovs-media");
    if (k)
      try {
        const z = JSON.parse(k), U = r.currentTarget.getBoundingClientRect(), ne = U.width > 0 ? Math.min(1, Math.max(0, (r.clientX - U.left) / U.width)) : 0, S = Math.round(ne * Q);
        Ge(z, y.id, S);
      } catch {
      }
  }, qe = d.useCallback(() => {
    const r = Y.current;
    if (!r || !b) {
      Y.current = null, ye(null);
      return;
    }
    const y = r.text.trim();
    if (!y) {
      Y.current = null, ye(null);
      return;
    }
    const k = Math.max(0, Math.round(r.startFrame)), z = Math.max(k + 1, Math.round(r.endFrame));
    Y.current = null, ye(null), b(r.trackId, r.clipId, {
      id: r.cueId,
      range: Mt(
        Pe(k, O),
        Pe(z - k, O)
      ),
      text: y
    });
  }, [b, O]), tt = d.useCallback(() => {
    Y.current = null, ye(null);
  }, []), We = (r) => {
    if (fe(r) || !b) return;
    const y = r.clips[0];
    if (!y) return;
    const k = Math.max(0, i.value), z = Math.max(12, Math.round(O * 2)), U = `cue_custom_${Date.now().toString(36).slice(-5)}`, ne = {
      id: U,
      range: Mt(
        Pe(k, O),
        Pe(z, O)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    b(r.id, y.id, ne), ke.current.open();
    const S = {
      trackId: r.id,
      clipId: y.id,
      cueId: U,
      text: ne.text,
      startFrame: k,
      endFrame: k + z
    };
    Y.current = S, ye(S);
  }, Fe = u.filter(
    (r) => qt(r, Se)
  ), ut = c.slice(-3).reverse(), bt = ut.length > 0 ? ut.map((r) => ({
    id: r.id,
    name: st[r.role].displayNameZh,
    color: st[r.role].colorHex,
    text: r.summaryZh
  })) : Fe.map((r) => ({
    id: r.botId,
    name: r.displayNameZh,
    color: r.colorHex,
    text: r.actionBubbleZh
  })), vt = (r) => Fe.find((y) => y.targetAnchor === r) ?? null, Ct = (r) => {
    const y = Aa(r.id, 36), k = y.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${k} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: y.map((z, U) => {
          const ne = Math.max(2, z * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: U * 4 + 0.5,
              y: (14 - ne) / 2,
              width: 2.5,
              height: ne,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            U
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${V === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": V,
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: bt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: t === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : bt.map((r) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              De && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: De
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
                  className: `aio-tool-btn ${V === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": V === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    ae("select"), le(null);
                  },
                  children: t === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${V === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": V === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => ae("blade"),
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
                onClick: () => f((r) => !r),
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
                disabled: m || !o || !F,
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
                disabled: !C || !v,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => v?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !h || !W,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => W?.(),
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
                onClick: () => D((r) => !r),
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
                children: Nt(i)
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
                max: Q,
                step: 1,
                value: i.value,
                onChange: (r) => M(Pe(Number(r.target.value), O))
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
                  onChange: (r) => de(Number(r.target.value))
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
                  onClick: () => de(1),
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] })
          ] })
        ] }),
        ge && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: he.map((r) => {
            const y = ot(r.label), k = (r.durationFrames / Math.max(1, O)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (z) => {
                  z.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(r)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: y }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    k,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${r.mediaAssetId}`,
                      onClick: () => Ge(r),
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
                      disabled: !I,
                      onClick: () => I?.(),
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
                      disabled: !q,
                      onClick: () => q?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: ue,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Q,
                    "aria-valuenow": i.value,
                    tabIndex: 0,
                    onPointerDown: kt,
                    children: [
                      nt.map((r) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${r.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${r.pct}%` },
                          children: r.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: r.label })
                        },
                        r.frame
                      )),
                      Ne !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Ne / Math.max(1, Q) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${He}%` },
                          title: Nt(i)
                        }
                      )
                    ]
                  }
                )
              ] }),
              n.map((r) => {
                const y = l.get(r.id), k = y?.anchor ?? `track:${r.id}`, z = y?.shortLabel ?? r.name, U = vt(k), ne = we !== null && we.kind === "move" && we.targetTrackId === r.id && we.sourceTrackId !== r.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${r.locked ? "aio-track-locked" : ""} ${ne ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${r.id}`,
                    "data-track-id": r.id,
                    "data-track-kind": r.kind,
                    "data-track-locked": r.locked ? "true" : "false",
                    "data-ovs-target": k,
                    style: U ? {
                      boxShadow: `inset 0 0 0 1.5px ${U.colorHex}`,
                      background: `${U.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: z }),
                          U && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${k}`,
                              style: { background: U.colorHex },
                              children: U.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          r.kind === "subtitle" && b && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => We(r),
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
                              onClick: () => X?.(r.id),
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
                              onClick: () => T(r.id),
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
                              onClick: () => g(r.id),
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
                          onDragOver: (S) => S.preventDefault(),
                          onDrop: (S) => ct(S, r),
                          onMouseLeave: () => {
                            J?.trackId === r.id && le(null);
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
                            _.filter((S) => S.isDownbeat).map((S) => {
                              const G = Math.min(
                                100,
                                S.frame / Math.max(1, Q) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${G}%` },
                                  "aria-hidden": "true"
                                },
                                `${r.id}-${S.id}`
                              );
                            }),
                            Ne !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Ne / Math.max(1, Q) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            J && J.trackId === r.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, J.frame / Math.max(1, Q) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${He}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            r.kind === "subtitle" ? r.clips.flatMap(
                              (S) => S.subtitleCues.map((G) => {
                                const be = G.range.startTime.value, $e = Math.max(1, G.range.duration.value), Ue = be / Math.max(1, Q) * 100, at = Math.max(
                                  8,
                                  $e / Math.max(1, Q) * 100
                                ), Ie = Te !== null && Te.cueId === G.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Ie ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${G.id}`,
                                    style: {
                                      left: `${Ue}%`,
                                      width: `${at}%`,
                                      opacity: r.muted ? 0.45 : 1
                                    },
                                    onClick: () => w(S.id),
                                    onDoubleClick: (H) => {
                                      if (H.stopPropagation(), fe(r)) return;
                                      ke.current.open();
                                      const ce = {
                                        trackId: r.id,
                                        clipId: S.id,
                                        cueId: G.id,
                                        text: G.text,
                                        startFrame: be,
                                        endFrame: be + $e
                                      };
                                      Y.current = ce, ye(ce);
                                    },
                                    children: Ie ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (H) => H.stopPropagation(),
                                        onPointerDown: (H) => H.stopPropagation(),
                                        onBlur: (H) => {
                                          const ce = H.relatedTarget, ee = !!(ce && H.currentTarget.contains(ce));
                                          ke.current.handleBlur(
                                            ee,
                                            qe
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
                                              value: Te.text,
                                              onChange: (H) => {
                                                const ce = H.target.value;
                                                ye((ee) => {
                                                  const s = ee ? { ...ee, text: ce } : null;
                                                  return Y.current = s, s;
                                                });
                                              },
                                              onKeyDown: (H) => {
                                                (H.key === "Enter" || H.key === "Escape") && (H.preventDefault(), ke.current.handleKeyDown(
                                                  H.key,
                                                  qe,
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
                                              value: Te.startFrame,
                                              onChange: (H) => {
                                                const ce = Number(H.target.value);
                                                ye((ee) => {
                                                  const s = ee ? { ...ee, startFrame: ce } : null;
                                                  return Y.current = s, s;
                                                });
                                              },
                                              onKeyDown: (H) => {
                                                (H.key === "Enter" || H.key === "Escape") && (H.preventDefault(), ke.current.handleKeyDown(
                                                  H.key,
                                                  qe,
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
                                              value: Te.endFrame,
                                              onChange: (H) => {
                                                const ce = Number(H.target.value);
                                                ye((ee) => {
                                                  const s = ee ? { ...ee, endFrame: ce } : null;
                                                  return Y.current = s, s;
                                                });
                                              },
                                              onKeyDown: (H) => {
                                                (H.key === "Enter" || H.key === "Escape") && (H.preventDefault(), ke.current.handleKeyDown(
                                                  H.key,
                                                  qe,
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
                                                ke.current.handleExplicitSave(
                                                  qe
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
                                        children: G.text
                                      }
                                    )
                                  },
                                  G.id
                                );
                              })
                            ) : r.clips.map((S) => {
                              const G = we?.clipId === S.id, be = G ? we.currentStartFrame : S.timelineStart.value, $e = G ? we.currentDurationFrames : Math.max(1, Qe(S, O)), Ue = be / Math.max(1, Q) * 100, at = Math.max(
                                4,
                                $e / Math.max(1, Q) * 100
                              ), Ie = S.id === o, H = `clip:${S.id}`, ce = vt(H);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Ie,
                                  "data-testid": `timeline-clip-${S.id}`,
                                  "data-clip-start-frame": be,
                                  "data-clip-duration-frames": $e,
                                  "data-ovs-target": H,
                                  className: `timeline-clip ${Za(r.kind)} ${Ie ? "clip-selected" : ""} ${G ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${Ue}%`,
                                    width: `${at}%`,
                                    opacity: r.muted ? 0.45 : 1,
                                    ...ce ? {
                                      borderColor: ce.colorHex,
                                      boxShadow: `0 0 0 1.5px ${ce.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (ee) => it(ee, "move", r, S),
                                  onMouseMove: (ee) => {
                                    if (V !== "blade" || r.locked) return;
                                    const s = Ze(ee, S);
                                    le({
                                      trackId: r.id,
                                      clipId: S.id,
                                      frame: s
                                    });
                                  },
                                  onClick: (ee) => rt(ee, r, S),
                                  onKeyDown: (ee) => {
                                    (ee.key === "Enter" || ee.key === " ") && (ee.preventDefault(), w(S.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${S.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ee) => it(ee, "trim-in", r, S)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: S.name }),
                                      ce && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${S.id}`,
                                          style: { background: ce.colorHex },
                                          children: ce.displayNameZh
                                        }
                                      )
                                    ] }),
                                    r.kind === "audio" && Ct(S),
                                    G && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: qa(we.deltaFrames, O)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${S.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ee) => it(ee, "trim-out", r, S)
                                      }
                                    )
                                  ]
                                },
                                S.id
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
  activePlan: n,
  conflictSession: i,
  autoApprovePolicy: o,
  conflictAuditLog: u,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: C,
  onSelectOption: h,
  onFreeformReply: N,
  onToggleSplitComparePatch: x,
  onToggleAutoApprovePolicy: w,
  onRollbackConflictAudit: M
}) {
  const [K, Z] = d.useState(""), [L, $] = d.useState({}), F = Wa[a.triggerKind], A = o ?? ra, P = [...a.options].sort((b, v) => b.recommended && !v.recommended ? -1 : !b.recommended && v.recommended ? 1 : 0), X = n ? Math.round(
    n.steps.reduce((b, v) => {
      const W = L[v.stepId], ie = W?.enabledByUser ?? v.enabledByUser, re = !!W?.downgradeToLocal;
      return !ie || re || v.routeTier !== "external_paid_hero" ? b : b + v.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, T = (b) => {
    b.preventDefault();
    const v = K.trim();
    v && (N(a, v), Z(""));
  }, g = i?.candidates[0] ?? null, I = ot(a.pausedNodeId), q = new Set(c), B = (u ?? []).filter(
    (b) => !q.has(b.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${F.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": F.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? F.badgeZh : F.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${I}` : `Paused: ${I}` })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: a.contextSummaryZh }),
        a.triggerKind === "pre_generation_cost_approval" && n && /* @__PURE__ */ e.jsxs(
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
                    (X ?? n.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  n.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: n.steps.map((b) => {
                const v = L[b.stepId], W = v?.enabledByUser ?? b.enabledByUser, ie = !!v?.downgradeToLocal, re = Xa(b, ie);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${W ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${b.stepId}`,
                    "data-route-tier": ie ? "local_zero_cost" : b.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: W,
                            onChange: (V) => $((ae) => ({
                              ...ae,
                              [b.stepId]: {
                                ...ae[b.stepId],
                                enabledByUser: V.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: b.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${re.cls}`, children: re.label }),
                        b.routeTier === "external_paid_hero" && !ie && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${b.stepId}`,
                            onClick: () => $((V) => ({
                              ...V,
                              [b.stepId]: {
                                ...V[b.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  b.stepId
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
        a.triggerKind === "multi_bot_conflict_decision" && i && /* @__PURE__ */ e.jsxs(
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
                /* @__PURE__ */ e.jsx("ul", { children: i.failingQcItemsZh.map((b) => /* @__PURE__ */ e.jsx("li", { children: b }, b)) })
              ] }),
              g && i.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    g.score.weightedTotal,
                    " 分"
                  ] }),
                  x && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${C === g.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => x(
                        g.candidateId,
                        g.patchPayload
                      ),
                      children: C === g.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: g.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: g.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: g.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: g.score.narrativeIntegrityScore
                  }
                ].map((b) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: b.label }),
                    /* @__PURE__ */ e.jsx("span", { children: b.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${b.val}%` }
                    }
                  ) })
                ] }, b.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: i.candidates.map((b, v) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${b.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      v + 1,
                      " ",
                      b.origin === "hybrid_merged" ? "融合最优" : b.authorBotIds.map((W) => ot(W)).join(" + "),
                      " · ",
                      b.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      b.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                b.candidateId
              )) }),
              w && /* @__PURE__ */ e.jsx(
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
                        onChange: (b) => w(b.target.checked)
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
              B.length > 0 && M && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: B.slice(-2).map((b, v) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  v + 1,
                  " · ",
                  b.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${b.auditId}`,
                    onClick: () => M(b.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, b.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: P.map((b) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${b.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${b.optionId}`,
            "data-action-type": b.actionType,
            onClick: () => h(a, b, L),
            children: b.labelZh
          },
          b.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: T, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: K,
              onChange: (b) => Z(b.target.value)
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
  return st[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Lt(t) {
  const a = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(a) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(a) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(a) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(a) ? "project" : "file";
}
function es(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function ks({
  locale: t,
  demoBusy: a,
  demoStatusMessage: n,
  pendingPatches: i,
  takeProposals: o,
  activeComparePatchId: u,
  activeCompareCandidateId: c = null,
  guardrailMessage: C,
  permissionMode: h = "ask_before_generating",
  budgetGuard: N = Kt,
  costLedger: x = [],
  activeExecutionPlan: w = null,
  pendingNeedsMeCards: M = [],
  conflictSessions: K = [],
  autoApprovePolicy: Z,
  conflictAuditLog: L = [],
  rolledBackAuditIds: $ = [],
  initialCostLedgerOpen: F = !1,
  roomTitle: A = null,
  roomMode: P = "local_builtin_studio",
  orcaConnected: X = !1,
  discoveredBots: T,
  defaultResponderBotId: g = "director-bot",
  roomMessages: I = [],
  harnessManifest: q,
  continueInOrcaNote: B = null,
  queuedFollowUps: b = [],
  initialTeamMenuOpen: v = !1,
  initialMoreMenuOpen: W = !1,
  initialMembersPopoverOpen: ie = !1,
  onSetDefaultResponderBotId: re,
  onOpenManageBotsDrawer: V,
  onOpenImportOrcaGroupWizard: ae,
  onOpenCreateTeamTemplateWizard: te,
  onContinueInOrca: f,
  onSendRoomMessage: oe,
  onInterruptTurn: de,
  onQueueFollowUp: ge,
  onRunFourBotDemo: D,
  onSendInstruction: J,
  onAcceptPatch: le,
  onRetryPatch: Ne,
  onRejectPatch: je,
  onToggleComparePatch: we,
  onPromoteTakeProposal: _e,
  onChangePermissionMode: Te,
  onUpdateBudgetCap: ye,
  onSelectNeedsMeOption: De,
  onFreeformNeedsMeReply: Be,
  onToggleSplitCompareCandidate: Xe,
  onToggleAutoApprovePolicy: ze,
  onRollbackConflictAudit: ue,
  shotRoutingPreview: ve = null,
  onOpenModelSettings: me
}) {
  const [se, Y] = d.useState(""), [ke, pe] = d.useState(v), [Me, Se] = d.useState(W), [xe, O] = d.useState(
    ie
  ), [Q, Le] = d.useState(F), [m, l] = d.useState([]), [_, R] = d.useState(!1), [he, nt] = d.useState(""), [He, Ye] = d.useState(!1), [et, Ee] = d.useState(!1), [Ae, fe] = d.useState(!1), [lt, dt] = d.useState({}), ht = d.useRef(null), Ke = d.useRef(null), kt = Ht(x), it = T && T.length > 0 ? T : oa(g), Ze = P === "orca_linked_group" ? it.filter(
    (s) => s.origin === "orca_real_bot" && (s.linkState === "linked_ready" || s.linkState === "needs_mcp_setup")
  ) : it.filter((s) => s.origin === "builtin_local_perspective"), rt = Ze.filter(
    (s) => s.origin === "orca_real_bot" && s.linkState === "linked_ready" && !s.paused
  ).length, Ge = rt > 0 ? "orca_linked_group" : "local_builtin_studio", ct = Ze.find((s) => s.botId === g) ?? Ze[0] ?? null, qe = q ?? la({
    roomMode: Ge,
    orcaConnected: X,
    linkedBotCount: rt
  }), tt = [...I].reverse().find(
    (s) => s.turnTrace && (s.turnTrace.state === "working" || s.turnTrace.state === "thinking" || s.turnTrace.state === "queued")
  ), We = () => {
    pe(!1), Se(!1), O(!1);
  }, Fe = () => {
    R(!1), fe(!1), Ye(!1), Ee(!1), Le(!1);
  }, ut = ke || Me || xe || _ || Ae || He || et || Q;
  d.useEffect(() => {
    if (!ut) return;
    const s = (j) => {
      j.key === "Escape" && (We(), Fe());
    }, p = (j) => {
      const E = j.target;
      if (!(E instanceof Node)) return;
      if (!ht.current?.contains(E)) {
        We(), Fe();
        return;
      }
      const Ce = E instanceof Element ? E : E.parentElement;
      Ce && (Ce.closest(".ovs-chat-header") || We(), Ce.closest(".ovs-composer-form") || Fe());
    };
    return document.addEventListener("keydown", s), document.addEventListener("mousedown", p), () => {
      document.removeEventListener("keydown", s), document.removeEventListener("mousedown", p);
    };
  }, [ut]);
  const bt = (s) => {
    s && (s.style.height = "auto", s.style.height = `${Math.min(120, Math.max(40, s.scrollHeight))}px`);
  }, vt = (s) => {
    Y(s), s.startsWith("/") ? (Ye(!0), fe(!1), Ee(!1), Le(!1)) : Ye(!1), /(?:^|\s)@[^\s"]*$/.test(s) ? (fe(!0), Ee(!1), Le(!1)) : fe(!1);
  }, Ct = (s) => {
    const p = s.trim().replace(/^["']|["']$/g, "");
    if (!p) return;
    const j = p.split(/[/\\]/).pop() ?? p, E = {
      attachmentId: `att_${Date.now()}_${m.length + 1}`,
      kind: Lt(j),
      filePath: p,
      displayName: j
    };
    l(
      (Ce) => Ce.some((Oe) => Oe.filePath === p) ? Ce : [...Ce, E]
    ), nt(""), R(!1);
  }, r = (s) => {
    s.preventDefault();
    const p = Array.from(s.dataTransfer?.files ?? []);
    if (p.length === 0) return;
    const j = p.map((E, Ce) => ({
      attachmentId: `att_drop_${Date.now()}_${Ce}`,
      kind: Lt(E.name),
      filePath: E.path || `/dropped/${E.name}`,
      displayName: E.name,
      ...E.type ? { mimeType: E.type } : {},
      ...Number.isFinite(E.size) ? { sizeBytes: E.size } : {}
    }));
    l((E) => [...E, ...j]);
  }, y = (s = !1) => {
    const p = se.trim();
    if (!(!p && m.length === 0)) {
      if (s && ge) {
        ge(p), Y(""), Ke.current && (Ke.current.style.height = "auto");
        return;
      }
      oe ? oe({
        content: p,
        ...m.length > 0 ? { attachments: m } : {}
      }) : J(p), Y(""), l([]), Fe(), Ke.current && (Ke.current.style.height = "auto");
    }
  }, k = (s) => {
    s.preventDefault(), y(!1);
  }, z = (s) => {
    s.key === "Enter" && !s.shiftKey && !s.nativeEvent.isComposing && (s.preventDefault(), y(!!tt));
  }, U = (s) => {
    const p = s.displayName.replace(/\s+/g, ""), j = se.replace(
      /(?:^|\s)@[^\s"]*$/,
      (E) => E.startsWith(" ") ? ` @${p} ` : `@${p} `
    );
    Y(
      j === se ? `${se}@${p} ` : j
    ), fe(!1);
  }, ne = (s) => {
    dt((p) => ({
      ...p,
      [s]: !p[s]
    }));
  }, S = () => {
    Te?.(h === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, G = ct ? ct.displayName : "分镜导演", be = qe.mcpServers[0], $e = A?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ue = Ge === "orca_linked_group" ? `${rt} 位真实 Bot 已连接 · 默认负责人：${G}` : `本地协作模式 · 默认负责人：${G}（连接 Orca 后可切换真实团队）`, at = new Set($), Ie = [...L].reverse().find((s) => !at.has(s.auditId)), H = i.length > 0 || o.length > 0, ce = I.length > 0 || M.length > 0 || !!(ve && ve.length > 0) || !!(Ie && ue), ee = `$${kt.toFixed(2)}/$${es(
    N.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: ht,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Ge,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "ovs-chat-header", "data-testid": "room-chat-header", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: `aio-status-dot ${Ge === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                "data-testid": "room-status-dot",
                "data-online-dot": Ge === "orca_linked_group" ? "green" : "muted",
                title: Ue,
                "aria-label": Ue
              }
            ),
            /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: $e, children: $e }),
            /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: "ovs-header-member-pill",
                "data-testid": "room-members-popover-btn",
                "aria-expanded": xe,
                "aria-haspopup": "dialog",
                title: `查看成员并切换默认负责人（当前：${G}）`,
                onClick: () => {
                  const s = !xe;
                  We(), O(s);
                },
                children: [
                  Ze.length,
                  " 人"
                ]
              }
            ),
            M.length > 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "aio-needs-me-pill",
                "data-testid": "needs-me-counter-pill",
                children: [
                  "Needs Me ",
                  M.length
                ]
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `ovs-header-icon-btn ${ke ? "ovs-header-icon-btn-active" : ""}`,
                "data-testid": "room-team-menu-btn",
                "aria-expanded": ke,
                "aria-haspopup": "menu",
                onClick: () => {
                  const s = !ke;
                  We(), pe(s);
                },
                children: "团队 ▾"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `ovs-header-icon-btn ovs-header-more-btn ${Me ? "ovs-header-icon-btn-active" : ""}`,
                "data-testid": "room-more-menu-btn",
                "aria-label": "更多操作",
                "aria-expanded": Me,
                "aria-haspopup": "menu",
                onClick: () => {
                  const s = !Me;
                  We(), Se(s);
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
                    G,
                    "）"
                  ] }),
                  /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Ge === "orca_linked_group" ? `${rt} 位真实 Bot 在线` : "本地视角" })
                ] }),
                Ze.map((s) => {
                  const p = s.botId === ct?.botId, j = s.origin === "orca_real_bot" && s.linkState === "linked_ready" && !s.paused, E = j ? "dot-ok" : s.paused ? "dot-warn" : "dot-muted";
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: `ovs-member-popover-row ${p ? "ovs-member-popover-row-lead" : ""}`,
                      role: "listitem",
                      "data-testid": `room-member-${s.botId}`,
                      "data-origin": s.origin,
                      "data-link-state": s.linkState,
                      "data-default-lead": String(p),
                      "data-online-dot": j ? "green" : "muted",
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${E}`,
                              "data-testid": `member-dot-${s.botId}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: s.displayName })
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-crown-btn ${p ? "ovs-crown-active" : ""}`,
                            "data-testid": `set-default-lead-${s.botId}`,
                            title: p ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${s.displayName}）`,
                            "aria-label": `设 ${s.displayName} 为默认负责人`,
                            "aria-pressed": p,
                            onClick: () => {
                              re?.(s.botId), O(!1);
                            },
                            children: p ? "★ 默认" : "☆ 设为默认"
                          }
                        )
                      ]
                    },
                    s.botId
                  );
                })
              ]
            }
          ),
          ke && /* @__PURE__ */ e.jsxs(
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
                      pe(!1), ae?.();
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
                      pe(!1), te?.();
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
                      pe(!1), V?.();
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
                      pe(!1), f?.();
                    },
                    children: "在 Orca 中打开"
                  }
                ),
                be && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-header-menu-footer",
                    "data-testid": "harness-mcp-status-pill",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `aio-status-dot ${be.status === "ready" ? "dot-ok" : "dot-muted"}`,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ e.jsx("span", { children: be.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                    ]
                  }
                )
              ]
            }
          ),
          Me && /* @__PURE__ */ e.jsxs(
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
                    disabled: a,
                    onClick: () => {
                      Se(!1), D("brand-15s-flagship");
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
                    disabled: a,
                    onClick: () => {
                      Se(!1), D("tech-unboxing-15s");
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
                    disabled: a,
                    onClick: () => {
                      Se(!1), D("mood-color-demo");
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
                      Se(!1), Fe(), Le((s) => !s);
                    },
                    children: [
                      "费用账本（",
                      ee,
                      "）"
                    ]
                  }
                ),
                me && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    role: "menuitem",
                    className: "ovs-header-menu-item",
                    "data-testid": "more-menu-model-settings-btn",
                    onClick: () => {
                      Se(!1), me();
                    },
                    children: "模型与密钥设置"
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            onClick: We,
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
              C && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: C
                }
              ),
              !ce && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Ya.map((s) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      oe ? oe({ content: s }) : J(s);
                    },
                    children: s
                  },
                  s
                )) })
              ] }),
              I.map((s) => {
                const p = s.turnTrace, j = !!lt[s.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${s.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${s.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: s.senderName }),
                        p && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${p.state}`,
                            "data-testid": `turn-state-pill-${s.messageId}`,
                            children: Ja[p.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: s.content }),
                      s.attachments && s.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: s.attachments.map((E) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        E.displayName
                      ] }, E.attachmentId)) }),
                      p?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${s.messageId}`,
                          children: [
                            "💭 ",
                            p.thinkingSummary
                          ]
                        }
                      ),
                      p && p.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${s.messageId}`,
                            "aria-expanded": j,
                            onClick: () => ne(s.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                p.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: j ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        j && /* @__PURE__ */ e.jsx(
                          "ul",
                          {
                            className: "ovs-tool-calls-list",
                            "data-testid": `turn-tool-calls-drawer-${s.messageId}`,
                            children: p.toolCalls.map((E) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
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
                      p?.artifactLinks && p.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${s.messageId}`,
                          children: p.artifactLinks.map((E) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            E.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            E.labelZh
                          ] }, E.artifactId))
                        }
                      ),
                      p && (p.state === "working" || p.state === "thinking" || p.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${s.messageId}`,
                          onClick: () => de?.(s.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  s.messageId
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
                        ve.reduce((s, p) => s + p.estimatedCostUsd, 0).toFixed(2)
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: ve.map((s, p) => {
                      const j = s.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${p + 1}`,
                          "data-channel": s.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              p + 1,
                              " 镜 ·",
                              " ",
                              s.shotSemanticClass === "title_typography" ? "标题字卡" : s.shotSemanticClass === "infographic_motion" ? "数据动效" : s.shotSemanticClass === "brand_endcard" ? "品牌落版" : s.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: j ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: j ? "本地动效 / AE · $0.00" : `${s.selectedModelIds.map((E) => ot(E)).join(" + ")} · $${s.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        s.shotId
                      );
                    }) })
                  ]
                }
              ),
              M.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: M.map((s) => {
                const p = s.conflictId ? K.find(
                  (E) => E.conflictId === s.conflictId
                ) ?? null : null, j = (s.planId && w?.planId === s.planId, w);
                return /* @__PURE__ */ e.jsx(
                  Wt,
                  {
                    locale: t,
                    card: s,
                    activePlan: j,
                    conflictSession: p,
                    autoApprovePolicy: Z,
                    conflictAuditLog: L,
                    rolledBackAuditIds: $,
                    activeCompareCandidateId: c,
                    onSelectOption: (E, Ce, Oe) => De?.(E, Ce, Oe),
                    onFreeformReply: (E, Ce) => Be?.(E, Ce),
                    onToggleSplitComparePatch: Xe,
                    onToggleAutoApprovePolicy: ze,
                    onRollbackConflictAudit: ue
                  },
                  s.decisionId
                );
              }) }),
              Ie && ue && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Ie.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Ie.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => ue(Ie.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              H && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + o.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((s) => {
                    const p = Qa(s.authorBotId), j = u === s.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${s.patchId}`,
                        style: { borderLeftColor: p.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${p.colorHex}26`,
                                  color: p.colorHex,
                                  borderColor: `${p.colorHex}66`
                                },
                                children: p.displayNameZh
                              }
                            ),
                            /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: s.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${s.patchId}`,
                                onClick: () => le(s.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${j ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${s.patchId}`,
                                onClick: () => we(s.patchId),
                                children: j ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${s.patchId}`,
                                onClick: () => Ne(s.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${s.patchId}`,
                                onClick: () => je(s.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      s.patchId
                    );
                  }),
                  o.slice(0, 3).map((s) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${s.takeId}`,
                      style: {
                        borderLeftColor: st["director-bot"].colorHex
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
                              children: st["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: s.label }),
                        /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${s.takeId}`,
                            onClick: () => _e(s.clipId, s.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    s.id
                  ))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-composer-dock",
            "data-testid": "bot-chat-form",
            onSubmit: k,
            onDragOver: (s) => s.preventDefault(),
            onDrop: r,
            children: [
              Q && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        N.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        ee
                      ] })
                    ] }),
                    ye && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((s) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${N.runCostCapUsd === s.run ? "aio-btn-active" : ""}`,
                          onClick: () => ye(s.run, s.proj),
                          children: s.label
                        },
                        s.label
                      )),
                      me && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: me,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    x.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: x.slice(-6).map((s) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        ot(s.stepId),
                        " ·",
                        " ",
                        ot(s.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (s.actualCostUsd ?? s.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, s.entryId)) })
                  ]
                }
              ),
              _ && /* @__PURE__ */ e.jsxs(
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
                        value: he,
                        onChange: (s) => nt(s.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => Ct(he),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              Ae && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: Ze.map((s) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${s.botId}`,
                      onClick: () => U(s),
                      children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          "@",
                          s.displayName
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { children: s.specialtySummary })
                      ]
                    },
                    s.botId
                  ))
                }
              ),
              He && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: qe.slashCommands.map((s) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${s.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${s.command.slice(1)}`,
                      disabled: !s.available,
                      onClick: () => {
                        Y(`${s.command} `), Ye(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: s.command }),
                          /* @__PURE__ */ e.jsx("span", { children: s.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: s.available ? s.descriptionZh : s.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    s.command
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
                  children: qe.installedSkills.map((s) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${s.skillId}`,
                      onClick: () => {
                        Y(s.triggerPromptZh), Ee(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("strong", { children: s.labelZh }),
                        /* @__PURE__ */ e.jsx("span", { children: s.descriptionZh })
                      ]
                    },
                    s.skillId
                  ))
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-card", children: [
                m.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: m.map((s) => /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${s.attachmentId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            s.kind === "image" ? "🖼️" : s.kind === "video" ? "🎞️" : s.kind === "audio" ? "🎵" : "📄",
                            " ",
                            s.displayName
                          ] }),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${s.displayName}`,
                              onClick: () => l(
                                (p) => p.filter(
                                  (j) => j.attachmentId !== s.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      s.attachmentId
                    ))
                  }
                ),
                b.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      b.length,
                      "）：",
                      b[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: Ke,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${G}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: se,
                    onChange: (s) => {
                      vt(s.target.value), bt(s.target);
                    },
                    onKeyDown: z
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
                            className: `ovs-composer-icon-btn ${_ ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const s = !_;
                              Fe(), R(s);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ae ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const s = !Ae;
                              Fe(), fe(s);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${He ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const s = !He;
                              Fe(), Ye(s);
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
                              const s = !et;
                              Fe(), Ee(s);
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
                            className: `ovs-composer-pill-btn ${h === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": h,
                            "aria-pressed": h === "generate_without_asking",
                            title: h === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: S,
                            children: h === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${Q ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": Q,
                            title: `点击展开费用账本（单次上限 $${N.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const s = !Q;
                              Fe(), Le(s);
                            },
                            children: ee
                          }
                        ),
                        tt ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => de?.(tt.messageId),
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
                              onClick: () => y(!0),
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
const gt = 480, ft = 270;
function _t(t, a) {
  const n = jt(t.rate), i = jt(a);
  return n.num === i.num && n.den === i.den ? t.value : Vt(t, a, "nearest").value;
}
function ts(t, a, n) {
  const i = Number.isFinite(n) && n > 0 ? n : 24, o = Math.max(0, _t(a, i)), u = t.filter((N) => N.kind === "subtitle");
  if (u.length === 0) return [];
  const c = u.some((N) => N.solo), C = u.filter(
    (N) => !N.muted && (!c || N.solo)
  ), h = [];
  for (const N of C)
    for (const x of N.clips)
      if (x.enabled)
        for (const w of x.subtitleCues) {
          if (!w.text || w.text.trim().length === 0) continue;
          const M = Math.max(0, _t(w.range.startTime, i)), K = Math.max(1, _t(w.range.duration, i)), Z = M + K;
          M <= o && o < Z && h.push(w);
        }
  return h;
}
function Cs({
  locale: t,
  project: a,
  activeClip: n,
  activeGraph: i,
  luts: o,
  playhead: u,
  isPlaying: c,
  canUndo: C,
  canRedo: h,
  cursorsHidden: N,
  splitCompareOpen: x,
  splitPositionPct: w,
  comparePatch: M,
  onTogglePlay: K,
  onUndo: Z,
  onRedo: L,
  onToggleCursorsHidden: $,
  onToggleSplitCompare: F,
  onChangeSplitPosition: A
}) {
  const [P, X] = d.useState("16:9"), [T, g] = d.useState(!1), I = d.useRef(null), q = d.useRef(null), B = d.useRef(null), b = d.useRef(null), v = d.useRef(null), [W, ie] = d.useState(!1), re = d.useMemo(() => yt(o), [o]), V = d.useMemo(
    () => ts(
      a.tracks,
      u,
      a.settings.fps
    ),
    [a.tracks, u, a.settings.fps]
  ), ae = d.useMemo(() => {
    if (!x || !i)
      return null;
    const D = M ?? {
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
      const J = da(a, {
        ...D,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: J.nodeGraphs.find((Ne) => Ne.id === i.id) ?? J.nodeGraphs[0] ?? i,
        luts: yt(J.luts),
        label: D.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: i,
        luts: re,
        label: D.summaryZh ?? "Bot 新方案"
      };
    }
  }, [x, i, M, a, re]);
  d.useEffect(() => {
    let D = !1;
    const J = At(), le = At();
    return b.current = J, v.current = le, Promise.all([
      J.initialize(q.current),
      le.initialize(B.current)
    ]).then(() => {
      D || ie(!0);
    }), () => {
      D = !0, J.dispose(), le.dispose(), b.current = null, v.current = null;
    };
  }, []), d.useEffect(() => {
    !W || !i || !Dt(i)?.ok || (Ot({
      graph: i,
      luts: re,
      activeClip: n,
      playhead: u,
      width: gt,
      height: ft,
      renderer: b.current ?? void 0
    }), x && ae && B.current && (v.current?.attachFallbackCanvas(B.current), Dt(ae.graph)?.ok && Ot({
      graph: ae.graph,
      luts: ae.luts,
      activeClip: n,
      playhead: u,
      width: gt,
      height: ft,
      renderer: v.current ?? void 0
    })));
  }, [
    W,
    i,
    re,
    n,
    u,
    x,
    ae
  ]);
  const te = (D) => {
    const J = I.current;
    if (!J) return;
    const le = J.getBoundingClientRect();
    if (le.width <= 0) return;
    const Ne = Math.round(
      Math.max(0, Math.min(100, (D - le.left) / le.width * 100))
    );
    A(Ne);
  }, f = (D) => {
    if (g(!0), typeof D.currentTarget.setPointerCapture == "function")
      try {
        D.currentTarget.setPointerCapture(D.pointerId);
      } catch {
      }
    te(D.clientX);
  }, oe = (D) => {
    T && te(D.clientX);
  }, de = (D) => {
    if (T && (g(!1), typeof D.currentTarget.releasePointerCapture == "function"))
      try {
        D.currentTarget.releasePointerCapture(D.pointerId);
      } catch {
      }
  }, ge = Math.max(0, Math.min(100, w));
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
                className: `btn btn-secondary btn-compact ${x ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": x,
                onClick: F,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !N,
                onClick: $,
                children: N ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: I,
              className: `aio-viewport-frame aio-aspect-${P.replace(":", "-")}`,
              "data-testid": "preview-viewport-frame",
              children: [
                /* @__PURE__ */ e.jsx(
                  "canvas",
                  {
                    ref: q,
                    width: gt,
                    height: ft,
                    className: "aio-preview-canvas",
                    "data-testid": "compositor-preview-canvas",
                    "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                  }
                ),
                V.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "aio-preview-subtitle-overlay",
                    "data-testid": "preview-subtitle-overlay",
                    "aria-live": "polite",
                    children: V.map((D) => /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "aio-preview-subtitle-line",
                        "data-testid": `preview-subtitle-cue-${D.id}`,
                        children: D.text
                      },
                      D.id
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
                          style: { clipPath: `inset(0 0 0 ${ge}%)` },
                          children: /* @__PURE__ */ e.jsx(
                            "canvas",
                            {
                              ref: B,
                              width: gt,
                              height: ft,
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
                          onPointerDown: f,
                          onPointerMove: oe,
                          onPointerUp: de,
                          onPointerCancel: de,
                          onKeyDown: (D) => {
                            D.key === "ArrowLeft" ? (D.preventDefault(), A(Math.max(0, ge - 5))) : D.key === "ArrowRight" && (D.preventDefault(), A(Math.min(100, ge + 5)));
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
                value: ge,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (D) => A(Number(D.target.value))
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
                disabled: !C,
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
                disabled: !h,
                title: "重做 (Cmd+Shift+Z)",
                onClick: L,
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
                onClick: K,
                children: c ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Nt(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((D) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${P === D ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${D}`,
              onClick: () => X(D),
              children: D
            },
            D
          )) })
        ] })
      ]
    }
  );
}
function ws({
  locale: t,
  open: a,
  project: n,
  activeClip: i,
  activeGraph: o,
  luts: u,
  onToggleOpen: c,
  onUpdateColorGrade: C,
  onUpdateLut3d: h,
  onUpdateAudioMix: N,
  onSnapCutsToBeats: x,
  onApplyMotionTemplate: w,
  onUpdateSubtitleCue: M
}) {
  const [K, Z] = d.useState(
    Pt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), L = o?.nodes.find((v) => v.kind === "color_grade"), $ = o?.nodes.find((v) => v.kind === "lut_3d"), F = L && L.kind === "color_grade" ? L.params : ca, A = yt(u), P = n.audioMixSpec, X = P && P.targetLufs <= -15 ? -16 : -14, T = P?.ducking.enabled ?? !0, g = P?.ducking.attenuationDb ?? -8, I = n.tracks.find((v) => v.kind === "subtitle"), q = I?.clips[0] ?? null, B = q?.subtitleCues[0] ?? null, b = (v) => {
    !o || !L || L.kind !== "color_grade" || C(o.id, L.id, {
      ...F,
      ...v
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
            onClick: c,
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
                    F.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: F.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (v) => b({ exposure: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    F.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: F.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (v) => b({ contrast: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    F.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: F.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (v) => b({ saturation: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    F.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: F.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (v) => b({ temperature: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    F.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: F.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (v) => {
                        const W = Number(v.target.value);
                        b({ lift: [W, W, W] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    F.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: F.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (v) => {
                        const W = Number(v.target.value);
                        b({ gamma: [W, W, W] });
                      }
                    }
                  )
                ] }),
                $ && $.kind === "lut_3d" && o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: $.params.lutId ?? "__none__",
                        onChange: (v) => h(
                          o.id,
                          $.id,
                          v.target.value === "__none__" ? null : v.target.value,
                          $.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          A.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.title }, v.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round($.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: $.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (v) => h(
                          o.id,
                          $.id,
                          $.params.lutId,
                          Number(v.target.value)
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
                      className: `btn btn-secondary btn-compact ${X === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => N(-14, T, g),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${X === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => N(-16, T, g),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: T,
                      onChange: (v) => N(
                        X,
                        v.target.checked,
                        g
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    g,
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
                      value: K,
                      onChange: (v) => Z(v.target.value),
                      children: Pt.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.name }, v.id))
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      disabled: !i,
                      onClick: () => {
                        i && w(i.id, K);
                      },
                      children: "套用"
                    }
                  )
                ] }),
                I && q && B && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      value: B.text,
                      onChange: (v) => M(I.id, q.id, {
                        ...B,
                        text: v.target.value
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
  locale: a,
  projectName: n,
  orcaHostProbe: i,
  orcaConnection: o,
  botPresence: u,
  boundProjectPath: c,
  probing: C,
  onClose: h,
  onRecheckHost: N,
  onOpenOrcaApp: x,
  onBindAndWatchProject: w,
  onCopyText: M
}) {
  const [K, Z] = d.useState(null), [L, $] = d.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const F = i?.status ?? "not_installed", A = i?.installPluginCommand ?? ua, P = c ?? o?.boundProjectPath ?? null, X = o?.liveSyncPhase ?? (P ? "watching" : "unbound"), T = async () => {
    const I = await M(A);
    Z(
      I ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${A}`
    );
  }, g = async () => {
    let I = P;
    I || (I = await w());
    const q = I ?? "/Users/creator/Projects/brand-promo.ovs.json", B = ma({
      projectFilePath: q,
      projectName: n,
      userIntentZh: L.trim() || "请四位 Bot 协同优化当前视频工程"
    }), b = await M(B);
    Z(
      b ? `已复制多 Bot 协作指令（已嵌入工程路径：${q}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": F,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: i?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: h,
              children: "×"
            }
          )
        ] }),
        F === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
                onClick: () => void T(),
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
              disabled: C,
              onClick: N,
              children: C ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        F === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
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
                disabled: C,
                onClick: N,
                children: C ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        F === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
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
                onClick: () => void T(),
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
              disabled: C,
              onClick: N,
              children: C ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        F === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: as[X] ?? X })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (I) => {
              const q = st[I], B = u.find((b) => b.role === I);
              return /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: q.colorHex },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: q.displayNameZh }),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: B ? B.status === "waiting_approval" ? "待采纳" : B.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, I);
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
                value: L,
                onChange: (I) => $(I.target.value)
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
                  w().then((I) => {
                    I && Z(`已绑定并开启 Live Sync：${I}`);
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
                onClick: () => void g(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        K && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: K })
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
function ns(t, a) {
  const n = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", i = `${a ?? ""} ${n}`.replace(/`/g, "").trim(), o = i.toUpperCase(), u = i.toLowerCase();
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
function pt(t, a) {
  const n = a.repoSlug.trim(), i = a.commitMessage.trim(), o = a.branchName.trim();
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
  locale: a,
  githubBinding: n,
  boundProjectPath: i,
  busy: o,
  statusMessage: u,
  onClose: c,
  onBindProject: C,
  onRunAction: h
}) {
  const [N, x] = d.useState(n?.repoFullName ?? ""), [w, M] = d.useState("variant/warm-cut"), [K, Z] = d.useState("保存 15s 品牌大片剪辑版本"), L = d.useRef(n?.repoFullName);
  if (d.useEffect(() => {
    const T = n?.repoFullName;
    T && T !== L.current && (L.current = T, x((g) => g.trim().length === 0 ? T : g));
  }, [n?.repoFullName]), !t) return null;
  const $ = n?.status ?? "not_connected", F = n?.pendingChangeSummary ?? [], A = {
    repoSlug: N,
    commitMessage: K,
    branchName: w
  }, P = n?.repoFullName ? `ovs-offline://github.com/${n.repoFullName}` : null, X = u ? Xt.test(u) ? ns(u) : u.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": $,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: ss[$] ?? $ })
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
        $ === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                C && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: o,
                    onClick: () => void C(),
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
              F.length,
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
                value: N,
                onChange: (T) => x(T.target.value)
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
                value: K,
                onChange: (T) => Z(T.target.value)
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
                value: w,
                onChange: (T) => M(T.target.value)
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
              onClick: () => h(
                "init_backup",
                pt("init_backup", A)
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
              onClick: () => h(
                "connect_repo",
                pt("connect_repo", A)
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
              onClick: () => h(
                "commit_version",
                pt("commit_version", A)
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
              onClick: () => h(
                "create_variant_branch",
                pt("create_variant_branch", A)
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
              onClick: () => h(
                "open_review_pr",
                pt("open_review_pr", A)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        X && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: X
          }
        )
      ]
    }
  );
}
function Is({
  open: t,
  locale: a,
  revision: n,
  invariantsValid: i,
  boundProjectPath: o,
  diagnostics: u,
  statusNote: c,
  onClose: C,
  onOpenProjectFile: h,
  onSaveProjectFile: N,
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
              onClick: C,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          h && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: h,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          N && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: N,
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
                C(), x();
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
  open: a,
  initialFormat: n = "otio",
  manifests: i = t.exportManifests,
  outputDir: o = ".work/renders",
  provider: u,
  onClose: c,
  onPlanExport: C
}) {
  const [h, N] = d.useState(n), [x, w] = d.useState(!0), [M, K] = d.useState(!0), [Z, L] = d.useState(
    "relative"
  ), [$, F] = d.useState("h264_videotoolbox"), [A, P] = d.useState(!1), X = $ === "prores_ks" && A, T = d.useMemo(
    () => Ta(t, h, {
      otio: { includeTakeCandidates: x },
      fcpxml: { includeSubtitles: M, mediaPathMode: Z },
      localRender: {
        videoCodec: $,
        container: $ === "prores_ks" ? "mov" : "mp4",
        audioCodec: $ === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${$ === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: X ? "straight" : "none",
      outputDir: o,
      provider: u
    }),
    [
      t,
      h,
      x,
      M,
      Z,
      $,
      X,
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
                      i.length,
                      " queued manifest(s)"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${T.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: T.validationValid ? "Validated" : "Validation Failed"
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
                children: Ia.map((g) => {
                  const I = g.format === h;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": I,
                      className: `btn ${I ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => N(g.format),
                      children: g.label
                    },
                    g.format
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
                  h === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: x,
                        onChange: (g) => w(g.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  h === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: M,
                          onChange: (g) => K(g.target.checked)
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
                          onChange: (g) => L(
                            g.target.value === "absolute" ? "absolute" : "relative"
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
                  h === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: $,
                          onChange: (g) => F(
                            g.target.value
                          ),
                          children: is.map((g) => /* @__PURE__ */ e.jsx("option", { value: g.value, children: g.label }, g.value))
                        }
                      )
                    ] }),
                    $ === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: A,
                          onChange: (g) => P(g.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              T.metrics.map((g) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                g.label,
                ": ",
                g.value
              ] }, g.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                T.fileName
              ] })
            ] }),
            T.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: T.warnings.map((g, I) => /* @__PURE__ */ e.jsx("div", { children: g }, I))
              }
            ),
            T.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: T.validationIssues.map((g, I) => /* @__PURE__ */ e.jsx("div", { children: g }, I))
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
                children: T.content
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
                    T.title,
                    " (",
                    T.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: C && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !T.validationValid,
                      onClick: () => C(h),
                      children: [
                        "Queue ",
                        h.toUpperCase(),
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
  locale: a,
  modelPoolConfig: n = ha,
  budgetGuard: i = Kt,
  costLedger: o = [],
  cycleSpentUsd: u,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: C,
  initialEncryptionAvailable: h = !0,
  onClose: N,
  onUpdateModelPool: x,
  onUpdateBudgetGuard: w,
  onListVaultSecrets: M,
  onUpsertVaultSecret: K,
  onDeleteVaultSecret: Z,
  onVerifyVaultSecret: L
}) {
  const [$, F] = d.useState("fal"), [A, P] = d.useState(C ?? []), [X, T] = d.useState(
    h
  ), [g, I] = d.useState(""), [q, B] = d.useState(!1), [b, v] = d.useState(null), [W, ie] = d.useState(!1), [re, V] = d.useState(""), [ae, te] = d.useState(""), [f, oe] = d.useState(
    "video"
  ), [de, ge] = d.useState("0.28"), [D, J] = d.useState(
    null
  ), [le, Ne] = d.useState(
    i.runCostCapUsd.toFixed(2)
  ), [je, we] = d.useState(
    i.projectCostCapUsd.toFixed(2)
  ), [_e, Te] = d.useState(
    i.cycleCostCapUsd.toFixed(2)
  ), [ye, De] = d.useState(
    i.cyclePeriod
  ), [Be, Xe] = d.useState(null);
  d.useEffect(() => {
    Ne(i.runCostCapUsd.toFixed(2)), we(i.projectCostCapUsd.toFixed(2)), Te(i.cycleCostCapUsd.toFixed(2)), De(i.cyclePeriod);
  }, [
    i.runCostCapUsd,
    i.projectCostCapUsd,
    i.cycleCostCapUsd,
    i.cyclePeriod
  ]), d.useEffect(() => {
    if (!t || !M) return;
    let l = !0;
    return M().then((_) => {
      l && (T(_.encryptionAvailable), P(_.records));
    }).catch(() => {
    }), () => {
      l = !1;
    };
  }, [t, M]);
  const ze = d.useMemo(
    () => pa(
      n.customFalEndpoints,
      va
    ),
    [n.customFalEndpoints]
  ), ue = d.useMemo(
    () => Ht(o),
    [o]
  ), ve = Math.max(u ?? 0, ue), me = d.useMemo(
    () => ba({
      budgetGuard: i,
      runSpentUsd: c,
      projectSpentUsd: ue,
      cycleSpentUsd: ve
    }),
    [i, c, ue, ve]
  );
  if (!t) return null;
  const se = A.find((l) => l.providerId === $) ?? null, Y = async () => {
    if (!M) return;
    const l = await M();
    T(l.encryptionAvailable), P(l.records);
  }, ke = async () => {
    const l = g.trim();
    if (!l) {
      v("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!K) {
      v("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    B(!0), v(null);
    try {
      const _ = await K({
        providerId: $,
        rawApiKey: l
      });
      I(""), v(_.messageZh), _.ok && _.record ? P((R) => [
        ...R.filter((he) => he.providerId !== _.record.providerId),
        _.record
      ]) : await Y();
    } finally {
      B(!1);
    }
  }, pe = async () => {
    if (!L) {
      v("当前预览环境未连接连通性测试通道。");
      return;
    }
    B(!0), v(null);
    try {
      const l = await L($);
      v(l.messageZh), l.record ? P((_) => [
        ..._.filter((R) => R.providerId !== l.record.providerId),
        l.record
      ]) : await Y();
    } finally {
      B(!1);
    }
  }, Me = async () => {
    if (Z) {
      B(!0), v(null);
      try {
        await Z($), P(
          (l) => l.filter((_) => _.providerId !== $)
        ), I(""), v(`已清除 ${$} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        B(!1);
      }
    }
  }, Se = (l) => {
    const R = n.enabledModelIds.includes(l) ? n.enabledModelIds.filter((he) => he !== l) : [...n.enabledModelIds, l];
    x({ enabledModelIds: R });
  }, xe = () => {
    J(null);
    const l = re.trim().toLowerCase();
    if (!xa(l)) {
      J(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const _ = Number(de);
    if (!Number.isFinite(_) || _ < 0 || _ > 100) {
      J("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const R = ga.parse({
      modelId: l,
      displayName: ae.trim() || `自定义 · ${l}`,
      modality: f,
      isCustomEndpoint: !0,
      supportsImageToVideo: f === "video",
      estimatedUnitCostUsd: _,
      typicalLatencySec: f === "video" ? 30 : 6,
      strengthTags: f === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), he = [
      ...n.customFalEndpoints.filter(
        (He) => He.modelId !== R.modelId
      ),
      R
    ], nt = n.enabledModelIds.includes(R.modelId) ? n.enabledModelIds : [...n.enabledModelIds, R.modelId];
    x({
      customFalEndpoints: he,
      enabledModelIds: nt
    }), V(""), te(""), ie(!1);
  }, O = (l) => {
    x(l === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : l === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Q = () => {
    const l = Number(le), _ = Number(je), R = Number(_e), he = fa.safeParse({
      ...i,
      runCostCapUsd: l,
      projectCostCapUsd: _,
      cycleCostCapUsd: R,
      cyclePeriod: ye,
      autoFallbackToAskOnCap: !0
    });
    if (!he.success) {
      Xe({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    w(he.data), Xe({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${he.data.runCostCapUsd.toFixed(2)} / 工程 $${he.data.projectCostCapUsd.toFixed(2)} / ${It[he.data.cyclePeriod]} $${he.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Le = n.defaultDispatchMode === "single" ? "single" : n.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", m = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: me.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: me.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${It[me.cyclePeriod]}）`,
      usage: me.cycle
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
              onClick: N,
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
                      className: `ovs-vault-hw-badge ${X ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: X ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: rs.map((l) => {
                  const _ = A.find((R) => R.providerId === l.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": $ === l.id,
                      "data-testid": `vault-provider-tab-${l.id}`,
                      className: `ovs-provider-tab ${$ === l.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        F(l.id), I(""), v(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: l.labelZh }),
                        _ && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    l.id
                  );
                }) }),
                se ? /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-vault-stored-row",
                    "data-testid": `vault-stored-record-${se.providerId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                        /* @__PURE__ */ e.jsx(
                          "code",
                          {
                            className: "ovs-masked-key-preview",
                            "data-testid": "vault-masked-preview",
                            children: se.maskedPreview
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: se.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                      ] }),
                      (() => {
                        const l = os(
                          se.verifyStatus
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
                  $,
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
                      placeholder: $ === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${$} API Key（硬件加密，永不写入工程文件）`,
                      value: g,
                      onChange: (l) => I(l.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: q,
                      onClick: () => void ke(),
                      children: "加密保存"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-verify-key-btn",
                      disabled: q,
                      onClick: () => void pe(),
                      children: "测试连通"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-delete-key-btn",
                      disabled: q || !se,
                      onClick: () => void Me(),
                      children: "清除"
                    }
                  )
                ] }),
                b && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-settings-feedback",
                    role: "status",
                    "data-testid": "vault-feedback",
                    children: b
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
                        onChange: (l) => x({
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
                          className: `ovs-mode-pill ${Le === l.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => O(l.id),
                          children: l.label
                        },
                        l.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: ze.map((l) => {
                  const _ = n.enabledModelIds.includes(
                    l.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${_ ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${l.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: _,
                            onChange: () => Se(l.modelId)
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
                        ie((l) => !l), J(null);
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
                W && /* @__PURE__ */ e.jsxs(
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
                          value: re,
                          onChange: (l) => V(l.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ae,
                          onChange: (l) => te(l.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: f,
                          onChange: (l) => oe(l.target.value),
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
                          value: de,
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
                      D && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: D })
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
                          className: `ovs-mode-pill ${ye === l ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => De(l),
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
                        value: le,
                        onChange: (l) => Ne(l.target.value)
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
                        value: je,
                        onChange: (l) => we(l.target.value)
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
                        value: _e,
                        onChange: (l) => Te(l.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Q,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Be && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Be.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Be.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: m.map(({ key: l, labelZh: _, usage: R }) => {
                  const he = Math.min(100, Math.round(R.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${l}`,
                      "data-tone": R.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: _ }),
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
                            style: { width: `${he}%` }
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
  locale: a,
  discoveredBots: n,
  defaultResponderBotId: i,
  probeDurationMs: o,
  refreshing: u = !1,
  statusMessage: c = null,
  statusTone: C = "info",
  handoffPromptText: h = null,
  onClose: N,
  onRefresh: x,
  onAuthorizeBot: w,
  onSetDefaultLead: M,
  onProposeNewBot: K,
  onCopyPrompt: Z
}) {
  const [L, $] = d.useState(!1), [F, A] = d.useState(!1), [P, X] = d.useState(!1), [T, g] = d.useState(!1), [I, q] = d.useState("VideoDirectorBot"), [B, b] = d.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (!t) return null;
  const v = n.filter((f) => f.origin === "orca_real_bot"), W = v.filter(
    (f) => f.linkState === "linked_ready" || f.linkState === "needs_mcp_setup"
  ), ie = v.filter(
    (f) => f.linkState === "capable_unbound"
  ), re = v.filter(
    (f) => f.linkState === "unrelated_hidden"
  ), V = n.filter(
    (f) => f.origin === "builtin_local_perspective"
  ), ae = (f) => {
    f.preventDefault();
    const oe = I.trim(), de = B.trim();
    !oe || !de || (g(!1), K(oe, de));
  }, te = (f) => {
    const oe = f.hostLabel ?? (f.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${f.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${f.botId}`,
        children: oe
      }
    );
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
                onClick: x,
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
                onClick: N,
                children: "×"
              }
            )
          ] })
        ] }),
        c && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${C}`,
            role: C === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": C,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: c }),
              h && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": P,
                    onClick: () => X((f) => !f),
                    children: P ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                P && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: h
                    }
                  ),
                  Z && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      onClick: () => {
                        Z(h), g(!0);
                      },
                      children: T ? "已重新复制 ✓" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: W.length })
                ] }),
                W.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: V.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: W.map((f) => {
                  const oe = f.botId === i, de = f.linkState === "linked_ready" && !f.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${f.botId}`,
                      "data-link-state": f.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${de ? "dot-ok" : f.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: f.displayName }),
                              te(f),
                              oe && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              f.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              f.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: f.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          f.linkState === "linked_ready" && !oe && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${f.botId}`,
                              onClick: () => M(f.botId),
                              children: "设为默认"
                            }
                          ),
                          f.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${f.botId}`,
                              onClick: () => w(f.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${f.botId}`,
                              onClick: () => w(f.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    f.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: ie.length })
                ] }),
                ie.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ie.map((f) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${f.botId}`,
                    "data-link-state": f.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: f.displayName }),
                            te(f),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: f.signals.hasVideoStudioMcp ? "视频工具已就绪" : f.signals.installedOvsSkills.length > 0 ? `含 ${f.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: f.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${f.botId}`,
                          onClick: () => w(
                            f.botId,
                            "bind",
                            !f.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  f.botId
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
                    "aria-expanded": L,
                    onClick: () => $((f) => !f),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        re.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: L ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                L && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: re.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : re.map((f) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${f.botId}`,
                        "data-link-state": f.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: f.displayName }),
                                te(f),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: f.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${f.botId}`,
                              onClick: () => w(f.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      f.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: F ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: ae,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: I,
                    onChange: (f) => q(f.target.value)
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
                    onChange: (f) => b(f.target.value)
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
                    onClick: () => A(!1),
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
            onClick: () => A(!0),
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
  initialTab: a = "import-group",
  locale: n,
  provisioningMode: i,
  existingGroups: o,
  loadingGroups: u = !1,
  busy: c = !1,
  provisioningResult: C = null,
  statusMessage: h = null,
  statusTone: N = "info",
  errorMessage: x = null,
  onClose: w,
  onRefreshGroups: M,
  onImportGroup: K,
  onProvisionTemplate: Z,
  onRefreshTemplateStatus: L,
  onCopyGuidedSetup: $
}) {
  const [F, A] = d.useState(a), [P, X] = d.useState(
    () => o[0]?.groupId ?? ""
  ), [T, g] = d.useState(""), [I, q] = d.useState(!0), [B, b] = d.useState(!1), [v, W] = d.useState(""), [ie, re] = d.useState("ai-ad-4bot-crew"), V = d.useMemo(
    () => xt.find(
      (m) => m.templateId === ie
    ) ?? xt[0],
    [ie]
  ), [ae, te] = d.useState(
    V.defaultGroupName
  ), [f, oe] = d.useState(""), [de, ge] = d.useState(
    () => V.members.map((m) => m.roleKey)
  ), [D, J] = d.useState(
    () => Object.fromEntries(
      V.members.map((m) => [m.roleKey, m.defaultName])
    )
  ), [le, Ne] = d.useState(
    () => V.members.find((m) => m.isDefaultLead)?.roleKey ?? V.members[0].roleKey
  ), [je, we] = d.useState(!1), [_e, Te] = d.useState(!1), [ye, De] = d.useState(!1);
  d.useEffect(() => {
    t && A(a);
  }, [t, a]), d.useEffect(() => {
    if (o.length === 0) {
      X(""), g("");
      return;
    }
    const l = o.some(
      (R) => R.groupId === P
    ) ? o.find((R) => R.groupId === P) : o[0];
    X(l.groupId);
    const _ = l.members.find((R) => R.botId === T)?.botId ?? l.members.find((R) => R.hasVideoStudioMcp)?.botId ?? l.members[0]?.botId ?? "";
    g(_);
  }, [o, P, T]);
  const Be = (m) => {
    const l = xt.find(
      (_) => _.templateId === m
    );
    l && (re(l.templateId), te(l.defaultGroupName), ge(l.members.map((_) => _.roleKey)), J(
      Object.fromEntries(l.members.map((_) => [_.roleKey, _.defaultName]))
    ), Ne(
      l.members.find((_) => _.isDefaultLead)?.roleKey ?? l.members[0].roleKey
    ), De(!1));
  }, Xe = (m) => {
    ge((l) => {
      if (l.includes(m)) {
        if (l.length <= 1) return l;
        const _ = l.filter((R) => R !== m);
        return le === m && _[0] && Ne(_[0]), _;
      }
      return [...l, m];
    });
  };
  if (!t) return null;
  const ze = o.filter(
    (m) => m.isVideoStudioCapable !== !1
  ), ue = o.filter(
    (m) => m.isVideoStudioCapable === !1
  ), ve = v.trim().toLowerCase(), me = ve ? ue.map((m) => ({
    ...m,
    members: m.members.filter(
      (l) => l.displayName.toLowerCase().includes(ve) || l.specialtySummary.toLowerCase().includes(ve)
    )
  })).filter(
    (m) => m.name.toLowerCase().includes(ve) || m.members.length > 0
  ) : ue, se = ze.length > 0 ? B ? [...ze, ...me] : ze : B ? me : [], Y = se.find((m) => m.groupId === P) ?? se[0] ?? null, ke = () => {
    Y && K({
      groupId: Y.groupId,
      groupName: Y.name,
      memberBotIds: Y.members.map((m) => m.botId),
      defaultResponderBotId: T || Y.members[0]?.botId || null,
      attachMissingMcp: I
    });
  }, pe = () => {
    const m = {};
    for (const _ of de) {
      const R = (D[_] ?? "").trim();
      R && (m[_] = R);
    }
    const l = f.trim();
    De(!1), Z({
      templateId: V.templateId,
      groupName: ae.trim() || V.defaultGroupName,
      selectedRoleKeys: [...de],
      memberNameOverrides: m,
      defaultLeadRoleKey: le,
      ...l ? { worktreeSelector: l } : {},
      attachMissingMcp: !0
    });
  }, Me = () => {
    const m = V.members.filter((l) => de.includes(l.roleKey)).map((l) => ({
      roleKey: l.roleKey,
      requestedName: (D[l.roleKey] ?? l.defaultName).trim(),
      isDefaultLead: l.roleKey === le
    }));
    L({
      templateId: V.templateId,
      groupName: ae.trim() || V.defaultGroupName,
      memberRequests: m,
      attachMissingMcp: !0
    });
  }, Se = C?.botPromptText ?? C?.guidedGroupSetupPayload?.starterPromptZh ?? null, xe = () => {
    Se && ($?.(Se), De(!0));
  }, O = C?.memberStatuses ?? [], Q = O.filter(
    (m) => m.state === "ready_linked"
  ).length, Le = O.length;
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
              onClick: w,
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
              "aria-selected": F === "import-group",
              className: `ovs-wizard-tab-btn ${F === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => A("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": F === "create-template",
              className: `ovs-wizard-tab-btn ${F === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => A("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        h && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${N}`,
            role: N === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": N,
            children: h
          }
        ),
        x && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: x
          }
        ),
        F === "import-group" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-team-wizard-body",
            "data-testid": "team-wizard-import-panel",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "VideoStudio 协作团队与可用 Bots" }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  ue.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    B && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目 Bot…",
                        value: v,
                        onChange: (m) => W(m.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": B,
                        onClick: () => b((m) => !m),
                        children: B ? "收起其他项目编队" : `展开其他项目编队 (${ue.length})`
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
                      onClick: M,
                      children: u ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              se.length === 0 ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => A("create-template"),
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
                    children: se.map((m) => {
                      const l = Y?.groupId === m.groupId;
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${l ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${m.groupId}`,
                          "aria-pressed": l,
                          onClick: () => {
                            X(m.groupId);
                            const _ = m.members.find((R) => R.hasVideoStudioMcp)?.botId ?? m.members[0]?.botId ?? "";
                            g(_);
                          },
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: m.name }),
                              /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                m.members.length,
                                " 位成员"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.members.map((_) => _.displayName).join(" · ") })
                          ]
                        },
                        m.groupId
                      );
                    })
                  }
                ),
                Y && /* @__PURE__ */ e.jsxs(
                  "section",
                  {
                    className: "ovs-bots-section",
                    "data-testid": "team-wizard-group-preview",
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          "成员预览：",
                          Y.name
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: "点击星标切换默认负责人" })
                      ] }),
                      /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Y.members.map((m) => {
                        const l = m.botId === T, _ = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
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
                                        children: _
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
                                  onClick: () => g(m.botId),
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
                            checked: I,
                            onChange: (m) => q(m.target.checked)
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
                    disabled: c || !Y,
                    onClick: ke,
                    children: c ? "正在接入本工程…" : "一键接入本工程"
                  }
                ) })
              ] })
            ]
          }
        ),
        F === "create-template" && /* @__PURE__ */ e.jsxs(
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
                    const l = m.templateId === V.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${l ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${m.templateId}`,
                        "aria-pressed": l,
                        onClick: () => Be(m.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: m.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              m.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: m.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: m.members.map((_) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: _.isDefaultLead ? `★ ${_.defaultName}` : _.defaultName }, _.roleKey)) })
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
                  "aria-expanded": je,
                  onClick: () => we((m) => !m),
                  children: je ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              je && /* @__PURE__ */ e.jsxs(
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
                            value: ae,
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
                            value: f,
                            onChange: (m) => oe(m.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: V.members.map((m) => {
                      const l = de.includes(m.roleKey), _ = m.roleKey === le;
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
                                    value: D[m.roleKey] ?? m.defaultName,
                                    onChange: (R) => J((he) => ({
                                      ...he,
                                      [m.roleKey]: R.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !l,
                                    className: `ovs-crown-btn ${_ ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${m.roleKey}`,
                                    onClick: () => Ne(m.roleKey),
                                    children: _ ? "★ 默认" : "☆"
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
                    disabled: c || de.length === 0,
                    onClick: pe,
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
                    onClick: Me,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              O.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            Q,
                            " / ",
                            Le
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: O.map((m) => {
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
              Se && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": _e,
                    onClick: () => Te((m) => !m),
                    children: _e ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                _e && /* @__PURE__ */ e.jsxs(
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
                          children: Se
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          onClick: xe,
                          children: ye ? "已重新复制 ✓" : "重新复制指令"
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
  return st[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Es({
  open: t,
  locale: a,
  pendingPatches: n,
  pendingNeedsMeCards: i,
  activeExecutionPlan: o,
  conflictSessions: u,
  autoApprovePolicy: c,
  conflictAuditLog: C,
  rolledBackAuditIds: h,
  activeComparePatchId: N,
  activeCompareCandidateId: x,
  onClose: w,
  onAcceptPatch: M,
  onRejectPatch: K,
  onToggleComparePatch: Z,
  onSelectNeedsMeOption: L,
  onFreeformNeedsMeReply: $,
  onToggleSplitCompareCandidate: F,
  onToggleAutoApprovePolicy: A,
  onRollbackConflictAudit: P
}) {
  if (!t) return null;
  const X = new Set(h), T = [...C].reverse().find((g) => !X.has(g.auditId));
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
              onClick: w,
              children: "×"
            }
          )
        ] }),
        i.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: i.map((g) => {
              const I = g.conflictId ? u.find((q) => q.conflictId === g.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Wt,
                {
                  locale: a,
                  card: g,
                  activePlan: o,
                  conflictSession: I,
                  autoApprovePolicy: c,
                  conflictAuditLog: C,
                  rolledBackAuditIds: h,
                  activeCompareCandidateId: x,
                  onSelectOption: L,
                  onFreeformReply: $,
                  onToggleSplitComparePatch: F,
                  onToggleAutoApprovePolicy: A,
                  onRollbackConflictAudit: P
                },
                g.decisionId
              );
            })
          }
        ),
        T && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                T.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => P(T.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        n.length === 0 && i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: n.map((g) => {
          const I = ls(g.authorBotId), q = N === g.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${g.patchId}`,
              style: { borderLeftColor: I.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${I.colorHex}26`,
                        color: I.colorHex,
                        borderColor: `${I.colorHex}66`
                      },
                      children: I.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: g.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${g.patchId}`,
                      onClick: () => M(g.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${q ? "aio-btn-active" : ""}`,
                      onClick: () => Z(g.patchId),
                      children: q ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => K(g.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            g.patchId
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
