/* Bundled offline from IcestoneTech/video-studio-core@e1739859643e8ddbdc0895930682454496a82c3a (@ovs/workbench-ui) */
import { J as _t, n as aa, q as sa, K as Ct, f as Ye, x as Kt, u as wt, M as na, N as ia, Q as oa, U as ra, e as Et, X as mt, Y as vt, Z as At, _ as Dt, $ as la, a0 as Gt, a1 as da, a2 as ca, a3 as Zt, a4 as ua, a5 as ma, a6 as pa, a7 as ha, a8 as ba, a9 as va, aa as xa, ab as ga, ac as fa, ad as Na, ae as ja, af as Nt } from "./core-schema.js";
import { r as d, j as e } from "./react-vendor.js";
import { c as ya, e as ka, N as Ca, g as wa, r as Sa, W as Ia, p as _a } from "./ovs-engines.js";
const $a = ya();
function St(t) {
  const s = /* @__PURE__ */ new Set(), i = [];
  for (const o of [...t, ...$a])
    s.has(o.id) || (s.add(o.id), i.push(o));
  return i;
}
function Ot(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: ka(t) };
  } catch (s) {
    return s instanceof Ca ? {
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
function Rt() {
  return new Ia();
}
function gs(t) {
  return _a(t);
}
function Bt(t) {
  const s = t.width ?? 320, i = t.height ?? 180, o = wa(s, i, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), l = St(t.luts);
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: o,
    luts: l
  }) : Sa(
    {
      graph: t.graph,
      sourceFrame: o,
      luts: l
    },
    t.capability
  );
}
const Ma = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let qt = null;
function Wt(t, s = {}) {
  const i = s.videoCodec ?? "h264_videotoolbox", o = s.container ?? (i === "prores_ks" ? "mov" : "mp4");
  return {
    container: o,
    videoCodec: i,
    audioCodec: s.audioCodec ?? (i === "prores_ks" ? "pcm_s16le" : "aac"),
    width: s.width ?? t.settings.width,
    height: s.height ?? t.settings.height,
    fps: s.fps ?? t.settings.fps,
    bitrateKbps: s.bitrateKbps ?? 18e3,
    pixelFormat: s.pixelFormat ?? (i === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: s.outputFileName ?? `${t.id}-rev${t.revision}.${o}`
  };
}
function Ta(t, s, i) {
  const o = `${t.id}-rev${t.revision}`, l = t.tracks.filter(
    (S) => S.kind !== "take-candidates"
  ), u = t.tracks.length - l.length, m = l.reduce(
    (S, _) => S + _.clips.length,
    0
  ), C = t.tracks.reduce((S, _) => S + _.clips.length, 0);
  if (s === "otio") {
    const S = zt(t, "otio", i);
    return {
      format: s,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: S,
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
        { label: "Schema", value: `OTIO ${S.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (s === "fcpxml") {
    const S = zt(t, "fcpxml", i);
    return {
      format: s,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: S,
          nonLeakagePolicy: {
            committedTracks: l.length,
            committedClips: m,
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
        { label: "Committed Tracks", value: String(l.length) },
        { label: "Committed Clips", value: String(m) },
        {
          label: "Excluded Take Tracks",
          value: String(u)
        }
      ]
    };
  }
  const b = Wt(t, i.localRender), N = i.alphaMode ?? "none", x = i.outputDir ?? ".work/renders";
  return {
    format: s,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: b.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: x,
        alphaMode: N,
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
      { label: "Alpha", value: N }
    ]
  };
}
function Fa(t, s, i = {}) {
  const o = i.provider !== void 0 ? i.provider : qt;
  if (!o)
    return Ta(t, s, i);
  const l = `${t.id}-rev${t.revision}`;
  if (s === "otio") {
    const b = o.serializeProjectToOtio(t, {
      schemaVersion: i.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: i.otio?.includeTakeCandidates ?? !0,
      includeMarkers: i.otio?.includeMarkers ?? !0,
      prettyPrint: i.otio?.prettyPrint ?? !0
    }), N = o.validateOtioDocument(b.json);
    return {
      format: s,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${l}.otio`,
      mimeType: "application/json",
      content: b.json,
      validationValid: N.valid,
      validationIssues: N.issues.map((x) => `${x.path}: ${x.message}`),
      warnings: b.warnings,
      metrics: [
        { label: "Tracks", value: String(N.summary.trackCount) },
        { label: "Clips", value: String(N.summary.clipCount) },
        { label: "Gaps", value: String(N.summary.gapCount) },
        { label: "Markers", value: String(N.summary.markerCount) }
      ]
    };
  }
  if (s === "fcpxml") {
    const b = o.exportProjectToFcpxml(t, {
      version: i.fcpxml?.version ?? "1.10",
      targetApp: i.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: i.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: i.fcpxml?.includeSubtitles ?? !0
    }), N = o.validateFcpxmlDocument(
      b.xml,
      t
    );
    return {
      format: s,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${l}.fcpxml`,
      mimeType: "application/xml",
      content: b.xml,
      validationValid: N.valid,
      validationIssues: N.issues.map((x) => `${x.path}: ${x.message}`),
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
  const u = o.createDefaultLocalRenderSpec(
    t,
    i.localRender
  ), m = o.planFfmpegRender(t, u, {
    outputDir: i.outputDir ?? ".work/renders",
    alphaMode: i.alphaMode
  }), C = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${m.outputPath}`,
    `# Codec: ${m.videoCodec} (${m.pixelFormat}, alpha=${m.alphaMode}) + ${m.audioCodec}`,
    `# Duration: ${m.durationSeconds.toFixed(2)}s @ ${m.fps} fps (${m.width}x${m.height})`,
    "",
    m.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(m.args, null, 2)
  ];
  return {
    format: s,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: u.outputFileName,
    mimeType: "text/plain",
    content: C.join(`
`),
    validationValid: m.args.length > 0 && m.executable === "ffmpeg",
    validationIssues: [],
    warnings: m.warnings,
    metrics: [
      { label: "Codec", value: m.videoCodec },
      { label: "Pixel Format", value: m.pixelFormat },
      { label: "Alpha", value: m.alphaMode },
      { label: "argv Tokens", value: String(m.args.length) }
    ]
  };
}
function zt(t, s, i = {}) {
  const o = i.id ?? `exp_${s}_${t.exportManifests.length + 1}`, l = i.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (s === "otio")
    return _t.parse({
      id: o,
      projectId: t.id,
      projectRevision: t.revision,
      format: "otio",
      otio: {
        schemaVersion: i.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: i.otio?.includeTakeCandidates ?? !0,
        includeMarkers: i.otio?.includeMarkers ?? !0,
        prettyPrint: i.otio?.prettyPrint ?? !0
      },
      createdAt: l
    });
  if (s === "fcpxml")
    return _t.parse({
      id: o,
      projectId: t.id,
      projectRevision: t.revision,
      format: "fcpxml",
      fcpxml: {
        version: i.fcpxml?.version ?? "1.10",
        targetApp: i.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: i.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: i.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: l
    });
  const u = i.provider !== void 0 ? i.provider : qt, m = u ? u.createDefaultLocalRenderSpec(t, i.localRender) : Wt(t, i.localRender);
  return _t.parse({
    id: o,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: m,
    createdAt: l
  });
}
function Ea(t, s) {
  const i = wt(t), o = wt(s);
  return i.num === o.num && i.den === o.den;
}
function Tt(t, s) {
  return Ea(t.rate, s) ? { value: t.value, rate: s } : Kt(t, s, "nearest");
}
function fs(t) {
  if (!t.selectedClipId) return null;
  for (const s of t.tracks) {
    const i = s.clips.find((o) => o.id === t.selectedClipId);
    if (i) return i;
  }
  return null;
}
function dt(t, s) {
  return Tt(t.sourceRange.duration, s).value;
}
function Aa(t, s = 15) {
  const i = t.settings.fps, o = Math.max(1, Math.round(i));
  let l = o * s;
  for (const u of t.tracks)
    for (const m of u.clips) {
      const C = m.timelineStart.value + dt(m, i);
      C > l && (l = C);
    }
  return Math.max(o, l);
}
function Da(t) {
  const s = t.settings.fps, i = [];
  for (const o of t.tracks)
    if (o.kind === "audio") {
      for (const l of o.markers)
        if (l.kind === "beat" && l.beat) {
          const u = Tt(l.time, s);
          u.value >= 0 && i.push({
            id: l.beat.id,
            frame: u.value,
            time: u,
            isDownbeat: l.beat.isDownbeat,
            strength: l.beat.strength,
            barIndex: l.beat.barIndex,
            beatIndex: l.beat.beatIndex,
            trackId: o.id,
            clipId: null
          });
        }
      for (const l of o.clips) {
        if (!l.enabled) continue;
        const u = Tt(l.sourceRange.duration, s);
        for (const m of l.beatMarkers) {
          if (m.time.value < 0 || aa(m.time, u) > 0) continue;
          const C = sa(l.timelineStart, m.time, s);
          C.value >= 0 && i.push({
            id: m.id,
            frame: C.value,
            time: C,
            isDownbeat: m.isDownbeat,
            strength: m.strength,
            barIndex: m.barIndex,
            beatIndex: m.beatIndex,
            trackId: o.id,
            clipId: l.id
          });
        }
      }
    }
  return i.sort((o, l) => o.frame !== l.frame ? o.frame - l.frame : o.isDownbeat !== l.isDownbeat ? o.isDownbeat ? -1 : 1 : o.strength !== l.strength ? l.strength - o.strength : o.id.localeCompare(l.id)), i;
}
function Oa(t, s, i) {
  const o = Math.max(1, Math.round(s)), l = i >= 2 ? 1 : i >= 1 ? 2 : 3, u = o * l, m = Math.max(1, Math.round(u / 4)), C = [];
  for (let b = 0; b <= t; b += m) {
    const N = b % u === 0;
    C.push({
      frame: b,
      pct: Math.min(100, b / Math.max(1, t) * 100),
      label: N ? Ct(Ye(b, s)) : "",
      isMajor: N
    });
  }
  return C;
}
function Ra(t, s = 48) {
  let i = 2166136261;
  for (let u = 0; u < t.length; u++)
    i ^= t.charCodeAt(u), i = Math.imul(i, 16777619);
  const o = [], l = Math.max(8, s);
  for (let u = 0; u < l; u++) {
    i = Math.imul(i ^ u + 1, 1664525) + 1013904223;
    const m = (i >>> 0) % 1e3 / 1e3, C = 0.5 + 0.5 * Math.sin(u / l * Math.PI * 6), b = 0.2 + (0.45 * m + 0.3 * C);
    o.push(Number(Math.min(0.95, Math.max(0.18, b)).toFixed(3)));
  }
  return o;
}
function Ns(t) {
  return na(t);
}
function js(t, s) {
  return ia(t, s);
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
]), ys = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), ks = Object.freeze([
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
function Cs(t, s = 120, i = 48e3) {
  const o = Math.max(1, Math.min(30, t)), l = Math.max(60, Math.min(200, s)), u = Math.round(o * i), m = new Float32Array(u), C = Math.round(60 / l * i), b = Math.round(0.025 * i);
  for (let N = 0; N < u; N += C) {
    const x = Math.min(u, N + b);
    for (let S = N; S < x; S += 1) {
      const _ = 1 - (S - N) / b, G = (S - N) / i;
      m[S] = 0.85 * _ * Math.sin(2 * Math.PI * 120 * G);
    }
  }
  return m;
}
function Ba(t, s) {
  const i = s?.liveSyncPhase;
  return i === "sync_error" ? "dot-error" : i === "proposals_pending" || i === "bots_active" ? "dot-active" : i === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function za(t, s, i, o, l, u) {
  if (u > 0)
    return `Orca Bots · Needs Me ${u}`;
  if (l > 0)
    return t === "zh-CN" ? `Orca Bots · ${l} 条待采纳` : `Orca Bots · ${l} pending`;
  const m = i?.liveSyncPhase;
  return m === "bots_active" || o > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(o, i?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(o, i?.connectedBotNames.length ?? 0)} live` : m === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : m === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : s?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : s?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : s?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Pa(t, s) {
  const i = s?.status ?? "not_connected", o = s?.branch ? ` · ${s.branch}` : "", l = s?.pendingChangeSummary?.length ?? 0;
  switch (i) {
    case "bound_clean":
      return {
        label: `GitHub${o || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: l > 0 ? `GitHub${o} · ${l}` : `GitHub${o || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function ws({
  projectName: t,
  locale: s,
  carrierMode: i = "desktop-standalone",
  linkedGroupLabel: o = null,
  defaultResponderName: l = null,
  splitCompareOpen: u = !1,
  pluginProposalsOpen: m = !1,
  orcaConnection: C,
  orcaHostProbe: b,
  activeBotCount: N,
  pendingProposalCount: x,
  pendingNeedsMeCount: S = 0,
  githubBinding: _,
  orcaPopoverOpen: G,
  githubPopoverOpen: Z,
  systemPopoverOpen: B,
  onRenameProject: $,
  onToggleOrcaPopover: A,
  onToggleGitHubPopover: P,
  onToggleSplitCompare: F,
  onTogglePluginProposals: O,
  onOpenExportModal: M,
  onToggleLocale: g,
  onToggleSystemPopover: I
}) {
  const [H, T] = d.useState(!1), [v, f] = d.useState(t), W = () => {
    T(!1);
    const se = v.trim();
    se && se !== t ? $(se) : f(t);
  }, le = Ba(b, C), de = za(
    s,
    b,
    C,
    N,
    x,
    S
  ), Y = Pa(s, _), ae = x + S;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": i,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          H ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: v,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (se) => f(se.target.value),
              onBlur: W,
              onKeyDown: (se) => {
                se.key === "Enter" && W(), se.key === "Escape" && (f(t), T(!1));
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
                f(t), T(!0);
              },
              children: /* @__PURE__ */ e.jsx("span", { className: "aio-title-text", children: t })
            }
          )
        ] }),
        i === "orca-plugin" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-controls", "data-testid": "plugin-topbar-controls", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "aio-pill-btn ovs-readonly-group-badge",
              "data-topbar-control": "orca-group-badge",
              "data-testid": "plugin-orca-group-badge",
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${le}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  o ?? "Orca 原生协作群",
                  l ? ` · ★ ${l}` : ""
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${m ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": m,
              "aria-haspopup": "dialog",
              onClick: O,
              children: /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${ae})` : `Proposals / Needs Me (${ae})` })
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
              onClick: F,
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
              onClick: M,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${B ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": B,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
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
              className: `aio-pill-btn ${G ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": G,
              "aria-haspopup": "dialog",
              onClick: A,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${le}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: de })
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
              onClick: P,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Y.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: Y.label })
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
              onClick: M,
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
              onClick: g,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${B ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": B,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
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
const La = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Ua(t, s, i) {
  const o = i?.x ?? 0.5, l = i?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + s * 110 + o * 80),
      y: Math.round(555 + l * 24)
    };
  const u = La[t] ?? { x: 480 + s * 90, y: 260 };
  return {
    x: Math.round(u.x + (o - 0.5) * 90),
    y: Math.round(u.y + (l - 0.5) * 40)
  };
}
function Ha(t, s, i) {
  if (t && typeof t.querySelector == "function") {
    const o = s.targetAnchor.replace(/"/g, '\\"'), l = t.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (l) {
      const u = t.getBoundingClientRect(), m = l.getBoundingClientRect();
      if (m.width > 0 && m.height > 0) {
        const C = s.relativeOffset?.x ?? 0.5, b = s.relativeOffset?.y ?? 0.5, N = m.left - u.left + m.width * C, x = m.top - u.top + m.height * b, S = Math.max(24, u.width - 320), _ = Math.max(24, u.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(S, N))),
          y: Math.round(Math.max(12, Math.min(_, x)))
        };
      }
    }
  }
  return Ua(s.targetAnchor, i, s.relativeOffset);
}
function Xt(t, s) {
  const i = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(i))
    return !0;
  const o = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return s - i <= o;
}
function Ss({
  presence: t,
  containerRef: s,
  hidden: i = !1,
  nowMs: o
}) {
  const [l, u] = d.useState(
    () => o ?? Date.now()
  ), [m, C] = d.useState(0), b = o ?? l;
  d.useEffect(() => {
    if (o !== void 0 || t.length === 0) return;
    u(Date.now());
    const x = setInterval(() => {
      u(Date.now());
    }, 1e3);
    return () => clearInterval(x);
  }, [o, t]), d.useEffect(() => {
    if (typeof window > "u") return;
    const x = () => C((_) => _ + 1);
    window.addEventListener("resize", x);
    const S = typeof requestAnimationFrame == "function" ? requestAnimationFrame(x) : null;
    return () => {
      window.removeEventListener("resize", x), S !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(S);
    };
  }, [t, i]);
  const N = d.useMemo(
    () => t.filter((x) => Xt(x, b)).map((x, S) => ({
      bot: x,
      point: Ha(s?.current, x, S)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, b, s, m]
  );
  return i || N.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: N.map(({ bot: x, point: S }) => /* @__PURE__ */ e.jsxs(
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
            transform: `translate3d(${S.x}px, ${S.y}px, 0)`,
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
const Va = 8;
function Lt(t) {
  let s = !0, i = !1;
  const o = () => {
    i || (i = !0, t.onEndTransaction?.());
  }, l = (b) => {
    s && t.onMove(b);
  }, u = () => {
    t.windowTarget.removeEventListener("pointermove", l), t.windowTarget.removeEventListener("pointerup", C), t.windowTarget.removeEventListener("pointercancel", m), t.windowTarget.removeEventListener("blur", m), t.windowTarget.removeEventListener("lostpointercapture", m), t.captureTarget?.removeEventListener("lostpointercapture", m);
  }, m = () => {
    if (s) {
      s = !1, u();
      try {
        t.onAbort();
      } finally {
        o();
      }
    }
  }, C = () => {
    if (s) {
      s = !1, u();
      try {
        t.onCommit();
      } catch (b) {
        t.onCommitError?.(b);
      } finally {
        o();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", l), t.windowTarget.addEventListener("pointerup", C), t.windowTarget.addEventListener("pointercancel", m), t.windowTarget.addEventListener("blur", m), t.windowTarget.addEventListener("lostpointercapture", m), t.captureTarget?.addEventListener("lostpointercapture", m), {
    isActive: () => s,
    dispose: () => {
      m();
    }
  };
}
function Ka() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (s, i, o) => s === "Enter" ? t ? !1 : (t = !0, i(), !0) : s === "Escape" ? t ? !1 : (t = !0, o(), !0) : !1,
    handleExplicitSave: (s) => t ? !1 : (t = !0, s(), !0),
    handleBlur: (s, i) => t || s ? !1 : (t = !0, i(), !0)
  };
}
function Ga(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const s = t.tagName;
  return s === "INPUT" || s === "TEXTAREA" || s === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Za(t, s) {
  const i = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, o = /* @__PURE__ */ new Map();
  for (const l of t) {
    i[l.kind] += 1;
    const u = i[l.kind];
    if (l.kind === "video") {
      const m = `V${u}`;
      o.set(l.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: s === "zh-CN" ? u === 1 ? "V1 主画面" : `${m} 叠加画面` : `${m} Video`
      });
    } else if (l.kind === "take-candidates") {
      const m = `T${u}`;
      o.set(l.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: s === "zh-CN" ? `${m} 候选镜头` : `${m} Takes`
      });
    } else if (l.kind === "audio") {
      const m = `A${u}`;
      o.set(l.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: s === "zh-CN" ? u === 1 ? "A1 音乐节拍" : `${m} 辅助音频` : `${m} Audio`
      });
    } else {
      const m = `S${u}`;
      o.set(l.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: s === "zh-CN" ? `${m} 字幕轨` : `${m} Captions`
      });
    }
  }
  return o;
}
function qa(t) {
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
function Wa(t, s) {
  const i = Math.max(1, dt(t, s)), l = Math.max(0, t.sourceRange.startTime.value) + i;
  if (t.mediaRef.availableRange) {
    const m = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(l, m);
  }
  const u = t.metadata?.mediaDurationFrames;
  return typeof u == "number" && Number.isFinite(u) && u > 0 ? Math.max(l, Math.round(u)) : l;
}
function Xa(t, s) {
  const i = t >= 0 ? "+" : "", o = (t / Math.max(1, s)).toFixed(2);
  return `${i}${t}f / ${i}${o}s`;
}
function Ut(t) {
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
function Is({
  locale: t,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: l,
  botPresence: u,
  botActions: m,
  canUndo: C = !1,
  canRedo: b = !1,
  lastTimelineError: N = null,
  nowMs: x,
  onSelectClip: S,
  onScrubPlayhead: _,
  onSplitAtPlayhead: G,
  onSplitClipAtFrame: Z,
  onMoveClip: B,
  onTrimClip: $,
  onRippleDeleteClip: A,
  onCloseTrackGaps: P,
  onSnapCutsToBeats: F,
  onToggleTrackSolo: O,
  onToggleTrackMute: M,
  onToggleTrackLock: g,
  onAddVideoTrack: I,
  onAddAudioTrack: H,
  onInsertMediaClip: T,
  onUpsertSubtitleCue: v,
  onUndo: f,
  onRedo: W,
  onBeginTimelineTransaction: le,
  onEndTimelineTransaction: de
}) {
  const [Y, ae] = d.useState("select"), [se, ue] = d.useState(!0), [pe, ce] = d.useState(1), [he, p] = d.useState(!1), [L, ie] = d.useState(null), [_e, Te] = d.useState(
    null
  ), [Se, Be] = d.useState(null), [be, je] = d.useState(null), [Je, Ze] = d.useState(null), [nt, He] = d.useState(
    () => x ?? Date.now()
  ), ye = d.useRef(null), ke = d.useRef(null), xe = d.useRef(null), oe = d.useRef(null);
  oe.current = Se;
  const me = d.useRef(null);
  me.current = be;
  const Ce = d.useRef(
    Ka()
  ), ge = d.useRef(null), Fe = d.useRef(null), Ee = x ?? nt;
  d.useEffect(() => {
    if (x !== void 0 || u.length === 0) return;
    He(Date.now());
    const r = setInterval(() => {
      He(Date.now());
    }, 1e3);
    return () => clearInterval(r);
  }, [x, u]), d.useEffect(() => () => {
    ge.current?.dispose(), ge.current = null, ke.current && clearTimeout(ke.current), xe.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(xe.current);
  }, []);
  const fe = d.useCallback((r) => {
    Ze(r), ke.current && clearTimeout(ke.current), ke.current = setTimeout(() => {
      Ze(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!N) {
      Fe.current = null;
      return;
    }
    N !== Fe.current && (Fe.current = N, fe(N));
  }, [N, fe]);
  const z = s.settings.fps, X = Aa(s, 15), $e = d.useMemo(
    () => i.reduce((r, y) => r + y.clips.length, 0),
    [i]
  ) === 0, h = d.useMemo(
    () => Za(i, t),
    [i, t]
  ), K = d.useMemo(() => Da(s), [s]), J = d.useMemo(
    () => K.filter((r) => r.isDownbeat).map((r) => r.frame),
    [K]
  ), ve = d.useMemo(
    () => oa(s),
    [s]
  ), qe = d.useMemo(
    () => Oa(X, z, pe),
    [X, z, pe]
  ), Ve = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, X) * 100)
  ), Pe = d.useCallback(
    (r) => {
      const y = r && r > 0 ? r : ye.current?.getBoundingClientRect().width || 960, k = Math.max(1, X / Math.max(1, z));
      return Math.max(10, y / k);
    },
    [X, z]
  ), Ne = d.useCallback(
    (r) => {
      const y = [];
      for (const k of i)
        for (const D of k.clips) {
          if (r && D.id === r) continue;
          const R = D.timelineStart.value, ee = R + dt(D, z);
          y.push(R, ee);
        }
      return y;
    },
    [i, z]
  ), Me = d.useCallback(
    (r, y) => ra({
      rawFrame: r,
      snappingEnabled: se,
      snapTolerancePx: Va,
      zoomPxPerSec: Pe(y?.laneWidthPx),
      fps: z,
      playheadFrame: y?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: Ne(y?.excludeClipId),
      downbeatFrames: J
    }),
    [
      se,
      Pe,
      z,
      o.value,
      Ne,
      J
    ]
  ), Le = d.useCallback(
    (r) => r ? i.find((y) => y.clips.some((k) => k.id === r)) ?? null : null,
    [i]
  ), te = d.useCallback(
    (r) => {
      if (!r || !r.locked) return !1;
      const k = h.get(r.id)?.shortLabel ?? r.name;
      return fe(
        t === "zh-CN" ? `「${k}」轨道已锁定，请先解锁后再编辑` : `Track "${k}" is locked. Unlock it before editing.`
      ), !0;
    },
    [h, fe, t]
  ), it = d.useCallback(() => {
    if (!l) return;
    const r = Le(l);
    te(r) || G(l);
  }, [l, Le, te, G]), ot = d.useCallback(() => {
    if (!l || !A) return;
    const r = Le(l);
    te(r) || (A(l), fe(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    l,
    A,
    Le,
    te,
    fe,
    t
  ]), ct = d.useCallback(() => {
    const r = Le(l), y = r && r.kind === "video" ? r : i.find((k) => k.kind === "video") ?? i[0];
    y && (te(y) || P(y.id));
  }, [l, Le, i, te, P]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const r = (y) => {
      if (Ga(y.target)) return;
      const k = y.key.toLowerCase();
      if ((y.metaKey || y.ctrlKey) && k === "b") {
        y.preventDefault(), it();
        return;
      }
      if (!(y.metaKey || y.ctrlKey || y.altKey)) {
        if (y.shiftKey && k === "z") {
          y.preventDefault(), ce(1);
          return;
        }
        if (k === "a" || k === "v") {
          y.preventDefault(), ae("select"), ie(null);
          return;
        }
        if (k === "b") {
          y.preventDefault(), ae("blade");
          return;
        }
        if (k === "n") {
          y.preventDefault(), ue((D) => !D);
          return;
        }
        (y.key === "Delete" || y.key === "Backspace") && l && A && (y.preventDefault(), ot());
      }
    };
    return window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r);
  }, [
    it,
    ot,
    l,
    A
  ]);
  const Ue = d.useCallback(
    (r, y) => {
      const k = Math.max(1, y.width), D = Math.min(1, Math.max(0, (r - y.left) / k)), R = Math.round(D * X), ee = Me(R, {
        excludePlayhead: !0,
        laneWidthPx: k
      });
      Te(ee.guideFrame), _(Ye(ee.frame, z));
    },
    [X, Me, _, z]
  ), pt = (r) => {
    if (r.button !== 0) return;
    const y = ye.current;
    if (!y) return;
    r.preventDefault(), ge.current?.dispose(), ge.current = null;
    let k = null;
    const D = () => {
      xe.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(xe.current), xe.current = null), k = null;
    }, R = () => {
      xe.current = null, !(k === null || !ye.current) && (Ue(k, ye.current.getBoundingClientRect()), k = null);
    }, ee = Lt({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: le,
      onEndTransaction: () => {
        ge.current = null, de?.();
      },
      onMove: (n) => {
        k = n.clientX, typeof requestAnimationFrame == "function" ? xe.current === null && (xe.current = requestAnimationFrame(R)) : R();
      },
      onCommit: () => {
        const n = k;
        D(), n !== null && ye.current && Ue(n, ye.current.getBoundingClientRect()), Te(null);
      },
      onAbort: () => {
        D(), Te(null);
      },
      onCommitError: (n) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", n);
      }
    });
    ge.current = ee;
    try {
      const n = y.getBoundingClientRect();
      Ue(r.clientX, n);
    } catch (n) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", n), ee.dispose();
    }
  }, We = (r, y, k, D) => {
    if (r.button !== 0 || Y === "blade" && y === "move" || (r.stopPropagation(), te(k))) return;
    ge.current?.dispose(), ge.current = null;
    const ee = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), n = Math.max(1, ee?.width ?? 960), c = D.timelineStart.value, j = Math.max(1, dt(D, z)), U = c + j, Ie = Math.max(0, D.sourceRange.startTime.value), lt = Wa(D, z);
    let Ge = 0, V;
    if (k.kind === "video" || k.kind === "subtitle")
      for (const q of k.clips) {
        if (q.id === D.id) continue;
        const a = q.timelineStart.value, w = a + dt(q, z);
        w <= c && w > Ge && (Ge = w), a >= U && (V === void 0 || a < V) && (V = a);
      }
    S(D.id);
    const re = {
      kind: y,
      clipId: D.id,
      sourceTrackId: k.id,
      sourceTrackKind: k.kind,
      startClientX: r.clientX,
      origStartFrame: c,
      origDurationFrames: j,
      origSourceInFrame: Ie,
      mediaDurationFrames: lt,
      minNeighborStartFrame: Ge,
      maxNeighborEndFrame: V,
      laneWidthPx: n,
      currentStartFrame: c,
      currentDurationFrames: j,
      targetTrackId: k.id,
      targetTrackKind: k.kind,
      deltaFrames: 0
    };
    Be(re), oe.current = re;
    const ne = (q) => {
      const a = oe.current;
      if (!a) return;
      const w = q.clientX - a.startClientX, Q = Math.round(w / a.laneWidthPx * X);
      if (a.kind === "move") {
        const E = Math.max(0, a.origStartFrame + Q), we = Me(E, {
          excludeClipId: a.clipId,
          laneWidthPx: a.laneWidthPx
        });
        Te(we.guideFrame);
        let Oe = a.targetTrackId, et = a.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Qt = document.elementsFromPoint(
            q.clientX,
            q.clientY
          );
          for (const ea of Qt) {
            const Ft = ea.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Ft) {
              const It = i.find((ta) => ta.id === Ft);
              It && (Oe = It.id, et = It.kind);
              break;
            }
          }
        }
        const gt = {
          ...a,
          currentStartFrame: we.frame,
          targetTrackId: Oe,
          targetTrackKind: et,
          deltaFrames: we.frame - a.origStartFrame
        };
        oe.current = gt, Be(gt);
      } else if (a.kind === "trim-in") {
        const E = a.origStartFrame + Q, we = Me(E, {
          excludeClipId: a.clipId,
          laneWidthPx: a.laneWidthPx
        }), Oe = Dt({
          edge: "in",
          currentStartFrame: a.origStartFrame,
          currentEndFrame: a.origStartFrame + a.origDurationFrames,
          currentSourceInFrame: a.origSourceInFrame,
          currentSourceOutFrame: a.origSourceInFrame + a.origDurationFrames,
          mediaDurationFrames: a.mediaDurationFrames,
          requestedFrame: we.frame,
          fps: z,
          minStartFrame: a.minNeighborStartFrame
        });
        Te(we.snapped ? Oe.clampedFrame : null);
        const et = {
          ...a,
          currentStartFrame: Oe.nextStartFrame,
          currentDurationFrames: Oe.nextEndFrame - Oe.nextStartFrame,
          deltaFrames: Oe.nextStartFrame - a.origStartFrame
        };
        oe.current = et, Be(et);
      } else {
        const E = a.origStartFrame + a.origDurationFrames, we = E + Q, Oe = Me(we, {
          excludeClipId: a.clipId,
          laneWidthPx: a.laneWidthPx
        }), et = Dt({
          edge: "out",
          currentStartFrame: a.origStartFrame,
          currentEndFrame: E,
          currentSourceInFrame: a.origSourceInFrame,
          currentSourceOutFrame: a.origSourceInFrame + a.origDurationFrames,
          mediaDurationFrames: a.mediaDurationFrames,
          requestedFrame: Oe.frame,
          fps: z,
          maxEndFrame: a.maxNeighborEndFrame
        });
        Te(Oe.snapped ? et.clampedFrame : null);
        const gt = {
          ...a,
          currentDurationFrames: et.nextEndFrame - et.nextStartFrame,
          deltaFrames: et.nextEndFrame - E
        };
        oe.current = gt, Be(gt);
      }
    }, De = Lt({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: le,
      onEndTransaction: () => {
        ge.current = null, de?.();
      },
      onMove: ne,
      onAbort: () => {
        oe.current = null, Be(null), Te(null);
      },
      onCommit: () => {
        const q = oe.current;
        if (oe.current = null, Be(null), Te(null), !!q)
          if (q.kind === "move") {
            const a = i.find(
              (w) => w.id === q.targetTrackId
            );
            a && a.kind !== q.sourceTrackKind ? fe(
              t === "zh-CN" ? `「${Ut(q.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${q.sourceTrackKind} clip onto ${a.kind} track`
            ) : a && a.locked ? te(a) : B && (q.currentStartFrame !== q.origStartFrame || q.targetTrackId !== q.sourceTrackId) && B(
              q.clipId,
              q.targetTrackId,
              Ye(q.currentStartFrame, z)
            );
          } else q.kind === "trim-in" && $ ? q.deltaFrames !== 0 && $(
            q.clipId,
            "in",
            Ye(q.deltaFrames, z)
          ) : q.kind === "trim-out" && $ && q.deltaFrames !== 0 && $(
            q.clipId,
            "out",
            Ye(q.deltaFrames, z)
          );
      },
      onCommitError: (q) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", q), fe(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ge.current = De;
  }, ht = (r, y) => {
    const k = y.timelineStart.value, D = Math.max(1, dt(y, z)), R = k + D, n = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let c;
    if (n && n.width > 0) {
      const Ie = Math.min(
        1,
        Math.max(0, (r.clientX - n.left) / n.width)
      );
      c = Math.round(Ie * X);
    } else
      c = Math.round(k + D / 2);
    const j = Me(c, {
      excludeClipId: y.id,
      laneWidthPx: n?.width
    }), U = At(z);
    return D >= U * 2 ? Math.min(R - U, Math.max(k + U, j.frame)) : Math.min(R - 1, Math.max(k + 1, j.frame));
  }, bt = (r, y, k) => {
    if (Y === "blade") {
      if (r.stopPropagation(), te(y)) return;
      const D = k.timelineStart.value, R = Math.max(1, dt(k, z)), ee = D + R, n = At(z), c = L && L.clipId === k.id ? L.frame : ht(r, k);
      if (R < n * 2 || c - D < n || ee - c < n) {
        fe(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${n} 帧` : `Cannot split: both resulting segments must be at least ${n} frames`
        ), ie(null);
        return;
      }
      Z ? Z(k.id, c) : (_(Ye(c, z)), G(k.id)), ie(null);
      return;
    }
    S(k.id);
  }, Xe = (r, y, k) => {
    if (!T) return;
    const D = r.kind === "audio" ? "audio" : "video", R = y ? i.find((n) => n.id === y) : (() => {
      const n = i.filter((j) => j.kind === D);
      return n.find((j) => !j.locked) ?? n[0];
    })();
    if (!R) return;
    if (R.kind !== D) {
      fe(
        t === "zh-CN" ? `「${r.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Ut(R.kind)}」轨道` : `Incompatible track kind for ${r.label}`
      );
      return;
    }
    if (te(R)) return;
    T(R.id, {
      mediaAssetId: r.mediaAssetId,
      label: r.label,
      kind: r.kind,
      atFrame: k ?? o.value,
      durationFrames: Math.min(r.durationFrames, Math.round(z * 4)),
      mode: "insert"
    });
    const ee = h.get(R.id);
    fe(
      t === "zh-CN" ? `已将素材插入到 ${ee?.shortLabel ?? R.name}` : `Inserted media onto ${ee?.shortLabel ?? R.name}`
    );
  }, rt = (r, y) => {
    r.preventDefault();
    const k = r.dataTransfer?.getData("application/x-ovs-media");
    if (k)
      try {
        const D = JSON.parse(k), R = r.currentTarget.getBoundingClientRect(), ee = R.width > 0 ? Math.min(1, Math.max(0, (r.clientX - R.left) / R.width)) : 0, n = Math.round(ee * X);
        Xe(D, y.id, n);
      } catch {
      }
  }, Re = d.useCallback(() => {
    const r = me.current;
    if (!r || !v) {
      me.current = null, je(null);
      return;
    }
    const y = r.text.trim();
    if (!y) {
      me.current = null, je(null);
      return;
    }
    const k = Math.max(0, Math.round(r.startFrame)), D = Math.max(k + 1, Math.round(r.endFrame));
    me.current = null, je(null), v(r.trackId, r.clipId, {
      id: r.cueId,
      range: Et(
        Ye(k, z),
        Ye(D - k, z)
      ),
      text: y
    });
  }, [v, z]), tt = d.useCallback(() => {
    me.current = null, je(null);
  }, []), ut = (r) => {
    if (te(r) || !v) return;
    const y = r.clips[0];
    if (!y) return;
    const k = Math.max(0, o.value), D = Math.max(12, Math.round(z * 2)), R = `cue_custom_${Date.now().toString(36).slice(-5)}`, ee = {
      id: R,
      range: Et(
        Ye(k, z),
        Ye(D, z)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    v(r.id, y.id, ee), Ce.current.open();
    const n = {
      trackId: r.id,
      clipId: y.id,
      cueId: R,
      text: ee.text,
      startFrame: k,
      endFrame: k + D
    };
    me.current = n, je(n);
  }, at = u.filter(
    (r) => Xt(r, Ee)
  ), Ke = m.slice(-3).reverse(), Ae = Ke.length > 0 ? Ke.map((r) => ({
    id: r.id,
    name: mt[r.role].displayNameZh,
    color: mt[r.role].colorHex,
    text: r.summaryZh
  })) : at.map((r) => ({
    id: r.botId,
    name: r.displayNameZh,
    color: r.colorHex,
    text: r.actionBubbleZh
  })), Qe = (r) => at.find((y) => y.targetAnchor === r) ?? null, xt = (r) => {
    const y = Ra(r.id, 36), k = y.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${k} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: y.map((D, R) => {
          const ee = Math.max(2, D * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: R * 4 + 0.5,
              y: (14 - ee) / 2,
              width: 2.5,
              height: ee,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            R
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${Y === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": Y,
      "data-snapping-enabled": se ? "true" : "false",
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: t === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Ae.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: t === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : Ae.map((r) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Je && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Je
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
                  className: `aio-tool-btn ${Y === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": Y === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    ae("select"), ie(null);
                  },
                  children: t === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${Y === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": Y === "blade",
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
                className: `aio-tool-btn ${se ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": se,
                title: "磁吸对齐开关 (N)",
                onClick: () => ue((r) => !r),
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
                disabled: $e || !l,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: it,
                children: t === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: $e || !l || !A,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: ot,
                children: t === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: $e,
                onClick: ct,
                children: t === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: $e,
                onClick: F,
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
                disabled: !C || !f,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => f?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !b || !W,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => W?.(),
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${he ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": he,
                onClick: () => p((r) => !r),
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
                children: Ct(o)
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
                max: X,
                step: 1,
                value: o.value,
                onChange: (r) => _(Ye(Number(r.target.value), z))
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
                  value: pe,
                  onChange: (r) => ce(Number(r.target.value))
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(pe * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => ce(1),
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] })
          ] })
        ] }),
        he && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: ve.map((r) => {
            const y = vt(r.label), k = (r.durationFrames / Math.max(1, z)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (D) => {
                  D.dataTransfer?.setData(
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
                      onClick: () => Xe(r),
                      children: t === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              r.mediaAssetId
            );
          }) })
        ] }),
        $e && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: t === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: pe > 1 ? `${Math.round(pe * 100)}%` : "100%" },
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
                      disabled: !H,
                      onClick: () => H?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: ye,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": X,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: pt,
                    children: [
                      qe.map((r) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${r.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${r.pct}%` },
                          children: r.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: r.label })
                        },
                        r.frame
                      )),
                      _e !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, _e / Math.max(1, X) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${Ve}%` },
                          title: Ct(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((r) => {
                const y = h.get(r.id), k = y?.anchor ?? `track:${r.id}`, D = y?.shortLabel ?? r.name, R = Qe(k), ee = Se !== null && Se.kind === "move" && Se.targetTrackId === r.id && Se.sourceTrackId !== r.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${r.locked ? "aio-track-locked" : ""} ${ee ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${r.id}`,
                    "data-track-id": r.id,
                    "data-track-kind": r.kind,
                    "data-track-locked": r.locked ? "true" : "false",
                    "data-ovs-target": k,
                    style: R ? {
                      boxShadow: `inset 0 0 0 1.5px ${R.colorHex}`,
                      background: `${R.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: D }),
                          R && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${k}`,
                              style: { background: R.colorHex },
                              children: R.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          r.kind === "subtitle" && v && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => ut(r),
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
                              onClick: () => O?.(r.id),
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
                              onClick: () => M(r.id),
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
                          onDragOver: (n) => n.preventDefault(),
                          onDrop: (n) => rt(n, r),
                          onMouseLeave: () => {
                            L?.trackId === r.id && ie(null);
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
                            K.filter((n) => n.isDownbeat).map((n) => {
                              const c = Math.min(
                                100,
                                n.frame / Math.max(1, X) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${c}%` },
                                  "aria-hidden": "true"
                                },
                                `${r.id}-${n.id}`
                              );
                            }),
                            _e !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, _e / Math.max(1, X) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            L && L.trackId === r.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, L.frame / Math.max(1, X) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${Ve}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            r.kind === "subtitle" ? r.clips.flatMap(
                              (n) => n.subtitleCues.map((c) => {
                                const j = c.range.startTime.value, U = Math.max(1, c.range.duration.value), Ie = j / Math.max(1, X) * 100, lt = Math.max(
                                  8,
                                  U / Math.max(1, X) * 100
                                ), Ge = be !== null && be.cueId === c.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Ge ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${c.id}`,
                                    style: {
                                      left: `${Ie}%`,
                                      width: `${lt}%`,
                                      opacity: r.muted ? 0.45 : 1
                                    },
                                    onClick: () => S(n.id),
                                    onDoubleClick: (V) => {
                                      if (V.stopPropagation(), te(r)) return;
                                      Ce.current.open();
                                      const re = {
                                        trackId: r.id,
                                        clipId: n.id,
                                        cueId: c.id,
                                        text: c.text,
                                        startFrame: j,
                                        endFrame: j + U
                                      };
                                      me.current = re, je(re);
                                    },
                                    children: Ge ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (V) => V.stopPropagation(),
                                        onPointerDown: (V) => V.stopPropagation(),
                                        onBlur: (V) => {
                                          const re = V.relatedTarget, ne = !!(re && V.currentTarget.contains(re));
                                          Ce.current.handleBlur(
                                            ne,
                                            Re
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
                                              value: be.text,
                                              onChange: (V) => {
                                                const re = V.target.value;
                                                je((ne) => {
                                                  const De = ne ? { ...ne, text: re } : null;
                                                  return me.current = De, De;
                                                });
                                              },
                                              onKeyDown: (V) => {
                                                (V.key === "Enter" || V.key === "Escape") && (V.preventDefault(), Ce.current.handleKeyDown(
                                                  V.key,
                                                  Re,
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
                                              value: be.startFrame,
                                              onChange: (V) => {
                                                const re = Number(V.target.value);
                                                je((ne) => {
                                                  const De = ne ? { ...ne, startFrame: re } : null;
                                                  return me.current = De, De;
                                                });
                                              },
                                              onKeyDown: (V) => {
                                                (V.key === "Enter" || V.key === "Escape") && (V.preventDefault(), Ce.current.handleKeyDown(
                                                  V.key,
                                                  Re,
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
                                              value: be.endFrame,
                                              onChange: (V) => {
                                                const re = Number(V.target.value);
                                                je((ne) => {
                                                  const De = ne ? { ...ne, endFrame: re } : null;
                                                  return me.current = De, De;
                                                });
                                              },
                                              onKeyDown: (V) => {
                                                (V.key === "Enter" || V.key === "Escape") && (V.preventDefault(), Ce.current.handleKeyDown(
                                                  V.key,
                                                  Re,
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
                                                Ce.current.handleExplicitSave(
                                                  Re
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
                                        children: c.text
                                      }
                                    )
                                  },
                                  c.id
                                );
                              })
                            ) : r.clips.map((n) => {
                              const c = Se?.clipId === n.id, j = c ? Se.currentStartFrame : n.timelineStart.value, U = c ? Se.currentDurationFrames : Math.max(1, dt(n, z)), Ie = j / Math.max(1, X) * 100, lt = Math.max(
                                4,
                                U / Math.max(1, X) * 100
                              ), Ge = n.id === l, V = `clip:${n.id}`, re = Qe(V);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Ge,
                                  "data-testid": `timeline-clip-${n.id}`,
                                  "data-clip-start-frame": j,
                                  "data-clip-duration-frames": U,
                                  "data-ovs-target": V,
                                  className: `timeline-clip ${qa(r.kind)} ${Ge ? "clip-selected" : ""} ${c ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${Ie}%`,
                                    width: `${lt}%`,
                                    opacity: r.muted ? 0.45 : 1,
                                    ...re ? {
                                      borderColor: re.colorHex,
                                      boxShadow: `0 0 0 1.5px ${re.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (ne) => We(ne, "move", r, n),
                                  onMouseMove: (ne) => {
                                    if (Y !== "blade" || r.locked) return;
                                    const De = ht(ne, n);
                                    ie({
                                      trackId: r.id,
                                      clipId: n.id,
                                      frame: De
                                    });
                                  },
                                  onClick: (ne) => bt(ne, r, n),
                                  onKeyDown: (ne) => {
                                    (ne.key === "Enter" || ne.key === " ") && (ne.preventDefault(), S(n.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${n.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ne) => We(ne, "trim-in", r, n)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: n.name }),
                                      re && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${n.id}`,
                                          style: { background: re.colorHex },
                                          children: re.displayNameZh
                                        }
                                      )
                                    ] }),
                                    r.kind === "audio" && xt(n),
                                    c && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Xa(Se.deltaFrames, z)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${n.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ne) => We(ne, "trim-out", r, n)
                                      }
                                    )
                                  ]
                                },
                                n.id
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
const Ya = {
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
function Ja(t, s) {
  return s ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Yt({
  locale: t,
  card: s,
  activePlan: i,
  conflictSession: o,
  autoApprovePolicy: l,
  conflictAuditLog: u,
  rolledBackAuditIds: m = [],
  activeCompareCandidateId: C,
  onSelectOption: b,
  onFreeformReply: N,
  onToggleSplitComparePatch: x,
  onToggleAutoApprovePolicy: S,
  onRollbackConflictAudit: _
}) {
  const [G, Z] = d.useState(""), [B, $] = d.useState({}), A = Ya[s.triggerKind], P = l ?? la, F = [...s.options].sort((v, f) => v.recommended && !f.recommended ? -1 : !v.recommended && f.recommended ? 1 : 0), O = i ? Math.round(
    i.steps.reduce((v, f) => {
      const W = B[f.stepId], le = W?.enabledByUser ?? f.enabledByUser, de = !!W?.downgradeToLocal;
      return !le || de || f.routeTier !== "external_paid_hero" ? v : v + f.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, M = (v) => {
    v.preventDefault();
    const f = G.trim();
    f && (N(s, f), Z(""));
  }, g = o?.candidates[0] ?? null, I = vt(s.pausedNodeId), H = new Set(m), T = (u ?? []).filter(
    (v) => !H.has(v.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${A.toneClass}`,
      "data-testid": `needs-me-card-${s.triggerKind}`,
      "data-decision-id": s.decisionId,
      "data-paused-node": s.pausedNodeId,
      "data-orca-needs-you-sync": s.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": A.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? A.badgeZh : A.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${I}` : `Paused: ${I}` })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: s.contextSummaryZh }),
        s.triggerKind === "pre_generation_cost_approval" && i && /* @__PURE__ */ e.jsxs(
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
                    (O ?? i.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  i.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: i.steps.map((v) => {
                const f = B[v.stepId], W = f?.enabledByUser ?? v.enabledByUser, le = !!f?.downgradeToLocal, de = Ja(v, le);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${W ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${v.stepId}`,
                    "data-route-tier": le ? "local_zero_cost" : v.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: W,
                            onChange: (Y) => $((ae) => ({
                              ...ae,
                              [v.stepId]: {
                                ...ae[v.stepId],
                                enabledByUser: Y.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: v.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${de.cls}`, children: de.label }),
                        v.routeTier === "external_paid_hero" && !le && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${v.stepId}`,
                            onClick: () => $((Y) => ({
                              ...Y,
                              [v.stepId]: {
                                ...Y[v.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  v.stepId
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
        s.triggerKind === "multi_bot_conflict_decision" && o && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              o.cascadingConflict && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                o.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              o.status === "all_fail_qc" && o.failingQcItemsZh && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ e.jsx("ul", { children: o.failingQcItemsZh.map((v) => /* @__PURE__ */ e.jsx("li", { children: v }, v)) })
              ] }),
              g && o.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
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
                ].map((v) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: v.label }),
                    /* @__PURE__ */ e.jsx("span", { children: v.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${v.val}%` }
                    }
                  ) })
                ] }, v.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: o.candidates.map((v, f) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${v.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      f + 1,
                      " ",
                      v.origin === "hybrid_merged" ? "融合最优" : v.authorBotIds.map((W) => vt(W)).join(" + "),
                      " · ",
                      v.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      v.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                v.candidateId
              )) }),
              S && /* @__PURE__ */ e.jsx(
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
                        checked: P.mode === "authorized_bot_auto",
                        onChange: (v) => S(v.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      P.mode === "authorized_bot_auto" ? `开启 · >=${P.minOutcomeScore}分且领先+${P.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              T.length > 0 && _ && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: T.slice(-2).map((v, f) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  f + 1,
                  " · ",
                  v.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${v.auditId}`,
                    onClick: () => _(v.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, v.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: s.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: F.map((v) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${v.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${v.optionId}`,
            "data-action-type": v.actionType,
            onClick: () => b(s, v, B),
            children: v.labelZh
          },
          v.optionId
        )) }),
        s.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: M, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${s.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: G,
              onChange: (v) => Z(v.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const Qa = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], es = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function ts(t) {
  return mt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Ht(t) {
  const s = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(s) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(s) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(s) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(s) ? "project" : "file";
}
function as(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function _s({
  locale: t,
  demoBusy: s,
  demoStatusMessage: i,
  pendingPatches: o,
  takeProposals: l,
  activeComparePatchId: u,
  activeCompareCandidateId: m = null,
  guardrailMessage: C,
  permissionMode: b = "ask_before_generating",
  budgetGuard: N = Zt,
  costLedger: x = [],
  activeExecutionPlan: S = null,
  pendingNeedsMeCards: _ = [],
  conflictSessions: G = [],
  autoApprovePolicy: Z,
  conflictAuditLog: B = [],
  rolledBackAuditIds: $ = [],
  initialCostLedgerOpen: A = !1,
  roomTitle: P = null,
  roomMode: F = "local_builtin_studio",
  orcaConnected: O = !1,
  discoveredBots: M,
  defaultResponderBotId: g = "director-bot",
  roomMessages: I = [],
  harnessManifest: H,
  continueInOrcaNote: T = null,
  queuedFollowUps: v = [],
  initialTeamMenuOpen: f = !1,
  initialMoreMenuOpen: W = !1,
  initialMembersPopoverOpen: le = !1,
  onSetDefaultResponderBotId: de,
  onOpenManageBotsDrawer: Y,
  onOpenImportOrcaGroupWizard: ae,
  onOpenCreateTeamTemplateWizard: se,
  onContinueInOrca: ue,
  onSendRoomMessage: pe,
  onInterruptTurn: ce,
  onQueueFollowUp: he,
  onRunFourBotDemo: p,
  onSendInstruction: L,
  onAcceptPatch: ie,
  onRetryPatch: _e,
  onRejectPatch: Te,
  onToggleComparePatch: Se,
  onPromoteTakeProposal: Be,
  onChangePermissionMode: be,
  onUpdateBudgetCap: je,
  onSelectNeedsMeOption: Je,
  onFreeformNeedsMeReply: Ze,
  onToggleSplitCompareCandidate: nt,
  onToggleAutoApprovePolicy: He,
  onRollbackConflictAudit: ye,
  shotRoutingPreview: ke = null,
  onOpenModelSettings: xe
}) {
  const [oe, me] = d.useState(""), [Ce, ge] = d.useState(f), [Fe, Ee] = d.useState(W), [fe, z] = d.useState(
    le
  ), [X, ze] = d.useState(A), [$e, h] = d.useState([]), [K, J] = d.useState(!1), [ve, qe] = d.useState(""), [Ve, Pe] = d.useState(!1), [Ne, Me] = d.useState(!1), [Le, te] = d.useState(!1), [it, ot] = d.useState({}), ct = d.useRef(null), Ue = d.useRef(null), pt = d.useRef(null), We = d.useRef(null), ht = Gt(x), bt = M && M.length > 0 ? M : da(g), Xe = F === "orca_linked_group" ? bt.filter(
    (a) => a.origin === "orca_real_bot" && (a.linkState === "linked_ready" || a.linkState === "needs_mcp_setup")
  ) : bt.filter((a) => a.origin === "builtin_local_perspective"), rt = Xe.filter(
    (a) => a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused
  ).length, Re = rt > 0 ? "orca_linked_group" : "local_builtin_studio", tt = Xe.find((a) => a.botId === g) ?? Xe[0] ?? null, ut = H ?? ca({
    roomMode: Re,
    orcaConnected: O,
    linkedBotCount: rt
  }), at = [...I].reverse().find(
    (a) => a.turnTrace && (a.turnTrace.state === "working" || a.turnTrace.state === "thinking" || a.turnTrace.state === "queued")
  ), Ke = () => {
    ge(!1), Ee(!1), z(!1);
  }, Ae = () => {
    J(!1), te(!1), Pe(!1), Me(!1), ze(!1);
  }, Qe = Ce || Fe || fe || K || Le || Ve || Ne || X;
  d.useEffect(() => {
    if (!Qe) return;
    const a = (Q) => {
      Q.key === "Escape" && (Ke(), Ae());
    }, w = (Q) => {
      const E = Q.target;
      if (E instanceof Node) {
        if (!ct.current?.contains(E)) {
          Ke(), Ae();
          return;
        }
        Ue.current?.contains(E) || Ke(), pt.current?.contains(E) || Ae();
      }
    };
    return document.addEventListener("keydown", a), document.addEventListener("mousedown", w), () => {
      document.removeEventListener("keydown", a), document.removeEventListener("mousedown", w);
    };
  }, [Qe]);
  const xt = (a) => {
    a && (a.style.height = "auto", a.style.height = `${Math.min(120, Math.max(40, a.scrollHeight))}px`);
  }, r = (a) => {
    me(a), a.startsWith("/") ? (Pe(!0), te(!1), Me(!1), ze(!1)) : Pe(!1), /(?:^|\s)@[^\s"]*$/.test(a) ? (te(!0), Me(!1), ze(!1)) : te(!1);
  }, y = (a) => {
    const w = a.trim().replace(/^["']|["']$/g, "");
    if (!w) return;
    const Q = w.split(/[/\\]/).pop() ?? w, E = {
      attachmentId: `att_${Date.now()}_${$e.length + 1}`,
      kind: Ht(Q),
      filePath: w,
      displayName: Q
    };
    h(
      (we) => we.some((Oe) => Oe.filePath === w) ? we : [...we, E]
    ), qe(""), J(!1);
  }, k = (a) => {
    a.preventDefault();
    const w = Array.from(a.dataTransfer?.files ?? []);
    if (w.length === 0) return;
    const Q = w.map((E, we) => ({
      attachmentId: `att_drop_${Date.now()}_${we}`,
      kind: Ht(E.name),
      filePath: E.path || `/dropped/${E.name}`,
      displayName: E.name,
      ...E.type ? { mimeType: E.type } : {},
      ...Number.isFinite(E.size) ? { sizeBytes: E.size } : {}
    }));
    h((E) => [...E, ...Q]);
  }, D = (a = !1) => {
    const w = oe.trim();
    if (!(!w && $e.length === 0)) {
      if (a && he) {
        he(w), me(""), We.current && (We.current.style.height = "auto");
        return;
      }
      pe ? pe({
        content: w,
        ...$e.length > 0 ? { attachments: $e } : {}
      }) : L(w), me(""), h([]), Ae(), We.current && (We.current.style.height = "auto");
    }
  }, R = (a) => {
    a.preventDefault(), D(!1);
  }, ee = (a) => {
    a.key === "Enter" && !a.shiftKey && !a.nativeEvent.isComposing && (a.preventDefault(), D(!!at));
  }, n = (a) => {
    const w = a.displayName.replace(/\s+/g, ""), Q = oe.replace(
      /(?:^|\s)@[^\s"]*$/,
      (E) => E.startsWith(" ") ? ` @${w} ` : `@${w} `
    );
    me(
      Q === oe ? `${oe}@${w} ` : Q
    ), te(!1);
  }, c = (a) => {
    ot((w) => ({
      ...w,
      [a]: !w[a]
    }));
  }, j = () => {
    be?.(b === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, U = tt ? tt.displayName : "分镜导演", Ie = ut.mcpServers[0], lt = P?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ge = Re === "orca_linked_group" ? `${rt} 位真实 Bot 已连接 · 默认负责人：${U}` : `本地协作模式 · 默认负责人：${U}（连接 Orca 后可切换真实团队）`, V = new Set($), re = [...B].reverse().find((a) => !V.has(a.auditId)), ne = o.length > 0 || l.length > 0, De = I.length > 0 || _.length > 0 || !!(ke && ke.length > 0) || !!(re && ye), q = `$${ht.toFixed(2)}/$${as(
    N.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: ct,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Re,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: Ue,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Re === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Re === "orca_linked_group" ? "green" : "muted",
                    title: Ge,
                    "aria-label": Ge
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: lt, children: lt }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": fe,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${U}）`,
                    onClick: () => {
                      const a = !fe;
                      Ke(), z(a);
                    },
                    children: [
                      Xe.length,
                      " 人"
                    ]
                  }
                ),
                _.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      _.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${Ce ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Ce,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !Ce;
                      Ke(), ge(a);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Fe ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Fe,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !Fe;
                      Ke(), Ee(a);
                    },
                    children: "···"
                  }
                )
              ] }),
              fe && /* @__PURE__ */ e.jsxs(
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
                        U,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Re === "orca_linked_group" ? `${rt} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Xe.map((a) => {
                      const w = a.botId === tt?.botId, Q = a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused, E = Q ? "dot-ok" : a.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${w ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${a.botId}`,
                          "data-origin": a.origin,
                          "data-link-state": a.linkState,
                          "data-default-lead": String(w),
                          "data-online-dot": Q ? "green" : "muted",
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
                                className: `ovs-crown-btn ${w ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${a.botId}`,
                                title: w ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${a.displayName}）`,
                                "aria-label": `设 ${a.displayName} 为默认负责人`,
                                "aria-pressed": w,
                                onClick: () => {
                                  de?.(a.botId), z(!1);
                                },
                                children: w ? "★ 默认" : "☆ 设为默认"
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
              Ce && /* @__PURE__ */ e.jsxs(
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
                          ge(!1), ae?.();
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
                          ge(!1), se?.();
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
                          ge(!1), Y?.();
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
                          ge(!1), ue?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    Ie && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ie.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: Ie.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Fe && /* @__PURE__ */ e.jsxs(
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
                          Ee(!1), p("brand-15s-flagship");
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
                          Ee(!1), p("tech-unboxing-15s");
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
                          Ee(!1), p("mood-color-demo");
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
                          Ee(!1), Ae(), ze((a) => !a);
                        },
                        children: [
                          "费用账本（",
                          q,
                          "）"
                        ]
                      }
                    ),
                    xe && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          Ee(!1), xe();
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
              T && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: T
                }
              ),
              i && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "bots-hub-status",
                  "data-banner-tone": "info",
                  children: i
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
              !De && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Qa.map((a) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      pe ? pe({ content: a }) : L(a);
                    },
                    children: a
                  },
                  a
                )) })
              ] }),
              I.map((a) => {
                const w = a.turnTrace, Q = !!it[a.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${a.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${a.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: a.senderName }),
                        w && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${w.state}`,
                            "data-testid": `turn-state-pill-${a.messageId}`,
                            children: es[w.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: a.content }),
                      a.attachments && a.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: a.attachments.map((E) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        E.displayName
                      ] }, E.attachmentId)) }),
                      w?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${a.messageId}`,
                          children: [
                            "💭 ",
                            w.thinkingSummary
                          ]
                        }
                      ),
                      w && w.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${a.messageId}`,
                            "aria-expanded": Q,
                            onClick: () => c(a.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                w.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: Q ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        Q && /* @__PURE__ */ e.jsx(
                          "ul",
                          {
                            className: "ovs-tool-calls-list",
                            "data-testid": `turn-tool-calls-drawer-${a.messageId}`,
                            children: w.toolCalls.map((E) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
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
                      w?.artifactLinks && w.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${a.messageId}`,
                          children: w.artifactLinks.map((E) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            E.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            E.labelZh
                          ] }, E.artifactId))
                        }
                      ),
                      w && (w.state === "working" || w.state === "thinking" || w.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${a.messageId}`,
                          onClick: () => ce?.(a.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  a.messageId
                );
              }),
              ke && ke.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        ke.reduce((a, w) => a + w.estimatedCostUsd, 0).toFixed(2)
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: ke.map((a, w) => {
                      const Q = a.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${w + 1}`,
                          "data-channel": a.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              w + 1,
                              " 镜 ·",
                              " ",
                              a.shotSemanticClass === "title_typography" ? "标题字卡" : a.shotSemanticClass === "infographic_motion" ? "数据动效" : a.shotSemanticClass === "brand_endcard" ? "品牌落版" : a.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: Q ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: Q ? "本地动效 / AE · $0.00" : `${a.selectedModelIds.map((E) => vt(E)).join(" + ")} · $${a.estimatedCostUsd.toFixed(2)}`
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
              _.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: _.map((a) => {
                const w = a.conflictId ? G.find(
                  (E) => E.conflictId === a.conflictId
                ) ?? null : null, Q = (a.planId && S?.planId === a.planId, S);
                return /* @__PURE__ */ e.jsx(
                  Yt,
                  {
                    locale: t,
                    card: a,
                    activePlan: Q,
                    conflictSession: w,
                    autoApprovePolicy: Z,
                    conflictAuditLog: B,
                    rolledBackAuditIds: $,
                    activeCompareCandidateId: m,
                    onSelectOption: (E, we, Oe) => Je?.(E, we, Oe),
                    onFreeformReply: (E, we) => Ze?.(E, we),
                    onToggleSplitComparePatch: nt,
                    onToggleAutoApprovePolicy: He,
                    onRollbackConflictAudit: ye
                  },
                  a.decisionId
                );
              }) }),
              re && ye && /* @__PURE__ */ e.jsxs(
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
                        onClick: () => ye(re.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              De && ne && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: o.length + l.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  o.map((a) => {
                    const w = ts(a.authorBotId), Q = u === a.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${a.patchId}`,
                        style: { borderLeftColor: w.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${w.colorHex}26`,
                                  color: w.colorHex,
                                  borderColor: `${w.colorHex}66`
                                },
                                children: w.displayNameZh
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
                                onClick: () => ie(a.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${Q ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${a.patchId}`,
                                onClick: () => Se(a.patchId),
                                children: Q ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${a.patchId}`,
                                onClick: () => _e(a.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${a.patchId}`,
                                onClick: () => Te(a.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      a.patchId
                    );
                  }),
                  l.slice(0, 3).map((a) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${a.takeId}`,
                      style: {
                        borderLeftColor: mt["director-bot"].colorHex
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
                              children: mt["director-bot"].displayNameZh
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
                            onClick: () => Be(a.clipId, a.takeId),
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
            ref: pt,
            className: "ovs-composer-dock",
            "data-testid": "bot-chat-form",
            onSubmit: R,
            onDragOver: (a) => a.preventDefault(),
            onDrop: k,
            children: [
              X && /* @__PURE__ */ e.jsxs(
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
                        q
                      ] })
                    ] }),
                    je && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((a) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${N.runCostCapUsd === a.run ? "aio-btn-active" : ""}`,
                          onClick: () => je(a.run, a.proj),
                          children: a.label
                        },
                        a.label
                      )),
                      xe && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: xe,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    x.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: x.slice(-6).map((a) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        vt(a.stepId),
                        " ·",
                        " ",
                        vt(a.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (a.actualCostUsd ?? a.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, a.entryId)) })
                  ]
                }
              ),
              K && /* @__PURE__ */ e.jsxs(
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
                        value: ve,
                        onChange: (a) => qe(a.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => y(ve),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              Le && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: Xe.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${a.botId}`,
                      onClick: () => n(a),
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
              Ve && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: ut.slashCommands.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${a.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${a.command.slice(1)}`,
                      disabled: !a.available,
                      onClick: () => {
                        me(`${a.command} `), Pe(!1);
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
              Ne && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: ut.installedSkills.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${a.skillId}`,
                      onClick: () => {
                        me(a.triggerPromptZh), Me(!1);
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
                $e.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: $e.map((a) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => h(
                                (w) => w.filter(
                                  (Q) => Q.attachmentId !== a.attachmentId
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
                v.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      v.length,
                      "）：",
                      v[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: We,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${U}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: oe,
                    onChange: (a) => {
                      r(a.target.value), xt(a.target);
                    },
                    onKeyDown: ee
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
                            className: `ovs-composer-icon-btn ${K ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const a = !K;
                              Ae(), J(a);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Le ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const a = !Le;
                              Ae(), te(a);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ve ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const a = !Ve;
                              Ae(), Pe(a);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ne ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const a = !Ne;
                              Ae(), Me(a);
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
                            className: `ovs-composer-pill-btn ${b === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": b,
                            "aria-pressed": b === "generate_without_asking",
                            title: b === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: j,
                            children: b === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${X ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": X,
                            title: `点击展开费用账本（单次上限 $${N.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const a = !X;
                              Ae(), ze(a);
                            },
                            children: q
                          }
                        ),
                        at ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => ce?.(at.messageId),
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
                              onClick: () => D(!0),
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
const jt = 480, yt = 270;
function $t(t, s) {
  const i = wt(t.rate), o = wt(s);
  return i.num === o.num && i.den === o.den ? t.value : Kt(t, s, "nearest").value;
}
function ss(t, s, i) {
  const o = Number.isFinite(i) && i > 0 ? i : 24, l = Math.max(0, $t(s, o)), u = t.filter((N) => N.kind === "subtitle");
  if (u.length === 0) return [];
  const m = u.some((N) => N.solo), C = u.filter(
    (N) => !N.muted && (!m || N.solo)
  ), b = [];
  for (const N of C)
    for (const x of N.clips)
      if (x.enabled)
        for (const S of x.subtitleCues) {
          if (!S.text || S.text.trim().length === 0) continue;
          const _ = Math.max(0, $t(S.range.startTime, o)), G = Math.max(1, $t(S.range.duration, o)), Z = _ + G;
          _ <= l && l < Z && b.push(S);
        }
  return b;
}
function $s({
  locale: t,
  project: s,
  activeClip: i,
  activeGraph: o,
  luts: l,
  playhead: u,
  isPlaying: m,
  canUndo: C,
  canRedo: b,
  cursorsHidden: N,
  splitCompareOpen: x,
  splitPositionPct: S,
  comparePatch: _,
  onTogglePlay: G,
  onUndo: Z,
  onRedo: B,
  onToggleCursorsHidden: $,
  onToggleSplitCompare: A,
  onChangeSplitPosition: P
}) {
  const [F, O] = d.useState("16:9"), [M, g] = d.useState(!1), I = d.useRef(null), H = d.useRef(null), T = d.useRef(null), v = d.useRef(null), f = d.useRef(null), [W, le] = d.useState(!1), de = d.useMemo(() => St(l), [l]), Y = d.useMemo(
    () => ss(
      s.tracks,
      u,
      s.settings.fps
    ),
    [s.tracks, u, s.settings.fps]
  ), ae = d.useMemo(() => {
    if (!x || !o)
      return null;
    const p = _ ?? {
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
      const L = ua(s, {
        ...p,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: L.nodeGraphs.find((_e) => _e.id === o.id) ?? L.nodeGraphs[0] ?? o,
        luts: St(L.luts),
        label: p.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: de,
        label: p.summaryZh ?? "Bot 新方案"
      };
    }
  }, [x, o, _, s, de]);
  d.useEffect(() => {
    let p = !1;
    const L = Rt(), ie = Rt();
    return v.current = L, f.current = ie, Promise.all([
      L.initialize(H.current),
      ie.initialize(T.current)
    ]).then(() => {
      p || le(!0);
    }), () => {
      p = !0, L.dispose(), ie.dispose(), v.current = null, f.current = null;
    };
  }, []), d.useEffect(() => {
    !W || !o || !Ot(o)?.ok || (Bt({
      graph: o,
      luts: de,
      activeClip: i,
      playhead: u,
      width: jt,
      height: yt,
      renderer: v.current ?? void 0
    }), x && ae && T.current && (f.current?.attachFallbackCanvas(T.current), Ot(ae.graph)?.ok && Bt({
      graph: ae.graph,
      luts: ae.luts,
      activeClip: i,
      playhead: u,
      width: jt,
      height: yt,
      renderer: f.current ?? void 0
    })));
  }, [
    W,
    o,
    de,
    i,
    u,
    x,
    ae
  ]);
  const se = (p) => {
    const L = I.current;
    if (!L) return;
    const ie = L.getBoundingClientRect();
    if (ie.width <= 0) return;
    const _e = Math.round(
      Math.max(0, Math.min(100, (p - ie.left) / ie.width * 100))
    );
    P(_e);
  }, ue = (p) => {
    if (g(!0), typeof p.currentTarget.setPointerCapture == "function")
      try {
        p.currentTarget.setPointerCapture(p.pointerId);
      } catch {
      }
    se(p.clientX);
  }, pe = (p) => {
    M && se(p.clientX);
  }, ce = (p) => {
    if (M && (g(!1), typeof p.currentTarget.releasePointerCapture == "function"))
      try {
        p.currentTarget.releasePointerCapture(p.pointerId);
      } catch {
      }
  }, he = Math.max(0, Math.min(100, S));
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "aio-preview-stage",
      "data-testid": "zone-preview-stage",
      "data-ovs-target": "zone:preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-head", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: i?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-head-right", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${x ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": x,
                onClick: A,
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
              className: `aio-viewport-frame aio-aspect-${F.replace(":", "-")}`,
              "data-testid": "preview-viewport-frame",
              children: [
                /* @__PURE__ */ e.jsx(
                  "canvas",
                  {
                    ref: H,
                    width: jt,
                    height: yt,
                    className: "aio-preview-canvas",
                    "data-testid": "compositor-preview-canvas",
                    "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                  }
                ),
                Y.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "aio-preview-subtitle-overlay",
                    "data-testid": "preview-subtitle-overlay",
                    "aria-live": "polite",
                    children: Y.map((p) => /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "aio-preview-subtitle-line",
                        "data-testid": `preview-subtitle-cue-${p.id}`,
                        children: p.text
                      },
                      p.id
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
                          style: { clipPath: `inset(0 0 0 ${he}%)` },
                          children: /* @__PURE__ */ e.jsx(
                            "canvas",
                            {
                              ref: T,
                              width: jt,
                              height: yt,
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
                          "aria-valuenow": he,
                          tabIndex: 0,
                          style: { left: `${he}%` },
                          onPointerDown: ue,
                          onPointerMove: pe,
                          onPointerUp: ce,
                          onPointerCancel: ce,
                          onKeyDown: (p) => {
                            p.key === "ArrowLeft" ? (p.preventDefault(), P(Math.max(0, he - 5))) : p.key === "ArrowRight" && (p.preventDefault(), P(Math.min(100, he + 5)));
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
                value: he,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (p) => P(Number(p.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              he,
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
                disabled: !b,
                title: "重做 (Cmd+Shift+Z)",
                onClick: B,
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
                onClick: G,
                children: m ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Ct(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((p) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${F === p ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${p}`,
              onClick: () => O(p),
              children: p
            },
            p
          )) })
        ] })
      ]
    }
  );
}
function Ms({
  locale: t,
  open: s,
  project: i,
  activeClip: o,
  activeGraph: l,
  luts: u,
  onToggleOpen: m,
  onUpdateColorGrade: C,
  onUpdateLut3d: b,
  onUpdateAudioMix: N,
  onSnapCutsToBeats: x,
  onApplyMotionTemplate: S,
  onUpdateSubtitleCue: _
}) {
  const [G, Z] = d.useState(
    Pt[0]?.id ?? "ovs_tpl_kinetic_title"
  ), B = l?.nodes.find((f) => f.kind === "color_grade"), $ = l?.nodes.find((f) => f.kind === "lut_3d"), A = B && B.kind === "color_grade" ? B.params : ma, P = St(u), F = i.audioMixSpec, O = F && F.targetLufs <= -15 ? -16 : -14, M = F?.ducking.enabled ?? !0, g = F?.ducking.attenuationDb ?? -8, I = i.tracks.find((f) => f.kind === "subtitle"), H = I?.clips[0] ?? null, T = H?.subtitleCues[0] ?? null, v = (f) => {
    !l || !B || B.kind !== "color_grade" || C(l.id, B.id, {
      ...A,
      ...f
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
            onClick: m,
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
                    A.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: A.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (f) => v({ exposure: Number(f.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    A.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: A.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (f) => v({ contrast: Number(f.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    A.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: A.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (f) => v({ saturation: Number(f.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    A.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: A.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (f) => v({ temperature: Number(f.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    A.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: A.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (f) => {
                        const W = Number(f.target.value);
                        v({ lift: [W, W, W] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    A.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: A.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (f) => {
                        const W = Number(f.target.value);
                        v({ gamma: [W, W, W] });
                      }
                    }
                  )
                ] }),
                $ && $.kind === "lut_3d" && l && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: $.params.lutId ?? "__none__",
                        onChange: (f) => b(
                          l.id,
                          $.id,
                          f.target.value === "__none__" ? null : f.target.value,
                          $.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          P.map((f) => /* @__PURE__ */ e.jsx("option", { value: f.id, children: f.title }, f.id))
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
                        onChange: (f) => b(
                          l.id,
                          $.id,
                          $.params.lutId,
                          Number(f.target.value)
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
                      className: `btn btn-secondary btn-compact ${O === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => N(-14, M, g),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${O === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => N(-16, M, g),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: M,
                      onChange: (f) => N(
                        O,
                        f.target.checked,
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
                      value: G,
                      onChange: (f) => Z(f.target.value),
                      children: Pt.map((f) => /* @__PURE__ */ e.jsx("option", { value: f.id, children: f.name }, f.id))
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      disabled: !o,
                      onClick: () => {
                        o && S(o.id, G);
                      },
                      children: "套用"
                    }
                  )
                ] }),
                I && H && T && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      value: T.text,
                      onChange: (f) => _(I.id, H.id, {
                        ...T,
                        text: f.target.value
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
const ns = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Ts({
  open: t,
  locale: s,
  projectName: i,
  orcaHostProbe: o,
  orcaConnection: l,
  botPresence: u,
  boundProjectPath: m,
  probing: C,
  onClose: b,
  onRecheckHost: N,
  onOpenOrcaApp: x,
  onBindAndWatchProject: S,
  onCopyText: _
}) {
  const [G, Z] = d.useState(null), [B, $] = d.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const A = o?.status ?? "not_installed", P = o?.installPluginCommand ?? pa, F = m ?? l?.boundProjectPath ?? null, O = l?.liveSyncPhase ?? (F ? "watching" : "unbound"), M = async () => {
    const I = await _(P);
    Z(
      I ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${P}`
    );
  }, g = async () => {
    let I = F;
    I || (I = await S());
    const H = I ?? "/Users/creator/Projects/brand-promo.ovs.json", T = ha({
      projectFilePath: H,
      projectName: i,
      userIntentZh: B.trim() || "请四位 Bot 协同优化当前视频工程"
    }), v = await _(T);
    Z(
      v ? `已复制多 Bot 协作指令（已嵌入工程路径：${H}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": A,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: o?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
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
        A === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: P }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void M(),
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
        A === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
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
        A === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: P }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void M(),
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
        A === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: ns[O] ?? O })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (I) => {
              const H = mt[I], T = u.find((v) => v.role === I);
              return /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: H.colorHex },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: H.displayNameZh }),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: T ? T.status === "waiting_approval" ? "待采纳" : T.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, I);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: F ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: B,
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
                  S().then((I) => {
                    I && Z(`已绑定并开启 Live Sync：${I}`);
                  });
                },
                children: F ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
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
        G && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: G })
      ]
    }
  );
}
const is = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Jt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function os(t, s) {
  const i = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", o = `${s ?? ""} ${i}`.replace(/`/g, "").trim(), l = o.toUpperCase(), u = o.toLowerCase();
  if (l.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (l.includes("UNTRUSTED_REPO_PATH") || l.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (l.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (l.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (l.includes("AUTH_REQUIRED") || u.includes("not logged into any github hosts") || u.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (l.includes("REMOTE_CONFLICT") || u.includes("non-fast-forward") || u.includes("fetch first") || u.includes("updates were rejected") || u.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (l.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (l.includes("INVALID_BRANCH_NAME"))
    return u.includes("directly from") || u.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (l.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (l.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (l.includes("ETIMEDOUT") || l.includes("ECONNREFUSED") || u.includes("timed out") || u.includes("timeout") || u.includes("could not resolve host") || u.includes("failed to connect") || u.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (l.includes("GH_COMMAND_FAILED") || l.includes("GIT_COMMAND_FAILED"))
    return u.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const m = i.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !m || Jt.test(m) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : m;
}
function ft(t, s) {
  const i = s.repoSlug.trim(), o = s.commitMessage.trim(), l = s.branchName.trim();
  switch (t) {
    case "init_backup":
      return {
        ...o ? { commitMessage: o } : {},
        ...i ? { repoFullName: i } : {}
      };
    case "connect_repo":
      return {
        ...i ? { repoFullName: i } : {},
        ...o ? { commitMessage: o } : {}
      };
    case "commit_version":
      return {
        ...o ? { commitMessage: o } : {}
      };
    case "create_variant_branch":
      return {
        branchName: l || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: o || "剪辑方案评审 PR"
      };
  }
}
function Fs({
  open: t,
  locale: s,
  githubBinding: i,
  boundProjectPath: o,
  busy: l,
  statusMessage: u,
  onClose: m,
  onBindProject: C,
  onRunAction: b
}) {
  const [N, x] = d.useState(i?.repoFullName ?? ""), [S, _] = d.useState("variant/warm-cut"), [G, Z] = d.useState("保存 15s 品牌大片剪辑版本"), B = d.useRef(i?.repoFullName);
  if (d.useEffect(() => {
    const M = i?.repoFullName;
    M && M !== B.current && (B.current = M, x((g) => g.trim().length === 0 ? M : g));
  }, [i?.repoFullName]), !t) return null;
  const $ = i?.status ?? "not_connected", A = i?.pendingChangeSummary ?? [], P = {
    repoSlug: N,
    commitMessage: G,
    branchName: S
  }, F = i?.repoFullName ? `ovs-offline://github.com/${i.repoFullName}` : null, O = u ? Jt.test(u) ? os(u) : u.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": $,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: is[$] ?? $ })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: m,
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
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: i?.authGuidanceText ? i.authGuidanceText.replace(/`/g, "") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                "请在终端运行 ",
                /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }),
                " ",
                "完成官方登录。工作台绝不采集、输入或保存任何明文 Token。"
              ] }) }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) })
            ]
          }
        ),
        !o && /* @__PURE__ */ e.jsxs(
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
                    disabled: l,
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
          o && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: o,
                children: o
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: i?.repoFullName ?? "未关联" })
          ] }),
          F && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: F })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: i?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              A.length,
              " 项"
            ] })
          ] }),
          i?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: i.lastCommitSha.slice(0, 10) })
          ] }),
          i?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: i.openPrUrl })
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
                onChange: (M) => x(M.target.value)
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
                value: G,
                onChange: (M) => Z(M.target.value)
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
                value: S,
                onChange: (M) => _(M.target.value)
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
              disabled: l,
              onClick: () => b(
                "init_backup",
                ft("init_backup", P)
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
              disabled: l,
              onClick: () => b(
                "connect_repo",
                ft("connect_repo", P)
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
              disabled: l,
              onClick: () => b(
                "commit_version",
                ft("commit_version", P)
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
              disabled: l,
              onClick: () => b(
                "create_variant_branch",
                ft("create_variant_branch", P)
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
              disabled: l,
              onClick: () => b(
                "open_review_pr",
                ft("open_review_pr", P)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        O && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: O
          }
        )
      ]
    }
  );
}
function Es({
  open: t,
  locale: s,
  revision: i,
  invariantsValid: o,
  boundProjectPath: l,
  diagnostics: u,
  statusNote: m,
  onClose: C,
  onOpenProjectFile: b,
  onSaveProjectFile: N,
  onOpenModelSettings: x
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
              onClick: C,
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
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: l ?? "未保存到磁盘" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修订版本" }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "Rev ",
              i
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: o ? "正常" : "需要修复" })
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
        m && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: m })
      ]
    }
  ) : null;
}
const rs = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function As({
  project: t,
  open: s,
  initialFormat: i = "otio",
  manifests: o = t.exportManifests,
  outputDir: l = ".work/renders",
  provider: u,
  onClose: m,
  onPlanExport: C
}) {
  const [b, N] = d.useState(i), [x, S] = d.useState(!0), [_, G] = d.useState(!0), [Z, B] = d.useState(
    "relative"
  ), [$, A] = d.useState("h264_videotoolbox"), [P, F] = d.useState(!1), O = $ === "prores_ks" && P, M = d.useMemo(
    () => Fa(t, b, {
      otio: { includeTakeCandidates: x },
      fcpxml: { includeSubtitles: _, mediaPathMode: Z },
      localRender: {
        videoCodec: $,
        container: $ === "prores_ks" ? "mov" : "mp4",
        audioCodec: $ === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${$ === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: O ? "straight" : "none",
      outputDir: l,
      provider: u
    }),
    [
      t,
      b,
      x,
      _,
      Z,
      $,
      O,
      l,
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
                      o.length,
                      " queued manifest(s)"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${M.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: M.validationValid ? "Validated" : "Validation Failed"
                      }
                    ),
                    m && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: m,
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
                children: Ma.map((g) => {
                  const I = g.format === b;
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
                  b === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: x,
                        onChange: (g) => S(g.target.checked)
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
                          checked: _,
                          onChange: (g) => G(g.target.checked)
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
                          onChange: (g) => B(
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
                  b === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: $,
                          onChange: (g) => A(
                            g.target.value
                          ),
                          children: rs.map((g) => /* @__PURE__ */ e.jsx("option", { value: g.value, children: g.label }, g.value))
                        }
                      )
                    ] }),
                    $ === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: P,
                          onChange: (g) => F(g.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              M.metrics.map((g) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                g.label,
                ": ",
                g.value
              ] }, g.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                M.fileName
              ] })
            ] }),
            M.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: M.warnings.map((g, I) => /* @__PURE__ */ e.jsx("div", { children: g }, I))
              }
            ),
            M.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: M.validationIssues.map((g, I) => /* @__PURE__ */ e.jsx("div", { children: g }, I))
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
                children: M.content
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
                    M.title,
                    " (",
                    M.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: C && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !M.validationValid,
                      onClick: () => C(b),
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
const ls = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], Mt = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
};
function ds(t) {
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
function Ds({
  open: t,
  locale: s,
  modelPoolConfig: i = va,
  budgetGuard: o = Zt,
  costLedger: l = [],
  cycleSpentUsd: u,
  currentRunSpentUsd: m = 0,
  initialVaultRecords: C,
  initialEncryptionAvailable: b = !0,
  onClose: N,
  onUpdateModelPool: x,
  onUpdateBudgetGuard: S,
  onListVaultSecrets: _,
  onUpsertVaultSecret: G,
  onDeleteVaultSecret: Z,
  onVerifyVaultSecret: B
}) {
  const [$, A] = d.useState("fal"), [P, F] = d.useState(C ?? []), [O, M] = d.useState(
    b
  ), [g, I] = d.useState(""), [H, T] = d.useState(!1), [v, f] = d.useState(null), [W, le] = d.useState(!1), [de, Y] = d.useState(""), [ae, se] = d.useState(""), [ue, pe] = d.useState(
    "video"
  ), [ce, he] = d.useState("0.28"), [p, L] = d.useState(
    null
  ), [ie, _e] = d.useState(
    o.runCostCapUsd.toFixed(2)
  ), [Te, Se] = d.useState(
    o.projectCostCapUsd.toFixed(2)
  ), [Be, be] = d.useState(
    o.cycleCostCapUsd.toFixed(2)
  ), [je, Je] = d.useState(
    o.cyclePeriod
  ), [Ze, nt] = d.useState(null);
  d.useEffect(() => {
    _e(o.runCostCapUsd.toFixed(2)), Se(o.projectCostCapUsd.toFixed(2)), be(o.cycleCostCapUsd.toFixed(2)), Je(o.cyclePeriod);
  }, [
    o.runCostCapUsd,
    o.projectCostCapUsd,
    o.cycleCostCapUsd,
    o.cyclePeriod
  ]), d.useEffect(() => {
    if (!t || !_) return;
    let h = !0;
    return _().then((K) => {
      h && (M(K.encryptionAvailable), F(K.records));
    }).catch(() => {
    }), () => {
      h = !1;
    };
  }, [t, _]);
  const He = d.useMemo(
    () => ba(
      i.customFalEndpoints,
      ga
    ),
    [i.customFalEndpoints]
  ), ye = d.useMemo(
    () => Gt(l),
    [l]
  ), ke = Math.max(u ?? 0, ye), xe = d.useMemo(
    () => xa({
      budgetGuard: o,
      runSpentUsd: m,
      projectSpentUsd: ye,
      cycleSpentUsd: ke
    }),
    [o, m, ye, ke]
  );
  if (!t) return null;
  const oe = P.find((h) => h.providerId === $) ?? null, me = async () => {
    if (!_) return;
    const h = await _();
    M(h.encryptionAvailable), F(h.records);
  }, Ce = async () => {
    const h = g.trim();
    if (!h) {
      f("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!G) {
      f("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    T(!0), f(null);
    try {
      const K = await G({
        providerId: $,
        rawApiKey: h
      });
      I(""), f(K.messageZh), K.ok && K.record ? F((J) => [
        ...J.filter((ve) => ve.providerId !== K.record.providerId),
        K.record
      ]) : await me();
    } finally {
      T(!1);
    }
  }, ge = async () => {
    if (!B) {
      f("当前预览环境未连接连通性测试通道。");
      return;
    }
    T(!0), f(null);
    try {
      const h = await B($);
      f(h.messageZh), h.record ? F((K) => [
        ...K.filter((J) => J.providerId !== h.record.providerId),
        h.record
      ]) : await me();
    } finally {
      T(!1);
    }
  }, Fe = async () => {
    if (Z) {
      T(!0), f(null);
      try {
        await Z($), F(
          (h) => h.filter((K) => K.providerId !== $)
        ), I(""), f(`已清除 ${$} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        T(!1);
      }
    }
  }, Ee = (h) => {
    const J = i.enabledModelIds.includes(h) ? i.enabledModelIds.filter((ve) => ve !== h) : [...i.enabledModelIds, h];
    x({ enabledModelIds: J });
  }, fe = () => {
    L(null);
    const h = de.trim().toLowerCase();
    if (!fa(h)) {
      L(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const K = Number(ce);
    if (!Number.isFinite(K) || K < 0 || K > 100) {
      L("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const J = Na.parse({
      modelId: h,
      displayName: ae.trim() || `自定义 · ${h}`,
      modality: ue,
      isCustomEndpoint: !0,
      supportsImageToVideo: ue === "video",
      estimatedUnitCostUsd: K,
      typicalLatencySec: ue === "video" ? 30 : 6,
      strengthTags: ue === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), ve = [
      ...i.customFalEndpoints.filter(
        (Ve) => Ve.modelId !== J.modelId
      ),
      J
    ], qe = i.enabledModelIds.includes(J.modelId) ? i.enabledModelIds : [...i.enabledModelIds, J.modelId];
    x({
      customFalEndpoints: ve,
      enabledModelIds: qe
    }), Y(""), se(""), le(!1);
  }, z = (h) => {
    x(h === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : h === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, X = () => {
    const h = Number(ie), K = Number(Te), J = Number(Be), ve = ja.safeParse({
      ...o,
      runCostCapUsd: h,
      projectCostCapUsd: K,
      cycleCostCapUsd: J,
      cyclePeriod: je,
      autoFallbackToAskOnCap: !0
    });
    if (!ve.success) {
      nt({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    S(ve.data), nt({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${ve.data.runCostCapUsd.toFixed(2)} / 工程 $${ve.data.projectCostCapUsd.toFixed(2)} / ${Mt[ve.data.cyclePeriod]} $${ve.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, ze = i.defaultDispatchMode === "single" ? "single" : i.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", $e = [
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
      labelZh: `周期累计额度（${Mt[xe.cyclePeriod]}）`,
      usage: xe.cycle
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
                      className: `ovs-vault-hw-badge ${O ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: O ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: ls.map((h) => {
                  const K = P.find((J) => J.providerId === h.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": $ === h.id,
                      "data-testid": `vault-provider-tab-${h.id}`,
                      className: `ovs-provider-tab ${$ === h.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        A(h.id), I(""), f(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: h.labelZh }),
                        K && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    h.id
                  );
                }) }),
                oe ? /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-vault-stored-row",
                    "data-testid": `vault-stored-record-${oe.providerId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                        /* @__PURE__ */ e.jsx(
                          "code",
                          {
                            className: "ovs-masked-key-preview",
                            "data-testid": "vault-masked-preview",
                            children: oe.maskedPreview
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: oe.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                      ] }),
                      (() => {
                        const h = ds(
                          oe.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${h.tone}`,
                            "data-testid": "vault-verify-status",
                            children: h.text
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
                      onChange: (h) => I(h.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: H,
                      onClick: () => void Ce(),
                      children: "加密保存"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-verify-key-btn",
                      disabled: H,
                      onClick: () => void ge(),
                      children: "测试连通"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-delete-key-btn",
                      disabled: H || !oe,
                      onClick: () => void Fe(),
                      children: "清除"
                    }
                  )
                ] }),
                v && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-settings-feedback",
                    role: "status",
                    "data-testid": "vault-feedback",
                    children: v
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
                        checked: i.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (h) => x({
                          preferMotionGraphicForGraphics: h.target.checked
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
                      ].map((h) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${h.id}`,
                          className: `ovs-mode-pill ${ze === h.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => z(h.id),
                          children: h.label
                        },
                        h.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: He.map((h) => {
                  const K = i.enabledModelIds.includes(
                    h.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${K ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${h.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: K,
                            onChange: () => Ee(h.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: h.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              h.modality === "image" ? "图像" : "视频",
                              h.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: h.modelId,
                                children: h.modelId
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              h.estimatedUnitCostUsd !== null ? `约 $${h.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              h.typicalLatencySec,
                              "s"
                            ] })
                          ] })
                        ] })
                      ]
                    },
                    h.modelId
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
                        le((h) => !h), L(null);
                      },
                      children: "+ 添加自定义 fal-ai/... 模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "已勾选 ",
                    i.enabledModelIds.length,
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
                          value: de,
                          onChange: (h) => Y(h.target.value)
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
                          onChange: (h) => se(h.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: ue,
                          onChange: (h) => pe(h.target.value),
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
                          value: ce,
                          onChange: (h) => he(h.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: fe,
                          children: "确认添加"
                        }
                      ),
                      p && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: p })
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
                      children: ["daily", "weekly", "monthly"].map((h) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${h}`,
                          className: `ovs-mode-pill ${je === h ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Je(h),
                          children: Mt[h]
                        },
                        h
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
                        value: ie,
                        onChange: (h) => _e(h.target.value)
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
                        value: Te,
                        onChange: (h) => Se(h.target.value)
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
                        value: Be,
                        onChange: (h) => be(h.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: X,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Ze && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Ze.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Ze.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: $e.map(({ key: h, labelZh: K, usage: J }) => {
                  const ve = Math.min(100, Math.round(J.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${h}`,
                      "data-tone": J.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: K }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            J.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            J.capUsd.toFixed(2),
                            " · 剩余 $",
                            J.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${J.tone}`,
                            style: { width: `${ve}%` }
                          }
                        ) })
                      ]
                    },
                    h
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
function Os({
  open: t,
  locale: s,
  discoveredBots: i,
  defaultResponderBotId: o,
  probeDurationMs: l,
  refreshing: u = !1,
  statusMessage: m = null,
  statusTone: C = "info",
  handoffPromptText: b = null,
  autoExpandPrompt: N = !1,
  onClose: x,
  onRefresh: S,
  onAuthorizeBot: _,
  onSetDefaultLead: G,
  onProposeNewBot: Z,
  onCopyPrompt: B
}) {
  const [$, A] = d.useState(!1), [P, F] = d.useState(!1), [O, M] = d.useState(N), [g, I] = d.useState(N);
  N && !g ? (I(!0), M(!0)) : !N && g && I(!1);
  const [H, T] = d.useState("idle"), [v, f] = d.useState("VideoDirectorBot"), [W, le] = d.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (d.useEffect(() => {
    T("idle");
  }, [b]), !t) return null;
  const de = i.filter((p) => p.origin === "orca_real_bot"), Y = de.filter(
    (p) => p.linkState === "linked_ready" || p.linkState === "needs_mcp_setup"
  ), ae = de.filter(
    (p) => p.linkState === "capable_unbound"
  ), se = de.filter(
    (p) => p.linkState === "unrelated_hidden"
  ), ue = i.filter(
    (p) => p.origin === "builtin_local_perspective"
  ), pe = (p) => {
    p.preventDefault();
    const L = v.trim(), ie = W.trim();
    !L || !ie || (T("idle"), Z(L, ie));
  }, ce = async () => {
    if (!b || !B) return;
    let p = !1;
    try {
      p = !!await B(b);
    } catch {
      p = !1;
    }
    p ? T("copied") : (T("failed"), M(!0));
  }, he = (p) => {
    const L = p.hostLabel ?? (p.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${p.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${p.botId}`,
        children: L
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
            l !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(l),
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
                onClick: S,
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
                onClick: x,
                children: "×"
              }
            )
          ] })
        ] }),
        m && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${C}`,
            role: C === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": C,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: m }),
              b && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": O,
                    onClick: () => M((p) => !p),
                    children: O ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                O && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: b
                    }
                  ),
                  B && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: H === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": H,
                      onClick: () => {
                        ce();
                      },
                      children: H === "copied" ? "已重新复制 ✓" : H === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: Y.length })
                ] }),
                Y.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ue.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Y.map((p) => {
                  const L = p.botId === o, ie = p.linkState === "linked_ready" && !p.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${p.botId}`,
                      "data-link-state": p.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ie ? "dot-ok" : p.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
                              he(p),
                              L && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              p.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              p.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: p.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          p.linkState === "linked_ready" && !L && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${p.botId}`,
                              onClick: () => G(p.botId),
                              children: "设为默认"
                            }
                          ),
                          p.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${p.botId}`,
                              onClick: () => _(p.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${p.botId}`,
                              onClick: () => _(p.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    p.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: ae.length })
                ] }),
                ae.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ae.map((p) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${p.botId}`,
                    "data-link-state": p.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
                            he(p),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: p.signals.hasVideoStudioMcp ? "视频工具已就绪" : p.signals.installedOvsSkills.length > 0 ? `含 ${p.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: p.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${p.botId}`,
                          onClick: () => _(
                            p.botId,
                            "bind",
                            !p.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  p.botId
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
                    onClick: () => A((p) => !p),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        se.length,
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
                    children: se.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : se.map((p) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${p.botId}`,
                        "data-link-state": p.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
                                he(p),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: p.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${p.botId}`,
                              onClick: () => _(p.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      p.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: P ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: pe,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: v,
                    onChange: (p) => f(p.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: W,
                    onChange: (p) => le(p.target.value)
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
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const cs = Object.freeze([]), Vt = Object.freeze({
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
function us(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function ms(t) {
  return {
    botId: t.botId,
    displayName: t.displayName,
    agent: t.agent,
    specialtySummary: t.specialtySummary,
    hasVideoStudioMcp: t.signals.hasVideoStudioMcp,
    installedOvsSkills: [...t.signals.installedOvsSkills],
    soulCapabilityTag: t.signals.soulCapabilityTag,
    paused: t.paused,
    linkState: t.linkState,
    ...t.hostLabel !== void 0 ? { hostLabel: t.hostLabel } : {},
    ...t.isRemoteHost !== void 0 ? { isRemoteHost: t.isRemoteHost } : {},
    ...t.server !== void 0 ? { server: t.server } : {},
    ...t.chatsCount !== void 0 ? { chatsCount: t.chatsCount } : {},
    ...t.hasHomeChat !== void 0 ? { hasHomeChat: t.hasHomeChat } : {}
  };
}
function st(t, s, i) {
  if (s.length === 0) return "";
  if (i && s.includes(i))
    return i;
  const o = new Set(s), l = t.filter((u) => o.has(u.botId));
  return l.find((u) => u.hasVideoStudioMcp)?.botId ?? l[0]?.botId ?? s[0] ?? "";
}
function kt(t) {
  return t.filter((s) => !s.isRemoteHost && us(s)).map((s) => s.botId);
}
function Rs({
  open: t,
  initialTab: s = "import-group",
  locale: i,
  provisioningMode: o,
  existingGroups: l,
  discoveredBots: u = cs,
  loadingGroups: m = !1,
  busy: C = !1,
  provisioningResult: b = null,
  statusMessage: N = null,
  statusTone: x = "info",
  errorMessage: S = null,
  autoExpandPrompt: _ = !1,
  onClose: G,
  onRefreshGroups: Z,
  onImportGroup: B,
  onProvisionTemplate: $,
  onRefreshTemplateStatus: A,
  onCopyGuidedSetup: P
}) {
  const F = d.useMemo(
    () => l.filter((n) => n.groupKind !== "custom_bots"),
    [l]
  ), O = d.useMemo(() => {
    const n = /* @__PURE__ */ new Map();
    for (const c of u)
      c.origin === "orca_real_bot" && !n.has(c.botId) && n.set(c.botId, ms(c));
    for (const c of l)
      for (const j of c.members)
        n.has(j.botId) || n.set(j.botId, j);
    return Array.from(n.values());
  }, [u, l]), M = F.length > 0, g = F.find((n) => n.isVideoStudioCapable !== !1) ?? F[0] ?? null, [I, H] = d.useState(s), [T, v] = d.useState(
    () => M ? "orca-group" : "custom-bots"
  ), [f, W] = d.useState(!1), [le, de] = d.useState("all"), [Y, ae] = d.useState(
    () => g?.groupId ?? ""
  ), [se, ue] = d.useState(
    () => M && g ? g.members.map((n) => n.botId) : kt(O)
  ), [pe, ce] = d.useState(() => {
    const n = M && g ? g.members.map((j) => j.botId) : kt(O), c = M && g ? g.members : O;
    return st(c, n, "");
  }), [he, p] = d.useState(!0), [L, ie] = d.useState(!1), [_e, Te] = d.useState(""), [Se, Be] = d.useState("ai-ad-4bot-crew"), be = d.useMemo(
    () => Nt.find(
      (n) => n.templateId === Se
    ) ?? Nt[0],
    [Se]
  ), [je, Je] = d.useState(
    be.defaultGroupName
  ), [Ze, nt] = d.useState(""), [He, ye] = d.useState(
    () => be.members.map((n) => n.roleKey)
  ), [ke, xe] = d.useState(
    () => Object.fromEntries(
      be.members.map((n) => [n.roleKey, n.defaultName])
    )
  ), [oe, me] = d.useState(
    () => be.members.find((n) => n.isDefaultLead)?.roleKey ?? be.members[0].roleKey
  ), [Ce, ge] = d.useState(!1), [Fe, Ee] = d.useState(_), [fe, z] = d.useState(_);
  _ && !fe ? (z(!0), Ee(!0)) : !_ && fe && z(!1);
  const [X, ze] = d.useState(
    "idle"
  );
  d.useEffect(() => {
    t && (H(s), W(!1));
  }, [t, s]);
  const $e = d.useMemo(() => {
    const n = F.map((j) => `${j.groupId}:${j.members.map((U) => U.botId).join(",")}`).join("|"), c = O.map((j) => j.botId).join(",");
    return `${n}::${c}`;
  }, [F, O]);
  d.useEffect(() => {
    if (!f) {
      const n = F.length > 0 ? "orca-group" : "custom-bots";
      if (v(n), n === "orca-group") {
        const c = F.find((j) => j.groupId === Y) ?? F.find((j) => j.isVideoStudioCapable !== !1) ?? F[0];
        if (c) {
          ae(c.groupId);
          const j = c.members.map((U) => U.botId);
          ue(j), ce(
            (U) => st(c.members, j, U)
          );
        }
      } else {
        const c = kt(O);
        ue(c), ce(
          (j) => st(O, c, j)
        );
      }
    }
  }, [$e, f]);
  const h = (n) => {
    const c = Nt.find(
      (j) => j.templateId === n
    );
    c && (Be(c.templateId), Je(c.defaultGroupName), ye(c.members.map((j) => j.roleKey)), xe(
      Object.fromEntries(c.members.map((j) => [j.roleKey, j.defaultName]))
    ), me(
      c.members.find((j) => j.isDefaultLead)?.roleKey ?? c.members[0].roleKey
    ), ze("idle"));
  }, K = (n) => {
    ye((c) => {
      if (c.includes(n)) {
        if (c.length <= 1) return c;
        const j = c.filter((U) => U !== n);
        return oe === n && j[0] && me(j[0]), j;
      }
      return [...c, n];
    });
  };
  if (!t) return null;
  const J = F.filter(
    (n) => n.isVideoStudioCapable !== !1
  ), ve = F.filter(
    (n) => n.isVideoStudioCapable === !1
  ), qe = _e.trim().toLowerCase(), Ve = qe ? ve.map((n) => ({
    ...n,
    members: n.members.filter(
      (c) => c.displayName.toLowerCase().includes(qe) || c.specialtySummary.toLowerCase().includes(qe)
    )
  })).filter(
    (n) => n.name.toLowerCase().includes(qe) || n.members.length > 0
  ) : ve, Pe = J.length > 0 ? L ? [...J, ...Ve] : J : L ? Ve : [], Ne = Pe.find((n) => n.groupId === Y) ?? Pe[0] ?? null, Me = (n) => {
    if (W(!0), v(n), n === "custom-bots") {
      const c = kt(O);
      ue(c), ce(st(O, c, ""));
    } else if (Ne) {
      const c = Ne.members.map((j) => j.botId);
      ue(c), ce(st(Ne.members, c, ""));
    }
  }, Le = (n) => {
    ae(n.groupId);
    const c = n.members.map((j) => j.botId);
    ue(c), ce(st(n.members, c, ""));
  }, te = T === "orca-group" ? Ne?.members ?? [] : O, it = T === "custom-bots" && le === "local" ? O.filter((n) => !n.isRemoteHost) : te, ot = new Set(se), ct = te.filter(
    (n) => ot.has(n.botId)
  ), Ue = ct.length, pt = te.length, We = te.some((n) => !n.isRemoteHost), ht = te.some((n) => n.isRemoteHost === !0), bt = We && ht, Xe = (n) => {
    ue((c) => {
      const j = c.includes(n), U = j ? c.filter((Ie) => Ie !== n) : [...c, n];
      return j && pe === n ? ce(st(te, U, "")) : !j && !pe && ce(n), U;
    });
  }, rt = (n) => {
    ue((c) => c.includes(n) ? c : [...c, n]), ce(n);
  }, Re = () => {
    const n = it.map((c) => c.botId);
    ue((c) => {
      const j = Array.from(/* @__PURE__ */ new Set([...c, ...n]));
      return ce(
        (U) => st(te, j, U)
      ), j;
    });
  }, tt = () => {
    ue([]), ce("");
  }, ut = () => {
    const n = te.filter((c) => !c.isRemoteHost).map((c) => c.botId);
    ue(n), ce(
      (c) => st(te, n, c)
    );
  }, at = () => {
    if (Ue === 0) return;
    const n = ct.map((j) => j.botId), c = pe && n.includes(pe) ? pe : n[0] ?? null;
    if (T === "orca-group" && Ne) {
      B({
        groupId: Ne.groupId,
        groupName: Ne.name,
        memberBotIds: n,
        defaultResponderBotId: c,
        attachMissingMcp: he
      });
      return;
    }
    B({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: n,
      defaultResponderBotId: c,
      attachMissingMcp: he
    });
  }, Ke = () => {
    const n = {};
    for (const j of He) {
      const U = (ke[j] ?? "").trim();
      U && (n[j] = U);
    }
    const c = Ze.trim();
    ze("idle"), $({
      templateId: be.templateId,
      groupName: je.trim() || be.defaultGroupName,
      selectedRoleKeys: [...He],
      memberNameOverrides: n,
      defaultLeadRoleKey: oe,
      ...c ? { worktreeSelector: c } : {},
      attachMissingMcp: !0
    });
  }, Ae = () => {
    const n = be.members.filter((c) => He.includes(c.roleKey)).map((c) => ({
      roleKey: c.roleKey,
      requestedName: (ke[c.roleKey] ?? c.defaultName).trim(),
      isDefaultLead: c.roleKey === oe
    }));
    A({
      templateId: be.templateId,
      groupName: je.trim() || be.defaultGroupName,
      memberRequests: n,
      attachMissingMcp: !0
    });
  }, Qe = b?.botPromptText ?? b?.guidedGroupSetupPayload?.starterPromptZh ?? null, xt = async () => {
    if (!Qe || !P) return;
    let n = !1;
    try {
      n = !!await P(Qe);
    } catch {
      n = !1;
    }
    n ? ze("copied") : (ze("failed"), Ee(!0));
  }, r = b?.memberStatuses ?? [], y = r.filter(
    (n) => n.state === "ready_linked"
  ).length, k = r.length, D = F.length === 0 && O.length === 0, R = C ? "正在接入本工程…" : T === "orca-group" && Ne ? `导入「${Ne.name}」（${Ue} 位成员）` : `接入已选 ${Ue} 位 Bot`, ee = (n) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: n }),
          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: "勾选需要接入的成员，点击星标设为默认负责人" })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-select-bar", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-select-helpers", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-all-btn",
                onClick: Re,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: tt,
                children: "清空"
              }
            ),
            bt && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: ut,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Ue,
            " / ",
            pt,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: it.map((c) => {
          const j = ot.has(c.botId), U = j && c.botId === pe, Ie = c.hostLabel ?? (c.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${j ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${c.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${c.botId}`,
                      "aria-label": `选择 ${c.displayName}`,
                      checked: j,
                      onChange: () => Xe(c.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${c.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: c.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${c.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${c.botId}`,
                          children: Ie
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${c.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: c.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: c.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${U ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${c.botId}`,
                    "aria-pressed": U,
                    onClick: () => rt(c.botId),
                    children: U ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            c.botId
          );
        }) }),
        /* @__PURE__ */ e.jsxs("label", { className: "ovs-wizard-checkbox-row", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              "data-testid": "team-wizard-attach-mcp-checkbox",
              checked: he,
              onChange: (c) => p(c.target.checked)
            }
          ),
          /* @__PURE__ */ e.jsx("span", { children: "自动为成员绑定视频工作台工具" })
        ] })
      ]
    }
  );
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": i === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": o,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: i === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接导入真实 Orca 协作群，或按 Bot 自由勾选专属成员" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-drawer-head-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-team-wizard-btn",
              "aria-label": "关闭",
              onClick: G,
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
              "aria-selected": I === "import-group",
              className: `ovs-wizard-tab-btn ${I === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => H("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": I === "create-template",
              className: `ovs-wizard-tab-btn ${I === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => H("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        N && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${x}`,
            role: x === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": x,
            children: N
          }
        ),
        S && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: S
          }
        ),
        I === "import-group" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-team-wizard-body",
            "data-testid": "team-wizard-import-panel",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar", children: [
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-import-mode-switch",
                    role: "group",
                    "aria-label": "团队选择方式",
                    "data-testid": "team-wizard-import-mode-switch",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${T === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": T === "orca-group",
                          onClick: () => Me("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${T === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": T === "custom-bots",
                          onClick: () => Me("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  T === "orca-group" && ve.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    L && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: _e,
                        onChange: (n) => Te(n.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": L,
                        onClick: () => ie((n) => !n),
                        children: L ? "收起其他项目群组" : `展开其他项目群组 (${ve.length})`
                      }
                    )
                  ] }),
                  T === "custom-bots" && /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-import-mode-switch",
                      role: "group",
                      "aria-label": "主机筛选",
                      "data-testid": "team-wizard-host-filter",
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${le === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": le === "local",
                            onClick: () => de("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${le === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": le === "all",
                            onClick: () => de("all"),
                            children: "全部"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "team-wizard-refresh-groups-btn",
                      disabled: m,
                      onClick: Z,
                      children: m ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              D ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-import-empty",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现可导入的视频协作团队" }),
                    /* @__PURE__ */ e.jsx("p", { className: "ovs-bots-empty-note", children: "你可以刷新发现本机与已配对主机上的 Orca 群组或 Bot，或切换到「从模板创建团队」快速组建专属编队。" }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-template-btn",
                        onClick: () => H("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : T === "orca-group" ? Pe.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      O.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => Me("custom-bots"),
                        children: "切换到「按 Bot 自选」→"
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
                    children: Pe.map((n) => {
                      const c = Ne?.groupId === n.groupId, j = n.hostLabel ?? (n.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${c ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${n.groupId}`,
                          "aria-pressed": c,
                          onClick: () => Le(n),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: n.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${n.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${n.groupId}`,
                                    children: j
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  n.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: n.members.map((U) => U.displayName).join(" · ") })
                          ]
                        },
                        n.groupId
                      );
                    })
                  }
                ),
                Ne && ee(`成员勾选：${Ne.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: C || !Ne || Ue === 0,
                    onClick: at,
                    children: R
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                ee("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: C || Ue === 0,
                    onClick: at,
                    children: R
                  }
                ) })
              ] })
            ]
          }
        ),
        I === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: Nt.map((n) => {
                    const c = n.templateId === be.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${c ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${n.templateId}`,
                        "aria-pressed": c,
                        onClick: () => h(n.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: n.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              n.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: n.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: n.members.map((j) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: j.isDefaultLead ? `★ ${j.defaultName}` : j.defaultName }, j.roleKey)) })
                        ]
                      },
                      n.templateId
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
                  "aria-expanded": Ce,
                  onClick: () => ge((n) => !n),
                  children: Ce ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              Ce && /* @__PURE__ */ e.jsxs(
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
                            value: je,
                            onChange: (n) => Je(n.target.value),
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
                            value: Ze,
                            onChange: (n) => nt(n.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: be.members.map((n) => {
                      const c = He.includes(n.roleKey), j = n.roleKey === oe;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${c ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${n.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${n.roleKey}`,
                                checked: c,
                                onChange: () => K(n.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${n.roleKey}`,
                                    disabled: !c,
                                    value: ke[n.roleKey] ?? n.defaultName,
                                    onChange: (U) => xe((Ie) => ({
                                      ...Ie,
                                      [n.roleKey]: U.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !c,
                                    className: `ovs-crown-btn ${j ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${n.roleKey}`,
                                    onClick: () => me(n.roleKey),
                                    children: j ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: n.purposeOneLine })
                            ] })
                          ] })
                        },
                        n.roleKey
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
                    disabled: C || He.length === 0,
                    onClick: Ke,
                    children: C ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: C,
                    onClick: Ae,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              r.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            y,
                            " / ",
                            k
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: r.map((n) => {
                      const c = Vt[n.state] ?? Vt.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${n.roleKey}`,
                          "data-approval-state": n.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: n.isDefaultLead ? `★ ${n.displayName}` : n.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${c.cls}`, children: c.label })
                          ]
                        },
                        n.roleKey
                      );
                    }) })
                  ]
                }
              ),
              Qe && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": Fe,
                    onClick: () => Ee((n) => !n),
                    children: Fe ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Fe && /* @__PURE__ */ e.jsxs(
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
                          children: Qe
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: X === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": X,
                          onClick: () => {
                            xt();
                          },
                          children: X === "copied" ? "已重新复制 ✓" : X === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function ps(t) {
  return mt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Bs({
  open: t,
  locale: s,
  pendingPatches: i,
  pendingNeedsMeCards: o,
  activeExecutionPlan: l,
  conflictSessions: u,
  autoApprovePolicy: m,
  conflictAuditLog: C,
  rolledBackAuditIds: b,
  activeComparePatchId: N,
  activeCompareCandidateId: x,
  onClose: S,
  onAcceptPatch: _,
  onRejectPatch: G,
  onToggleComparePatch: Z,
  onSelectNeedsMeOption: B,
  onFreeformNeedsMeReply: $,
  onToggleSplitCompareCandidate: A,
  onToggleAutoApprovePolicy: P,
  onRollbackConflictAudit: F
}) {
  if (!t) return null;
  const O = new Set(b), M = [...C].reverse().find((g) => !O.has(g.auditId));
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
              onClick: S,
              children: "×"
            }
          )
        ] }),
        o.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: o.map((g) => {
              const I = g.conflictId ? u.find((H) => H.conflictId === g.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Yt,
                {
                  locale: s,
                  card: g,
                  activePlan: l,
                  conflictSession: I,
                  autoApprovePolicy: m,
                  conflictAuditLog: C,
                  rolledBackAuditIds: b,
                  activeCompareCandidateId: x,
                  onSelectOption: B,
                  onFreeformReply: $,
                  onToggleSplitComparePatch: A,
                  onToggleAutoApprovePolicy: P,
                  onRollbackConflictAudit: F
                },
                g.decisionId
              );
            })
          }
        ),
        M && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                M.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => F(M.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        i.length === 0 && o.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: i.map((g) => {
          const I = ps(g.authorBotId), H = N === g.patchId;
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
                      onClick: () => _(g.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${H ? "aio-btn-active" : ""}`,
                      onClick: () => Z(g.patchId),
                      children: H ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => G(g.patchId),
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
  ws as A,
  $a as B,
  ks as D,
  As as E,
  Fs as G,
  ys as I,
  Ss as M,
  Ts as O,
  Bs as P,
  Es as S,
  Rs as T,
  Pt as W,
  Ns as a,
  Fa as b,
  zt as c,
  Aa as d,
  js as e,
  fs as f,
  _s as g,
  $s as h,
  Xt as i,
  Ms as j,
  Is as k,
  Ds as l,
  Os as m,
  os as n,
  gs as p,
  Bt as r,
  Cs as s
};
