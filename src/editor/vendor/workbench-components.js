/* Bundled offline from IcestoneTech/video-studio-core@31881ddd37237b5f14423121ccd0c5c4f3a49dc5 (@ovs/workbench-ui) */
import { J as Ht, n as $a, q as Ea, K as At, f as st, x as ha, u as Ot, M as Fa, N as Da, Q as Ra, U as za, e as Yt, X as yt, Y as It, Z as Jt, _ as Qt, $ as Aa, a0 as ba, a1 as Oa, a2 as Pa, a3 as va, a4 as La, a5 as Ba, a6 as Ha, a7 as Ua, a8 as Va, a9 as Wa, aa as Za, ab as Ka, ac as Ga, ad as Xa, ae as qa, af as Ft } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Ya, e as Ja, N as Qa, g as es, r as ts, W as as, p as ss } from "./ovs-engines.js";
const ns = Ya();
function Pt(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const i of [...t, ...ns])
    a.has(i.id) || (a.add(i.id), s.push(i));
  return s;
}
function ea(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Ja(t) };
  } catch (a) {
    return a instanceof Qa ? {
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
function ta() {
  return new as();
}
function on(t) {
  return ss(t);
}
function aa(t) {
  const a = t.width ?? 320, s = t.height ?? 180, i = es(a, s, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), l = Pt(t.luts);
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: i,
    luts: l
  }) : ts(
    {
      graph: t.graph,
      sourceFrame: i,
      luts: l
    },
    t.capability
  );
}
const is = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let xa = null;
function fa(t, a = {}) {
  const s = a.videoCodec ?? "h264_videotoolbox", i = a.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: i,
    videoCodec: s,
    audioCodec: a.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: a.width ?? t.settings.width,
    height: a.height ?? t.settings.height,
    fps: a.fps ?? t.settings.fps,
    bitrateKbps: a.bitrateKbps ?? 18e3,
    pixelFormat: a.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: a.outputFileName ?? `${t.id}-rev${t.revision}.${i}`
  };
}
function os(t, a, s) {
  const i = `${t.id}-rev${t.revision}`, l = t.tracks.filter(
    (S) => S.kind !== "take-candidates"
  ), c = t.tracks.length - l.length, m = l.reduce(
    (S, F) => S + F.clips.length,
    0
  ), j = t.tracks.reduce((S, F) => S + F.clips.length, 0);
  if (a === "otio") {
    const S = sa(t, "otio", s);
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
          manifest: S,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: j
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
        { label: "Clips", value: String(j) },
        { label: "Schema", value: `OTIO ${S.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const S = sa(t, "fcpxml", s);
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
          manifest: S,
          nonLeakagePolicy: {
            committedTracks: l.length,
            committedClips: m,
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
        { label: "Committed Tracks", value: String(l.length) },
        { label: "Committed Clips", value: String(m) },
        {
          label: "Excluded Take Tracks",
          value: String(c)
        }
      ]
    };
  }
  const x = fa(t, s.localRender), h = s.alphaMode ?? "none", f = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: x.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: f,
        alphaMode: h,
        localRender: x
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
      { label: "Codec", value: x.videoCodec },
      { label: "Container", value: x.container },
      { label: "Alpha", value: h }
    ]
  };
}
function rs(t, a, s = {}) {
  const i = s.provider !== void 0 ? s.provider : xa;
  if (!i)
    return os(t, a, s);
  const l = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const x = i.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), h = i.validateOtioDocument(x.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${l}.otio`,
      mimeType: "application/json",
      content: x.json,
      validationValid: h.valid,
      validationIssues: h.issues.map((f) => `${f.path}: ${f.message}`),
      warnings: x.warnings,
      metrics: [
        { label: "Tracks", value: String(h.summary.trackCount) },
        { label: "Clips", value: String(h.summary.clipCount) },
        { label: "Gaps", value: String(h.summary.gapCount) },
        { label: "Markers", value: String(h.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const x = i.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), h = i.validateFcpxmlDocument(
      x.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${l}.fcpxml`,
      mimeType: "application/xml",
      content: x.xml,
      validationValid: h.valid,
      validationIssues: h.issues.map((f) => `${f.path}: ${f.message}`),
      warnings: x.warnings,
      metrics: [
        { label: "Resources", value: String(x.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            x.summary.committedVideoClips + x.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(x.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(x.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const c = i.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), m = i.planFfmpegRender(t, c, {
    outputDir: s.outputDir ?? ".work/renders",
    alphaMode: s.alphaMode
  }), j = [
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
    format: a,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: c.outputFileName,
    mimeType: "text/plain",
    content: j.join(`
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
function sa(t, a, s = {}) {
  const i = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, l = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return Ht.parse({
      id: i,
      projectId: t.id,
      projectRevision: t.revision,
      format: "otio",
      otio: {
        schemaVersion: s.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
        includeMarkers: s.otio?.includeMarkers ?? !0,
        prettyPrint: s.otio?.prettyPrint ?? !0
      },
      createdAt: l
    });
  if (a === "fcpxml")
    return Ht.parse({
      id: i,
      projectId: t.id,
      projectRevision: t.revision,
      format: "fcpxml",
      fcpxml: {
        version: s.fcpxml?.version ?? "1.10",
        targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: l
    });
  const c = s.provider !== void 0 ? s.provider : xa, m = c ? c.createDefaultLocalRenderSpec(t, s.localRender) : fa(t, s.localRender);
  return Ht.parse({
    id: i,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: m,
    createdAt: l
  });
}
const Rt = 0.25, zt = 8, Ut = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function ls(t, a) {
  const s = Ot(t), i = Ot(a);
  return s.num === i.num && s.den === i.den;
}
function Kt(t, a) {
  return ls(t.rate, a) ? { value: t.value, rate: a } : ha(t, a, "nearest");
}
function rn(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((i) => i.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function xt(t, a) {
  return Kt(t.sourceRange.duration, a).value;
}
function ds(t, a = 15) {
  const s = t.settings.fps, i = Math.max(1, Math.round(s));
  let l = i * a;
  for (const c of t.tracks)
    for (const m of c.clips) {
      const j = m.timelineStart.value + xt(m, s);
      j > l && (l = j);
    }
  return Math.max(i, l);
}
function na(t, a) {
  if (a === "in")
    return Ut.find((i) => i > t + 1e-6) ?? zt;
  for (let s = Ut.length - 1; s >= 0; s--) {
    const i = Ut[s];
    if (i < t - 1e-6)
      return i;
  }
  return Rt;
}
function cs(t) {
  const a = t.settings.fps, s = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const l of i.markers)
        if (l.kind === "beat" && l.beat) {
          const c = Kt(l.time, a);
          c.value >= 0 && s.push({
            id: l.beat.id,
            frame: c.value,
            time: c,
            isDownbeat: l.beat.isDownbeat,
            strength: l.beat.strength,
            barIndex: l.beat.barIndex,
            beatIndex: l.beat.beatIndex,
            trackId: i.id,
            clipId: null
          });
        }
      for (const l of i.clips) {
        if (!l.enabled) continue;
        const c = Kt(l.sourceRange.duration, a);
        for (const m of l.beatMarkers) {
          if (m.time.value < 0 || $a(m.time, c) > 0) continue;
          const j = Ea(l.timelineStart, m.time, a);
          j.value >= 0 && s.push({
            id: m.id,
            frame: j.value,
            time: j,
            isDownbeat: m.isDownbeat,
            strength: m.strength,
            barIndex: m.barIndex,
            beatIndex: m.beatIndex,
            trackId: i.id,
            clipId: l.id
          });
        }
      }
    }
  return s.sort((i, l) => i.frame !== l.frame ? i.frame - l.frame : i.isDownbeat !== l.isDownbeat ? i.isDownbeat ? -1 : 1 : i.strength !== l.strength ? l.strength - i.strength : i.id.localeCompare(l.id)), s;
}
function us(t, a, s) {
  const i = Math.max(1, Math.round(a)), l = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, c = Math.max(1, Math.round(i * l)), m = Math.max(1, Math.round(c / 4)), j = [];
  for (let x = 0; x <= t; x += m) {
    const h = x % c === 0;
    j.push({
      frame: x,
      pct: Math.min(100, x / Math.max(1, t) * 100),
      label: h ? At(st(x, a)) : "",
      isMajor: h
    });
  }
  return j;
}
function ms(t, a = 48) {
  let s = 2166136261;
  for (let c = 0; c < t.length; c++)
    s ^= t.charCodeAt(c), s = Math.imul(s, 16777619);
  const i = [], l = Math.max(8, a);
  for (let c = 0; c < l; c++) {
    s = Math.imul(s ^ c + 1, 1664525) + 1013904223;
    const m = (s >>> 0) % 1e3 / 1e3, j = 0.5 + 0.5 * Math.sin(c / l * Math.PI * 6), x = 0.2 + (0.45 * m + 0.3 * j);
    i.push(Number(Math.min(0.95, Math.max(0.18, x)).toFixed(3)));
  }
  return i;
}
function ln(t) {
  return Fa(t);
}
function dn(t, a) {
  return Da(t, a);
}
const ia = Object.freeze([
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
]), cn = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), un = Object.freeze([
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
function mn(t, a = 120, s = 48e3) {
  const i = Math.max(1, Math.min(30, t)), l = Math.max(60, Math.min(200, a)), c = Math.round(i * s), m = new Float32Array(c), j = Math.round(60 / l * s), x = Math.round(0.025 * s);
  for (let h = 0; h < c; h += j) {
    const f = Math.min(c, h + x);
    for (let S = h; S < f; S += 1) {
      const F = 1 - (S - h) / x, Z = (S - h) / s;
      m[S] = 0.85 * F * Math.sin(2 * Math.PI * 120 * Z);
    }
  }
  return m;
}
const ga = "ovs.workbench.layout.v1", Na = 356, ps = 260, hs = 580, ya = 312, bs = 240, vs = 540, ja = 260, xs = 168, fs = 220, gs = 260, ka = {
  compact: 38,
  standard: 52,
  wide: 74
};
function ct(t, a, s) {
  const i = Math.max(a, s), l = Math.round(t);
  return Math.max(a, Math.min(i, l));
}
function Ca(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function Ns(t, a) {
  const s = Number.isFinite(t) && t > 0 ? t : 1440, i = Number.isFinite(a) && a > 0 ? a : 900, l = Math.min(hs, Math.floor(s * 0.45)), c = Math.max(180, l), m = Math.min(ps, c), j = Math.min(vs, Math.floor(s * 0.4)), x = Math.max(180, j), h = Math.min(bs, x), f = Math.max(
    fs,
    Math.floor(i - gs)
  ), S = Math.min(xs, f);
  return {
    leftMin: m,
    leftMax: c,
    rightMin: h,
    rightMax: x,
    timelineMin: S,
    timelineMax: f
  };
}
function ys() {
  const t = {
    leftHubWidth: Na,
    rightDrawerWidth: ya,
    timelineHeight: ja,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(ga);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const i = s, l = typeof i.leftHubWidth == "number" && Number.isFinite(i.leftHubWidth) && i.leftHubWidth > 0 ? Math.round(i.leftHubWidth) : t.leftHubWidth, c = typeof i.rightDrawerWidth == "number" && Number.isFinite(i.rightDrawerWidth) && i.rightDrawerWidth > 0 ? Math.round(i.rightDrawerWidth) : t.rightDrawerWidth, m = typeof i.timelineHeight == "number" && Number.isFinite(i.timelineHeight) && i.timelineHeight > 0 ? Math.round(i.timelineHeight) : t.timelineHeight, j = Ca(i.trackDensity) ? i.trackDensity : t.trackDensity;
    return {
      leftHubWidth: l,
      rightDrawerWidth: c,
      timelineHeight: m,
      trackDensity: j
    };
  } catch {
    return t;
  }
}
function js(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        ga,
        JSON.stringify({
          leftHubWidth: t.leftHubWidth,
          rightDrawerWidth: t.rightDrawerWidth,
          timelineHeight: t.timelineHeight,
          trackDensity: t.trackDensity
        })
      );
    } catch {
    }
}
function oa() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function pn(t) {
  const [a, s] = r.useState(
    () => ys()
  ), [i, l] = r.useState(() => oa()), [c, m] = r.useState("none"), [j, x] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const p = () => {
      const J = t.current?.getBoundingClientRect(), le = oa(), ie = J && Number.isFinite(J.width) && J.width > 0 ? Math.round(J.width) : le.width, q = J && Number.isFinite(J.height) && J.height > 0 ? Math.round(J.height) : le.height;
      l(
        (oe) => oe.width === ie && oe.height === q ? oe : { width: ie, height: q }
      );
    };
    p(), window.addEventListener("resize", p);
    let $ = null;
    return typeof ResizeObserver < "u" && t.current && ($ = new ResizeObserver((H) => {
      const J = H[0];
      if (!J) return;
      const { width: le, height: ie } = J.contentRect;
      if (le > 0 && ie > 0) {
        const q = Math.round(le), oe = Math.round(ie);
        l(
          (ne) => ne.width === q && ne.height === oe ? ne : { width: q, height: oe }
        );
      }
    }), $.observe(t.current)), () => {
      window.removeEventListener("resize", p), $?.disconnect();
    };
  }, [t]);
  const h = r.useMemo(
    () => Ns(i.width, i.height),
    [i.width, i.height]
  ), f = ct(
    a.leftHubWidth,
    h.leftMin,
    h.leftMax
  ), S = ct(
    a.rightDrawerWidth,
    h.rightMin,
    h.rightMax
  ), F = ct(
    a.timelineHeight,
    h.timelineMin,
    h.timelineMax
  ), Z = a.trackDensity, Y = ka[Z], A = r.useCallback(
    (p) => {
      s(($) => {
        const H = p($);
        return js(H), H;
      });
    },
    []
  ), D = r.useCallback(
    (p) => {
      if (!Number.isFinite(p)) return;
      const $ = ct(p, h.leftMin, h.leftMax);
      A(
        (H) => H.leftHubWidth === $ ? H : { ...H, leftHubWidth: $ }
      );
    },
    [h.leftMin, h.leftMax, A]
  ), P = r.useCallback(() => {
    const p = ct(
      Na,
      h.leftMin,
      h.leftMax
    );
    A(($) => ({ ...$, leftHubWidth: p }));
  }, [h.leftMin, h.leftMax, A]), X = r.useCallback(
    (p) => {
      if (!Number.isFinite(p)) return;
      const $ = ct(p, h.rightMin, h.rightMax);
      A(
        (H) => H.rightDrawerWidth === $ ? H : { ...H, rightDrawerWidth: $ }
      );
    },
    [h.rightMin, h.rightMax, A]
  ), L = r.useCallback(() => {
    const p = ct(
      ya,
      h.rightMin,
      h.rightMax
    );
    A(($) => ({ ...$, rightDrawerWidth: p }));
  }, [h.rightMin, h.rightMax, A]), I = r.useCallback(
    (p) => {
      if (!Number.isFinite(p)) return;
      const $ = ct(
        p,
        h.timelineMin,
        h.timelineMax
      );
      A(
        (H) => H.timelineHeight === $ ? H : { ...H, timelineHeight: $ }
      );
    },
    [h.timelineMin, h.timelineMax, A]
  ), _ = r.useCallback(() => {
    const p = ct(
      ja,
      h.timelineMin,
      h.timelineMax
    );
    A(($) => ({ ...$, timelineHeight: p }));
  }, [h.timelineMin, h.timelineMax, A]), N = r.useCallback(
    (p) => {
      Ca(p) && A(
        ($) => $.trackDensity === p ? $ : { ...$, trackDensity: p }
      );
    },
    [A]
  ), M = r.useCallback(() => {
    m((p) => p === "preview" ? "none" : "preview");
  }, []), K = r.useCallback(() => {
    m((p) => p === "timeline" ? "none" : "timeline");
  }, []), R = r.useCallback(() => {
    m("none");
  }, []), g = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${f}px`,
      "--aio-right-drawer-width": `${S}px`,
      "--aio-timeline-height": `${F}px`,
      "--aio-track-row-height": `${Y}px`
    }),
    [f, S, F, Y]
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: S,
    timelineHeight: F,
    trackDensity: Z,
    trackRowHeight: Y,
    bounds: h,
    expandedZone: c,
    isResizing: j,
    layoutStyle: g,
    setLeftHubWidth: D,
    resetLeftHubWidth: P,
    setRightDrawerWidth: X,
    resetRightDrawerWidth: L,
    setTimelineHeight: I,
    resetTimelineHeight: _,
    setTrackDensity: N,
    toggleExpandPreview: M,
    toggleExpandTimeline: K,
    restoreExpandedZone: R,
    setIsResizing: x
  };
}
const ks = 16;
function hn({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: i,
  min: l,
  max: c,
  reverseDelta: m = !1,
  stepPx: j = ks,
  title: x,
  onResizeStart: h,
  onResize: f,
  onResizeEnd: S,
  onReset: F
}) {
  const [Z, Y] = r.useState(!1), A = r.useRef(null), D = r.useRef({
    min: l,
    max: c,
    reverseDelta: m,
    orientation: a,
    onResize: f,
    onResizeEnd: S
  });
  D.current = {
    min: l,
    max: c,
    reverseDelta: m,
    orientation: a,
    onResize: f,
    onResizeEnd: S
  };
  const P = r.useCallback(() => {
    const I = A.current;
    if (I) {
      if (A.current = null, I.cleanup(), I.captureElement && typeof I.captureElement.releasePointerCapture == "function")
        try {
          I.captureElement.releasePointerCapture(I.pointerId);
        } catch {
        }
      Y(!1), D.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    P();
  }, [P]);
  const X = (I) => {
    if (typeof I.button == "number" && I.button !== 0) return;
    I.preventDefault(), I.stopPropagation(), P();
    const _ = I.currentTarget;
    if (typeof _.setPointerCapture == "function")
      try {
        _.setPointerCapture(I.pointerId);
      } catch {
      }
    const N = a === "vertical" ? I.clientX : I.clientY, M = i, K = (g) => {
      const p = g, $ = D.current, H = $.orientation === "vertical" ? p.clientX : p.clientY;
      if (!Number.isFinite(H)) return;
      const J = H - N, le = $.reverseDelta ? -J : J, ie = Math.max(
        $.min,
        Math.min(Math.max($.min, $.max), Math.round(M + le))
      );
      $.onResize(ie);
    }, R = () => {
      P();
    };
    typeof window < "u" && (window.addEventListener("pointermove", K), window.addEventListener("pointerup", R), window.addEventListener("pointercancel", R), window.addEventListener("blur", R)), A.current = {
      startPos: N,
      startValue: M,
      pointerId: I.pointerId,
      captureElement: _,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", K), window.removeEventListener("pointerup", R), window.removeEventListener("pointercancel", R), window.removeEventListener("blur", R));
      }
    }, Y(!0), h?.();
  }, L = (I) => {
    let _ = 0;
    if (a === "vertical" ? I.key === "ArrowRight" ? _ = 1 : I.key === "ArrowLeft" && (_ = -1) : I.key === "ArrowDown" ? _ = 1 : I.key === "ArrowUp" && (_ = -1), _ === 0) return;
    I.preventDefault();
    const N = (m ? -_ : _) * j, M = Math.max(
      l,
      Math.min(Math.max(l, c), Math.round(i + N))
    );
    f(M);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": a,
      "aria-label": s,
      "aria-valuemin": l,
      "aria-valuemax": Math.max(l, c),
      "aria-valuenow": Math.round(i),
      tabIndex: 0,
      title: x ?? s,
      "data-testid": t,
      "data-dragging": Z ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${Z ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: X,
      onKeyDown: L,
      onDoubleClick: (I) => {
        I.preventDefault(), I.stopPropagation(), F();
      }
    }
  );
}
function Cs(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function ws(t, a, s, i, l, c) {
  if (c > 0)
    return `Orca Bots · Needs Me ${c}`;
  if (l > 0)
    return t === "zh-CN" ? `Orca Bots · ${l} 条待采纳` : `Orca Bots · ${l} pending`;
  const m = s?.liveSyncPhase;
  return m === "bots_active" || i > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(i, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(i, s?.connectedBotNames.length ?? 0)} live` : m === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : m === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Ss(t, a) {
  const s = a?.status ?? "not_connected", i = a?.branch ? ` · ${a.branch}` : "", l = a?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return {
        label: `GitHub${i || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: l > 0 ? `GitHub${i} · ${l}` : `GitHub${i || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function bn({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: l = null,
  splitCompareOpen: c = !1,
  pluginProposalsOpen: m = !1,
  orcaConnection: j,
  orcaHostProbe: x,
  activeBotCount: h,
  pendingProposalCount: f,
  pendingNeedsMeCount: S = 0,
  githubBinding: F,
  orcaPopoverOpen: Z,
  githubPopoverOpen: Y,
  systemPopoverOpen: A,
  onRenameProject: D,
  onToggleOrcaPopover: P,
  onToggleGitHubPopover: X,
  onToggleSplitCompare: L,
  onTogglePluginProposals: I,
  onOpenExportModal: _,
  onToggleLocale: N,
  onToggleSystemPopover: M
}) {
  const [K, R] = r.useState(!1), [g, p] = r.useState(t), $ = () => {
    R(!1);
    const q = g.trim();
    q && q !== t ? D(q) : p(t);
  }, H = Cs(x, j), J = ws(
    a,
    x,
    j,
    h,
    f,
    S
  ), le = Ss(a, F), ie = f + S;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          K ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: g,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (q) => p(q.target.value),
              onBlur: $,
              onKeyDown: (q) => {
                q.key === "Enter" && $(), q.key === "Escape" && (p(t), R(!1));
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${H}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  i ?? "Orca 原生协作群",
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
              onClick: I,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${ie})` : `Proposals / Needs Me (${ie})` })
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
              onClick: L,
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
              onClick: _,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${A ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": A,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: M,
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
              className: `aio-pill-btn ${Z ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": Z,
              "aria-haspopup": "dialog",
              onClick: P,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${H}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: J })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${Y ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": Y,
              "aria-haspopup": "dialog",
              onClick: X,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${le.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: le.label })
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
              onClick: _,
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
              onClick: N,
              children: a === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${A ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": A,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: M,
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
const Is = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function _s(t, a, s) {
  const i = s?.x ?? 0.5, l = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + i * 80),
      y: Math.round(555 + l * 24)
    };
  const c = Is[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(c.x + (i - 0.5) * 90),
    y: Math.round(c.y + (l - 0.5) * 40)
  };
}
function Ms(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const i = a.targetAnchor.replace(/"/g, '\\"'), l = t.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (l) {
      const c = t.getBoundingClientRect(), m = l.getBoundingClientRect();
      if (m.width > 0 && m.height > 0) {
        const j = a.relativeOffset?.x ?? 0.5, x = a.relativeOffset?.y ?? 0.5, h = m.left - c.left + m.width * j, f = m.top - c.top + m.height * x, S = Math.max(24, c.width - 320), F = Math.max(24, c.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(S, h))),
          y: Math.round(Math.max(12, Math.min(F, f)))
        };
      }
    }
  }
  return _s(a.targetAnchor, s, a.relativeOffset);
}
function wa(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const i = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= i;
}
function vn({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: i
}) {
  const [l, c] = r.useState(
    () => i ?? Date.now()
  ), [m, j] = r.useState(0), x = i ?? l;
  r.useEffect(() => {
    if (i !== void 0 || t.length === 0) return;
    c(Date.now());
    const f = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(f);
  }, [i, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const f = () => j((F) => F + 1);
    window.addEventListener("resize", f);
    const S = typeof requestAnimationFrame == "function" ? requestAnimationFrame(f) : null;
    return () => {
      window.removeEventListener("resize", f), S !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(S);
    };
  }, [t, s]);
  const h = r.useMemo(
    () => t.filter((f) => wa(f, x)).map((f, S) => ({
      bot: f,
      point: Ms(a?.current, f, S)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, x, a, m]
  );
  return s || h.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: h.map(({ bot: f, point: S }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${f.status}`,
          "data-testid": `bot-cursor-${f.botId}`,
          "data-bot-role": f.role,
          "data-target-anchor": f.targetAnchor,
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
                    fill: f.colorHex,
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
                  background: f.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: f.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: f.actionBubbleZh })
                ]
              }
            )
          ]
        },
        f.botId
      ))
    }
  );
}
const Ts = 8;
function ra(t) {
  let a = !0, s = !1;
  const i = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, l = (x) => {
    a && t.onMove(x);
  }, c = () => {
    t.windowTarget.removeEventListener("pointermove", l), t.windowTarget.removeEventListener("pointerup", j), t.windowTarget.removeEventListener("pointercancel", m), t.windowTarget.removeEventListener("blur", m), t.windowTarget.removeEventListener("lostpointercapture", m), t.captureTarget?.removeEventListener("lostpointercapture", m);
  }, m = () => {
    if (a) {
      a = !1, c();
      try {
        t.onAbort();
      } finally {
        i();
      }
    }
  }, j = () => {
    if (a) {
      a = !1, c();
      try {
        t.onCommit();
      } catch (x) {
        t.onCommitError?.(x);
      } finally {
        i();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", l), t.windowTarget.addEventListener("pointerup", j), t.windowTarget.addEventListener("pointercancel", m), t.windowTarget.addEventListener("blur", m), t.windowTarget.addEventListener("lostpointercapture", m), t.captureTarget?.addEventListener("lostpointercapture", m), {
    isActive: () => a,
    dispose: () => {
      m();
    }
  };
}
function $s() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (a, s, i) => a === "Enter" ? t ? !1 : (t = !0, s(), !0) : a === "Escape" ? t ? !1 : (t = !0, i(), !0) : !1,
    handleExplicitSave: (a) => t ? !1 : (t = !0, a(), !0),
    handleBlur: (a, s) => t || a ? !1 : (t = !0, s(), !0)
  };
}
function Es(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Fs(t, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, i = /* @__PURE__ */ new Map();
  for (const l of t) {
    s[l.kind] += 1;
    const c = s[l.kind];
    if (l.kind === "video") {
      const m = `V${c}`;
      i.set(l.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: a === "zh-CN" ? c === 1 ? "V1 主画面" : `${m} 叠加画面` : `${m} Video`
      });
    } else if (l.kind === "take-candidates") {
      const m = `T${c}`;
      i.set(l.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: a === "zh-CN" ? `${m} 候选镜头` : `${m} Takes`
      });
    } else if (l.kind === "audio") {
      const m = `A${c}`;
      i.set(l.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: a === "zh-CN" ? c === 1 ? "A1 音乐节拍" : `${m} 辅助音频` : `${m} Audio`
      });
    } else {
      const m = `S${c}`;
      i.set(l.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: a === "zh-CN" ? `${m} 字幕轨` : `${m} Captions`
      });
    }
  }
  return i;
}
function Ds(t) {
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
function Rs(t, a) {
  const s = Math.max(1, xt(t, a)), l = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const m = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(l, m);
  }
  const c = t.metadata?.mediaDurationFrames;
  return typeof c == "number" && Number.isFinite(c) && c > 0 ? Math.max(l, Math.round(c)) : l;
}
function zs(t, a) {
  const s = t >= 0 ? "+" : "", i = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${i}s`;
}
function la(t) {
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
function xn({
  locale: t,
  project: a,
  tracks: s,
  playhead: i,
  selectedClipId: l,
  botPresence: c,
  botActions: m,
  canUndo: j = !1,
  canRedo: x = !1,
  lastTimelineError: h = null,
  nowMs: f,
  onSelectClip: S,
  onScrubPlayhead: F,
  onSplitAtPlayhead: Z,
  onSplitClipAtFrame: Y,
  onMoveClip: A,
  onTrimClip: D,
  onRippleDeleteClip: P,
  onCloseTrackGaps: X,
  onSnapCutsToBeats: L,
  onToggleTrackSolo: I,
  onToggleTrackMute: _,
  onToggleTrackLock: N,
  onAddVideoTrack: M,
  onAddAudioTrack: K,
  onInsertMediaClip: R,
  onUpsertSubtitleCue: g,
  onUndo: p,
  onRedo: $,
  onBeginTimelineTransaction: H,
  onEndTimelineTransaction: J,
  trackDensity: le,
  onChangeTrackDensity: ie,
  isExpanded: q = !1,
  onToggleExpand: oe
}) {
  const [ne, be] = r.useState("select"), [Se, y] = r.useState(!0), [ae, je] = r.useState(1), [Re, qe] = r.useState("standard"), Ue = le ?? Re, Pe = r.useCallback(
    (o) => {
      ie ? ie(o) : qe(o);
    },
    [ie]
  ), xe = r.useCallback((o) => {
    if (!Number.isFinite(o)) return 1;
    const C = Math.max(Rt, Math.min(zt, o));
    return Math.round(C * 100) / 100;
  }, []), [Me, ze] = r.useState(!1), [Te, $e] = r.useState(null), [Fe, ye] = r.useState(
    null
  ), [pe, we] = r.useState(null), [ue, fe] = r.useState(null), [Ae, Le] = r.useState(null), [Oe, De] = r.useState(
    () => f ?? Date.now()
  ), Ne = r.useRef(null), We = r.useRef(null), Ee = r.useRef(null), ke = r.useRef(null), v = r.useRef(null);
  v.current = pe;
  const u = r.useRef(null);
  u.current = ue;
  const z = r.useRef(
    $s()
  ), O = r.useRef(null), ee = r.useRef(null), Ce = f ?? Oe;
  r.useEffect(() => {
    if (f !== void 0 || c.length === 0) return;
    De(Date.now());
    const o = setInterval(() => {
      De(Date.now());
    }, 1e3);
    return () => clearInterval(o);
  }, [f, c]), r.useEffect(() => () => {
    O.current?.dispose(), O.current = null, Ee.current && clearTimeout(Ee.current), ke.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(ke.current);
  }, []);
  const de = r.useCallback((o) => {
    Le(o), Ee.current && clearTimeout(Ee.current), Ee.current = setTimeout(() => {
      Le(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!h) {
      ee.current = null;
      return;
    }
    h !== ee.current && (ee.current = h, de(h));
  }, [h, de]);
  const B = a.settings.fps, me = ds(a, 15), se = ae < 1 ? Math.max(me, Math.round(me / ae)) : me, ve = r.useMemo(
    () => s.reduce((o, C) => o + C.clips.length, 0),
    [s]
  ) === 0, Ye = r.useMemo(
    () => Fs(s, t),
    [s, t]
  ), nt = r.useMemo(() => cs(a), [a]), mt = r.useMemo(
    () => nt.filter((o) => o.isDownbeat).map((o) => o.frame),
    [nt]
  ), Je = r.useMemo(
    () => Ra(a),
    [a]
  ), jt = r.useMemo(
    () => us(se, B, ae),
    [se, B, ae]
  ), it = Math.min(
    100,
    Math.max(0, i.value / Math.max(1, se) * 100)
  );
  r.useEffect(() => {
    const o = We.current;
    if (!o) return;
    const C = (w) => {
      if (!(w.ctrlKey || w.metaKey)) return;
      w.preventDefault();
      const V = w.deltaY < 0 ? 1.2 : 1 / 1.2;
      je((G) => xe(G * V));
    };
    return o.addEventListener("wheel", C, { passive: !1 }), () => {
      o.removeEventListener("wheel", C);
    };
  }, [xe]);
  const kt = r.useCallback(
    (o) => {
      const C = o && o > 0 ? o : Ne.current?.getBoundingClientRect().width || 960, w = Math.max(1, se / Math.max(1, B));
      return Math.max(10, C / w);
    },
    [se, B]
  ), ft = r.useCallback(
    (o) => {
      const C = [];
      for (const w of s)
        for (const V of w.clips) {
          if (o && V.id === o) continue;
          const G = V.timelineStart.value, he = G + xt(V, B);
          C.push(G, he);
        }
      return C;
    },
    [s, B]
  ), Be = r.useCallback(
    (o, C) => za({
      rawFrame: o,
      snappingEnabled: Se,
      snapTolerancePx: Ts,
      zoomPxPerSec: kt(C?.laneWidthPx),
      fps: B,
      playheadFrame: C?.excludePlayhead ? -1 : i.value,
      clipEdgeFrames: ft(C?.excludeClipId),
      downbeatFrames: mt
    }),
    [
      Se,
      kt,
      B,
      i.value,
      ft,
      mt
    ]
  ), Ze = r.useCallback(
    (o) => o ? s.find((C) => C.clips.some((w) => w.id === o)) ?? null : null,
    [s]
  ), Ie = r.useCallback(
    (o) => {
      if (!o || !o.locked) return !1;
      const w = Ye.get(o.id)?.shortLabel ?? o.name;
      return de(
        t === "zh-CN" ? `「${w}」轨道已锁定，请先解锁后再编辑` : `Track "${w}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Ye, de, t]
  ), lt = r.useCallback(() => {
    if (!l) return;
    const o = Ze(l);
    Ie(o) || Z(l);
  }, [l, Ze, Ie, Z]), dt = r.useCallback(() => {
    if (!l || !P) return;
    const o = Ze(l);
    Ie(o) || (P(l), de(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    l,
    P,
    Ze,
    Ie,
    de,
    t
  ]), pt = r.useCallback(() => {
    const o = Ze(l), C = o && o.kind === "video" ? o : s.find((w) => w.kind === "video") ?? s[0];
    C && (Ie(C) || X(C.id));
  }, [l, Ze, s, Ie, X]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const o = (C) => {
      if (Es(C.target)) return;
      const w = C.key.toLowerCase();
      if ((C.metaKey || C.ctrlKey) && w === "b") {
        C.preventDefault(), lt();
        return;
      }
      if (!(C.metaKey || C.ctrlKey || C.altKey)) {
        if (C.shiftKey && w === "z") {
          C.preventDefault(), je(1);
          return;
        }
        if (w === "a" || w === "v") {
          C.preventDefault(), be("select"), $e(null);
          return;
        }
        if (w === "b") {
          C.preventDefault(), be("blade");
          return;
        }
        if (w === "n") {
          C.preventDefault(), y((V) => !V);
          return;
        }
        (C.key === "Delete" || C.key === "Backspace") && l && P && (C.preventDefault(), dt());
      }
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [
    lt,
    dt,
    l,
    P
  ]);
  const Ke = r.useCallback(
    (o, C) => {
      const w = Math.max(1, C.width), V = Math.min(1, Math.max(0, (o - C.left) / w)), G = Math.min(me, Math.round(V * se)), he = Be(G, {
        excludePlayhead: !0,
        laneWidthPx: w
      });
      ye(he.guideFrame), F(st(he.frame, B));
    },
    [me, se, Be, F, B]
  ), Ve = (o) => {
    if (o.button !== 0) return;
    const C = Ne.current;
    if (!C) return;
    o.preventDefault(), O.current?.dispose(), O.current = null;
    let w = null;
    const V = () => {
      ke.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(ke.current), ke.current = null), w = null;
    }, G = () => {
      ke.current = null, !(w === null || !Ne.current) && (Ke(w, Ne.current.getBoundingClientRect()), w = null);
    }, he = ra({
      windowTarget: window,
      captureTarget: o.currentTarget,
      onBeginTransaction: H,
      onEndTransaction: () => {
        O.current = null, J?.();
      },
      onMove: (T) => {
        w = T.clientX, typeof requestAnimationFrame == "function" ? ke.current === null && (ke.current = requestAnimationFrame(G)) : G();
      },
      onCommit: () => {
        const T = w;
        V(), T !== null && Ne.current && Ke(T, Ne.current.getBoundingClientRect()), ye(null);
      },
      onAbort: () => {
        V(), ye(null);
      },
      onCommitError: (T) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", T);
      }
    });
    O.current = he;
    try {
      const T = C.getBoundingClientRect();
      Ke(o.clientX, T);
    } catch (T) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", T), he.dispose();
    }
  }, Qe = (o, C, w, V) => {
    if (o.button !== 0 || ne === "blade" && C === "move" || (o.stopPropagation(), Ie(w))) return;
    O.current?.dispose(), O.current = null;
    const he = o.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), T = Math.max(1, he?.width ?? 960), n = V.timelineStart.value, k = Math.max(1, xt(V, B)), Q = n + k, U = Math.max(0, V.sourceRange.startTime.value), He = Rs(V, B);
    let Ge = 0, te;
    if (w.kind === "video" || w.kind === "subtitle")
      for (const ce of w.clips) {
        if (ce.id === V.id) continue;
        const W = ce.timelineStart.value, gt = W + xt(ce, B);
        gt <= n && gt > Ge && (Ge = gt), W >= Q && (te === void 0 || W < te) && (te = W);
      }
    S(V.id);
    const _e = {
      kind: C,
      clipId: V.id,
      sourceTrackId: w.id,
      sourceTrackKind: w.kind,
      startClientX: o.clientX,
      origStartFrame: n,
      origDurationFrames: k,
      origSourceInFrame: U,
      mediaDurationFrames: He,
      minNeighborStartFrame: Ge,
      maxNeighborEndFrame: te,
      laneWidthPx: T,
      currentStartFrame: n,
      currentDurationFrames: k,
      targetTrackId: w.id,
      targetTrackKind: w.kind,
      deltaFrames: 0
    };
    we(_e), v.current = _e;
    const ge = (ce) => {
      const W = v.current;
      if (!W) return;
      const gt = ce.clientX - W.startClientX, Lt = Math.round(gt / W.laneWidthPx * se);
      if (W.kind === "move") {
        const Nt = Math.max(0, W.origStartFrame + Lt), vt = Be(Nt, {
          excludeClipId: W.clipId,
          laneWidthPx: W.laneWidthPx
        });
        ye(vt.guideFrame);
        let at = W.targetTrackId, ot = W.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const _a = document.elementsFromPoint(
            ce.clientX,
            ce.clientY
          );
          for (const Ma of _a) {
            const qt = Ma.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (qt) {
              const Bt = s.find((Ta) => Ta.id === qt);
              Bt && (at = Bt.id, ot = Bt.kind);
              break;
            }
          }
        }
        const Mt = {
          ...W,
          currentStartFrame: vt.frame,
          targetTrackId: at,
          targetTrackKind: ot,
          deltaFrames: vt.frame - W.origStartFrame
        };
        v.current = Mt, we(Mt);
      } else if (W.kind === "trim-in") {
        const Nt = W.origStartFrame + Lt, vt = Be(Nt, {
          excludeClipId: W.clipId,
          laneWidthPx: W.laneWidthPx
        }), at = Qt({
          edge: "in",
          currentStartFrame: W.origStartFrame,
          currentEndFrame: W.origStartFrame + W.origDurationFrames,
          currentSourceInFrame: W.origSourceInFrame,
          currentSourceOutFrame: W.origSourceInFrame + W.origDurationFrames,
          mediaDurationFrames: W.mediaDurationFrames,
          requestedFrame: vt.frame,
          fps: B,
          minStartFrame: W.minNeighborStartFrame
        });
        ye(vt.snapped ? at.clampedFrame : null);
        const ot = {
          ...W,
          currentStartFrame: at.nextStartFrame,
          currentDurationFrames: at.nextEndFrame - at.nextStartFrame,
          deltaFrames: at.nextStartFrame - W.origStartFrame
        };
        v.current = ot, we(ot);
      } else {
        const Nt = W.origStartFrame + W.origDurationFrames, vt = Nt + Lt, at = Be(vt, {
          excludeClipId: W.clipId,
          laneWidthPx: W.laneWidthPx
        }), ot = Qt({
          edge: "out",
          currentStartFrame: W.origStartFrame,
          currentEndFrame: Nt,
          currentSourceInFrame: W.origSourceInFrame,
          currentSourceOutFrame: W.origSourceInFrame + W.origDurationFrames,
          mediaDurationFrames: W.mediaDurationFrames,
          requestedFrame: at.frame,
          fps: B,
          maxEndFrame: W.maxNeighborEndFrame
        });
        ye(at.snapped ? ot.clampedFrame : null);
        const Mt = {
          ...W,
          currentDurationFrames: ot.nextEndFrame - ot.nextStartFrame,
          deltaFrames: ot.nextEndFrame - Nt
        };
        v.current = Mt, we(Mt);
      }
    }, Xe = ra({
      windowTarget: window,
      captureTarget: o.currentTarget,
      onBeginTransaction: H,
      onEndTransaction: () => {
        O.current = null, J?.();
      },
      onMove: ge,
      onAbort: () => {
        v.current = null, we(null), ye(null);
      },
      onCommit: () => {
        const ce = v.current;
        if (v.current = null, we(null), ye(null), !!ce)
          if (ce.kind === "move") {
            const W = s.find(
              (gt) => gt.id === ce.targetTrackId
            );
            W && W.kind !== ce.sourceTrackKind ? de(
              t === "zh-CN" ? `「${la(ce.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${ce.sourceTrackKind} clip onto ${W.kind} track`
            ) : W && W.locked ? Ie(W) : A && (ce.currentStartFrame !== ce.origStartFrame || ce.targetTrackId !== ce.sourceTrackId) && A(
              ce.clipId,
              ce.targetTrackId,
              st(ce.currentStartFrame, B)
            );
          } else ce.kind === "trim-in" && D ? ce.deltaFrames !== 0 && D(
            ce.clipId,
            "in",
            st(ce.deltaFrames, B)
          ) : ce.kind === "trim-out" && D && ce.deltaFrames !== 0 && D(
            ce.clipId,
            "out",
            st(ce.deltaFrames, B)
          );
      },
      onCommitError: (ce) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", ce), de(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    O.current = Xe;
  }, Ct = (o, C) => {
    const w = C.timelineStart.value, V = Math.max(1, xt(C, B)), G = w + V, T = o.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let n;
    if (T && T.width > 0) {
      const U = Math.min(
        1,
        Math.max(0, (o.clientX - T.left) / T.width)
      );
      n = Math.round(U * se);
    } else
      n = Math.round(w + V / 2);
    const k = Be(n, {
      excludeClipId: C.id,
      laneWidthPx: T?.width
    }), Q = Jt(B);
    return V >= Q * 2 ? Math.min(G - Q, Math.max(w + Q, k.frame)) : Math.min(G - 1, Math.max(w + 1, k.frame));
  }, ht = (o, C, w) => {
    if (ne === "blade") {
      if (o.stopPropagation(), Ie(C)) return;
      const V = w.timelineStart.value, G = Math.max(1, xt(w, B)), he = V + G, T = Jt(B), n = Te && Te.clipId === w.id ? Te.frame : Ct(o, w);
      if (G < T * 2 || n - V < T || he - n < T) {
        de(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${T} 帧` : `Cannot split: both resulting segments must be at least ${T} frames`
        ), $e(null);
        return;
      }
      Y ? Y(w.id, n) : (F(st(n, B)), Z(w.id)), $e(null);
      return;
    }
    S(w.id);
  }, wt = (o, C, w) => {
    if (!R) return;
    const V = o.kind === "audio" ? "audio" : "video", G = C ? s.find((T) => T.id === C) : (() => {
      const T = s.filter((k) => k.kind === V);
      return T.find((k) => !k.locked) ?? T[0];
    })();
    if (!G) return;
    if (G.kind !== V) {
      de(
        t === "zh-CN" ? `「${o.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${la(G.kind)}」轨道` : `Incompatible track kind for ${o.label}`
      );
      return;
    }
    if (Ie(G)) return;
    R(G.id, {
      mediaAssetId: o.mediaAssetId,
      label: o.label,
      kind: o.kind,
      atFrame: w ?? i.value,
      durationFrames: Math.min(o.durationFrames, Math.round(B * 4)),
      mode: "insert"
    });
    const he = Ye.get(G.id);
    de(
      t === "zh-CN" ? `已将素材插入到 ${he?.shortLabel ?? G.name}` : `Inserted media onto ${he?.shortLabel ?? G.name}`
    );
  }, _t = (o, C) => {
    o.preventDefault();
    const w = o.dataTransfer?.getData("application/x-ovs-media");
    if (w)
      try {
        const V = JSON.parse(w), G = o.currentTarget.getBoundingClientRect(), he = G.width > 0 ? Math.min(1, Math.max(0, (o.clientX - G.left) / G.width)) : 0, T = Math.round(he * se);
        wt(V, C.id, T);
      } catch {
      }
  }, et = r.useCallback(() => {
    const o = u.current;
    if (!o || !g) {
      u.current = null, fe(null);
      return;
    }
    const C = o.text.trim();
    if (!C) {
      u.current = null, fe(null);
      return;
    }
    const w = Math.max(0, Math.round(o.startFrame)), V = Math.max(w + 1, Math.round(o.endFrame));
    u.current = null, fe(null), g(o.trackId, o.clipId, {
      id: o.cueId,
      range: Yt(
        st(w, B),
        st(V - w, B)
      ),
      text: C
    });
  }, [g, B]), bt = r.useCallback(() => {
    u.current = null, fe(null);
  }, []), St = (o) => {
    if (Ie(o) || !g) return;
    const C = o.clips[0];
    if (!C) return;
    const w = Math.max(0, i.value), V = Math.max(12, Math.round(B * 2)), G = `cue_custom_${Date.now().toString(36).slice(-5)}`, he = {
      id: G,
      range: Yt(
        st(w, B),
        st(V, B)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    g(o.id, C.id, he), z.current.open();
    const T = {
      trackId: o.id,
      clipId: C.id,
      cueId: G,
      text: he.text,
      startFrame: w,
      endFrame: w + V
    };
    u.current = T, fe(T);
  }, d = c.filter(
    (o) => wa(o, Ce)
  ), b = m.slice(-3).reverse(), E = b.length > 0 ? b.map((o) => ({
    id: o.id,
    name: yt[o.role].displayNameZh,
    color: yt[o.role].colorHex,
    text: o.summaryZh
  })) : d.map((o) => ({
    id: o.botId,
    name: o.displayNameZh,
    color: o.colorHex,
    text: o.actionBubbleZh
  })), re = (o) => d.find((C) => C.targetAnchor === o) ?? null, tt = (o) => {
    const C = ms(o.id, 36), w = C.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${w} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: C.map((V, G) => {
          const he = Math.max(2, V * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: G * 4 + 0.5,
              y: (14 - he) / 2,
              width: 2.5,
              height: he,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            G
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${ne === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": ne,
      "data-snapping-enabled": Se ? "true" : "false",
      "data-track-density": Ue,
      style: {
        "--aio-track-row-height": `${ka[Ue]}px`
      },
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: t === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: E.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: t === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : E.map((o) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: o.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("strong", { children: o.name }),
                /* @__PURE__ */ e.jsx("span", { children: o.text })
              ] }, o.id)) }),
              Ae && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Ae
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
                  className: `aio-tool-btn ${ne === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": ne === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    be("select"), $e(null);
                  },
                  children: t === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ne === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": ne === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => be("blade"),
                  children: t === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${Se ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": Se,
                title: "磁吸对齐开关 (N)",
                onClick: () => y((o) => !o),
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
                disabled: ve || !l,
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
                disabled: ve || !l || !P,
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
                disabled: ve,
                onClick: pt,
                children: t === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: ve,
                onClick: L,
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
                disabled: !j || !p,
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
                disabled: !x || !$,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => $?.(),
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Me ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Me,
                onClick: () => ze((o) => !o),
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
                children: At(i)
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
                max: me,
                step: 1,
                value: i.value,
                onChange: (o) => F(st(Number(o.target.value), B))
              }
            ),
            /* @__PURE__ */ e.jsx(
              "div",
              {
                className: "aio-density-group",
                "data-testid": "timeline-track-height-control",
                role: "group",
                "aria-label": t === "zh-CN" ? "轨道高度密度" : "Track height density",
                children: [
                  { id: "compact", zh: "紧凑", en: "Compact", px: 38 },
                  { id: "standard", zh: "标准", en: "Standard", px: 52 },
                  { id: "wide", zh: "宽轨", en: "Wide", px: 74 }
                ].map((o) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Ue === o.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${o.id}`,
                    "aria-pressed": Ue === o.id,
                    title: `${t === "zh-CN" ? o.zh : o.en} (${o.px}px)`,
                    onClick: () => Pe(o.id),
                    children: t === "zh-CN" ? o.zh : o.en
                  },
                  o.id
                ))
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-zoom-group", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-out-btn",
                  "aria-label": t === "zh-CN" ? "缩小时间轴" : "Zoom out timeline",
                  title: t === "zh-CN" ? "缩小时间轴 (Ctrl/Cmd+滚轮)" : "Zoom out timeline (Ctrl/Cmd+Wheel)",
                  disabled: ae <= Rt,
                  onClick: () => je((o) => na(o, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "range",
                  className: "aio-zoom-slider",
                  "data-testid": "timeline-zoom-slider",
                  "aria-label": "时间轴缩放",
                  min: Rt,
                  max: zt,
                  step: 0.25,
                  value: ae,
                  onChange: (o) => je(xe(Number(o.target.value)))
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-in-btn",
                  "aria-label": t === "zh-CN" ? "放大时间轴" : "Zoom in timeline",
                  title: t === "zh-CN" ? "放大时间轴 (Ctrl/Cmd+滚轮)" : "Zoom in timeline (Ctrl/Cmd+Wheel)",
                  disabled: ae >= zt,
                  onClick: () => je((o) => na(o, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(ae * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => je(1),
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${q ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": q,
                title: q ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => oe?.(),
                children: q ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Me && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Je.map((o) => {
            const C = It(o.label), w = (o.durationFrames / Math.max(1, B)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (V) => {
                  V.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(o)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: C }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    w,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${o.mediaAssetId}`,
                      onClick: () => wt(o),
                      children: t === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              o.mediaAssetId
            );
          }) })
        ] }),
        ve && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: t === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: We, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: ae > 1 ? `${Math.round(ae * 100)}%` : "100%" },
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
                      disabled: !M,
                      onClick: () => M?.(),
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
                      disabled: !K,
                      onClick: () => K?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: Ne,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": me,
                    "aria-valuenow": i.value,
                    tabIndex: 0,
                    onPointerDown: Ve,
                    children: [
                      jt.map((o) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${o.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${o.pct}%` },
                          children: o.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: o.label })
                        },
                        o.frame
                      )),
                      Fe !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Fe / Math.max(1, se) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${it}%` },
                          title: At(i)
                        }
                      )
                    ]
                  }
                )
              ] }),
              s.map((o) => {
                const C = Ye.get(o.id), w = C?.anchor ?? `track:${o.id}`, V = C?.shortLabel ?? o.name, G = re(w), he = pe !== null && pe.kind === "move" && pe.targetTrackId === o.id && pe.sourceTrackId !== o.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${o.locked ? "aio-track-locked" : ""} ${he ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${o.id}`,
                    "data-track-id": o.id,
                    "data-track-kind": o.kind,
                    "data-track-locked": o.locked ? "true" : "false",
                    "data-ovs-target": w,
                    style: G ? {
                      boxShadow: `inset 0 0 0 1.5px ${G.colorHex}`,
                      background: `${G.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: V }),
                          G && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${w}`,
                              style: { background: G.colorHex },
                              children: G.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          o.kind === "subtitle" && g && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => St(o),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${o.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${o.id}`,
                              "aria-pressed": o.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => I?.(o.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${o.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${o.id}`,
                              "aria-pressed": o.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => _(o.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${o.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${o.id}`,
                              "aria-pressed": o.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => N(o.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${o.id}`,
                          onDragOver: (T) => T.preventDefault(),
                          onDrop: (T) => _t(T, o),
                          onMouseLeave: () => {
                            Te?.trackId === o.id && $e(null);
                          },
                          children: [
                            o.locked && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${o.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            nt.filter((T) => T.isDownbeat).map((T) => {
                              const n = Math.min(
                                100,
                                T.frame / Math.max(1, se) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${n}%` },
                                  "aria-hidden": "true"
                                },
                                `${o.id}-${T.id}`
                              );
                            }),
                            Fe !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Fe / Math.max(1, se) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Te && Te.trackId === o.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Te.frame / Math.max(1, se) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${it}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            o.kind === "subtitle" ? o.clips.flatMap(
                              (T) => T.subtitleCues.map((n) => {
                                const k = n.range.startTime.value, Q = Math.max(1, n.range.duration.value), U = k / Math.max(1, se) * 100, He = Math.max(
                                  8,
                                  Q / Math.max(1, se) * 100
                                ), Ge = ue !== null && ue.cueId === n.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Ge ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${n.id}`,
                                    style: {
                                      left: `${U}%`,
                                      width: `${He}%`,
                                      opacity: o.muted ? 0.45 : 1
                                    },
                                    onClick: () => S(T.id),
                                    onDoubleClick: (te) => {
                                      if (te.stopPropagation(), Ie(o)) return;
                                      z.current.open();
                                      const _e = {
                                        trackId: o.id,
                                        clipId: T.id,
                                        cueId: n.id,
                                        text: n.text,
                                        startFrame: k,
                                        endFrame: k + Q
                                      };
                                      u.current = _e, fe(_e);
                                    },
                                    children: Ge ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (te) => te.stopPropagation(),
                                        onPointerDown: (te) => te.stopPropagation(),
                                        onBlur: (te) => {
                                          const _e = te.relatedTarget, ge = !!(_e && te.currentTarget.contains(_e));
                                          z.current.handleBlur(
                                            ge,
                                            et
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
                                              value: ue.text,
                                              onChange: (te) => {
                                                const _e = te.target.value;
                                                fe((ge) => {
                                                  const Xe = ge ? { ...ge, text: _e } : null;
                                                  return u.current = Xe, Xe;
                                                });
                                              },
                                              onKeyDown: (te) => {
                                                (te.key === "Enter" || te.key === "Escape") && (te.preventDefault(), z.current.handleKeyDown(
                                                  te.key,
                                                  et,
                                                  bt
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
                                              value: ue.startFrame,
                                              onChange: (te) => {
                                                const _e = Number(te.target.value);
                                                fe((ge) => {
                                                  const Xe = ge ? { ...ge, startFrame: _e } : null;
                                                  return u.current = Xe, Xe;
                                                });
                                              },
                                              onKeyDown: (te) => {
                                                (te.key === "Enter" || te.key === "Escape") && (te.preventDefault(), z.current.handleKeyDown(
                                                  te.key,
                                                  et,
                                                  bt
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
                                              value: ue.endFrame,
                                              onChange: (te) => {
                                                const _e = Number(te.target.value);
                                                fe((ge) => {
                                                  const Xe = ge ? { ...ge, endFrame: _e } : null;
                                                  return u.current = Xe, Xe;
                                                });
                                              },
                                              onKeyDown: (te) => {
                                                (te.key === "Enter" || te.key === "Escape") && (te.preventDefault(), z.current.handleKeyDown(
                                                  te.key,
                                                  et,
                                                  bt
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
                                                z.current.handleExplicitSave(
                                                  et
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
                                        children: n.text
                                      }
                                    )
                                  },
                                  n.id
                                );
                              })
                            ) : o.clips.map((T) => {
                              const n = pe?.clipId === T.id, k = n ? pe.currentStartFrame : T.timelineStart.value, Q = n ? pe.currentDurationFrames : Math.max(1, xt(T, B)), U = k / Math.max(1, se) * 100, He = Math.max(
                                4,
                                Q / Math.max(1, se) * 100
                              ), Ge = T.id === l, te = `clip:${T.id}`, _e = re(te);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Ge,
                                  "data-testid": `timeline-clip-${T.id}`,
                                  "data-clip-start-frame": k,
                                  "data-clip-duration-frames": Q,
                                  "data-ovs-target": te,
                                  className: `timeline-clip ${Ds(o.kind)} ${Ge ? "clip-selected" : ""} ${n ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${U}%`,
                                    width: `${He}%`,
                                    opacity: o.muted ? 0.45 : 1,
                                    ..._e ? {
                                      borderColor: _e.colorHex,
                                      boxShadow: `0 0 0 1.5px ${_e.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (ge) => Qe(ge, "move", o, T),
                                  onMouseMove: (ge) => {
                                    if (ne !== "blade" || o.locked) return;
                                    const Xe = Ct(ge, T);
                                    $e({
                                      trackId: o.id,
                                      clipId: T.id,
                                      frame: Xe
                                    });
                                  },
                                  onClick: (ge) => ht(ge, o, T),
                                  onKeyDown: (ge) => {
                                    (ge.key === "Enter" || ge.key === " ") && (ge.preventDefault(), S(T.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${T.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ge) => Qe(ge, "trim-in", o, T)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: T.name }),
                                      _e && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${T.id}`,
                                          style: { background: _e.colorHex },
                                          children: _e.displayNameZh
                                        }
                                      )
                                    ] }),
                                    o.kind === "audio" && tt(T),
                                    n && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: zs(pe.deltaFrames, B)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${T.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ge) => Qe(ge, "trim-out", o, T)
                                      }
                                    )
                                  ]
                                },
                                T.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  o.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}
const As = {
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
function Os(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Sa({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: i,
  autoApprovePolicy: l,
  conflictAuditLog: c,
  rolledBackAuditIds: m = [],
  activeCompareCandidateId: j,
  onSelectOption: x,
  onFreeformReply: h,
  onToggleSplitComparePatch: f,
  onToggleAutoApprovePolicy: S,
  onRollbackConflictAudit: F
}) {
  const [Z, Y] = r.useState(""), [A, D] = r.useState({}), P = As[a.triggerKind], X = l ?? Aa, L = [...a.options].sort((g, p) => g.recommended && !p.recommended ? -1 : !g.recommended && p.recommended ? 1 : 0), I = s ? Math.round(
    s.steps.reduce((g, p) => {
      const $ = A[p.stepId], H = $?.enabledByUser ?? p.enabledByUser, J = !!$?.downgradeToLocal;
      return !H || J || p.routeTier !== "external_paid_hero" ? g : g + p.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, _ = (g) => {
    g.preventDefault();
    const p = Z.trim();
    p && (h(a, p), Y(""));
  }, N = i?.candidates[0] ?? null, M = It(a.pausedNodeId), K = new Set(m), R = (c ?? []).filter(
    (g) => !K.has(g.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${P.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": P.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? P.badgeZh : P.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${M}` : `Paused: ${M}` })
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
                    (I ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((g) => {
                const p = A[g.stepId], $ = p?.enabledByUser ?? g.enabledByUser, H = !!p?.downgradeToLocal, J = Os(g, H);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${$ ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${g.stepId}`,
                    "data-route-tier": H ? "local_zero_cost" : g.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: $,
                            onChange: (le) => D((ie) => ({
                              ...ie,
                              [g.stepId]: {
                                ...ie[g.stepId],
                                enabledByUser: le.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: g.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${J.cls}`, children: J.label }),
                        g.routeTier === "external_paid_hero" && !H && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${g.stepId}`,
                            onClick: () => D((le) => ({
                              ...le,
                              [g.stepId]: {
                                ...le[g.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  g.stepId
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
                /* @__PURE__ */ e.jsx("ul", { children: i.failingQcItemsZh.map((g) => /* @__PURE__ */ e.jsx("li", { children: g }, g)) })
              ] }),
              N && i.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    N.score.weightedTotal,
                    " 分"
                  ] }),
                  f && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${j === N.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => f(
                        N.candidateId,
                        N.patchPayload
                      ),
                      children: j === N.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: N.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: N.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: N.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: N.score.narrativeIntegrityScore
                  }
                ].map((g) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: g.label }),
                    /* @__PURE__ */ e.jsx("span", { children: g.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${g.val}%` }
                    }
                  ) })
                ] }, g.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: i.candidates.map((g, p) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${g.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      p + 1,
                      " ",
                      g.origin === "hybrid_merged" ? "融合最优" : g.authorBotIds.map(($) => It($)).join(" + "),
                      " · ",
                      g.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      g.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                g.candidateId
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
                        checked: X.mode === "authorized_bot_auto",
                        onChange: (g) => S(g.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      X.mode === "authorized_bot_auto" ? `开启 · >=${X.minOutcomeScore}分且领先+${X.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              R.length > 0 && F && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: R.slice(-2).map((g, p) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  p + 1,
                  " · ",
                  g.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${g.auditId}`,
                    onClick: () => F(g.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, g.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: L.map((g) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${g.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${g.optionId}`,
            "data-action-type": g.actionType,
            onClick: () => x(a, g, A),
            children: g.labelZh
          },
          g.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: _, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: Z,
              onChange: (g) => Y(g.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const Ps = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], Ls = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Bs(t) {
  return yt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function da(t) {
  const a = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(a) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(a) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(a) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(a) ? "project" : "file";
}
function Hs(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function fn({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: i,
  takeProposals: l,
  activeComparePatchId: c,
  activeCompareCandidateId: m = null,
  guardrailMessage: j,
  permissionMode: x = "ask_before_generating",
  budgetGuard: h = va,
  costLedger: f = [],
  activeExecutionPlan: S = null,
  pendingNeedsMeCards: F = [],
  conflictSessions: Z = [],
  autoApprovePolicy: Y,
  conflictAuditLog: A = [],
  rolledBackAuditIds: D = [],
  initialCostLedgerOpen: P = !1,
  roomTitle: X = null,
  roomMode: L = "local_builtin_studio",
  orcaConnected: I = !1,
  discoveredBots: _,
  defaultResponderBotId: N = "director-bot",
  roomMessages: M = [],
  harnessManifest: K,
  continueInOrcaNote: R = null,
  queuedFollowUps: g = [],
  initialTeamMenuOpen: p = !1,
  initialMoreMenuOpen: $ = !1,
  initialMembersPopoverOpen: H = !1,
  onSetDefaultResponderBotId: J,
  onOpenManageBotsDrawer: le,
  onOpenImportOrcaGroupWizard: ie,
  onOpenCreateTeamTemplateWizard: q,
  onContinueInOrca: oe,
  onSendRoomMessage: ne,
  onInterruptTurn: be,
  onQueueFollowUp: Se,
  onRunFourBotDemo: y,
  onSendInstruction: ae,
  onAcceptPatch: je,
  onRetryPatch: Re,
  onRejectPatch: qe,
  onToggleComparePatch: Ue,
  onPromoteTakeProposal: Pe,
  onChangePermissionMode: xe,
  onUpdateBudgetCap: Me,
  onSelectNeedsMeOption: ze,
  onFreeformNeedsMeReply: Te,
  onToggleSplitCompareCandidate: $e,
  onToggleAutoApprovePolicy: Fe,
  onRollbackConflictAudit: ye,
  shotRoutingPreview: pe = null,
  onOpenModelSettings: we
}) {
  const [ue, fe] = r.useState(""), [Ae, Le] = r.useState(p), [Oe, De] = r.useState($), [Ne, We] = r.useState(
    H
  ), [Ee, ke] = r.useState(P), [v, u] = r.useState([]), [z, O] = r.useState(!1), [ee, Ce] = r.useState(""), [de, B] = r.useState(!1), [me, se] = r.useState(!1), [rt, ve] = r.useState(!1), [Ye, nt] = r.useState({}), mt = r.useRef(null), Je = r.useRef(null), jt = r.useRef(null), it = r.useRef(null), kt = ba(f), ft = _ && _.length > 0 ? _ : Oa(N), Be = L === "orca_linked_group" ? ft.filter(
    (n) => n.origin === "orca_real_bot" && (n.linkState === "linked_ready" || n.linkState === "needs_mcp_setup")
  ) : ft.filter((n) => n.origin === "builtin_local_perspective"), Ze = Be.filter(
    (n) => n.origin === "orca_real_bot" && n.linkState === "linked_ready" && !n.paused
  ).length, Ie = Ze > 0 ? "orca_linked_group" : "local_builtin_studio", lt = Be.find((n) => n.botId === N) ?? Be[0] ?? null, dt = K ?? Pa({
    roomMode: Ie,
    orcaConnected: I,
    linkedBotCount: Ze
  }), pt = [...M].reverse().find(
    (n) => n.turnTrace && (n.turnTrace.state === "working" || n.turnTrace.state === "thinking" || n.turnTrace.state === "queued")
  ), Ke = () => {
    Le(!1), De(!1), We(!1);
  }, Ve = () => {
    O(!1), ve(!1), B(!1), se(!1), ke(!1);
  }, Qe = Ae || Oe || Ne || z || rt || de || me || Ee;
  r.useEffect(() => {
    if (!Qe) return;
    const n = (Q) => {
      Q.key === "Escape" && (Ke(), Ve());
    }, k = (Q) => {
      const U = Q.target;
      if (U instanceof Node) {
        if (!mt.current?.contains(U)) {
          Ke(), Ve();
          return;
        }
        Je.current?.contains(U) || Ke(), jt.current?.contains(U) || Ve();
      }
    };
    return document.addEventListener("keydown", n), document.addEventListener("mousedown", k), () => {
      document.removeEventListener("keydown", n), document.removeEventListener("mousedown", k);
    };
  }, [Qe]);
  const Ct = (n) => {
    n && (n.style.height = "auto", n.style.height = `${Math.min(120, Math.max(40, n.scrollHeight))}px`);
  }, ht = (n) => {
    fe(n), n.startsWith("/") ? (B(!0), ve(!1), se(!1), ke(!1)) : B(!1), /(?:^|\s)@[^\s"]*$/.test(n) ? (ve(!0), se(!1), ke(!1)) : ve(!1);
  }, wt = (n) => {
    const k = n.trim().replace(/^["']|["']$/g, "");
    if (!k) return;
    const Q = k.split(/[/\\]/).pop() ?? k, U = {
      attachmentId: `att_${Date.now()}_${v.length + 1}`,
      kind: da(Q),
      filePath: k,
      displayName: Q
    };
    u(
      (He) => He.some((Ge) => Ge.filePath === k) ? He : [...He, U]
    ), Ce(""), O(!1);
  }, _t = (n) => {
    n.preventDefault();
    const k = Array.from(n.dataTransfer?.files ?? []);
    if (k.length === 0) return;
    const Q = k.map((U, He) => ({
      attachmentId: `att_drop_${Date.now()}_${He}`,
      kind: da(U.name),
      filePath: U.path || `/dropped/${U.name}`,
      displayName: U.name,
      ...U.type ? { mimeType: U.type } : {},
      ...Number.isFinite(U.size) ? { sizeBytes: U.size } : {}
    }));
    u((U) => [...U, ...Q]);
  }, et = (n = !1) => {
    const k = ue.trim();
    if (!(!k && v.length === 0)) {
      if (n && Se) {
        Se(k), fe(""), it.current && (it.current.style.height = "auto");
        return;
      }
      ne ? ne({
        content: k,
        ...v.length > 0 ? { attachments: v } : {}
      }) : ae(k), fe(""), u([]), Ve(), it.current && (it.current.style.height = "auto");
    }
  }, bt = (n) => {
    n.preventDefault(), et(!1);
  }, St = (n) => {
    n.key === "Enter" && !n.shiftKey && !n.nativeEvent.isComposing && (n.preventDefault(), et(!!pt));
  }, d = (n) => {
    const k = n.displayName.replace(/\s+/g, ""), Q = ue.replace(
      /(?:^|\s)@[^\s"]*$/,
      (U) => U.startsWith(" ") ? ` @${k} ` : `@${k} `
    );
    fe(
      Q === ue ? `${ue}@${k} ` : Q
    ), ve(!1);
  }, b = (n) => {
    nt((k) => ({
      ...k,
      [n]: !k[n]
    }));
  }, E = () => {
    xe?.(x === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, re = lt ? lt.displayName : "分镜导演", tt = dt.mcpServers[0], o = X?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), C = Ie === "orca_linked_group" ? `${Ze} 位真实 Bot 已连接 · 默认负责人：${re}` : `本地协作模式 · 默认负责人：${re}（连接 Orca 后可切换真实团队）`, w = new Set(D), V = [...A].reverse().find((n) => !w.has(n.auditId)), G = i.length > 0 || l.length > 0, he = M.length > 0 || F.length > 0 || !!(pe && pe.length > 0) || !!(V && ye), T = `$${kt.toFixed(2)}/$${Hs(
    h.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: mt,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Ie,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: Je,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Ie === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Ie === "orca_linked_group" ? "green" : "muted",
                    title: C,
                    "aria-label": C
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: o, children: o }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Ne,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${re}）`,
                    onClick: () => {
                      const n = !Ne;
                      Ke(), We(n);
                    },
                    children: [
                      Be.length,
                      " 人"
                    ]
                  }
                ),
                F.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      F.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${Ae ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Ae,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const n = !Ae;
                      Ke(), Le(n);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Oe ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Oe,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const n = !Oe;
                      Ke(), De(n);
                    },
                    children: "···"
                  }
                )
              ] }),
              Ne && /* @__PURE__ */ e.jsxs(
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
                        re,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Ie === "orca_linked_group" ? `${Ze} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Be.map((n) => {
                      const k = n.botId === lt?.botId, Q = n.origin === "orca_real_bot" && n.linkState === "linked_ready" && !n.paused, U = Q ? "dot-ok" : n.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${k ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${n.botId}`,
                          "data-origin": n.origin,
                          "data-link-state": n.linkState,
                          "data-default-lead": String(k),
                          "data-online-dot": Q ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${U}`,
                                  "data-testid": `member-dot-${n.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: n.displayName })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${k ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${n.botId}`,
                                title: k ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${n.displayName}）`,
                                "aria-label": `设 ${n.displayName} 为默认负责人`,
                                "aria-pressed": k,
                                onClick: () => {
                                  J?.(n.botId), We(!1);
                                },
                                children: k ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        n.botId
                      );
                    })
                  ]
                }
              ),
              Ae && /* @__PURE__ */ e.jsxs(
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
                          Le(!1), ie?.();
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
                          Le(!1), q?.();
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
                          Le(!1), le?.();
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
                          Le(!1), oe?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    tt && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${tt.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: tt.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Oe && /* @__PURE__ */ e.jsxs(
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
                          De(!1), y("brand-15s-flagship");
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
                          De(!1), y("tech-unboxing-15s");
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
                          De(!1), y("mood-color-demo");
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
                          De(!1), Ve(), ke((n) => !n);
                        },
                        children: [
                          "费用账本（",
                          T,
                          "）"
                        ]
                      }
                    ),
                    we && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          De(!1), we();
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
              R && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: R
                }
              ),
              s && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "bots-hub-status",
                  "data-banner-tone": "info",
                  children: s
                }
              ),
              j && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: j
                }
              ),
              !he && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Ps.map((n) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      ne ? ne({ content: n }) : ae(n);
                    },
                    children: n
                  },
                  n
                )) })
              ] }),
              M.map((n) => {
                const k = n.turnTrace, Q = !!Ye[n.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${n.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${n.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: n.senderName }),
                        k && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${k.state}`,
                            "data-testid": `turn-state-pill-${n.messageId}`,
                            children: Ls[k.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: n.content }),
                      n.attachments && n.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: n.attachments.map((U) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        U.displayName
                      ] }, U.attachmentId)) }),
                      k?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${n.messageId}`,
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
                            "data-testid": `turn-tool-calls-toggle-${n.messageId}`,
                            "aria-expanded": Q,
                            onClick: () => b(n.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                k.toolCalls.length,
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
                            "data-testid": `turn-tool-calls-drawer-${n.messageId}`,
                            children: k.toolCalls.map((U) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                                /* @__PURE__ */ e.jsx("code", { children: U.toolName }),
                                /* @__PURE__ */ e.jsxs("span", { children: [
                                  Math.round(U.durationMs),
                                  "ms"
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                                "参数：",
                                U.argsPreview
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                                "结果：",
                                U.outputSummary
                              ] })
                            ] }, U.callId))
                          }
                        )
                      ] }),
                      k?.artifactLinks && k.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${n.messageId}`,
                          children: k.artifactLinks.map((U) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            U.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            U.labelZh
                          ] }, U.artifactId))
                        }
                      ),
                      k && (k.state === "working" || k.state === "thinking" || k.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${n.messageId}`,
                          onClick: () => be?.(n.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  n.messageId
                );
              }),
              pe && pe.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        pe.reduce((n, k) => n + k.estimatedCostUsd, 0).toFixed(2)
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: pe.map((n, k) => {
                      const Q = n.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${k + 1}`,
                          "data-channel": n.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              k + 1,
                              " 镜 ·",
                              " ",
                              n.shotSemanticClass === "title_typography" ? "标题字卡" : n.shotSemanticClass === "infographic_motion" ? "数据动效" : n.shotSemanticClass === "brand_endcard" ? "品牌落版" : n.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: Q ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: Q ? "本地动效 / AE · $0.00" : `${n.selectedModelIds.map((U) => It(U)).join(" + ")} · $${n.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        n.shotId
                      );
                    }) })
                  ]
                }
              ),
              F.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: F.map((n) => {
                const k = n.conflictId ? Z.find(
                  (U) => U.conflictId === n.conflictId
                ) ?? null : null, Q = (n.planId && S?.planId === n.planId, S);
                return /* @__PURE__ */ e.jsx(
                  Sa,
                  {
                    locale: t,
                    card: n,
                    activePlan: Q,
                    conflictSession: k,
                    autoApprovePolicy: Y,
                    conflictAuditLog: A,
                    rolledBackAuditIds: D,
                    activeCompareCandidateId: m,
                    onSelectOption: (U, He, Ge) => ze?.(U, He, Ge),
                    onFreeformReply: (U, He) => Te?.(U, He),
                    onToggleSplitComparePatch: $e,
                    onToggleAutoApprovePolicy: Fe,
                    onRollbackConflictAudit: ye
                  },
                  n.decisionId
                );
              }) }),
              V && ye && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      V.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      V.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => ye(V.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              he && G && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + l.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((n) => {
                    const k = Bs(n.authorBotId), Q = c === n.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${n.patchId}`,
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
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: n.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${n.patchId}`,
                                onClick: () => je(n.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${Q ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${n.patchId}`,
                                onClick: () => Ue(n.patchId),
                                children: Q ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${n.patchId}`,
                                onClick: () => Re(n.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${n.patchId}`,
                                onClick: () => qe(n.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      n.patchId
                    );
                  }),
                  l.slice(0, 3).map((n) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${n.takeId}`,
                      style: {
                        borderLeftColor: yt["director-bot"].colorHex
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
                              children: yt["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: n.label }),
                        /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${n.takeId}`,
                            onClick: () => Pe(n.clipId, n.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    n.id
                  ))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            ref: jt,
            className: "ovs-composer-dock",
            "data-testid": "bot-chat-form",
            onSubmit: bt,
            onDragOver: (n) => n.preventDefault(),
            onDrop: _t,
            children: [
              Ee && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        h.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        T
                      ] })
                    ] }),
                    Me && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((n) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${h.runCostCapUsd === n.run ? "aio-btn-active" : ""}`,
                          onClick: () => Me(n.run, n.proj),
                          children: n.label
                        },
                        n.label
                      )),
                      we && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: we,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    f.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: f.slice(-6).map((n) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        It(n.stepId),
                        " ·",
                        " ",
                        It(n.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (n.actualCostUsd ?? n.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, n.entryId)) })
                  ]
                }
              ),
              z && /* @__PURE__ */ e.jsxs(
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
                        value: ee,
                        onChange: (n) => Ce(n.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => wt(ee),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              rt && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: Be.map((n) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${n.botId}`,
                      onClick: () => d(n),
                      children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          "@",
                          n.displayName
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { children: n.specialtySummary })
                      ]
                    },
                    n.botId
                  ))
                }
              ),
              de && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: dt.slashCommands.map((n) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${n.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${n.command.slice(1)}`,
                      disabled: !n.available,
                      onClick: () => {
                        fe(`${n.command} `), B(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: n.command }),
                          /* @__PURE__ */ e.jsx("span", { children: n.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: n.available ? n.descriptionZh : n.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    n.command
                  ))
                }
              ),
              me && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: dt.installedSkills.map((n) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${n.skillId}`,
                      onClick: () => {
                        fe(n.triggerPromptZh), se(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("strong", { children: n.labelZh }),
                        /* @__PURE__ */ e.jsx("span", { children: n.descriptionZh })
                      ]
                    },
                    n.skillId
                  ))
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-card", children: [
                v.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: v.map((n) => /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${n.attachmentId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            n.kind === "image" ? "🖼️" : n.kind === "video" ? "🎞️" : n.kind === "audio" ? "🎵" : "📄",
                            " ",
                            n.displayName
                          ] }),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${n.displayName}`,
                              onClick: () => u(
                                (k) => k.filter(
                                  (Q) => Q.attachmentId !== n.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      n.attachmentId
                    ))
                  }
                ),
                g.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      g.length,
                      "）：",
                      g[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: it,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${re}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ue,
                    onChange: (n) => {
                      ht(n.target.value), Ct(n.target);
                    },
                    onKeyDown: St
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
                            className: `ovs-composer-icon-btn ${z ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const n = !z;
                              Ve(), O(n);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${rt ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const n = !rt;
                              Ve(), ve(n);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${de ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const n = !de;
                              Ve(), B(n);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${me ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const n = !me;
                              Ve(), se(n);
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
                            className: `ovs-composer-pill-btn ${x === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": x,
                            "aria-pressed": x === "generate_without_asking",
                            title: x === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: E,
                            children: x === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${Ee ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": Ee,
                            title: `点击展开费用账本（单次上限 $${h.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const n = !Ee;
                              Ve(), ke(n);
                            },
                            children: T
                          }
                        ),
                        pt ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => be?.(pt.messageId),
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
                              onClick: () => et(!0),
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
const Gt = 0.25, Xt = 4, Vt = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], ca = [0.5, 1, 1.5, 2, 3], Tt = 480, $t = 270;
function ua(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(Gt, Math.min(Xt, t));
  return Math.round(a * 100) / 100;
}
function ma(t, a) {
  if (a === "in")
    return Vt.find((i) => i > t + 1e-4) ?? Xt;
  for (let s = Vt.length - 1; s >= 0; s -= 1) {
    const i = Vt[s];
    if (i < t - 1e-4)
      return i;
  }
  return Gt;
}
function Us(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Wt(t, a) {
  const s = Ot(t.rate), i = Ot(a);
  return s.num === i.num && s.den === i.den ? t.value : ha(t, a, "nearest").value;
}
function Vs(t, a, s) {
  const i = Number.isFinite(s) && s > 0 ? s : 24, l = Math.max(0, Wt(a, i)), c = t.filter((h) => h.kind === "subtitle");
  if (c.length === 0) return [];
  const m = c.some((h) => h.solo), j = c.filter(
    (h) => !h.muted && (!m || h.solo)
  ), x = [];
  for (const h of j)
    for (const f of h.clips)
      if (f.enabled)
        for (const S of f.subtitleCues) {
          if (!S.text || S.text.trim().length === 0) continue;
          const F = Math.max(0, Wt(S.range.startTime, i)), Z = Math.max(1, Wt(S.range.duration, i)), Y = F + Z;
          F <= l && l < Y && x.push(S);
        }
  return x;
}
function gn({
  locale: t,
  project: a,
  activeClip: s,
  activeGraph: i,
  luts: l,
  playhead: c,
  isPlaying: m,
  canUndo: j,
  canRedo: x,
  cursorsHidden: h,
  splitCompareOpen: f,
  splitPositionPct: S,
  comparePatch: F,
  isExpanded: Z = !1,
  onToggleExpand: Y,
  onTogglePlay: A,
  onUndo: D,
  onRedo: P,
  onToggleCursorsHidden: X,
  onToggleSplitCompare: L,
  onChangeSplitPosition: I
}) {
  const [_, N] = r.useState("16:9"), [M, K] = r.useState(!1), [R, g] = r.useState("fit"), [p, $] = r.useState(1), [H, J] = r.useState({
    x: 0,
    y: 0
  }), [le, ie] = r.useState(!1), [q, oe] = r.useState({ width: 0, height: 0 }), ne = r.useRef(null), be = r.useRef(null), Se = r.useRef(null), y = r.useRef(null), ae = r.useRef(null), je = r.useRef(null), Re = r.useRef(null), [qe, Ue] = r.useState(!1);
  r.useEffect(() => {
    const v = ne.current;
    if (!v) return;
    (() => {
      const O = v.getBoundingClientRect();
      if (O.width > 0 && O.height > 0) {
        const ee = Math.floor(O.width), Ce = Math.floor(O.height);
        oe(
          (de) => de.width === ee && de.height === Ce ? de : { width: ee, height: Ce }
        );
      }
    })();
    let z = null;
    return typeof ResizeObserver < "u" && (z = new ResizeObserver((O) => {
      const ee = O[0];
      if (!ee) return;
      const Ce = Math.floor(ee.contentRect.width), de = Math.floor(ee.contentRect.height);
      Ce > 0 && de > 0 && oe(
        (B) => B.width === Ce && B.height === de ? B : { width: Ce, height: de }
      );
    }), z.observe(v)), () => {
      z?.disconnect();
    };
  }, []);
  const Pe = r.useMemo(() => {
    if (q.width <= 0 || q.height <= 0) return null;
    const v = Us(_), u = Math.max(120, q.width - 4), z = Math.max(80, q.height - 4), O = Math.floor(Math.min(u, z * v)), ee = Math.max(60, Math.floor(O / v));
    return { width: O, height: ee };
  }, [q.width, q.height, _]), xe = R === "fit" ? 1 : p, Me = R === "custom" && p > 1, ze = r.useMemo(() => {
    if (!Me) return { maxX: 0, maxY: 0 };
    const v = Pe?.width ?? Tt, u = Pe?.height ?? $t, z = q.width > 0 ? q.width : v, O = q.height > 0 ? q.height : u;
    return {
      maxX: Math.max(0, Math.round((v * p - z) / 2)),
      maxY: Math.max(0, Math.round((u * p - O) / 2))
    };
  }, [Me, Pe, q.width, q.height, p]), Te = r.useCallback(
    (v, u) => ({
      x: Math.max(-ze.maxX, Math.min(ze.maxX, Math.round(v))),
      y: Math.max(-ze.maxY, Math.min(ze.maxY, Math.round(u)))
    }),
    [ze.maxX, ze.maxY]
  ), $e = r.useMemo(
    () => Me ? Te(H.x, H.y) : { x: 0, y: 0 },
    [Me, Te, H.x, H.y]
  ), Fe = r.useCallback(() => {
    g("fit"), $(1), J({ x: 0, y: 0 });
  }, []), ye = r.useCallback((v) => {
    const u = ua(v);
    g("custom"), $(u), u <= 1 && J({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const v = ne.current;
    if (!v) return;
    const u = (z) => {
      if (!(z.ctrlKey || z.metaKey)) return;
      z.preventDefault();
      const O = z.deltaY < 0 ? 1.2 : 1 / 1.2;
      g("custom"), $((ee) => {
        const Ce = ua(ee * O);
        return Ce <= 1 && J({ x: 0, y: 0 }), Ce;
      });
    };
    return v.addEventListener("wheel", u, { passive: !1 }), () => {
      v.removeEventListener("wheel", u);
    };
  }, []), r.useEffect(() => () => {
    Re.current?.(), Re.current = null;
  }, []);
  const pe = r.useMemo(() => Pt(l), [l]), we = r.useMemo(
    () => Vs(
      a.tracks,
      c,
      a.settings.fps
    ),
    [a.tracks, c, a.settings.fps]
  ), ue = r.useMemo(() => {
    if (!f || !i)
      return null;
    const v = F ?? {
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
      const u = La(a, {
        ...v,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: u.nodeGraphs.find((O) => O.id === i.id) ?? u.nodeGraphs[0] ?? i,
        luts: Pt(u.luts),
        label: v.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: i,
        luts: pe,
        label: v.summaryZh ?? "Bot 新方案"
      };
    }
  }, [f, i, F, a, pe]);
  r.useEffect(() => {
    let v = !1;
    const u = ta(), z = ta();
    return ae.current = u, je.current = z, Promise.all([
      u.initialize(Se.current),
      z.initialize(y.current)
    ]).then(() => {
      v || Ue(!0);
    }), () => {
      v = !0, u.dispose(), z.dispose(), ae.current = null, je.current = null;
    };
  }, []), r.useEffect(() => {
    !qe || !i || !ea(i)?.ok || (aa({
      graph: i,
      luts: pe,
      activeClip: s,
      playhead: c,
      width: Tt,
      height: $t,
      renderer: ae.current ?? void 0
    }), f && ue && y.current && (je.current?.attachFallbackCanvas(y.current), ea(ue.graph)?.ok && aa({
      graph: ue.graph,
      luts: ue.luts,
      activeClip: s,
      playhead: c,
      width: Tt,
      height: $t,
      renderer: je.current ?? void 0
    })));
  }, [
    qe,
    i,
    pe,
    s,
    c,
    f,
    ue
  ]);
  const fe = (v) => {
    const u = be.current;
    if (!u) return;
    const z = u.getBoundingClientRect();
    if (z.width <= 0) return;
    const O = Math.round(
      Math.max(0, Math.min(100, (v - z.left) / z.width * 100))
    );
    I(O);
  }, Ae = (v) => {
    if (v.stopPropagation(), v.preventDefault(), K(!0), typeof v.currentTarget.setPointerCapture == "function")
      try {
        v.currentTarget.setPointerCapture(v.pointerId);
      } catch {
      }
    fe(v.clientX);
  }, Le = (v) => {
    M && (v.stopPropagation(), fe(v.clientX));
  }, Oe = (v) => {
    if (M && (v.stopPropagation(), K(!1), typeof v.currentTarget.releasePointerCapture == "function"))
      try {
        v.currentTarget.releasePointerCapture(v.pointerId);
      } catch {
      }
  }, De = (v) => {
    if (!Me || typeof v.button == "number" && v.button !== 0 || v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]'))
      return;
    v.preventDefault(), Re.current?.(), Re.current = null;
    const u = v.currentTarget;
    if (typeof u.setPointerCapture == "function")
      try {
        u.setPointerCapture(v.pointerId);
      } catch {
      }
    const z = v.clientX, O = v.clientY, ee = $e.x, Ce = $e.y, de = v.pointerId, B = (rt) => {
      const ve = rt;
      if (!Number.isFinite(ve.clientX) || !Number.isFinite(ve.clientY))
        return;
      const Ye = ve.clientX - z, nt = ve.clientY - O;
      J(Te(ee + Ye, Ce + nt));
    }, me = () => {
      if (typeof window < "u" && (window.removeEventListener("pointermove", B), window.removeEventListener("pointerup", se), window.removeEventListener("pointercancel", se), window.removeEventListener("blur", se)), typeof u.releasePointerCapture == "function")
        try {
          u.releasePointerCapture(de);
        } catch {
        }
    }, se = () => {
      Re.current = null, me(), ie(!1);
    };
    typeof window < "u" && (window.addEventListener("pointermove", B), window.addEventListener("pointerup", se), window.addEventListener("pointercancel", se), window.addEventListener("blur", se)), Re.current = me, ie(!0);
  }, Ne = Math.max(0, Math.min(100, S)), We = R === "custom" && ca.some((v) => Math.abs(v - p) < 1e-4), Ee = R === "fit" ? "fit" : String(p), ke = {
    ...Pe ? {
      width: `${Pe.width}px`,
      height: `${Pe.height}px`
    } : {},
    ...R === "custom" ? {
      transform: `translate3d(${$e.x}px, ${$e.y}px, 0) scale(${xe})`
    } : {}
  };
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
            /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-zoom-controls", role: "group", "aria-label": t === "zh-CN" ? "预览缩放" : "Preview Zoom", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-out-btn",
                  "aria-label": t === "zh-CN" ? "缩小预览" : "Zoom out preview",
                  title: t === "zh-CN" ? "缩小预览 (Ctrl/Cmd+滚轮)" : "Zoom out (Ctrl/Cmd+Wheel)",
                  disabled: R === "custom" && p <= Gt,
                  onClick: () => ye(ma(xe, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Ee,
                  onChange: (v) => {
                    const u = v.target.value;
                    u === "fit" ? Fe() : ye(Number(u));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    R === "custom" && !We && /* @__PURE__ */ e.jsxs("option", { value: String(p), children: [
                      Math.round(p * 100),
                      "%"
                    ] }),
                    ca.map((v) => /* @__PURE__ */ e.jsxs("option", { value: String(v), children: [
                      Math.round(v * 100),
                      "%"
                    ] }, v))
                  ]
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-in-btn",
                  "aria-label": t === "zh-CN" ? "放大画面" : "Zoom in preview",
                  title: t === "zh-CN" ? "放大画面 (Ctrl/Cmd+滚轮)" : "Zoom in (Ctrl/Cmd+Wheel)",
                  disabled: R === "custom" && p >= Xt,
                  onClick: () => ye(ma(xe, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${R === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Fe,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${f ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": f,
                onClick: L,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !h,
                onClick: X,
                children: h ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Z ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": Z,
                title: Z ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => Y?.(),
                children: Z ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: ne,
              className: `aio-viewport-stage-box ${Me ? "aio-viewport-pannable" : ""} ${le ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: be,
                  className: `aio-viewport-frame aio-aspect-${_.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": R,
                  "data-preview-zoom-scale": xe.toFixed(2),
                  "data-preview-pan-x": String($e.x),
                  "data-preview-pan-y": String($e.y),
                  style: ke,
                  onPointerDown: De,
                  onDoubleClick: (v) => {
                    v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]') || Fe();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Se,
                        width: Tt,
                        height: $t,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    we.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: we.map((v) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            "data-testid": `preview-subtitle-cue-${v.id}`,
                            children: v.text
                          },
                          v.id
                        ))
                      }
                    ),
                    f && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Ne}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: y,
                                  width: Tt,
                                  height: $t,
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
                              "aria-valuenow": Ne,
                              tabIndex: 0,
                              style: { left: `${Ne}%` },
                              onMouseDown: (v) => v.stopPropagation(),
                              onDoubleClick: (v) => v.stopPropagation(),
                              onPointerDown: Ae,
                              onPointerMove: Le,
                              onPointerUp: Oe,
                              onPointerCancel: Oe,
                              onKeyDown: (v) => {
                                v.key === "ArrowLeft" ? (v.preventDefault(), I(Math.max(0, Ne - 5))) : v.key === "ArrowRight" && (v.preventDefault(), I(Math.min(100, Ne + 5)));
                              },
                              children: /* @__PURE__ */ e.jsx("span", { className: "aio-split-handle", "aria-hidden": "true", children: "↔" })
                            }
                          )
                        ]
                      }
                    )
                  ]
                }
              )
            }
          ),
          f && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Ne,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (v) => I(Number(v.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Ne,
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
                disabled: !j,
                title: "撤销 (Cmd+Z)",
                onClick: D,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !x,
                title: "重做 (Cmd+Shift+Z)",
                onClick: P,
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
                onClick: A,
                children: m ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: At(c) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((v) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${_ === v ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${v}`,
              onClick: () => N(v),
              children: v
            },
            v
          )) })
        ] })
      ]
    }
  );
}
function Nn({
  locale: t,
  open: a,
  project: s,
  activeClip: i,
  activeGraph: l,
  luts: c,
  onToggleOpen: m,
  onUpdateColorGrade: j,
  onUpdateLut3d: x,
  onUpdateAudioMix: h,
  onSnapCutsToBeats: f,
  onApplyMotionTemplate: S,
  onUpdateSubtitleCue: F
}) {
  const [Z, Y] = r.useState(
    ia[0]?.id ?? "ovs_tpl_kinetic_title"
  ), A = l?.nodes.find((p) => p.kind === "color_grade"), D = l?.nodes.find((p) => p.kind === "lut_3d"), P = A && A.kind === "color_grade" ? A.params : Ba, X = Pt(c), L = s.audioMixSpec, I = L && L.targetLufs <= -15 ? -16 : -14, _ = L?.ducking.enabled ?? !0, N = L?.ducking.attenuationDb ?? -8, M = s.tracks.find((p) => p.kind === "subtitle"), K = M?.clips[0] ?? null, R = K?.subtitleCues[0] ?? null, g = (p) => {
    !l || !A || A.kind !== "color_grade" || j(l.id, A.id, {
      ...P,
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
            onClick: m,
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
                    P.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: P.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (p) => g({ exposure: Number(p.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    P.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: P.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (p) => g({ contrast: Number(p.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    P.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: P.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (p) => g({ saturation: Number(p.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    P.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: P.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (p) => g({ temperature: Number(p.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    P.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: P.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (p) => {
                        const $ = Number(p.target.value);
                        g({ lift: [$, $, $] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    P.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: P.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (p) => {
                        const $ = Number(p.target.value);
                        g({ gamma: [$, $, $] });
                      }
                    }
                  )
                ] }),
                D && D.kind === "lut_3d" && l && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: D.params.lutId ?? "__none__",
                        onChange: (p) => x(
                          l.id,
                          D.id,
                          p.target.value === "__none__" ? null : p.target.value,
                          D.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          X.map((p) => /* @__PURE__ */ e.jsx("option", { value: p.id, children: p.title }, p.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(D.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: D.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (p) => x(
                          l.id,
                          D.id,
                          D.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${I === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => h(-14, _, N),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${I === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => h(-16, _, N),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: _,
                      onChange: (p) => h(
                        I,
                        p.target.checked,
                        N
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    N,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: f,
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
                      value: Z,
                      onChange: (p) => Y(p.target.value),
                      children: ia.map((p) => /* @__PURE__ */ e.jsx("option", { value: p.id, children: p.name }, p.id))
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      disabled: !i,
                      onClick: () => {
                        i && S(i.id, Z);
                      },
                      children: "套用"
                    }
                  )
                ] }),
                M && K && R && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      value: R.text,
                      onChange: (p) => F(M.id, K.id, {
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
const Ws = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function yn({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: i,
  orcaConnection: l,
  botPresence: c,
  boundProjectPath: m,
  probing: j,
  onClose: x,
  onRecheckHost: h,
  onOpenOrcaApp: f,
  onBindAndWatchProject: S,
  onCopyText: F
}) {
  const [Z, Y] = r.useState(null), [A, D] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const P = i?.status ?? "not_installed", X = i?.installPluginCommand ?? Ha, L = m ?? l?.boundProjectPath ?? null, I = l?.liveSyncPhase ?? (L ? "watching" : "unbound"), _ = async () => {
    const M = await F(X);
    Y(
      M ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${X}`
    );
  }, N = async () => {
    let M = L;
    M || (M = await S());
    const K = M ?? "/Users/creator/Projects/brand-promo.ovs.json", R = Ua({
      projectFilePath: K,
      projectName: s,
      userIntentZh: A.trim() || "请四位 Bot 协同优化当前视频工程"
    }), g = await F(R);
    Y(
      g ? `已复制多 Bot 协作指令（已嵌入工程路径：${K}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": P,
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
              onClick: x,
              children: "×"
            }
          )
        ] }),
        P === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: X }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void _(),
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
              disabled: j,
              onClick: h,
              children: j ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        P === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-open-app-btn",
                onClick: f,
                children: "一键打开 Orca"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: j,
                onClick: h,
                children: j ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        P === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: X }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void _(),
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
              disabled: j,
              onClick: h,
              children: j ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        P === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: Ws[I] ?? I })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (M) => {
              const K = yt[M], R = c.find((g) => g.role === M);
              return /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: K.colorHex },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: K.displayNameZh }),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: R ? R.status === "waiting_approval" ? "待采纳" : R.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, M);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: L ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: A,
                onChange: (M) => D(M.target.value)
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
                  S().then((M) => {
                    M && Y(`已绑定并开启 Live Sync：${M}`);
                  });
                },
                children: L ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void N(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        Z && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: Z })
      ]
    }
  );
}
const Zs = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Ia = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Ks(t, a) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", i = `${a ?? ""} ${s}`.replace(/`/g, "").trim(), l = i.toUpperCase(), c = i.toLowerCase();
  if (l.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (l.includes("UNTRUSTED_REPO_PATH") || l.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (l.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (l.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (l.includes("AUTH_REQUIRED") || c.includes("not logged into any github hosts") || c.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (l.includes("REMOTE_CONFLICT") || c.includes("non-fast-forward") || c.includes("fetch first") || c.includes("updates were rejected") || c.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (l.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (l.includes("INVALID_BRANCH_NAME"))
    return c.includes("directly from") || c.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (l.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (l.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (l.includes("ETIMEDOUT") || l.includes("ECONNREFUSED") || c.includes("timed out") || c.includes("timeout") || c.includes("could not resolve host") || c.includes("failed to connect") || c.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (l.includes("GH_COMMAND_FAILED") || l.includes("GIT_COMMAND_FAILED"))
    return c.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const m = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !m || Ia.test(m) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : m;
}
function Et(t, a) {
  const s = a.repoSlug.trim(), i = a.commitMessage.trim(), l = a.branchName.trim();
  switch (t) {
    case "init_backup":
      return {
        ...i ? { commitMessage: i } : {},
        ...s ? { repoFullName: s } : {}
      };
    case "connect_repo":
      return {
        ...s ? { repoFullName: s } : {},
        ...i ? { commitMessage: i } : {}
      };
    case "commit_version":
      return {
        ...i ? { commitMessage: i } : {}
      };
    case "create_variant_branch":
      return {
        branchName: l || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: i || "剪辑方案评审 PR"
      };
  }
}
function jn({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: i,
  busy: l,
  statusMessage: c,
  onClose: m,
  onBindProject: j,
  onRunAction: x
}) {
  const [h, f] = r.useState(s?.repoFullName ?? ""), [S, F] = r.useState("variant/warm-cut"), [Z, Y] = r.useState("保存 15s 品牌大片剪辑版本"), A = r.useRef(s?.repoFullName);
  if (r.useEffect(() => {
    const _ = s?.repoFullName;
    _ && _ !== A.current && (A.current = _, f((N) => N.trim().length === 0 ? _ : N));
  }, [s?.repoFullName]), !t) return null;
  const D = s?.status ?? "not_connected", P = s?.pendingChangeSummary ?? [], X = {
    repoSlug: h,
    commitMessage: Z,
    branchName: S
  }, L = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, I = c ? Ia.test(c) ? Ks(c) : c.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": D,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Zs[D] ?? D })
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
        D === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                j && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: l,
                    onClick: () => void j(),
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
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: s?.repoFullName ?? "未关联" })
          ] }),
          L && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: L })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: s?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              P.length,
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
                value: h,
                onChange: (_) => f(_.target.value)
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
                value: Z,
                onChange: (_) => Y(_.target.value)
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
                onChange: (_) => F(_.target.value)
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
              onClick: () => x(
                "init_backup",
                Et("init_backup", X)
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
              onClick: () => x(
                "connect_repo",
                Et("connect_repo", X)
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
              onClick: () => x(
                "commit_version",
                Et("commit_version", X)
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
              onClick: () => x(
                "create_variant_branch",
                Et("create_variant_branch", X)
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
              onClick: () => x(
                "open_review_pr",
                Et("open_review_pr", X)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        I && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: I
          }
        )
      ]
    }
  );
}
function kn({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: i,
  boundProjectPath: l,
  diagnostics: c,
  statusNote: m,
  onClose: j,
  onOpenProjectFile: x,
  onSaveProjectFile: h,
  onOpenModelSettings: f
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
              onClick: j,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          x && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: x,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          h && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: h,
              children: "保存工程"
            }
          ),
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                j(), f();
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
              s
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: i ? "正常" : "需要修复" })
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
        m && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: m })
      ]
    }
  ) : null;
}
const Gs = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function Cn({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: i = t.exportManifests,
  outputDir: l = ".work/renders",
  provider: c,
  onClose: m,
  onPlanExport: j
}) {
  const [x, h] = r.useState(s), [f, S] = r.useState(!0), [F, Z] = r.useState(!0), [Y, A] = r.useState(
    "relative"
  ), [D, P] = r.useState("h264_videotoolbox"), [X, L] = r.useState(!1), I = D === "prores_ks" && X, _ = r.useMemo(
    () => rs(t, x, {
      otio: { includeTakeCandidates: f },
      fcpxml: { includeSubtitles: F, mediaPathMode: Y },
      localRender: {
        videoCodec: D,
        container: D === "prores_ks" ? "mov" : "mp4",
        audioCodec: D === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${D === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: I ? "straight" : "none",
      outputDir: l,
      provider: c
    }),
    [
      t,
      x,
      f,
      F,
      Y,
      D,
      I,
      l,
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
                      i.length,
                      " queued manifest(s)"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${_.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: _.validationValid ? "Validated" : "Validation Failed"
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
                children: is.map((N) => {
                  const M = N.format === x;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": M,
                      className: `btn ${M ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => h(N.format),
                      children: N.label
                    },
                    N.format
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
                  x === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: f,
                        onChange: (N) => S(N.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  x === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: F,
                          onChange: (N) => Z(N.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: Y,
                          onChange: (N) => A(
                            N.target.value === "absolute" ? "absolute" : "relative"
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
                  x === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: D,
                          onChange: (N) => P(
                            N.target.value
                          ),
                          children: Gs.map((N) => /* @__PURE__ */ e.jsx("option", { value: N.value, children: N.label }, N.value))
                        }
                      )
                    ] }),
                    D === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: X,
                          onChange: (N) => L(N.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              _.metrics.map((N) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                N.label,
                ": ",
                N.value
              ] }, N.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                _.fileName
              ] })
            ] }),
            _.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: _.warnings.map((N, M) => /* @__PURE__ */ e.jsx("div", { children: N }, M))
              }
            ),
            _.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: _.validationIssues.map((N, M) => /* @__PURE__ */ e.jsx("div", { children: N }, M))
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
                children: _.content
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
                    _.title,
                    " (",
                    _.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: j && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !_.validationValid,
                      onClick: () => j(x),
                      children: [
                        "Queue ",
                        x.toUpperCase(),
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
const Xs = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], Zt = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
};
function qs(t) {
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
function wn({
  open: t,
  locale: a,
  modelPoolConfig: s = Wa,
  budgetGuard: i = va,
  costLedger: l = [],
  cycleSpentUsd: c,
  currentRunSpentUsd: m = 0,
  initialVaultRecords: j,
  initialEncryptionAvailable: x = !0,
  onClose: h,
  onUpdateModelPool: f,
  onUpdateBudgetGuard: S,
  onListVaultSecrets: F,
  onUpsertVaultSecret: Z,
  onDeleteVaultSecret: Y,
  onVerifyVaultSecret: A
}) {
  const [D, P] = r.useState("fal"), [X, L] = r.useState(j ?? []), [I, _] = r.useState(
    x
  ), [N, M] = r.useState(""), [K, R] = r.useState(!1), [g, p] = r.useState(null), [$, H] = r.useState(!1), [J, le] = r.useState(""), [ie, q] = r.useState(""), [oe, ne] = r.useState(
    "video"
  ), [be, Se] = r.useState("0.28"), [y, ae] = r.useState(
    null
  ), [je, Re] = r.useState(
    i.runCostCapUsd.toFixed(2)
  ), [qe, Ue] = r.useState(
    i.projectCostCapUsd.toFixed(2)
  ), [Pe, xe] = r.useState(
    i.cycleCostCapUsd.toFixed(2)
  ), [Me, ze] = r.useState(
    i.cyclePeriod
  ), [Te, $e] = r.useState(null);
  r.useEffect(() => {
    Re(i.runCostCapUsd.toFixed(2)), Ue(i.projectCostCapUsd.toFixed(2)), xe(i.cycleCostCapUsd.toFixed(2)), ze(i.cyclePeriod);
  }, [
    i.runCostCapUsd,
    i.projectCostCapUsd,
    i.cycleCostCapUsd,
    i.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !F) return;
    let u = !0;
    return F().then((z) => {
      u && (_(z.encryptionAvailable), L(z.records));
    }).catch(() => {
    }), () => {
      u = !1;
    };
  }, [t, F]);
  const Fe = r.useMemo(
    () => Va(
      s.customFalEndpoints,
      Ka
    ),
    [s.customFalEndpoints]
  ), ye = r.useMemo(
    () => ba(l),
    [l]
  ), pe = Math.max(c ?? 0, ye), we = r.useMemo(
    () => Za({
      budgetGuard: i,
      runSpentUsd: m,
      projectSpentUsd: ye,
      cycleSpentUsd: pe
    }),
    [i, m, ye, pe]
  );
  if (!t) return null;
  const ue = X.find((u) => u.providerId === D) ?? null, fe = async () => {
    if (!F) return;
    const u = await F();
    _(u.encryptionAvailable), L(u.records);
  }, Ae = async () => {
    const u = N.trim();
    if (!u) {
      p("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!Z) {
      p("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    R(!0), p(null);
    try {
      const z = await Z({
        providerId: D,
        rawApiKey: u
      });
      M(""), p(z.messageZh), z.ok && z.record ? L((O) => [
        ...O.filter((ee) => ee.providerId !== z.record.providerId),
        z.record
      ]) : await fe();
    } finally {
      R(!1);
    }
  }, Le = async () => {
    if (!A) {
      p("当前预览环境未连接连通性测试通道。");
      return;
    }
    R(!0), p(null);
    try {
      const u = await A(D);
      p(u.messageZh), u.record ? L((z) => [
        ...z.filter((O) => O.providerId !== u.record.providerId),
        u.record
      ]) : await fe();
    } finally {
      R(!1);
    }
  }, Oe = async () => {
    if (Y) {
      R(!0), p(null);
      try {
        await Y(D), L(
          (u) => u.filter((z) => z.providerId !== D)
        ), M(""), p(`已清除 ${D} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        R(!1);
      }
    }
  }, De = (u) => {
    const O = s.enabledModelIds.includes(u) ? s.enabledModelIds.filter((ee) => ee !== u) : [...s.enabledModelIds, u];
    f({ enabledModelIds: O });
  }, Ne = () => {
    ae(null);
    const u = J.trim().toLowerCase();
    if (!Ga(u)) {
      ae(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const z = Number(be);
    if (!Number.isFinite(z) || z < 0 || z > 100) {
      ae("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const O = Xa.parse({
      modelId: u,
      displayName: ie.trim() || `自定义 · ${u}`,
      modality: oe,
      isCustomEndpoint: !0,
      supportsImageToVideo: oe === "video",
      estimatedUnitCostUsd: z,
      typicalLatencySec: oe === "video" ? 30 : 6,
      strengthTags: oe === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), ee = [
      ...s.customFalEndpoints.filter(
        (de) => de.modelId !== O.modelId
      ),
      O
    ], Ce = s.enabledModelIds.includes(O.modelId) ? s.enabledModelIds : [...s.enabledModelIds, O.modelId];
    f({
      customFalEndpoints: ee,
      enabledModelIds: Ce
    }), le(""), q(""), H(!1);
  }, We = (u) => {
    f(u === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : u === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ee = () => {
    const u = Number(je), z = Number(qe), O = Number(Pe), ee = qa.safeParse({
      ...i,
      runCostCapUsd: u,
      projectCostCapUsd: z,
      cycleCostCapUsd: O,
      cyclePeriod: Me,
      autoFallbackToAskOnCap: !0
    });
    if (!ee.success) {
      $e({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    S(ee.data), $e({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${ee.data.runCostCapUsd.toFixed(2)} / 工程 $${ee.data.projectCostCapUsd.toFixed(2)} / ${Zt[ee.data.cyclePeriod]} $${ee.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, ke = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", v = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: we.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: we.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${Zt[we.cyclePeriod]}）`,
      usage: we.cycle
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
              onClick: h,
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
                      className: `ovs-vault-hw-badge ${I ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: I ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Xs.map((u) => {
                  const z = X.find((O) => O.providerId === u.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": D === u.id,
                      "data-testid": `vault-provider-tab-${u.id}`,
                      className: `ovs-provider-tab ${D === u.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        P(u.id), M(""), p(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: u.labelZh }),
                        z && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    u.id
                  );
                }) }),
                ue ? /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-vault-stored-row",
                    "data-testid": `vault-stored-record-${ue.providerId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                        /* @__PURE__ */ e.jsx(
                          "code",
                          {
                            className: "ovs-masked-key-preview",
                            "data-testid": "vault-masked-preview",
                            children: ue.maskedPreview
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: ue.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                      ] }),
                      (() => {
                        const u = qs(
                          ue.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${u.tone}`,
                            "data-testid": "vault-verify-status",
                            children: u.text
                          }
                        );
                      })()
                    ]
                  }
                ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                  "当前未配置 ",
                  D,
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
                      placeholder: D === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${D} API Key（硬件加密，永不写入工程文件）`,
                      value: N,
                      onChange: (u) => M(u.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: K,
                      onClick: () => void Ae(),
                      children: "加密保存"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-verify-key-btn",
                      disabled: K,
                      onClick: () => void Le(),
                      children: "测试连通"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-delete-key-btn",
                      disabled: K || !ue,
                      onClick: () => void Oe(),
                      children: "清除"
                    }
                  )
                ] }),
                g && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-settings-feedback",
                    role: "status",
                    "data-testid": "vault-feedback",
                    children: g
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
                        onChange: (u) => f({
                          preferMotionGraphicForGraphics: u.target.checked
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
                      ].map((u) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${u.id}`,
                          className: `ovs-mode-pill ${ke === u.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => We(u.id),
                          children: u.label
                        },
                        u.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Fe.map((u) => {
                  const z = s.enabledModelIds.includes(
                    u.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${z ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${u.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: z,
                            onChange: () => De(u.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: u.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              u.modality === "image" ? "图像" : "视频",
                              u.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: u.modelId,
                                children: u.modelId
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              u.estimatedUnitCostUsd !== null ? `约 $${u.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              u.typicalLatencySec,
                              "s"
                            ] })
                          ] })
                        ] })
                      ]
                    },
                    u.modelId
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
                        H((u) => !u), ae(null);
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
                $ && /* @__PURE__ */ e.jsxs(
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
                          value: J,
                          onChange: (u) => le(u.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ie,
                          onChange: (u) => q(u.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: oe,
                          onChange: (u) => ne(u.target.value),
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
                          value: be,
                          onChange: (u) => Se(u.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Ne,
                          children: "确认添加"
                        }
                      ),
                      y && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: y })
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
                      children: ["daily", "weekly", "monthly"].map((u) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${u}`,
                          className: `ovs-mode-pill ${Me === u ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => ze(u),
                          children: Zt[u]
                        },
                        u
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
                        value: je,
                        onChange: (u) => Re(u.target.value)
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
                        value: qe,
                        onChange: (u) => Ue(u.target.value)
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
                        value: Pe,
                        onChange: (u) => xe(u.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Ee,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                Te && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Te.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Te.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: v.map(({ key: u, labelZh: z, usage: O }) => {
                  const ee = Math.min(100, Math.round(O.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${u}`,
                      "data-tone": O.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: z }),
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
                            style: { width: `${ee}%` }
                          }
                        ) })
                      ]
                    },
                    u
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
function Sn({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: i,
  probeDurationMs: l,
  refreshing: c = !1,
  statusMessage: m = null,
  statusTone: j = "info",
  handoffPromptText: x = null,
  autoExpandPrompt: h = !1,
  onClose: f,
  onRefresh: S,
  onAuthorizeBot: F,
  onSetDefaultLead: Z,
  onProposeNewBot: Y,
  onCopyPrompt: A
}) {
  const [D, P] = r.useState(!1), [X, L] = r.useState(!1), [I, _] = r.useState(h), [N, M] = r.useState(h);
  h && !N ? (M(!0), _(!0)) : !h && N && M(!1);
  const [K, R] = r.useState("idle"), [g, p] = r.useState("VideoDirectorBot"), [$, H] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    R("idle");
  }, [x]), !t) return null;
  const J = s.filter((y) => y.origin === "orca_real_bot"), le = J.filter(
    (y) => y.linkState === "linked_ready" || y.linkState === "needs_mcp_setup"
  ), ie = J.filter(
    (y) => y.linkState === "capable_unbound"
  ), q = J.filter(
    (y) => y.linkState === "unrelated_hidden"
  ), oe = s.filter(
    (y) => y.origin === "builtin_local_perspective"
  ), ne = (y) => {
    y.preventDefault();
    const ae = g.trim(), je = $.trim();
    !ae || !je || (R("idle"), Y(ae, je));
  }, be = async () => {
    if (!x || !A) return;
    let y = !1;
    try {
      y = !!await A(x);
    } catch {
      y = !1;
    }
    y ? R("copied") : (R("failed"), _(!0));
  }, Se = (y) => {
    const ae = y.hostLabel ?? (y.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${y.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${y.botId}`,
        children: ae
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
                disabled: c,
                onClick: S,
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
                onClick: f,
                children: "×"
              }
            )
          ] })
        ] }),
        m && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${j}`,
            role: j === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": j,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: m }),
              x && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": I,
                    onClick: () => _((y) => !y),
                    children: I ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                I && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: x
                    }
                  ),
                  A && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: K === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": K,
                      onClick: () => {
                        be();
                      },
                      children: K === "copied" ? "已重新复制 ✓" : K === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: le.length })
                ] }),
                le.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: oe.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: le.map((y) => {
                  const ae = y.botId === i, je = y.linkState === "linked_ready" && !y.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${y.botId}`,
                      "data-link-state": y.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${je ? "dot-ok" : y.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
                              Se(y),
                              ae && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              y.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              y.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: y.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          y.linkState === "linked_ready" && !ae && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${y.botId}`,
                              onClick: () => Z(y.botId),
                              children: "设为默认"
                            }
                          ),
                          y.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${y.botId}`,
                              onClick: () => F(y.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${y.botId}`,
                              onClick: () => F(y.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    y.botId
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
                ie.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ie.map((y) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${y.botId}`,
                    "data-link-state": y.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
                            Se(y),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: y.signals.hasVideoStudioMcp ? "视频工具已就绪" : y.signals.installedOvsSkills.length > 0 ? `含 ${y.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: y.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${y.botId}`,
                          onClick: () => F(
                            y.botId,
                            "bind",
                            !y.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  y.botId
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
                    "aria-expanded": D,
                    onClick: () => P((y) => !y),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        q.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: D ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                D && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: q.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : q.map((y) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${y.botId}`,
                        "data-link-state": y.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: y.displayName }),
                                Se(y),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: y.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${y.botId}`,
                              onClick: () => F(y.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      y.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: X ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: ne,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: g,
                    onChange: (y) => p(y.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: $,
                    onChange: (y) => H(y.target.value)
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
                    onClick: () => L(!1),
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
            onClick: () => L(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const Ys = Object.freeze([]), pa = Object.freeze({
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
function Js(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function Qs(t) {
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
function ut(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const i = new Set(a), l = t.filter((c) => i.has(c.botId));
  return l.find((c) => c.hasVideoStudioMcp)?.botId ?? l[0]?.botId ?? a[0] ?? "";
}
function Dt(t) {
  return t.filter((a) => !a.isRemoteHost && Js(a)).map((a) => a.botId);
}
function In({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: i,
  existingGroups: l,
  discoveredBots: c = Ys,
  loadingGroups: m = !1,
  busy: j = !1,
  provisioningResult: x = null,
  statusMessage: h = null,
  statusTone: f = "info",
  errorMessage: S = null,
  autoExpandPrompt: F = !1,
  onClose: Z,
  onRefreshGroups: Y,
  onImportGroup: A,
  onProvisionTemplate: D,
  onRefreshTemplateStatus: P,
  onCopyGuidedSetup: X
}) {
  const L = r.useMemo(
    () => l.filter((d) => d.groupKind !== "custom_bots"),
    [l]
  ), I = r.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const b of c)
      b.origin === "orca_real_bot" && !d.has(b.botId) && d.set(b.botId, Qs(b));
    for (const b of l)
      for (const E of b.members)
        d.has(E.botId) || d.set(E.botId, E);
    return Array.from(d.values());
  }, [c, l]), _ = L.length > 0, N = L.find((d) => d.isVideoStudioCapable !== !1) ?? L[0] ?? null, [M, K] = r.useState(a), [R, g] = r.useState(
    () => _ ? "orca-group" : "custom-bots"
  ), [p, $] = r.useState(!1), [H, J] = r.useState("all"), [le, ie] = r.useState(
    () => N?.groupId ?? ""
  ), [q, oe] = r.useState(
    () => _ && N ? N.members.map((d) => d.botId) : Dt(I)
  ), [ne, be] = r.useState(() => {
    const d = _ && N ? N.members.map((E) => E.botId) : Dt(I), b = _ && N ? N.members : I;
    return ut(b, d, "");
  }), [Se, y] = r.useState(!0), [ae, je] = r.useState(!1), [Re, qe] = r.useState(""), [Ue, Pe] = r.useState("ai-ad-4bot-crew"), xe = r.useMemo(
    () => Ft.find(
      (d) => d.templateId === Ue
    ) ?? Ft[0],
    [Ue]
  ), [Me, ze] = r.useState(
    xe.defaultGroupName
  ), [Te, $e] = r.useState(""), [Fe, ye] = r.useState(
    () => xe.members.map((d) => d.roleKey)
  ), [pe, we] = r.useState(
    () => Object.fromEntries(
      xe.members.map((d) => [d.roleKey, d.defaultName])
    )
  ), [ue, fe] = r.useState(
    () => xe.members.find((d) => d.isDefaultLead)?.roleKey ?? xe.members[0].roleKey
  ), [Ae, Le] = r.useState(!1), [Oe, De] = r.useState(F), [Ne, We] = r.useState(F);
  F && !Ne ? (We(!0), De(!0)) : !F && Ne && We(!1);
  const [Ee, ke] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (K(a), $(!1));
  }, [t, a]);
  const v = r.useMemo(() => {
    const d = L.map((E) => `${E.groupId}:${E.members.map((re) => re.botId).join(",")}`).join("|"), b = I.map((E) => E.botId).join(",");
    return `${d}::${b}`;
  }, [L, I]);
  r.useEffect(() => {
    if (!p) {
      const d = L.length > 0 ? "orca-group" : "custom-bots";
      if (g(d), d === "orca-group") {
        const b = L.find((E) => E.groupId === le) ?? L.find((E) => E.isVideoStudioCapable !== !1) ?? L[0];
        if (b) {
          ie(b.groupId);
          const E = b.members.map((re) => re.botId);
          oe(E), be(
            (re) => ut(b.members, E, re)
          );
        }
      } else {
        const b = Dt(I);
        oe(b), be(
          (E) => ut(I, b, E)
        );
      }
    }
  }, [v, p]);
  const u = (d) => {
    const b = Ft.find(
      (E) => E.templateId === d
    );
    b && (Pe(b.templateId), ze(b.defaultGroupName), ye(b.members.map((E) => E.roleKey)), we(
      Object.fromEntries(b.members.map((E) => [E.roleKey, E.defaultName]))
    ), fe(
      b.members.find((E) => E.isDefaultLead)?.roleKey ?? b.members[0].roleKey
    ), ke("idle"));
  }, z = (d) => {
    ye((b) => {
      if (b.includes(d)) {
        if (b.length <= 1) return b;
        const E = b.filter((re) => re !== d);
        return ue === d && E[0] && fe(E[0]), E;
      }
      return [...b, d];
    });
  };
  if (!t) return null;
  const O = L.filter(
    (d) => d.isVideoStudioCapable !== !1
  ), ee = L.filter(
    (d) => d.isVideoStudioCapable === !1
  ), Ce = Re.trim().toLowerCase(), de = Ce ? ee.map((d) => ({
    ...d,
    members: d.members.filter(
      (b) => b.displayName.toLowerCase().includes(Ce) || b.specialtySummary.toLowerCase().includes(Ce)
    )
  })).filter(
    (d) => d.name.toLowerCase().includes(Ce) || d.members.length > 0
  ) : ee, B = O.length > 0 ? ae ? [...O, ...de] : O : ae ? de : [], me = B.find((d) => d.groupId === le) ?? B[0] ?? null, se = (d) => {
    if ($(!0), g(d), d === "custom-bots") {
      const b = Dt(I);
      oe(b), be(ut(I, b, ""));
    } else if (me) {
      const b = me.members.map((E) => E.botId);
      oe(b), be(ut(me.members, b, ""));
    }
  }, rt = (d) => {
    ie(d.groupId);
    const b = d.members.map((E) => E.botId);
    oe(b), be(ut(d.members, b, ""));
  }, ve = R === "orca-group" ? me?.members ?? [] : I, Ye = R === "custom-bots" && H === "local" ? I.filter((d) => !d.isRemoteHost) : ve, nt = new Set(q), mt = ve.filter(
    (d) => nt.has(d.botId)
  ), Je = mt.length, jt = ve.length, it = ve.some((d) => !d.isRemoteHost), kt = ve.some((d) => d.isRemoteHost === !0), ft = it && kt, Be = (d) => {
    oe((b) => {
      const E = b.includes(d), re = E ? b.filter((tt) => tt !== d) : [...b, d];
      return E && ne === d ? be(ut(ve, re, "")) : !E && !ne && be(d), re;
    });
  }, Ze = (d) => {
    oe((b) => b.includes(d) ? b : [...b, d]), be(d);
  }, Ie = () => {
    const d = Ye.map((b) => b.botId);
    oe((b) => {
      const E = Array.from(/* @__PURE__ */ new Set([...b, ...d]));
      return be(
        (re) => ut(ve, E, re)
      ), E;
    });
  }, lt = () => {
    oe([]), be("");
  }, dt = () => {
    const d = ve.filter((b) => !b.isRemoteHost).map((b) => b.botId);
    oe(d), be(
      (b) => ut(ve, d, b)
    );
  }, pt = () => {
    if (Je === 0) return;
    const d = mt.map((E) => E.botId), b = ne && d.includes(ne) ? ne : d[0] ?? null;
    if (R === "orca-group" && me) {
      A({
        groupId: me.groupId,
        groupName: me.name,
        memberBotIds: d,
        defaultResponderBotId: b,
        attachMissingMcp: Se
      });
      return;
    }
    A({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: d,
      defaultResponderBotId: b,
      attachMissingMcp: Se
    });
  }, Ke = () => {
    const d = {};
    for (const E of Fe) {
      const re = (pe[E] ?? "").trim();
      re && (d[E] = re);
    }
    const b = Te.trim();
    ke("idle"), D({
      templateId: xe.templateId,
      groupName: Me.trim() || xe.defaultGroupName,
      selectedRoleKeys: [...Fe],
      memberNameOverrides: d,
      defaultLeadRoleKey: ue,
      ...b ? { worktreeSelector: b } : {},
      attachMissingMcp: !0
    });
  }, Ve = () => {
    const d = xe.members.filter((b) => Fe.includes(b.roleKey)).map((b) => ({
      roleKey: b.roleKey,
      requestedName: (pe[b.roleKey] ?? b.defaultName).trim(),
      isDefaultLead: b.roleKey === ue
    }));
    P({
      templateId: xe.templateId,
      groupName: Me.trim() || xe.defaultGroupName,
      memberRequests: d,
      attachMissingMcp: !0
    });
  }, Qe = x?.botPromptText ?? x?.guidedGroupSetupPayload?.starterPromptZh ?? null, Ct = async () => {
    if (!Qe || !X) return;
    let d = !1;
    try {
      d = !!await X(Qe);
    } catch {
      d = !1;
    }
    d ? ke("copied") : (ke("failed"), De(!0));
  }, ht = x?.memberStatuses ?? [], wt = ht.filter(
    (d) => d.state === "ready_linked"
  ).length, _t = ht.length, et = L.length === 0 && I.length === 0, bt = j ? "正在接入本工程…" : R === "orca-group" && me ? `导入「${me.name}」（${Je} 位成员）` : `接入已选 ${Je} 位 Bot`, St = (d) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: d }),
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
                onClick: Ie,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: lt,
                children: "清空"
              }
            ),
            ft && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: dt,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            Je,
            " / ",
            jt,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ye.map((b) => {
          const E = nt.has(b.botId), re = E && b.botId === ne, tt = b.hostLabel ?? (b.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${E ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${b.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${b.botId}`,
                      "aria-label": `选择 ${b.displayName}`,
                      checked: E,
                      onChange: () => Be(b.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${b.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${b.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${b.botId}`,
                          children: tt
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${b.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: b.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${re ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${b.botId}`,
                    "aria-pressed": re,
                    onClick: () => Ze(b.botId),
                    children: re ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            b.botId
          );
        }) }),
        /* @__PURE__ */ e.jsxs("label", { className: "ovs-wizard-checkbox-row", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              "data-testid": "team-wizard-attach-mcp-checkbox",
              checked: Se,
              onChange: (b) => y(b.target.checked)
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
      "aria-label": s === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": i,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: s === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接导入真实 Orca 协作群，或按 Bot 自由勾选专属成员" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-drawer-head-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-team-wizard-btn",
              "aria-label": "关闭",
              onClick: Z,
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
              onClick: () => K("import-group"),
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
              onClick: () => K("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        h && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${f}`,
            role: f === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": f,
            children: h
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
        M === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${R === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": R === "orca-group",
                          onClick: () => se("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${R === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": R === "custom-bots",
                          onClick: () => se("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  R === "orca-group" && ee.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    ae && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: Re,
                        onChange: (d) => qe(d.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": ae,
                        onClick: () => je((d) => !d),
                        children: ae ? "收起其他项目群组" : `展开其他项目群组 (${ee.length})`
                      }
                    )
                  ] }),
                  R === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${H === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": H === "local",
                            onClick: () => J("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${H === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": H === "all",
                            onClick: () => J("all"),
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
                      onClick: Y,
                      children: m ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              et ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => K("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : R === "orca-group" ? B.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      I.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => se("custom-bots"),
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
                    children: B.map((d) => {
                      const b = me?.groupId === d.groupId, E = d.hostLabel ?? (d.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${b ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${d.groupId}`,
                          "aria-pressed": b,
                          onClick: () => rt(d),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: d.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${d.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${d.groupId}`,
                                    children: E
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  d.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: d.members.map((re) => re.displayName).join(" · ") })
                          ]
                        },
                        d.groupId
                      );
                    })
                  }
                ),
                me && St(`成员勾选：${me.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: j || !me || Je === 0,
                    onClick: pt,
                    children: bt
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                St("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: j || Je === 0,
                    onClick: pt,
                    children: bt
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
                  children: Ft.map((d) => {
                    const b = d.templateId === xe.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${b ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${d.templateId}`,
                        "aria-pressed": b,
                        onClick: () => u(d.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: d.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              d.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: d.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: d.members.map((E) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: E.isDefaultLead ? `★ ${E.defaultName}` : E.defaultName }, E.roleKey)) })
                        ]
                      },
                      d.templateId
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
                  "aria-expanded": Ae,
                  onClick: () => Le((d) => !d),
                  children: Ae ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              Ae && /* @__PURE__ */ e.jsxs(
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
                            value: Me,
                            onChange: (d) => ze(d.target.value),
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
                            value: Te,
                            onChange: (d) => $e(d.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: xe.members.map((d) => {
                      const b = Fe.includes(d.roleKey), E = d.roleKey === ue;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${b ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${d.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${d.roleKey}`,
                                checked: b,
                                onChange: () => z(d.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${d.roleKey}`,
                                    disabled: !b,
                                    value: pe[d.roleKey] ?? d.defaultName,
                                    onChange: (re) => we((tt) => ({
                                      ...tt,
                                      [d.roleKey]: re.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !b,
                                    className: `ovs-crown-btn ${E ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${d.roleKey}`,
                                    onClick: () => fe(d.roleKey),
                                    children: E ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: d.purposeOneLine })
                            ] })
                          ] })
                        },
                        d.roleKey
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
                    disabled: j || Fe.length === 0,
                    onClick: Ke,
                    children: j ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: j,
                    onClick: Ve,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              ht.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            wt,
                            " / ",
                            _t
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: ht.map((d) => {
                      const b = pa[d.state] ?? pa.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${d.roleKey}`,
                          "data-approval-state": d.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: d.isDefaultLead ? `★ ${d.displayName}` : d.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${b.cls}`, children: b.label })
                          ]
                        },
                        d.roleKey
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
                    "aria-expanded": Oe,
                    onClick: () => De((d) => !d),
                    children: Oe ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Oe && /* @__PURE__ */ e.jsxs(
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
                          className: Ee === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": Ee,
                          onClick: () => {
                            Ct();
                          },
                          children: Ee === "copied" ? "已重新复制 ✓" : Ee === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function en(t) {
  return yt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function _n({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: i,
  activeExecutionPlan: l,
  conflictSessions: c,
  autoApprovePolicy: m,
  conflictAuditLog: j,
  rolledBackAuditIds: x,
  activeComparePatchId: h,
  activeCompareCandidateId: f,
  onClose: S,
  onAcceptPatch: F,
  onRejectPatch: Z,
  onToggleComparePatch: Y,
  onSelectNeedsMeOption: A,
  onFreeformNeedsMeReply: D,
  onToggleSplitCompareCandidate: P,
  onToggleAutoApprovePolicy: X,
  onRollbackConflictAudit: L
}) {
  if (!t) return null;
  const I = new Set(x), _ = [...j].reverse().find((N) => !I.has(N.auditId));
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
              onClick: S,
              children: "×"
            }
          )
        ] }),
        i.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: i.map((N) => {
              const M = N.conflictId ? c.find((K) => K.conflictId === N.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Sa,
                {
                  locale: a,
                  card: N,
                  activePlan: l,
                  conflictSession: M,
                  autoApprovePolicy: m,
                  conflictAuditLog: j,
                  rolledBackAuditIds: x,
                  activeCompareCandidateId: f,
                  onSelectOption: A,
                  onFreeformReply: D,
                  onToggleSplitComparePatch: P,
                  onToggleAutoApprovePolicy: X,
                  onRollbackConflictAudit: L
                },
                N.decisionId
              );
            })
          }
        ),
        _ && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                _.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => L(_.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((N) => {
          const M = en(N.authorBotId), K = h === N.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${N.patchId}`,
              style: { borderLeftColor: M.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${M.colorHex}26`,
                        color: M.colorHex,
                        borderColor: `${M.colorHex}66`
                      },
                      children: M.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: N.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${N.patchId}`,
                      onClick: () => F(N.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${K ? "aio-btn-active" : ""}`,
                      onClick: () => Y(N.patchId),
                      children: K ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => Z(N.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            N.patchId
          );
        }) })
      ]
    }
  );
}
export {
  bn as A,
  ns as B,
  un as D,
  Cn as E,
  jn as G,
  cn as I,
  vn as M,
  yn as O,
  _n as P,
  kn as S,
  In as T,
  ia as W,
  ln as a,
  rs as b,
  sa as c,
  ds as d,
  dn as e,
  rn as f,
  fn as g,
  hn as h,
  wa as i,
  gn as j,
  Nn as k,
  xn as l,
  wn as m,
  Sn as n,
  Ks as o,
  on as p,
  aa as r,
  mn as s,
  pn as u
};
