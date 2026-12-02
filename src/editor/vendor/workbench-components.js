/* Bundled offline from IcestoneTech/video-studio-core@45521d541461d5b34e5fecf29535517a748455d9 (@ovs/workbench-ui) */
import { J as Ct, n as Jt, q as Qt, K as xt, f as Ae, x as Lt, u as vt, M as ea, N as ta, Q as aa, U as sa, e as Tt, X as Qe, Y as it, Z as $t, _ as Ft, $ as na, a0 as zt, a1 as ia, a2 as ra, a3 as Ut, a4 as oa, a5 as la, a6 as da, a7 as ca, a8 as ua, a9 as ma, aa as pa, ab as ha, ac as ba, ad as xa, ae as va } from "./core-schema.js";
import { r as u, j as e } from "./react-vendor.js";
import { c as ga, e as fa, N as Na, g as ja, r as ya, W as ka, p as Ca } from "./ovs-engines.js";
const wa = ga();
function gt(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...t, ...wa])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function Mt(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: fa(t) };
  } catch (a) {
    return a instanceof Na ? {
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
function Et() {
  return new ka();
}
function cs(t) {
  return Ca(t);
}
function At(t) {
  const a = t.width ?? 320, s = t.height ?? 180, n = ja(a, s, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = gt(t.luts);
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: n,
    luts: o
  }) : ya(
    {
      graph: t.graph,
      sourceFrame: n,
      luts: o
    },
    t.capability
  );
}
const Sa = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Vt = null;
function Ht(t, a = {}) {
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
function _a(t, a, s) {
  const n = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (k) => k.kind !== "take-candidates"
  ), c = t.tracks.length - o.length, d = o.reduce(
    (k, _) => k + _.clips.length,
    0
  ), y = t.tracks.reduce((k, _) => k + _.clips.length, 0);
  if (a === "otio") {
    const k = Dt(t, "otio", s);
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
  if (a === "fcpxml") {
    const k = Dt(t, "fcpxml", s);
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
          manifest: k,
          nonLeakagePolicy: {
            committedTracks: o.length,
            committedClips: d,
            excludedTakeCandidateTracks: c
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
          value: String(c)
        }
      ]
    };
  }
  const h = Ht(t, s.localRender), v = s.alphaMode ?? "none", b = s.outputDir ?? ".work/renders";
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
        outputDir: b,
        alphaMode: v,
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
      { label: "Alpha", value: v }
    ]
  };
}
function Ia(t, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : Vt;
  if (!n)
    return _a(t, a, s);
  const o = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const h = n.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), v = n.validateOtioDocument(h.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: h.json,
      validationValid: v.valid,
      validationIssues: v.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: h.warnings,
      metrics: [
        { label: "Tracks", value: String(v.summary.trackCount) },
        { label: "Clips", value: String(v.summary.clipCount) },
        { label: "Gaps", value: String(v.summary.gapCount) },
        { label: "Markers", value: String(v.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const h = n.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), v = n.validateFcpxmlDocument(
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
      validationValid: v.valid,
      validationIssues: v.issues.map((b) => `${b.path}: ${b.message}`),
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
  const c = n.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), d = n.planFfmpegRender(t, c, {
    outputDir: s.outputDir ?? ".work/renders",
    alphaMode: s.alphaMode
  }), y = [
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
    fileName: c.outputFileName,
    mimeType: "text/plain",
    content: y.join(`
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
function Dt(t, a, s = {}) {
  const n = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, o = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return Ct.parse({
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
    return Ct.parse({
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
  const c = s.provider !== void 0 ? s.provider : Vt, d = c ? c.createDefaultLocalRenderSpec(t, s.localRender) : Ht(t, s.localRender);
  return Ct.parse({
    id: n,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: d,
    createdAt: o
  });
}
function Ta(t, a) {
  const s = vt(t), n = vt(a);
  return s.num === n.num && s.den === n.den;
}
function _t(t, a) {
  return Ta(t.rate, a) ? { value: t.value, rate: a } : Lt(t, a, "nearest");
}
function us(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((n) => n.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Ze(t, a) {
  return _t(t.sourceRange.duration, a).value;
}
function $a(t, a = 15) {
  const s = t.settings.fps, n = Math.max(1, Math.round(s));
  let o = n * a;
  for (const c of t.tracks)
    for (const d of c.clips) {
      const y = d.timelineStart.value + Ze(d, s);
      y > o && (o = y);
    }
  return Math.max(n, o);
}
function Fa(t) {
  const a = t.settings.fps, s = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const o of n.markers)
        if (o.kind === "beat" && o.beat) {
          const c = _t(o.time, a);
          c.value >= 0 && s.push({
            id: o.beat.id,
            frame: c.value,
            time: c,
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
        const c = _t(o.sourceRange.duration, a);
        for (const d of o.beatMarkers) {
          if (d.time.value < 0 || Jt(d.time, c) > 0) continue;
          const y = Qt(o.timelineStart, d.time, a);
          y.value >= 0 && s.push({
            id: d.id,
            frame: y.value,
            time: y,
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
function Ma(t, a, s) {
  const n = Math.max(1, Math.round(a)), o = s >= 2 ? 1 : s >= 1 ? 2 : 3, c = n * o, d = Math.max(1, Math.round(c / 4)), y = [];
  for (let h = 0; h <= t; h += d) {
    const v = h % c === 0;
    y.push({
      frame: h,
      pct: Math.min(100, h / Math.max(1, t) * 100),
      label: v ? xt(Ae(h, a)) : "",
      isMajor: v
    });
  }
  return y;
}
function Ea(t, a = 48) {
  let s = 2166136261;
  for (let c = 0; c < t.length; c++)
    s ^= t.charCodeAt(c), s = Math.imul(s, 16777619);
  const n = [], o = Math.max(8, a);
  for (let c = 0; c < o; c++) {
    s = Math.imul(s ^ c + 1, 1664525) + 1013904223;
    const d = (s >>> 0) % 1e3 / 1e3, y = 0.5 + 0.5 * Math.sin(c / o * Math.PI * 6), h = 0.2 + (0.45 * d + 0.3 * y);
    n.push(Number(Math.min(0.95, Math.max(0.18, h)).toFixed(3)));
  }
  return n;
}
function ms(t) {
  return ea(t);
}
function ps(t, a) {
  return ta(t, a);
}
const Ot = Object.freeze([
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
]), hs = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), bs = Object.freeze([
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
function xs(t, a = 120, s = 48e3) {
  const n = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, a)), c = Math.round(n * s), d = new Float32Array(c), y = Math.round(60 / o * s), h = Math.round(0.025 * s);
  for (let v = 0; v < c; v += y) {
    const b = Math.min(c, v + h);
    for (let k = v; k < b; k += 1) {
      const _ = 1 - (k - v) / h, L = (k - v) / s;
      d[k] = 0.85 * _ * Math.sin(2 * Math.PI * 120 * L);
    }
  }
  return d;
}
function Aa(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Da(t, a, s, n, o, c) {
  if (c > 0)
    return `Orca Bots · Needs Me ${c}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const d = s?.liveSyncPhase;
  return d === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : d === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : d === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Oa(t, a) {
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
function vs({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: o = null,
  splitCompareOpen: c = !1,
  pluginProposalsOpen: d = !1,
  orcaConnection: y,
  orcaHostProbe: h,
  activeBotCount: v,
  pendingProposalCount: b,
  pendingNeedsMeCount: k = 0,
  githubBinding: _,
  orcaPopoverOpen: L,
  githubPopoverOpen: U,
  systemPopoverOpen: D,
  onRenameProject: C,
  onToggleOrcaPopover: T,
  onToggleGitHubPopover: M,
  onToggleSplitCompare: B,
  onTogglePluginProposals: V,
  onOpenExportModal: S,
  onToggleLocale: x,
  onToggleSystemPopover: w
}) {
  const [H, R] = u.useState(!1), [l, p] = u.useState(t), Z = () => {
    R(!1);
    const ae = l.trim();
    ae && ae !== t ? C(ae) : p(t);
  }, le = Aa(h, y), ie = Da(
    a,
    h,
    y,
    v,
    b,
    k
  ), Y = Oa(a, _), te = b + k;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          H ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: l,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (ae) => p(ae.target.value),
              onBlur: Z,
              onKeyDown: (ae) => {
                ae.key === "Enter" && Z(), ae.key === "Escape" && (p(t), R(!1));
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
                p(t), R(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${le}`, "aria-hidden": "true" }),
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
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${te})` : `Proposals / Needs Me (${te})` })
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${c ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "split-compare",
              "data-testid": "topbar-plugin-split-compare-btn",
              "aria-pressed": c,
              onClick: B,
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
              onClick: S,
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
              onClick: w,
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
              className: `aio-pill-btn ${L ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": L,
              "aria-haspopup": "dialog",
              onClick: T,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${le}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: ie })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${U ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": U,
              "aria-haspopup": "dialog",
              onClick: M,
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
              onClick: S,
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
              onClick: x,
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
              onClick: w,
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
const Ra = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Pa(t, a, s) {
  const n = s?.x ?? 0.5, o = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + n * 80),
      y: Math.round(555 + o * 24)
    };
  const c = Ra[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(c.x + (n - 0.5) * 90),
    y: Math.round(c.y + (o - 0.5) * 40)
  };
}
function Ba(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const n = a.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (o) {
      const c = t.getBoundingClientRect(), d = o.getBoundingClientRect();
      if (d.width > 0 && d.height > 0) {
        const y = a.relativeOffset?.x ?? 0.5, h = a.relativeOffset?.y ?? 0.5, v = d.left - c.left + d.width * y, b = d.top - c.top + d.height * h, k = Math.max(24, c.width - 320), _ = Math.max(24, c.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(k, v))),
          y: Math.round(Math.max(12, Math.min(_, b)))
        };
      }
    }
  }
  return Pa(a.targetAnchor, s, a.relativeOffset);
}
function Zt(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= n;
}
function gs({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: n
}) {
  const [o, c] = u.useState(
    () => n ?? Date.now()
  ), [d, y] = u.useState(0), h = n ?? o;
  u.useEffect(() => {
    if (n !== void 0 || t.length === 0) return;
    c(Date.now());
    const b = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(b);
  }, [n, t]), u.useEffect(() => {
    if (typeof window > "u") return;
    const b = () => y((_) => _ + 1);
    window.addEventListener("resize", b);
    const k = typeof requestAnimationFrame == "function" ? requestAnimationFrame(b) : null;
    return () => {
      window.removeEventListener("resize", b), k !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(k);
    };
  }, [t, s]);
  const v = u.useMemo(
    () => t.filter((b) => Zt(b, h)).map((b, k) => ({
      bot: b,
      point: Ba(a?.current, b, k)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, h, a, d]
  );
  return s || v.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: v.map(({ bot: b, point: k }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${b.status}`,
          "data-testid": `bot-cursor-${b.botId}`,
          "data-bot-role": b.role,
          "data-target-anchor": b.targetAnchor,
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
                    fill: b.colorHex,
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
                  background: b.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: b.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: b.actionBubbleZh })
                ]
              }
            )
          ]
        },
        b.botId
      ))
    }
  );
}
const La = 8;
function Rt(t) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, o = (h) => {
    a && t.onMove(h);
  }, c = () => {
    t.windowTarget.removeEventListener("pointermove", o), t.windowTarget.removeEventListener("pointerup", y), t.windowTarget.removeEventListener("pointercancel", d), t.windowTarget.removeEventListener("blur", d), t.windowTarget.removeEventListener("lostpointercapture", d), t.captureTarget?.removeEventListener("lostpointercapture", d);
  }, d = () => {
    if (a) {
      a = !1, c();
      try {
        t.onAbort();
      } finally {
        n();
      }
    }
  }, y = () => {
    if (a) {
      a = !1, c();
      try {
        t.onCommit();
      } catch (h) {
        t.onCommitError?.(h);
      } finally {
        n();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", o), t.windowTarget.addEventListener("pointerup", y), t.windowTarget.addEventListener("pointercancel", d), t.windowTarget.addEventListener("blur", d), t.windowTarget.addEventListener("lostpointercapture", d), t.captureTarget?.addEventListener("lostpointercapture", d), {
    isActive: () => a,
    dispose: () => {
      d();
    }
  };
}
function za() {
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
function Ua(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Va(t, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, n = /* @__PURE__ */ new Map();
  for (const o of t) {
    s[o.kind] += 1;
    const c = s[o.kind];
    if (o.kind === "video") {
      const d = `V${c}`;
      n.set(o.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: a === "zh-CN" ? c === 1 ? "V1 主画面" : `${d} 叠加画面` : `${d} Video`
      });
    } else if (o.kind === "take-candidates") {
      const d = `T${c}`;
      n.set(o.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: a === "zh-CN" ? `${d} 候选镜头` : `${d} Takes`
      });
    } else if (o.kind === "audio") {
      const d = `A${c}`;
      n.set(o.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: a === "zh-CN" ? c === 1 ? "A1 音乐节拍" : `${d} 辅助音频` : `${d} Audio`
      });
    } else {
      const d = `S${c}`;
      n.set(o.id, {
        anchor: `track:${d}`,
        code: d,
        shortLabel: a === "zh-CN" ? `${d} 字幕轨` : `${d} Captions`
      });
    }
  }
  return n;
}
function Ha(t) {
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
function Za(t, a) {
  const s = Math.max(1, Ze(t, a)), o = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const d = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, d);
  }
  const c = t.metadata?.mediaDurationFrames;
  return typeof c == "number" && Number.isFinite(c) && c > 0 ? Math.max(o, Math.round(c)) : o;
}
function Ga(t, a) {
  const s = t >= 0 ? "+" : "", n = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${n}s`;
}
function Pt(t) {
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
function fs({
  locale: t,
  project: a,
  tracks: s,
  playhead: n,
  selectedClipId: o,
  botPresence: c,
  botActions: d,
  canUndo: y = !1,
  canRedo: h = !1,
  lastTimelineError: v = null,
  nowMs: b,
  onSelectClip: k,
  onScrubPlayhead: _,
  onSplitAtPlayhead: L,
  onSplitClipAtFrame: U,
  onMoveClip: D,
  onTrimClip: C,
  onRippleDeleteClip: T,
  onCloseTrackGaps: M,
  onSnapCutsToBeats: B,
  onToggleTrackSolo: V,
  onToggleTrackMute: S,
  onToggleTrackLock: x,
  onAddVideoTrack: w,
  onAddAudioTrack: H,
  onInsertMediaClip: R,
  onUpsertSubtitleCue: l,
  onUndo: p,
  onRedo: Z,
  onBeginTimelineTransaction: le,
  onEndTimelineTransaction: ie
}) {
  const [Y, te] = u.useState("select"), [ae, Ce] = u.useState(!0), [we, Ie] = u.useState(1), [xe, $] = u.useState(!1), [X, se] = u.useState(null), [ge, fe] = u.useState(
    null
  ), [ve, Te] = u.useState(null), [$e, Ne] = u.useState(null), [Ge, De] = u.useState(null), [Pe, Ke] = u.useState(
    () => b ?? Date.now()
  ), je = u.useRef(null), ye = u.useRef(null), re = u.useRef(null), oe = u.useRef(null);
  oe.current = ve;
  const me = u.useRef(null);
  me.current = $e;
  const pe = u.useRef(
    za()
  ), ce = u.useRef(null), qe = u.useRef(null), Be = b ?? Pe;
  u.useEffect(() => {
    if (b !== void 0 || c.length === 0) return;
    Ke(Date.now());
    const r = setInterval(() => {
      Ke(Date.now());
    }, 1e3);
    return () => clearInterval(r);
  }, [b, c]), u.useEffect(() => () => {
    ce.current?.dispose(), ce.current = null, ye.current && clearTimeout(ye.current), re.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(re.current);
  }, []);
  const he = u.useCallback((r) => {
    De(r), ye.current && clearTimeout(ye.current), ye.current = setTimeout(() => {
      De(null);
    }, 3200);
  }, []);
  u.useEffect(() => {
    if (!v) {
      qe.current = null;
      return;
    }
    v !== qe.current && (qe.current = v, he(v));
  }, [v, he]);
  const O = a.settings.fps, ee = $a(a, 15), Le = u.useMemo(
    () => s.reduce((r, g) => r + g.clips.length, 0),
    [s]
  ) === 0, m = u.useMemo(
    () => Va(s, t),
    [s, t]
  ), G = u.useMemo(() => Fa(a), [a]), z = u.useMemo(
    () => G.filter((r) => r.isDownbeat).map((r) => r.frame),
    [G]
  ), de = u.useMemo(
    () => aa(a),
    [a]
  ), rt = u.useMemo(
    () => Ma(ee, O, we),
    [ee, O, we]
  ), et = Math.min(
    100,
    Math.max(0, n.value / Math.max(1, ee) * 100)
  ), ot = u.useCallback(
    (r) => {
      const g = r && r > 0 ? r : je.current?.getBoundingClientRect().width || 960, f = Math.max(1, ee / Math.max(1, O));
      return Math.max(10, g / f);
    },
    [ee, O]
  ), Ve = u.useCallback(
    (r) => {
      const g = [];
      for (const f of s)
        for (const F of f.clips) {
          if (r && F.id === r) continue;
          const A = F.timelineStart.value, Q = A + Ze(F, O);
          g.push(A, Q);
        }
      return g;
    },
    [s, O]
  ), Oe = u.useCallback(
    (r, g) => sa({
      rawFrame: r,
      snappingEnabled: ae,
      snapTolerancePx: La,
      zoomPxPerSec: ot(g?.laneWidthPx),
      fps: O,
      playheadFrame: g?.excludePlayhead ? -1 : n.value,
      clipEdgeFrames: Ve(g?.excludeClipId),
      downbeatFrames: z
    }),
    [
      ae,
      ot,
      O,
      n.value,
      Ve,
      z
    ]
  ), ke = u.useCallback(
    (r) => r ? s.find((g) => g.clips.some((f) => f.id === r)) ?? null : null,
    [s]
  ), be = u.useCallback(
    (r) => {
      if (!r || !r.locked) return !1;
      const f = m.get(r.id)?.shortLabel ?? r.name;
      return he(
        t === "zh-CN" ? `「${f}」轨道已锁定，请先解锁后再编辑` : `Track "${f}" is locked. Unlock it before editing.`
      ), !0;
    },
    [m, he, t]
  ), We = u.useCallback(() => {
    if (!o) return;
    const r = ke(o);
    be(r) || L(o);
  }, [o, ke, be, L]), tt = u.useCallback(() => {
    if (!o || !T) return;
    const r = ke(o);
    be(r) || (T(o), he(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    T,
    ke,
    be,
    he,
    t
  ]), ft = u.useCallback(() => {
    const r = ke(o), g = r && r.kind === "video" ? r : s.find((f) => f.kind === "video") ?? s[0];
    g && (be(g) || M(g.id));
  }, [o, ke, s, be, M]);
  u.useEffect(() => {
    if (typeof window > "u") return;
    const r = (g) => {
      if (Ua(g.target)) return;
      const f = g.key.toLowerCase();
      if ((g.metaKey || g.ctrlKey) && f === "b") {
        g.preventDefault(), We();
        return;
      }
      if (!(g.metaKey || g.ctrlKey || g.altKey)) {
        if (g.shiftKey && f === "z") {
          g.preventDefault(), Ie(1);
          return;
        }
        if (f === "a" || f === "v") {
          g.preventDefault(), te("select"), se(null);
          return;
        }
        if (f === "b") {
          g.preventDefault(), te("blade");
          return;
        }
        if (f === "n") {
          g.preventDefault(), Ce((F) => !F);
          return;
        }
        (g.key === "Delete" || g.key === "Backspace") && o && T && (g.preventDefault(), tt());
      }
    };
    return window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r);
  }, [
    We,
    tt,
    o,
    T
  ]);
  const lt = u.useCallback(
    (r, g) => {
      const f = Math.max(1, g.width), F = Math.min(1, Math.max(0, (r - g.left) / f)), A = Math.round(F * ee), Q = Oe(A, {
        excludePlayhead: !0,
        laneWidthPx: f
      });
      fe(Q.guideFrame), _(Ae(Q.frame, O));
    },
    [ee, Oe, _, O]
  ), Nt = (r) => {
    if (r.button !== 0) return;
    const g = je.current;
    if (!g) return;
    r.preventDefault(), ce.current?.dispose(), ce.current = null;
    let f = null;
    const F = () => {
      re.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(re.current), re.current = null), f = null;
    }, A = () => {
      re.current = null, !(f === null || !je.current) && (lt(f, je.current.getBoundingClientRect()), f = null);
    }, Q = Rt({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: le,
      onEndTransaction: () => {
        ce.current = null, ie?.();
      },
      onMove: (N) => {
        f = N.clientX, typeof requestAnimationFrame == "function" ? re.current === null && (re.current = requestAnimationFrame(A)) : A();
      },
      onCommit: () => {
        const N = f;
        F(), N !== null && je.current && lt(N, je.current.getBoundingClientRect()), fe(null);
      },
      onAbort: () => {
        F(), fe(null);
      },
      onCommitError: (N) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", N);
      }
    });
    ce.current = Q;
    try {
      const N = g.getBoundingClientRect();
      lt(r.clientX, N);
    } catch (N) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", N), Q.dispose();
    }
  }, at = (r, g, f, F) => {
    if (r.button !== 0 || Y === "blade" && g === "move" || (r.stopPropagation(), be(f))) return;
    ce.current?.dispose(), ce.current = null;
    const Q = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), N = Math.max(1, Q?.width ?? 960), q = F.timelineStart.value, ue = Math.max(1, Ze(F, O)), Me = q + ue, Xe = Math.max(0, F.sourceRange.startTime.value), dt = Za(F, O);
    let Ue = 0, P;
    if (f.kind === "video" || f.kind === "subtitle")
      for (const K of f.clips) {
        if (K.id === F.id) continue;
        const I = K.timelineStart.value, Ye = I + Ze(K, O);
        Ye <= q && Ye > Ue && (Ue = Ye), I >= Me && (P === void 0 || I < P) && (P = I);
      }
    k(F.id);
    const ne = {
      kind: g,
      clipId: F.id,
      sourceTrackId: f.id,
      sourceTrackKind: f.kind,
      startClientX: r.clientX,
      origStartFrame: q,
      origDurationFrames: ue,
      origSourceInFrame: Xe,
      mediaDurationFrames: dt,
      minNeighborStartFrame: Ue,
      maxNeighborEndFrame: P,
      laneWidthPx: N,
      currentStartFrame: q,
      currentDurationFrames: ue,
      targetTrackId: f.id,
      targetTrackKind: f.kind,
      deltaFrames: 0
    };
    Te(ne), oe.current = ne;
    const J = (K) => {
      const I = oe.current;
      if (!I) return;
      const Ye = K.clientX - I.startClientX, yt = Math.round(Ye / I.laneWidthPx * ee);
      if (I.kind === "move") {
        const Je = Math.max(0, I.origStartFrame + yt), He = Oe(Je, {
          excludeClipId: I.clipId,
          laneWidthPx: I.laneWidthPx
        });
        fe(He.guideFrame);
        let Ee = I.targetTrackId, Re = I.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Wt = document.elementsFromPoint(
            K.clientX,
            K.clientY
          );
          for (const Xt of Wt) {
            const It = Xt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (It) {
              const kt = s.find((Yt) => Yt.id === It);
              kt && (Ee = kt.id, Re = kt.kind);
              break;
            }
          }
        }
        const ct = {
          ...I,
          currentStartFrame: He.frame,
          targetTrackId: Ee,
          targetTrackKind: Re,
          deltaFrames: He.frame - I.origStartFrame
        };
        oe.current = ct, Te(ct);
      } else if (I.kind === "trim-in") {
        const Je = I.origStartFrame + yt, He = Oe(Je, {
          excludeClipId: I.clipId,
          laneWidthPx: I.laneWidthPx
        }), Ee = Ft({
          edge: "in",
          currentStartFrame: I.origStartFrame,
          currentEndFrame: I.origStartFrame + I.origDurationFrames,
          currentSourceInFrame: I.origSourceInFrame,
          currentSourceOutFrame: I.origSourceInFrame + I.origDurationFrames,
          mediaDurationFrames: I.mediaDurationFrames,
          requestedFrame: He.frame,
          fps: O,
          minStartFrame: I.minNeighborStartFrame
        });
        fe(He.snapped ? Ee.clampedFrame : null);
        const Re = {
          ...I,
          currentStartFrame: Ee.nextStartFrame,
          currentDurationFrames: Ee.nextEndFrame - Ee.nextStartFrame,
          deltaFrames: Ee.nextStartFrame - I.origStartFrame
        };
        oe.current = Re, Te(Re);
      } else {
        const Je = I.origStartFrame + I.origDurationFrames, He = Je + yt, Ee = Oe(He, {
          excludeClipId: I.clipId,
          laneWidthPx: I.laneWidthPx
        }), Re = Ft({
          edge: "out",
          currentStartFrame: I.origStartFrame,
          currentEndFrame: Je,
          currentSourceInFrame: I.origSourceInFrame,
          currentSourceOutFrame: I.origSourceInFrame + I.origDurationFrames,
          mediaDurationFrames: I.mediaDurationFrames,
          requestedFrame: Ee.frame,
          fps: O,
          maxEndFrame: I.maxNeighborEndFrame
        });
        fe(Ee.snapped ? Re.clampedFrame : null);
        const ct = {
          ...I,
          currentDurationFrames: Re.nextEndFrame - Re.nextStartFrame,
          deltaFrames: Re.nextEndFrame - Je
        };
        oe.current = ct, Te(ct);
      }
    }, _e = Rt({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: le,
      onEndTransaction: () => {
        ce.current = null, ie?.();
      },
      onMove: J,
      onAbort: () => {
        oe.current = null, Te(null), fe(null);
      },
      onCommit: () => {
        const K = oe.current;
        if (oe.current = null, Te(null), fe(null), !!K)
          if (K.kind === "move") {
            const I = s.find(
              (Ye) => Ye.id === K.targetTrackId
            );
            I && I.kind !== K.sourceTrackKind ? he(
              t === "zh-CN" ? `「${Pt(K.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${K.sourceTrackKind} clip onto ${I.kind} track`
            ) : I && I.locked ? be(I) : D && (K.currentStartFrame !== K.origStartFrame || K.targetTrackId !== K.sourceTrackId) && D(
              K.clipId,
              K.targetTrackId,
              Ae(K.currentStartFrame, O)
            );
          } else K.kind === "trim-in" && C ? K.deltaFrames !== 0 && C(
            K.clipId,
            "in",
            Ae(K.deltaFrames, O)
          ) : K.kind === "trim-out" && C && K.deltaFrames !== 0 && C(
            K.clipId,
            "out",
            Ae(K.deltaFrames, O)
          );
      },
      onCommitError: (K) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", K), he(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ce.current = _e;
  }, mt = (r, g) => {
    const f = g.timelineStart.value, F = Math.max(1, Ze(g, O)), A = f + F, N = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let q;
    if (N && N.width > 0) {
      const Xe = Math.min(
        1,
        Math.max(0, (r.clientX - N.left) / N.width)
      );
      q = Math.round(Xe * ee);
    } else
      q = Math.round(f + F / 2);
    const ue = Oe(q, {
      excludeClipId: g.id,
      laneWidthPx: N?.width
    }), Me = $t(O);
    return F >= Me * 2 ? Math.min(A - Me, Math.max(f + Me, ue.frame)) : Math.min(A - 1, Math.max(f + 1, ue.frame));
  }, jt = (r, g, f) => {
    if (Y === "blade") {
      if (r.stopPropagation(), be(g)) return;
      const F = f.timelineStart.value, A = Math.max(1, Ze(f, O)), Q = F + A, N = $t(O), q = X && X.clipId === f.id ? X.frame : mt(r, f);
      if (A < N * 2 || q - F < N || Q - q < N) {
        he(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${N} 帧` : `Cannot split: both resulting segments must be at least ${N} frames`
        ), se(null);
        return;
      }
      U ? U(f.id, q) : (_(Ae(q, O)), L(f.id)), se(null);
      return;
    }
    k(f.id);
  }, pt = (r, g, f) => {
    if (!R) return;
    const F = r.kind === "audio" ? "audio" : "video", A = g ? s.find((N) => N.id === g) : (() => {
      const N = s.filter((ue) => ue.kind === F);
      return N.find((ue) => !ue.locked) ?? N[0];
    })();
    if (!A) return;
    if (A.kind !== F) {
      he(
        t === "zh-CN" ? `「${r.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Pt(A.kind)}」轨道` : `Incompatible track kind for ${r.label}`
      );
      return;
    }
    if (be(A)) return;
    R(A.id, {
      mediaAssetId: r.mediaAssetId,
      label: r.label,
      kind: r.kind,
      atFrame: f ?? n.value,
      durationFrames: Math.min(r.durationFrames, Math.round(O * 4)),
      mode: "insert"
    });
    const Q = m.get(A.id);
    he(
      t === "zh-CN" ? `已将素材插入到 ${Q?.shortLabel ?? A.name}` : `Inserted media onto ${Q?.shortLabel ?? A.name}`
    );
  }, st = (r, g) => {
    r.preventDefault();
    const f = r.dataTransfer?.getData("application/x-ovs-media");
    if (f)
      try {
        const F = JSON.parse(f), A = r.currentTarget.getBoundingClientRect(), Q = A.width > 0 ? Math.min(1, Math.max(0, (r.clientX - A.left) / A.width)) : 0, N = Math.round(Q * ee);
        pt(F, g.id, N);
      } catch {
      }
  }, ze = u.useCallback(() => {
    const r = me.current;
    if (!r || !l) {
      me.current = null, Ne(null);
      return;
    }
    const g = r.text.trim();
    if (!g) {
      me.current = null, Ne(null);
      return;
    }
    const f = Math.max(0, Math.round(r.startFrame)), F = Math.max(f + 1, Math.round(r.endFrame));
    me.current = null, Ne(null), l(r.trackId, r.clipId, {
      id: r.cueId,
      range: Tt(
        Ae(f, O),
        Ae(F - f, O)
      ),
      text: g
    });
  }, [l, O]), i = u.useCallback(() => {
    me.current = null, Ne(null);
  }, []), j = (r) => {
    if (be(r) || !l) return;
    const g = r.clips[0];
    if (!g) return;
    const f = Math.max(0, n.value), F = Math.max(12, Math.round(O * 2)), A = `cue_custom_${Date.now().toString(36).slice(-5)}`, Q = {
      id: A,
      range: Tt(
        Ae(f, O),
        Ae(F, O)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    l(r.id, g.id, Q), pe.current.open();
    const N = {
      trackId: r.id,
      clipId: g.id,
      cueId: A,
      text: Q.text,
      startFrame: f,
      endFrame: f + F
    };
    me.current = N, Ne(N);
  }, W = c.filter(
    (r) => Zt(r, Be)
  ), E = d.slice(-3).reverse(), Se = E.length > 0 ? E.map((r) => ({
    id: r.id,
    name: Qe[r.role].displayNameZh,
    color: Qe[r.role].colorHex,
    text: r.summaryZh
  })) : W.map((r) => ({
    id: r.botId,
    name: r.displayNameZh,
    color: r.colorHex,
    text: r.actionBubbleZh
  })), nt = (r) => W.find((g) => g.targetAnchor === r) ?? null, qt = (r) => {
    const g = Ea(r.id, 36), f = g.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${f} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: g.map((F, A) => {
          const Q = Math.max(2, F * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: A * 4 + 0.5,
              y: (14 - Q) / 2,
              width: 2.5,
              height: Q,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            A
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
      "data-snapping-enabled": ae ? "true" : "false",
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: t === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Se.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: t === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : Se.map((r) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Ge && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Ge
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
                    te("select"), se(null);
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
                  onClick: () => te("blade"),
                  children: t === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${ae ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": ae,
                title: "磁吸对齐开关 (N)",
                onClick: () => Ce((r) => !r),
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
                disabled: Le || !o,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: We,
                children: t === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Le || !o || !T,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: tt,
                children: t === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Le,
                onClick: ft,
                children: t === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Le,
                onClick: B,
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
                disabled: !y || !p,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => p?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !h || !Z,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => Z?.(),
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${xe ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": xe,
                onClick: () => $((r) => !r),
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
                children: xt(n)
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
                value: n.value,
                onChange: (r) => _(Ae(Number(r.target.value), O))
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
                  value: we,
                  onChange: (r) => Ie(Number(r.target.value))
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(we * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Ie(1),
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] })
          ] })
        ] }),
        xe && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: de.map((r) => {
            const g = it(r.label), f = (r.durationFrames / Math.max(1, O)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (F) => {
                  F.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(r)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: g }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    f,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${r.mediaAssetId}`,
                      onClick: () => pt(r),
                      children: t === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              r.mediaAssetId
            );
          }) })
        ] }),
        Le && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: t === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: we > 1 ? `${Math.round(we * 100)}%` : "100%" },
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
                      disabled: !w,
                      onClick: () => w?.(),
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
                    ref: je,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": ee,
                    "aria-valuenow": n.value,
                    tabIndex: 0,
                    onPointerDown: Nt,
                    children: [
                      rt.map((r) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${r.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${r.pct}%` },
                          children: r.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: r.label })
                        },
                        r.frame
                      )),
                      ge !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, ge / Math.max(1, ee) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${et}%` },
                          title: xt(n)
                        }
                      )
                    ]
                  }
                )
              ] }),
              s.map((r) => {
                const g = m.get(r.id), f = g?.anchor ?? `track:${r.id}`, F = g?.shortLabel ?? r.name, A = nt(f), Q = ve !== null && ve.kind === "move" && ve.targetTrackId === r.id && ve.sourceTrackId !== r.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${r.locked ? "aio-track-locked" : ""} ${Q ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${r.id}`,
                    "data-track-id": r.id,
                    "data-track-kind": r.kind,
                    "data-track-locked": r.locked ? "true" : "false",
                    "data-ovs-target": f,
                    style: A ? {
                      boxShadow: `inset 0 0 0 1.5px ${A.colorHex}`,
                      background: `${A.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: F }),
                          A && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${f}`,
                              style: { background: A.colorHex },
                              children: A.displayNameZh.split(" ")[0]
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
                              onClick: () => j(r),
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
                              onClick: () => S(r.id),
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
                          onDragOver: (N) => N.preventDefault(),
                          onDrop: (N) => st(N, r),
                          onMouseLeave: () => {
                            X?.trackId === r.id && se(null);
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
                            G.filter((N) => N.isDownbeat).map((N) => {
                              const q = Math.min(
                                100,
                                N.frame / Math.max(1, ee) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${q}%` },
                                  "aria-hidden": "true"
                                },
                                `${r.id}-${N.id}`
                              );
                            }),
                            ge !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, ge / Math.max(1, ee) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            X && X.trackId === r.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, X.frame / Math.max(1, ee) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${et}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            r.kind === "subtitle" ? r.clips.flatMap(
                              (N) => N.subtitleCues.map((q) => {
                                const ue = q.range.startTime.value, Me = Math.max(1, q.range.duration.value), Xe = ue / Math.max(1, ee) * 100, dt = Math.max(
                                  8,
                                  Me / Math.max(1, ee) * 100
                                ), Ue = $e !== null && $e.cueId === q.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Ue ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${q.id}`,
                                    style: {
                                      left: `${Xe}%`,
                                      width: `${dt}%`,
                                      opacity: r.muted ? 0.45 : 1
                                    },
                                    onClick: () => k(N.id),
                                    onDoubleClick: (P) => {
                                      if (P.stopPropagation(), be(r)) return;
                                      pe.current.open();
                                      const ne = {
                                        trackId: r.id,
                                        clipId: N.id,
                                        cueId: q.id,
                                        text: q.text,
                                        startFrame: ue,
                                        endFrame: ue + Me
                                      };
                                      me.current = ne, Ne(ne);
                                    },
                                    children: Ue ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (P) => P.stopPropagation(),
                                        onPointerDown: (P) => P.stopPropagation(),
                                        onBlur: (P) => {
                                          const ne = P.relatedTarget, J = !!(ne && P.currentTarget.contains(ne));
                                          pe.current.handleBlur(
                                            J,
                                            ze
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
                                              value: $e.text,
                                              onChange: (P) => {
                                                const ne = P.target.value;
                                                Ne((J) => {
                                                  const _e = J ? { ...J, text: ne } : null;
                                                  return me.current = _e, _e;
                                                });
                                              },
                                              onKeyDown: (P) => {
                                                (P.key === "Enter" || P.key === "Escape") && (P.preventDefault(), pe.current.handleKeyDown(
                                                  P.key,
                                                  ze,
                                                  i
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
                                              value: $e.startFrame,
                                              onChange: (P) => {
                                                const ne = Number(P.target.value);
                                                Ne((J) => {
                                                  const _e = J ? { ...J, startFrame: ne } : null;
                                                  return me.current = _e, _e;
                                                });
                                              },
                                              onKeyDown: (P) => {
                                                (P.key === "Enter" || P.key === "Escape") && (P.preventDefault(), pe.current.handleKeyDown(
                                                  P.key,
                                                  ze,
                                                  i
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
                                              value: $e.endFrame,
                                              onChange: (P) => {
                                                const ne = Number(P.target.value);
                                                Ne((J) => {
                                                  const _e = J ? { ...J, endFrame: ne } : null;
                                                  return me.current = _e, _e;
                                                });
                                              },
                                              onKeyDown: (P) => {
                                                (P.key === "Enter" || P.key === "Escape") && (P.preventDefault(), pe.current.handleKeyDown(
                                                  P.key,
                                                  ze,
                                                  i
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
                                                pe.current.handleExplicitSave(
                                                  ze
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
                                        children: q.text
                                      }
                                    )
                                  },
                                  q.id
                                );
                              })
                            ) : r.clips.map((N) => {
                              const q = ve?.clipId === N.id, ue = q ? ve.currentStartFrame : N.timelineStart.value, Me = q ? ve.currentDurationFrames : Math.max(1, Ze(N, O)), Xe = ue / Math.max(1, ee) * 100, dt = Math.max(
                                4,
                                Me / Math.max(1, ee) * 100
                              ), Ue = N.id === o, P = `clip:${N.id}`, ne = nt(P);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Ue,
                                  "data-testid": `timeline-clip-${N.id}`,
                                  "data-clip-start-frame": ue,
                                  "data-clip-duration-frames": Me,
                                  "data-ovs-target": P,
                                  className: `timeline-clip ${Ha(r.kind)} ${Ue ? "clip-selected" : ""} ${q ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${Xe}%`,
                                    width: `${dt}%`,
                                    opacity: r.muted ? 0.45 : 1,
                                    ...ne ? {
                                      borderColor: ne.colorHex,
                                      boxShadow: `0 0 0 1.5px ${ne.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (J) => at(J, "move", r, N),
                                  onMouseMove: (J) => {
                                    if (Y !== "blade" || r.locked) return;
                                    const _e = mt(J, N);
                                    se({
                                      trackId: r.id,
                                      clipId: N.id,
                                      frame: _e
                                    });
                                  },
                                  onClick: (J) => jt(J, r, N),
                                  onKeyDown: (J) => {
                                    (J.key === "Enter" || J.key === " ") && (J.preventDefault(), k(N.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${N.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (J) => at(J, "trim-in", r, N)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: N.name }),
                                      ne && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${N.id}`,
                                          style: { background: ne.colorHex },
                                          children: ne.displayNameZh
                                        }
                                      )
                                    ] }),
                                    r.kind === "audio" && qt(N),
                                    q && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Ga(ve.deltaFrames, O)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${N.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (J) => at(J, "trim-out", r, N)
                                      }
                                    )
                                  ]
                                },
                                N.id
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
const Ka = {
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
function qa(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Gt({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: n,
  autoApprovePolicy: o,
  conflictAuditLog: c,
  rolledBackAuditIds: d = [],
  activeCompareCandidateId: y,
  onSelectOption: h,
  onFreeformReply: v,
  onToggleSplitComparePatch: b,
  onToggleAutoApprovePolicy: k,
  onRollbackConflictAudit: _
}) {
  const [L, U] = u.useState(""), [D, C] = u.useState({}), T = Ka[a.triggerKind], M = o ?? na, B = [...a.options].sort((l, p) => l.recommended && !p.recommended ? -1 : !l.recommended && p.recommended ? 1 : 0), V = s ? Math.round(
    s.steps.reduce((l, p) => {
      const Z = D[p.stepId], le = Z?.enabledByUser ?? p.enabledByUser, ie = !!Z?.downgradeToLocal;
      return !le || ie || p.routeTier !== "external_paid_hero" ? l : l + p.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, S = (l) => {
    l.preventDefault();
    const p = L.trim();
    p && (v(a, p), U(""));
  }, x = n?.candidates[0] ?? null, w = it(a.pausedNodeId), H = new Set(d), R = (c ?? []).filter(
    (l) => !H.has(l.auditId)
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
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${w}` : `Paused: ${w}` })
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
                const p = D[l.stepId], Z = p?.enabledByUser ?? l.enabledByUser, le = !!p?.downgradeToLocal, ie = qa(l, le);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${Z ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${l.stepId}`,
                    "data-route-tier": le ? "local_zero_cost" : l.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: Z,
                            onChange: (Y) => C((te) => ({
                              ...te,
                              [l.stepId]: {
                                ...te[l.stepId],
                                enabledByUser: Y.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: l.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${ie.cls}`, children: ie.label }),
                        l.routeTier === "external_paid_hero" && !le && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${l.stepId}`,
                            onClick: () => C((Y) => ({
                              ...Y,
                              [l.stepId]: {
                                ...Y[l.stepId],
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
              x && n.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    x.score.weightedTotal,
                    " 分"
                  ] }),
                  b && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${y === x.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => b(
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map((l, p) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${l.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      p + 1,
                      " ",
                      l.origin === "hybrid_merged" ? "融合最优" : l.authorBotIds.map((Z) => it(Z)).join(" + "),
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
                        checked: M.mode === "authorized_bot_auto",
                        onChange: (l) => k(l.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      M.mode === "authorized_bot_auto" ? `开启 · >=${M.minOutcomeScore}分且领先+${M.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              R.length > 0 && _ && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: R.slice(-2).map((l, p) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  p + 1,
                  " · ",
                  l.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${l.auditId}`,
                    onClick: () => _(l.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, l.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: B.map((l) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${l.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${l.optionId}`,
            "data-action-type": l.actionType,
            onClick: () => h(a, l, D),
            children: l.labelZh
          },
          l.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: S, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: L,
              onChange: (l) => U(l.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const Wa = [
  "把画面调暖一点",
  "副歌重拍再卡紧一点",
  "更新片尾中文品牌字幕",
  "提交到 GitHub"
], Xa = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Ya(t) {
  return Qe[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Bt(t) {
  const a = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(a) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(a) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(a) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(a) ? "project" : "file";
}
function Ns({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: n,
  takeProposals: o,
  activeComparePatchId: c,
  activeCompareCandidateId: d = null,
  guardrailMessage: y,
  permissionMode: h = "ask_before_generating",
  budgetGuard: v = Ut,
  costLedger: b = [],
  activeExecutionPlan: k = null,
  pendingNeedsMeCards: _ = [],
  conflictSessions: L = [],
  autoApprovePolicy: U,
  conflictAuditLog: D = [],
  rolledBackAuditIds: C = [],
  initialCostLedgerOpen: T = !1,
  roomMode: M = "local_builtin_studio",
  orcaConnected: B = !1,
  discoveredBots: V,
  defaultResponderBotId: S = "director-bot",
  roomMessages: x = [],
  harnessManifest: w,
  continueInOrcaNote: H = null,
  queuedFollowUps: R = [],
  onSetDefaultResponderBotId: l,
  onOpenManageBotsDrawer: p,
  onContinueInOrca: Z,
  onSendRoomMessage: le,
  onInterruptTurn: ie,
  onQueueFollowUp: Y,
  onRunFourBotDemo: te,
  onSendInstruction: ae,
  onAcceptPatch: Ce,
  onRetryPatch: we,
  onRejectPatch: Ie,
  onToggleComparePatch: xe,
  onPromoteTakeProposal: $,
  onChangePermissionMode: X,
  onUpdateBudgetCap: se,
  onTriggerDemoCostApproval: ge,
  onTriggerDemoConflict: fe,
  onTriggerDemoBudgetCap: ve,
  onSelectNeedsMeOption: Te,
  onFreeformNeedsMeReply: $e,
  onToggleSplitCompareCandidate: Ne,
  onToggleAutoApprovePolicy: Ge,
  onRollbackConflictAudit: De,
  shotRoutingPreview: Pe = null,
  onOpenModelSettings: Ke,
  onTriggerShotRoutingPreview: je
}) {
  const [ye, re] = u.useState(""), [oe, me] = u.useState(T), [pe, ce] = u.useState([]), [qe, Be] = u.useState(!1), [he, O] = u.useState(""), [ee, Fe] = u.useState(!1), [Le, m] = u.useState(!1), [G, z] = u.useState(!1), [de, rt] = u.useState({}), et = zt(b), ot = V && V.length > 0 ? V : ia(S), Ve = M === "orca_linked_group" ? ot.filter(
    (i) => i.origin === "orca_real_bot" && (i.linkState === "linked_ready" || i.linkState === "needs_mcp_setup")
  ) : ot.filter((i) => i.origin === "builtin_local_perspective"), Oe = Ve.filter(
    (i) => i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused
  ).length, ke = Oe > 0 ? "orca_linked_group" : "local_builtin_studio", be = Ve.find((i) => i.botId === S) ?? Ve[0] ?? null, We = w ?? ra({
    roomMode: ke,
    orcaConnected: B,
    linkedBotCount: Oe
  }), tt = [...x].reverse().find(
    (i) => i.turnTrace && (i.turnTrace.state === "working" || i.turnTrace.state === "thinking" || i.turnTrace.state === "queued")
  ), ft = (i) => {
    re(i), i.startsWith("/") ? (Fe(!0), z(!1), m(!1)) : Fe(!1), /(?:^|\s)@[^\s"]*$/.test(i) ? (z(!0), m(!1)) : z(!1);
  }, lt = (i) => {
    const j = i.trim().replace(/^["']|["']$/g, "");
    if (!j) return;
    const W = j.split(/[/\\]/).pop() ?? j, E = {
      attachmentId: `att_${Date.now()}_${pe.length + 1}`,
      kind: Bt(W),
      filePath: j,
      displayName: W
    };
    ce(
      (Se) => Se.some((nt) => nt.filePath === j) ? Se : [...Se, E]
    ), O(""), Be(!1);
  }, Nt = (i) => {
    i.preventDefault();
    const j = Array.from(i.dataTransfer?.files ?? []);
    if (j.length === 0) return;
    const W = j.map((E, Se) => ({
      attachmentId: `att_drop_${Date.now()}_${Se}`,
      kind: Bt(E.name),
      filePath: E.path || `/dropped/${E.name}`,
      displayName: E.name,
      ...E.type ? { mimeType: E.type } : {},
      ...Number.isFinite(E.size) ? { sizeBytes: E.size } : {}
    }));
    ce((E) => [...E, ...W]);
  }, at = (i = !1) => {
    const j = ye.trim();
    if (!(!j && pe.length === 0)) {
      if (i && Y) {
        Y(j), re("");
        return;
      }
      le ? le({
        content: j,
        ...pe.length > 0 ? { attachments: pe } : {}
      }) : ae(j), re(""), ce([]), Fe(!1), z(!1), m(!1);
    }
  }, mt = (i) => {
    i.preventDefault(), at(!1);
  }, jt = (i) => {
    const j = i.displayName.replace(/\s+/g, ""), W = ye.replace(
      /(?:^|\s)@[^\s"]*$/,
      (E) => E.startsWith(" ") ? ` @${j} ` : `@${j} `
    );
    re(W === ye ? `${ye}@${j} ` : W), z(!1);
  }, pt = (i) => {
    rt((j) => ({
      ...j,
      [i]: !j[i]
    }));
  }, st = be ? be.displayName : "分镜导演", ze = We.mcpServers[0];
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: "aio-left-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ke,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
          /* @__PURE__ */ e.jsx("h2", { children: t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-head-badges", children: [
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
            ),
            /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: `ovs-room-honest-pill ${ke === "orca_linked_group" ? "ovs-room-pill-live" : "ovs-room-pill-offline"}`,
                "data-testid": "room-honest-status-badge",
                "data-room-mode": ke,
                children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${ke === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { children: ke === "orca_linked_group" ? `${Oe} 位真实 Bot 在线` : "内置本地视角（0-MCP 离线模式）" })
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
              onClick: p,
              children: "管理可联动 Bots"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-chip-btn aio-chip-accent",
              "data-testid": "continue-in-orca-btn",
              onClick: Z,
              children: "在 Orca 中续接"
            }
          ),
          ze && /* @__PURE__ */ e.jsx(
            "span",
            {
              className: `ovs-mcp-status-pill ${ze.status === "ready" ? "ovs-mcp-ready" : "ovs-mcp-offline"}`,
              "data-testid": "harness-mcp-status-pill",
              children: ze.status === "ready" ? "视频工具已就绪" : "本地引擎离线可用"
            }
          )
        ] }),
        H && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner",
            role: "status",
            "data-testid": "continue-in-orca-feedback",
            children: H
          }
        ),
        /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "ovs-member-bar",
            "data-testid": "room-member-bar",
            role: "list",
            "aria-label": "协作成员列表",
            children: Ve.map((i) => {
              const j = i.botId === be?.botId, W = i.origin === "orca_real_bot" && i.linkState === "linked_ready" && !i.paused, E = W ? "dot-ok" : i.paused ? "dot-warn" : "dot-muted";
              return /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: `ovs-member-chip ${j ? "ovs-member-chip-lead" : ""}`,
                  role: "listitem",
                  "data-testid": `room-member-${i.botId}`,
                  "data-origin": i.origin,
                  "data-link-state": i.linkState,
                  "data-default-lead": String(j),
                  "data-online-dot": W ? "green" : "muted",
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `aio-status-dot ${E}`,
                        "data-testid": `member-dot-${i.botId}`,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: i.displayName }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `ovs-crown-btn ${j ? "ovs-crown-active" : ""}`,
                        "data-testid": `set-default-lead-${i.botId}`,
                        title: j ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${i.displayName}）`,
                        "aria-label": `设 ${i.displayName} 为默认负责人`,
                        "aria-pressed": j,
                        onClick: () => l?.(i.botId),
                        children: j ? "★ 默认" : "☆"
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
              const j = i.turnTrace, W = !!de[i.messageId];
              return /* @__PURE__ */ e.jsxs(
                "article",
                {
                  className: `ovs-room-bubble ${i.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                  "data-testid": `room-msg-${i.messageId}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: i.senderName }),
                      j && /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-turn-state-pill ovs-turn-state-${j.state}`,
                          "data-testid": `turn-state-pill-${i.messageId}`,
                          children: Xa[j.state]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: i.content }),
                    i.attachments && i.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: i.attachments.map((E) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                      "📎 ",
                      E.displayName
                    ] }, E.attachmentId)) }),
                    j?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-thinking-summary",
                        "data-testid": `turn-thinking-${i.messageId}`,
                        children: [
                          "💭 ",
                          j.thinkingSummary
                        ]
                      }
                    ),
                    j && j.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                      /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-tool-calls-toggle",
                          "data-testid": `turn-tool-calls-toggle-${i.messageId}`,
                          "aria-expanded": W,
                          onClick: () => pt(i.messageId),
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              "工具调用记录 (",
                              j.toolCalls.length,
                              ")"
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { children: W ? "收起 ▲" : "展开 ▼" })
                          ]
                        }
                      ),
                      W && /* @__PURE__ */ e.jsx(
                        "ul",
                        {
                          className: "ovs-tool-calls-list",
                          "data-testid": `turn-tool-calls-drawer-${i.messageId}`,
                          children: j.toolCalls.map((E) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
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
                    j?.artifactLinks && j.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "ovs-artifact-links-row",
                        "data-testid": `turn-artifacts-${i.messageId}`,
                        children: j.artifactLinks.map((E) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                          E.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                          E.labelZh
                        ] }, E.artifactId))
                      }
                    ),
                    j && (j.state === "working" || j.state === "thinking" || j.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": `turn-stop-btn-${i.messageId}`,
                        onClick: () => ie?.(i.messageId),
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
            onSubmit: mt,
            onDragOver: (i) => i.preventDefault(),
            onDrop: Nt,
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "ovs-composer-head", children: /* @__PURE__ */ e.jsx("label", { className: "aio-chat-label", htmlFor: "ovs-bot-chat-input", children: t === "zh-CN" ? `群聊派单（默认负责人：★ ${st}）` : `Group Composer (Lead: ${st})` }) }),
              /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-perm-toggle",
                  role: "group",
                  "aria-label": "执行权限模式",
                  "data-testid": "execution-permission-toggle",
                  "data-permission-mode": h,
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `aio-perm-btn ${h === "ask_before_generating" ? "aio-perm-btn-active" : ""}`,
                        "data-testid": "permission-mode-ask",
                        "aria-pressed": h === "ask_before_generating",
                        onClick: () => X?.("ask_before_generating"),
                        children: "✋ 生成前先询问（默认）"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `aio-perm-btn ${h === "generate_without_asking" ? "aio-perm-btn-auto" : ""}`,
                        "data-testid": "permission-mode-auto",
                        "aria-pressed": h === "generate_without_asking",
                        onClick: () => X?.("generate_without_asking"),
                        children: ">> 全自动连续执行"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-cost-guard-bar", "data-testid": "cost-guard-summary", children: [
                /* @__PURE__ */ e.jsxs("span", { className: "aio-cost-guard-text", children: [
                  "本次上限 $",
                  v.runCostCapUsd.toFixed(2),
                  " · 工程已花 $",
                  et.toFixed(2),
                  " / $",
                  v.projectCostCapUsd.toFixed(2)
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-ledger-toggle-btn ${oe ? "aio-btn-active" : ""}`,
                    "data-testid": "cost-ledger-toggle",
                    "aria-expanded": oe,
                    onClick: () => me((i) => !i),
                    children: "费用账本"
                  }
                )
              ] }),
              oe && /* @__PURE__ */ e.jsxs("div", { className: "aio-cost-ledger-panel", "data-testid": "cost-ledger-panel", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                  /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "重试上限 ",
                    v.maxRetriesPerStep,
                    " 次 · 超限自动熔断"
                  ] })
                ] }),
                se && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                  [
                    { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                    { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                    { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                  ].map((i) => /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `aio-chip-btn ${v.runCostCapUsd === i.run ? "aio-btn-active" : ""}`,
                      onClick: () => se(i.run, i.proj),
                      children: i.label
                    },
                    i.label
                  )),
                  Ke && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-chip-btn aio-chip-accent",
                      "data-testid": "ledger-open-model-settings-btn",
                      onClick: Ke,
                      children: "模型与密钥设置"
                    }
                  )
                ] }),
                b.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: b.slice(-6).map((i) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                    it(i.stepId),
                    " ·",
                    " ",
                    it(i.providerId)
                  ] }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                    "$",
                    (i.actualCostUsd ?? i.estimatedCostUsd).toFixed(2)
                  ] })
                ] }, i.entryId)) })
              ] }),
              pe.length > 0 && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-attachment-chip-row",
                  "data-testid": "room-attachments-bar",
                  children: pe.map((i) => /* @__PURE__ */ e.jsxs(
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
                            onClick: () => ce(
                              (j) => j.filter((W) => W.attachmentId !== i.attachmentId)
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
                      Be((i) => !i), Fe(!1), m(!1), z(!1);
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
                      z((i) => !i), Fe(!1), m(!1), Be(!1);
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
                      Fe((i) => !i), z(!1), m(!1), Be(!1);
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
                      m((i) => !i), Fe(!1), z(!1), Be(!1);
                    },
                    children: "✦ 技能"
                  }
                )
              ] }),
              qe && /* @__PURE__ */ e.jsxs(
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
                        value: he,
                        onChange: (i) => O(i.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => lt(he),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              G && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: Ve.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${i.botId}`,
                      onClick: () => jt(i),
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
              ee && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: We.slashCommands.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${i.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${i.command.slice(1)}`,
                      disabled: !i.available,
                      onClick: () => {
                        re(`${i.command} `), Fe(!1);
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
              Le && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: We.installedSkills.map((i) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${i.skillId}`,
                      onClick: () => {
                        re(i.triggerPromptZh), m(!1);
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
                    placeholder: t === "zh-CN" ? `直接发送将由 ${st} 接单汇总（@ 点名，/ 指令）` : `Message routes to ${st} (@ mention, / command)`,
                    value: ye,
                    onChange: (i) => ft(i.target.value)
                  }
                ),
                tt ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "harness-interrupt-btn",
                      onClick: () => ie?.(tt.messageId),
                      children: "中断"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "harness-queue-followup-btn",
                      onClick: () => at(!0),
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
              R.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-queued-followups",
                  "data-testid": "harness-queued-followups",
                  children: [
                    "排队追问（",
                    R.length,
                    "）：",
                    R[0]
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-quick-chips", children: [
                Wa.map((i) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn",
                    onClick: () => ae(i),
                    children: i
                  },
                  i
                )),
                ge && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-cost-approval",
                    onClick: ge,
                    children: "精修预算评估"
                  }
                ),
                fe && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-conflict",
                    onClick: fe,
                    children: "多 Bot 冲突仲裁"
                  }
                ),
                ve && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-budget-cap",
                    onClick: ve,
                    children: "预算熔断演练"
                  }
                ),
                je && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-chip-btn aio-chip-accent",
                    "data-testid": "demo-trigger-shot-routing",
                    onClick: je,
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
              onClick: () => te("brand-15s-flagship"),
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
                onClick: () => te("tech-unboxing-15s"),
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
                onClick: () => te("mood-color-demo"),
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
        Pe && Pe.length > 0 && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-shot-routing-card",
            "data-testid": "shot-routing-preview-card",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                  "合计预估 $",
                  Pe.reduce((i, j) => i + j.estimatedCostUsd, 0).toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: Pe.map((i, j) => {
                const W = i.chosenChannel === "local_motion_graphic_ae";
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-shot-routing-row",
                    "data-testid": `shot-routing-row-${j + 1}`,
                    "data-channel": i.chosenChannel,
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                        "第 ",
                        j + 1,
                        " 镜 ·",
                        " ",
                        i.shotSemanticClass === "title_typography" ? "标题字卡" : i.shotSemanticClass === "infographic_motion" ? "数据动效" : i.shotSemanticClass === "brand_endcard" ? "品牌落版" : i.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                      ] }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: W ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                          children: W ? "本地动效 / AE · $0.00" : `${i.selectedModelIds.map((E) => it(E)).join(" + ")} · $${i.estimatedCostUsd.toFixed(2)}`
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
        y && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": "bot-guardrail-alert",
            children: y
          }
        ),
        _.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: _.map((i) => {
          const j = i.conflictId ? L.find((E) => E.conflictId === i.conflictId) ?? null : null, W = (i.planId && k?.planId === i.planId, k);
          return /* @__PURE__ */ e.jsx(
            Gt,
            {
              locale: t,
              card: i,
              activePlan: W,
              conflictSession: j,
              autoApprovePolicy: U,
              conflictAuditLog: D,
              rolledBackAuditIds: C,
              activeCompareCandidateId: d,
              onSelectOption: (E, Se, nt) => Te?.(E, Se, nt),
              onFreeformReply: (E, Se) => $e?.(E, Se),
              onToggleSplitComparePatch: Ne,
              onToggleAutoApprovePolicy: Ge,
              onRollbackConflictAudit: De
            },
            i.decisionId
          );
        }) }),
        (() => {
          const i = new Set(C), j = [...D].reverse().find((W) => !i.has(W.auditId));
          return !j || !De ? null : /* @__PURE__ */ e.jsxs("div", { className: "aio-audit-rollback-bar", "data-testid": "conflict-audit-rollback-bar", children: [
            /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
              "最近仲裁：",
              j.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
              " ",
              "(",
              j.scoreDeltaSummary,
              ")"
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "conflict-audit-rollback-btn",
                onClick: () => De(j.auditId),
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
              const j = Ya(i.authorBotId), W = c === i.patchId;
              return /* @__PURE__ */ e.jsxs(
                "article",
                {
                  className: "aio-proposal-card",
                  "data-testid": `proposal-card-${i.patchId}`,
                  style: { borderLeftColor: j.colorHex },
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "aio-bot-tag",
                          style: {
                            background: `${j.colorHex}26`,
                            color: j.colorHex,
                            borderColor: `${j.colorHex}66`
                          },
                          children: j.displayNameZh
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
                          onClick: () => Ce(i.patchId),
                          children: "采纳"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `btn btn-secondary btn-compact ${W ? "aio-btn-active" : ""}`,
                          "data-testid": `proposal-compare-${i.patchId}`,
                          onClick: () => xe(i.patchId),
                          children: W ? "退出对比" : "分屏对比"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `proposal-retry-${i.patchId}`,
                          onClick: () => we(i.patchId),
                          children: "重来"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `proposal-reject-${i.patchId}`,
                          onClick: () => Ie(i.patchId),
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
                style: { borderLeftColor: Qe["director-bot"].colorHex },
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
                        children: Qe["director-bot"].displayNameZh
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
                      onClick: () => $(i.clipId, i.takeId),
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
const ht = 480, bt = 270;
function wt(t, a) {
  const s = vt(t.rate), n = vt(a);
  return s.num === n.num && s.den === n.den ? t.value : Lt(t, a, "nearest").value;
}
function Ja(t, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, o = Math.max(0, wt(a, n)), c = t.filter((v) => v.kind === "subtitle");
  if (c.length === 0) return [];
  const d = c.some((v) => v.solo), y = c.filter(
    (v) => !v.muted && (!d || v.solo)
  ), h = [];
  for (const v of y)
    for (const b of v.clips)
      if (b.enabled)
        for (const k of b.subtitleCues) {
          if (!k.text || k.text.trim().length === 0) continue;
          const _ = Math.max(0, wt(k.range.startTime, n)), L = Math.max(1, wt(k.range.duration, n)), U = _ + L;
          _ <= o && o < U && h.push(k);
        }
  return h;
}
function js({
  locale: t,
  project: a,
  activeClip: s,
  activeGraph: n,
  luts: o,
  playhead: c,
  isPlaying: d,
  canUndo: y,
  canRedo: h,
  cursorsHidden: v,
  splitCompareOpen: b,
  splitPositionPct: k,
  comparePatch: _,
  onTogglePlay: L,
  onUndo: U,
  onRedo: D,
  onToggleCursorsHidden: C,
  onToggleSplitCompare: T,
  onChangeSplitPosition: M
}) {
  const [B, V] = u.useState("16:9"), [S, x] = u.useState(!1), w = u.useRef(null), H = u.useRef(null), R = u.useRef(null), l = u.useRef(null), p = u.useRef(null), [Z, le] = u.useState(!1), ie = u.useMemo(() => gt(o), [o]), Y = u.useMemo(
    () => Ja(
      a.tracks,
      c,
      a.settings.fps
    ),
    [a.tracks, c, a.settings.fps]
  ), te = u.useMemo(() => {
    if (!b || !n)
      return null;
    const $ = _ ?? {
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
      const X = oa(a, {
        ...$,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: X.nodeGraphs.find((ge) => ge.id === n.id) ?? X.nodeGraphs[0] ?? n,
        luts: gt(X.luts),
        label: $.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: n,
        luts: ie,
        label: $.summaryZh ?? "Bot 新方案"
      };
    }
  }, [b, n, _, a, ie]);
  u.useEffect(() => {
    let $ = !1;
    const X = Et(), se = Et();
    return l.current = X, p.current = se, Promise.all([
      X.initialize(H.current),
      se.initialize(R.current)
    ]).then(() => {
      $ || le(!0);
    }), () => {
      $ = !0, X.dispose(), se.dispose(), l.current = null, p.current = null;
    };
  }, []), u.useEffect(() => {
    !Z || !n || !Mt(n)?.ok || (At({
      graph: n,
      luts: ie,
      activeClip: s,
      playhead: c,
      width: ht,
      height: bt,
      renderer: l.current ?? void 0
    }), b && te && R.current && (p.current?.attachFallbackCanvas(R.current), Mt(te.graph)?.ok && At({
      graph: te.graph,
      luts: te.luts,
      activeClip: s,
      playhead: c,
      width: ht,
      height: bt,
      renderer: p.current ?? void 0
    })));
  }, [
    Z,
    n,
    ie,
    s,
    c,
    b,
    te
  ]);
  const ae = ($) => {
    const X = w.current;
    if (!X) return;
    const se = X.getBoundingClientRect();
    if (se.width <= 0) return;
    const ge = Math.round(
      Math.max(0, Math.min(100, ($ - se.left) / se.width * 100))
    );
    M(ge);
  }, Ce = ($) => {
    if (x(!0), typeof $.currentTarget.setPointerCapture == "function")
      try {
        $.currentTarget.setPointerCapture($.pointerId);
      } catch {
      }
    ae($.clientX);
  }, we = ($) => {
    S && ae($.clientX);
  }, Ie = ($) => {
    if (S && (x(!1), typeof $.currentTarget.releasePointerCapture == "function"))
      try {
        $.currentTarget.releasePointerCapture($.pointerId);
      } catch {
      }
  }, xe = Math.max(0, Math.min(100, k));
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
                className: `btn btn-secondary btn-compact ${b ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": b,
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
                "aria-pressed": !v,
                onClick: C,
                children: v ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: w,
              className: `aio-viewport-frame aio-aspect-${B.replace(":", "-")}`,
              "data-testid": "preview-viewport-frame",
              children: [
                /* @__PURE__ */ e.jsx(
                  "canvas",
                  {
                    ref: H,
                    width: ht,
                    height: bt,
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
                    children: Y.map(($) => /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "aio-preview-subtitle-line",
                        "data-testid": `preview-subtitle-cue-${$.id}`,
                        children: $.text
                      },
                      $.id
                    ))
                  }
                ),
                b && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "aio-split-compare-overlay",
                    "data-testid": "split-compare-overlay",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-split-after-clip",
                          style: { clipPath: `inset(0 0 0 ${xe}%)` },
                          children: /* @__PURE__ */ e.jsx(
                            "canvas",
                            {
                              ref: R,
                              width: ht,
                              height: bt,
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
                          "aria-valuenow": xe,
                          tabIndex: 0,
                          style: { left: `${xe}%` },
                          onPointerDown: Ce,
                          onPointerMove: we,
                          onPointerUp: Ie,
                          onPointerCancel: Ie,
                          onKeyDown: ($) => {
                            $.key === "ArrowLeft" ? ($.preventDefault(), M(Math.max(0, xe - 5))) : $.key === "ArrowRight" && ($.preventDefault(), M(Math.min(100, xe + 5)));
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
          b && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: xe,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: ($) => M(Number($.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              xe,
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
                onClick: U,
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
                onClick: L,
                children: d ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: xt(c) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map(($) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${B === $ ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${$}`,
              onClick: () => V($),
              children: $
            },
            $
          )) })
        ] })
      ]
    }
  );
}
function ys({
  locale: t,
  open: a,
  project: s,
  activeClip: n,
  activeGraph: o,
  luts: c,
  onToggleOpen: d,
  onUpdateColorGrade: y,
  onUpdateLut3d: h,
  onUpdateAudioMix: v,
  onSnapCutsToBeats: b,
  onApplyMotionTemplate: k,
  onUpdateSubtitleCue: _
}) {
  const [L, U] = u.useState(
    Ot[0]?.id ?? "ovs_tpl_kinetic_title"
  ), D = o?.nodes.find((p) => p.kind === "color_grade"), C = o?.nodes.find((p) => p.kind === "lut_3d"), T = D && D.kind === "color_grade" ? D.params : la, M = gt(c), B = s.audioMixSpec, V = B && B.targetLufs <= -15 ? -16 : -14, S = B?.ducking.enabled ?? !0, x = B?.ducking.attenuationDb ?? -8, w = s.tracks.find((p) => p.kind === "subtitle"), H = w?.clips[0] ?? null, R = H?.subtitleCues[0] ?? null, l = (p) => {
    !o || !D || D.kind !== "color_grade" || y(o.id, D.id, {
      ...T,
      ...p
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
                      onChange: (p) => l({ exposure: Number(p.target.value) })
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
                      onChange: (p) => l({ contrast: Number(p.target.value) })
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
                      onChange: (p) => l({ saturation: Number(p.target.value) })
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
                      onChange: (p) => l({ temperature: Number(p.target.value) })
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
                      onChange: (p) => {
                        const Z = Number(p.target.value);
                        l({ lift: [Z, Z, Z] });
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
                      onChange: (p) => {
                        const Z = Number(p.target.value);
                        l({ gamma: [Z, Z, Z] });
                      }
                    }
                  )
                ] }),
                C && C.kind === "lut_3d" && o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: C.params.lutId ?? "__none__",
                        onChange: (p) => h(
                          o.id,
                          C.id,
                          p.target.value === "__none__" ? null : p.target.value,
                          C.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          M.map((p) => /* @__PURE__ */ e.jsx("option", { value: p.id, children: p.title }, p.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(C.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: C.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (p) => h(
                          o.id,
                          C.id,
                          C.params.lutId,
                          Number(p.target.value)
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
                      onClick: () => v(-14, S, x),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${V === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => v(-16, S, x),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: S,
                      onChange: (p) => v(
                        V,
                        p.target.checked,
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
                    onClick: b,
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
                      value: L,
                      onChange: (p) => U(p.target.value),
                      children: Ot.map((p) => /* @__PURE__ */ e.jsx("option", { value: p.id, children: p.name }, p.id))
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      disabled: !n,
                      onClick: () => {
                        n && k(n.id, L);
                      },
                      children: "套用"
                    }
                  )
                ] }),
                w && H && R && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      value: R.text,
                      onChange: (p) => _(w.id, H.id, {
                        ...R,
                        text: p.target.value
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
const Qa = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function ks({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: n,
  orcaConnection: o,
  botPresence: c,
  boundProjectPath: d,
  probing: y,
  onClose: h,
  onRecheckHost: v,
  onOpenOrcaApp: b,
  onBindAndWatchProject: k,
  onCopyText: _
}) {
  const [L, U] = u.useState(null), [D, C] = u.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const T = n?.status ?? "not_installed", M = n?.installPluginCommand ?? da, B = d ?? o?.boundProjectPath ?? null, V = o?.liveSyncPhase ?? (B ? "watching" : "unbound"), S = async () => {
    const w = await _(M);
    U(
      w ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${M}`
    );
  }, x = async () => {
    let w = B;
    w || (w = await k());
    const H = w ?? "/Users/creator/Projects/brand-promo.ovs.json", R = ca({
      projectFilePath: H,
      projectName: s,
      userIntentZh: D.trim() || "请四位 Bot 协同优化当前视频工程"
    }), l = await _(R);
    U(
      l ? `已复制多 Bot 协作指令（已嵌入工程路径：${H}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
              onClick: h,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: M }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void S(),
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
              onClick: v,
              children: y ? "检测中…" : "安装好后重新检测"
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
                onClick: b,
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
                onClick: v,
                children: y ? "检测中…" : "重新检测"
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: M }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void S(),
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
              onClick: v,
              children: y ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        T === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: Qa[V] ?? V })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (w) => {
              const H = Qe[w], R = c.find((l) => l.role === w);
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
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: R ? R.status === "waiting_approval" ? "待采纳" : R.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, w);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: B ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: D,
                onChange: (w) => C(w.target.value)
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
                  k().then((w) => {
                    w && U(`已绑定并开启 Live Sync：${w}`);
                  });
                },
                children: B ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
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
        L && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: L })
      ]
    }
  );
}
const es = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Kt = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function ts(t, a) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", n = `${a ?? ""} ${s}`.replace(/`/g, "").trim(), o = n.toUpperCase(), c = n.toLowerCase();
  if (o.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (o.includes("UNTRUSTED_REPO_PATH") || o.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (o.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (o.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (o.includes("AUTH_REQUIRED") || c.includes("not logged into any github hosts") || c.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (o.includes("REMOTE_CONFLICT") || c.includes("non-fast-forward") || c.includes("fetch first") || c.includes("updates were rejected") || c.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (o.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (o.includes("INVALID_BRANCH_NAME"))
    return c.includes("directly from") || c.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (o.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (o.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (o.includes("ETIMEDOUT") || o.includes("ECONNREFUSED") || c.includes("timed out") || c.includes("timeout") || c.includes("could not resolve host") || c.includes("failed to connect") || c.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (o.includes("GH_COMMAND_FAILED") || o.includes("GIT_COMMAND_FAILED"))
    return c.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const d = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !d || Kt.test(d) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : d;
}
function ut(t, a) {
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
function Cs({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: n,
  busy: o,
  statusMessage: c,
  onClose: d,
  onBindProject: y,
  onRunAction: h
}) {
  const [v, b] = u.useState(s?.repoFullName ?? ""), [k, _] = u.useState("variant/warm-cut"), [L, U] = u.useState("保存 15s 品牌大片剪辑版本"), D = u.useRef(s?.repoFullName);
  if (u.useEffect(() => {
    const S = s?.repoFullName;
    S && S !== D.current && (D.current = S, b((x) => x.trim().length === 0 ? S : x));
  }, [s?.repoFullName]), !t) return null;
  const C = s?.status ?? "not_connected", T = s?.pendingChangeSummary ?? [], M = {
    repoSlug: v,
    commitMessage: L,
    branchName: k
  }, B = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, V = c ? Kt.test(c) ? ts(c) : c.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": C,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: es[C] ?? C })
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
        C === "auth_required" && /* @__PURE__ */ e.jsxs(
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
          B && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: B })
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
                value: v,
                onChange: (S) => b(S.target.value)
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
                value: L,
                onChange: (S) => U(S.target.value)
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
                onChange: (S) => _(S.target.value)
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
                ut("init_backup", M)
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
                ut("connect_repo", M)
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
                ut("commit_version", M)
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
                ut("create_variant_branch", M)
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
                ut("open_review_pr", M)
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
function ws({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: n,
  boundProjectPath: o,
  diagnostics: c,
  statusNote: d,
  onClose: y,
  onOpenProjectFile: h,
  onSaveProjectFile: v,
  onOpenModelSettings: b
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
              onClick: y,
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
          v && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: v,
              children: "保存工程"
            }
          ),
          b && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                y(), b();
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
          c && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: c.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: c.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                c.platform,
                " / ",
                c.arch
              ] })
            ] })
          ] })
        ] }),
        d && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: d })
      ]
    }
  ) : null;
}
const as = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function Ss({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: n = t.exportManifests,
  outputDir: o = ".work/renders",
  provider: c,
  onClose: d,
  onPlanExport: y
}) {
  const [h, v] = u.useState(s), [b, k] = u.useState(!0), [_, L] = u.useState(!0), [U, D] = u.useState(
    "relative"
  ), [C, T] = u.useState("h264_videotoolbox"), [M, B] = u.useState(!1), V = C === "prores_ks" && M, S = u.useMemo(
    () => Ia(t, h, {
      otio: { includeTakeCandidates: b },
      fcpxml: { includeSubtitles: _, mediaPathMode: U },
      localRender: {
        videoCodec: C,
        container: C === "prores_ks" ? "mov" : "mp4",
        audioCodec: C === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${C === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: V ? "straight" : "none",
      outputDir: o,
      provider: c
    }),
    [
      t,
      h,
      b,
      _,
      U,
      C,
      V,
      o,
      c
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
                        className: `badge ${S.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: S.validationValid ? "Validated" : "Validation Failed"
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
                children: Sa.map((x) => {
                  const w = x.format === h;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": w,
                      className: `btn ${w ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => v(x.format),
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
                  h === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: b,
                        onChange: (x) => k(x.target.checked)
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
                          checked: _,
                          onChange: (x) => L(x.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: U,
                          onChange: (x) => D(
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
                  h === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: C,
                          onChange: (x) => T(
                            x.target.value
                          ),
                          children: as.map((x) => /* @__PURE__ */ e.jsx("option", { value: x.value, children: x.label }, x.value))
                        }
                      )
                    ] }),
                    C === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: M,
                          onChange: (x) => B(x.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              S.metrics.map((x) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                x.label,
                ": ",
                x.value
              ] }, x.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                S.fileName
              ] })
            ] }),
            S.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: S.warnings.map((x, w) => /* @__PURE__ */ e.jsx("div", { children: x }, w))
              }
            ),
            S.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: S.validationIssues.map((x, w) => /* @__PURE__ */ e.jsx("div", { children: x }, w))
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
                children: S.content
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
                    S.title,
                    " (",
                    S.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: y && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !S.validationValid,
                      onClick: () => y(h),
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
const ss = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], St = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
};
function ns(t) {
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
function _s({
  open: t,
  locale: a,
  modelPoolConfig: s = ma,
  budgetGuard: n = Ut,
  costLedger: o = [],
  cycleSpentUsd: c,
  currentRunSpentUsd: d = 0,
  initialVaultRecords: y,
  initialEncryptionAvailable: h = !0,
  onClose: v,
  onUpdateModelPool: b,
  onUpdateBudgetGuard: k,
  onListVaultSecrets: _,
  onUpsertVaultSecret: L,
  onDeleteVaultSecret: U,
  onVerifyVaultSecret: D
}) {
  const [C, T] = u.useState("fal"), [M, B] = u.useState(y ?? []), [V, S] = u.useState(
    h
  ), [x, w] = u.useState(""), [H, R] = u.useState(!1), [l, p] = u.useState(null), [Z, le] = u.useState(!1), [ie, Y] = u.useState(""), [te, ae] = u.useState(""), [Ce, we] = u.useState(
    "video"
  ), [Ie, xe] = u.useState("0.28"), [$, X] = u.useState(
    null
  ), [se, ge] = u.useState(
    n.runCostCapUsd.toFixed(2)
  ), [fe, ve] = u.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [Te, $e] = u.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [Ne, Ge] = u.useState(
    n.cyclePeriod
  ), [De, Pe] = u.useState(null);
  u.useEffect(() => {
    ge(n.runCostCapUsd.toFixed(2)), ve(n.projectCostCapUsd.toFixed(2)), $e(n.cycleCostCapUsd.toFixed(2)), Ge(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), u.useEffect(() => {
    if (!t || !_) return;
    let m = !0;
    return _().then((G) => {
      m && (S(G.encryptionAvailable), B(G.records));
    }).catch(() => {
    }), () => {
      m = !1;
    };
  }, [t, _]);
  const Ke = u.useMemo(
    () => ua(
      s.customFalEndpoints,
      ha
    ),
    [s.customFalEndpoints]
  ), je = u.useMemo(
    () => zt(o),
    [o]
  ), ye = Math.max(c ?? 0, je), re = u.useMemo(
    () => pa({
      budgetGuard: n,
      runSpentUsd: d,
      projectSpentUsd: je,
      cycleSpentUsd: ye
    }),
    [n, d, je, ye]
  );
  if (!t) return null;
  const oe = M.find((m) => m.providerId === C) ?? null, me = async () => {
    if (!_) return;
    const m = await _();
    S(m.encryptionAvailable), B(m.records);
  }, pe = async () => {
    const m = x.trim();
    if (!m) {
      p("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!L) {
      p("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    R(!0), p(null);
    try {
      const G = await L({
        providerId: C,
        rawApiKey: m
      });
      w(""), p(G.messageZh), G.ok && G.record ? B((z) => [
        ...z.filter((de) => de.providerId !== G.record.providerId),
        G.record
      ]) : await me();
    } finally {
      R(!1);
    }
  }, ce = async () => {
    if (!D) {
      p("当前预览环境未连接连通性测试通道。");
      return;
    }
    R(!0), p(null);
    try {
      const m = await D(C);
      p(m.messageZh), m.record ? B((G) => [
        ...G.filter((z) => z.providerId !== m.record.providerId),
        m.record
      ]) : await me();
    } finally {
      R(!1);
    }
  }, qe = async () => {
    if (U) {
      R(!0), p(null);
      try {
        await U(C), B(
          (m) => m.filter((G) => G.providerId !== C)
        ), w(""), p(`已清除 ${C} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        R(!1);
      }
    }
  }, Be = (m) => {
    const z = s.enabledModelIds.includes(m) ? s.enabledModelIds.filter((de) => de !== m) : [...s.enabledModelIds, m];
    b({ enabledModelIds: z });
  }, he = () => {
    X(null);
    const m = ie.trim().toLowerCase();
    if (!ba(m)) {
      X(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const G = Number(Ie);
    if (!Number.isFinite(G) || G < 0 || G > 100) {
      X("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const z = xa.parse({
      modelId: m,
      displayName: te.trim() || `自定义 · ${m}`,
      modality: Ce,
      isCustomEndpoint: !0,
      supportsImageToVideo: Ce === "video",
      estimatedUnitCostUsd: G,
      typicalLatencySec: Ce === "video" ? 30 : 6,
      strengthTags: Ce === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), de = [
      ...s.customFalEndpoints.filter(
        (et) => et.modelId !== z.modelId
      ),
      z
    ], rt = s.enabledModelIds.includes(z.modelId) ? s.enabledModelIds : [...s.enabledModelIds, z.modelId];
    b({
      customFalEndpoints: de,
      enabledModelIds: rt
    }), Y(""), ae(""), le(!1);
  }, O = (m) => {
    b(m === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : m === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, ee = () => {
    const m = Number(se), G = Number(fe), z = Number(Te), de = va.safeParse({
      ...n,
      runCostCapUsd: m,
      projectCostCapUsd: G,
      cycleCostCapUsd: z,
      cyclePeriod: Ne,
      autoFallbackToAskOnCap: !0
    });
    if (!de.success) {
      Pe({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    k(de.data), Pe({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${de.data.runCostCapUsd.toFixed(2)} / 工程 $${de.data.projectCostCapUsd.toFixed(2)} / ${St[de.data.cyclePeriod]} $${de.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Fe = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Le = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: re.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: re.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${St[re.cyclePeriod]}）`,
      usage: re.cycle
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
              onClick: v,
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: ss.map((m) => {
                  const G = M.find((z) => z.providerId === m.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": C === m.id,
                      "data-testid": `vault-provider-tab-${m.id}`,
                      className: `ovs-provider-tab ${C === m.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        T(m.id), w(""), p(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: m.labelZh }),
                        G && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    m.id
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
                        const m = ns(
                          oe.verifyStatus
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
                  C,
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
                      placeholder: C === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${C} API Key（硬件加密，永不写入工程文件）`,
                      value: x,
                      onChange: (m) => w(m.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: H,
                      onClick: () => void pe(),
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
                      onClick: () => void ce(),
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
                      onClick: () => void qe(),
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
                        onChange: (m) => b({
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
                          className: `ovs-mode-pill ${Fe === m.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => O(m.id),
                          children: m.label
                        },
                        m.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Ke.map((m) => {
                  const G = s.enabledModelIds.includes(
                    m.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${G ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${m.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: G,
                            onChange: () => Be(m.modelId)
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
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: m.modelId,
                                children: m.modelId
                              }
                            ),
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
                        le((m) => !m), X(null);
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
                Z && /* @__PURE__ */ e.jsxs(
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
                          value: ie,
                          onChange: (m) => Y(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: te,
                          onChange: (m) => ae(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: Ce,
                          onChange: (m) => we(m.target.value),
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
                          value: Ie,
                          onChange: (m) => xe(m.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: he,
                          children: "确认添加"
                        }
                      ),
                      $ && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: $ })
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
                          className: `ovs-mode-pill ${Ne === m ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ge(m),
                          children: St[m]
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
                        value: se,
                        onChange: (m) => ge(m.target.value)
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
                        value: fe,
                        onChange: (m) => ve(m.target.value)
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
                        value: Te,
                        onChange: (m) => $e(m.target.value)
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
                De && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: De.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: De.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Le.map(({ key: m, labelZh: G, usage: z }) => {
                  const de = Math.min(100, Math.round(z.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${m}`,
                      "data-tone": z.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: G }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            z.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            z.capUsd.toFixed(2),
                            " · 剩余 $",
                            z.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${z.tone}`,
                            style: { width: `${de}%` }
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
function Is({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: n,
  probeDurationMs: o,
  refreshing: c = !1,
  statusMessage: d = null,
  onClose: y,
  onRefresh: h,
  onAuthorizeBot: v,
  onSetDefaultLead: b,
  onProposeNewBot: k
}) {
  const [_, L] = u.useState(!1), [U, D] = u.useState(!1), [C, T] = u.useState("VideoDirectorBot"), [M, B] = u.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (!t) return null;
  const V = s.filter((l) => l.origin === "orca_real_bot"), S = V.filter(
    (l) => l.linkState === "linked_ready" || l.linkState === "needs_mcp_setup"
  ), x = V.filter(
    (l) => l.linkState === "capable_unbound"
  ), w = V.filter(
    (l) => l.linkState === "unrelated_hidden"
  ), H = s.filter(
    (l) => l.origin === "builtin_local_perspective"
  ), R = (l) => {
    l.preventDefault();
    const p = C.trim(), Z = M.trim();
    !p || !Z || k(p, Z);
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
                disabled: c,
                onClick: h,
                children: c ? "刷新中…" : "刷新发现"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "data-testid": "close-manage-bots-drawer-btn",
                "aria-label": "关闭",
                onClick: y,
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: S.length })
                ] }),
                S.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: H.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（0-MCP 离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: S.map((l) => {
                  const p = l.botId === n, Z = l.linkState === "linked_ready" && !l.paused;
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
                              className: `aio-status-dot ${Z ? "dot-ok" : l.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: l.displayName }),
                              p && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              l.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              l.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: l.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          l.linkState === "linked_ready" && !p && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${l.botId}`,
                              onClick: () => b(l.botId),
                              children: "设为默认"
                            }
                          ),
                          l.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${l.botId}`,
                              onClick: () => v(l.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${l.botId}`,
                              onClick: () => v(l.botId, "unbind"),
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
                          onClick: () => v(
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
                    "aria-expanded": _,
                    onClick: () => L((l) => !l),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        w.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: _ ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                _ && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: w.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : w.map((l) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => v(l.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: U ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: R,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: C,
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
                    value: M,
                    onChange: (l) => B(l.target.value)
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
function is(t) {
  return Qe[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Ts({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: n,
  activeExecutionPlan: o,
  conflictSessions: c,
  autoApprovePolicy: d,
  conflictAuditLog: y,
  rolledBackAuditIds: h,
  activeComparePatchId: v,
  activeCompareCandidateId: b,
  onClose: k,
  onAcceptPatch: _,
  onRejectPatch: L,
  onToggleComparePatch: U,
  onSelectNeedsMeOption: D,
  onFreeformNeedsMeReply: C,
  onToggleSplitCompareCandidate: T,
  onToggleAutoApprovePolicy: M,
  onRollbackConflictAudit: B
}) {
  if (!t) return null;
  const V = new Set(h), S = [...y].reverse().find((x) => !V.has(x.auditId));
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
              onClick: k,
              children: "×"
            }
          )
        ] }),
        n.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: n.map((x) => {
              const w = x.conflictId ? c.find((H) => H.conflictId === x.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Gt,
                {
                  locale: a,
                  card: x,
                  activePlan: o,
                  conflictSession: w,
                  autoApprovePolicy: d,
                  conflictAuditLog: y,
                  rolledBackAuditIds: h,
                  activeCompareCandidateId: b,
                  onSelectOption: D,
                  onFreeformReply: C,
                  onToggleSplitComparePatch: T,
                  onToggleAutoApprovePolicy: M,
                  onRollbackConflictAudit: B
                },
                x.decisionId
              );
            })
          }
        ),
        S && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                S.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => B(S.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((x) => {
          const w = is(x.authorBotId), H = v === x.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${x.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: x.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${x.patchId}`,
                      onClick: () => _(x.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${H ? "aio-btn-active" : ""}`,
                      onClick: () => U(x.patchId),
                      children: H ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => L(x.patchId),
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
  vs as A,
  wa as B,
  bs as D,
  Ss as E,
  Cs as G,
  hs as I,
  gs as M,
  ks as O,
  Ts as P,
  ws as S,
  Ot as W,
  ms as a,
  Ia as b,
  Dt as c,
  $a as d,
  ps as e,
  us as f,
  Ns as g,
  js as h,
  Zt as i,
  ys as j,
  fs as k,
  _s as l,
  Is as m,
  ts as n,
  cs as p,
  At as r,
  xs as s
};
