/* Bundled offline from IcestoneTech/video-studio-core@9c98864a1f4e934e8644192dacfddc24d6d5630d (@ovs/workbench-ui) */
import { J as Yt, n as Wa, q as Va, K as Ut, f as st, x as wa, u as Zt, M as Ua, N as Za, Q as Ka, U as Ga, e as la, X as St, Y as Tt, Z as da, _ as ca, $ as Xa, a0 as Sa, a1 as qa, a2 as Ya, a3 as Ma, a4 as Ja, a5 as Qa, a6 as es, a7 as ts, a8 as as, a9 as ss, aa as ns, ab as is, ac as os, ad as rs, ae as ls, af as Wt } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as ds, e as cs, N as us, g as ms, r as ps, W as hs, p as bs } from "./ovs-engines.js";
const xs = ds();
function Kt(t) {
  const s = /* @__PURE__ */ new Set(), n = [];
  for (const i of [...t, ...xs])
    s.has(i.id) || (s.add(i.id), n.push(i));
  return n;
}
function ua(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: cs(t) };
  } catch (s) {
    return s instanceof us ? {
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
function ma() {
  return new hs();
}
function fn(t) {
  return bs(t);
}
function pa(t) {
  const s = t.width ?? 320, n = t.height ?? 180, i = ms(s, n, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), l = Kt(t.luts);
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: i,
    luts: l
  }) : ps(
    {
      graph: t.graph,
      sourceFrame: i,
      luts: l
    },
    t.capability
  );
}
const vs = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Ia = null;
function _a(t, s = {}) {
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
function fs(t, s, n) {
  const i = `${t.id}-rev${t.revision}`, l = t.tracks.filter(
    (_) => _.kind !== "take-candidates"
  ), u = t.tracks.length - l.length, c = l.reduce(
    (_, S) => _ + S.clips.length,
    0
  ), j = t.tracks.reduce((_, S) => _ + S.clips.length, 0);
  if (s === "otio") {
    const _ = ha(t, "otio", n);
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
          manifest: _,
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
        { label: "Schema", value: `OTIO ${_.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (s === "fcpxml") {
    const _ = ha(t, "fcpxml", n);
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
          manifest: _,
          nonLeakagePolicy: {
            committedTracks: l.length,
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
        { label: "Committed Tracks", value: String(l.length) },
        { label: "Committed Clips", value: String(c) },
        {
          label: "Excluded Take Tracks",
          value: String(u)
        }
      ]
    };
  }
  const N = _a(t, n.localRender), k = n.alphaMode ?? "none", g = n.outputDir ?? ".work/renders";
  return {
    format: s,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: N.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: g,
        alphaMode: k,
        localRender: N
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
      { label: "Codec", value: N.videoCodec },
      { label: "Container", value: N.container },
      { label: "Alpha", value: k }
    ]
  };
}
function gs(t, s, n = {}) {
  const i = n.provider !== void 0 ? n.provider : Ia;
  if (!i)
    return fs(t, s, n);
  const l = `${t.id}-rev${t.revision}`;
  if (s === "otio") {
    const N = i.serializeProjectToOtio(t, {
      schemaVersion: n.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: n.otio?.includeTakeCandidates ?? !0,
      includeMarkers: n.otio?.includeMarkers ?? !0,
      prettyPrint: n.otio?.prettyPrint ?? !0
    }), k = i.validateOtioDocument(N.json);
    return {
      format: s,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${l}.otio`,
      mimeType: "application/json",
      content: N.json,
      validationValid: k.valid,
      validationIssues: k.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: N.warnings,
      metrics: [
        { label: "Tracks", value: String(k.summary.trackCount) },
        { label: "Clips", value: String(k.summary.clipCount) },
        { label: "Gaps", value: String(k.summary.gapCount) },
        { label: "Markers", value: String(k.summary.markerCount) }
      ]
    };
  }
  if (s === "fcpxml") {
    const N = i.exportProjectToFcpxml(t, {
      version: n.fcpxml?.version ?? "1.10",
      targetApp: n.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: n.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: n.fcpxml?.includeSubtitles ?? !0
    }), k = i.validateFcpxmlDocument(
      N.xml,
      t
    );
    return {
      format: s,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${l}.fcpxml`,
      mimeType: "application/xml",
      content: N.xml,
      validationValid: k.valid,
      validationIssues: k.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: N.warnings,
      metrics: [
        { label: "Resources", value: String(N.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            N.summary.committedVideoClips + N.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(N.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(N.summary.excludedUnadoptedTakes)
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
  }), j = [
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
    content: j.join(`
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
function ha(t, s, n = {}) {
  const i = n.id ?? `exp_${s}_${t.exportManifests.length + 1}`, l = n.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (s === "otio")
    return Yt.parse({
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
      createdAt: l
    });
  if (s === "fcpxml")
    return Yt.parse({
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
      createdAt: l
    });
  const u = n.provider !== void 0 ? n.provider : Ia, c = u ? u.createDefaultLocalRenderSpec(t, n.localRender) : _a(t, n.localRender);
  return Yt.parse({
    id: i,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: l
  });
}
const It = 0.25, _t = 8, Jt = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ns(t, s) {
  const n = Zt(t), i = Zt(s);
  return n.num === i.num && n.den === i.den;
}
function na(t, s) {
  return Ns(t.rate, s) ? { value: t.value, rate: s } : wa(t, s, "nearest");
}
function gn(t) {
  if (!t.selectedClipId) return null;
  for (const s of t.tracks) {
    const n = s.clips.find((i) => i.id === t.selectedClipId);
    if (n) return n;
  }
  return null;
}
function vt(t, s) {
  return na(t.sourceRange.duration, s).value;
}
function ys(t, s = 15) {
  const n = t.settings.fps, i = Math.max(1, Math.round(n));
  let l = i * s;
  for (const u of t.tracks)
    for (const c of u.clips) {
      const j = c.timelineStart.value + vt(c, n);
      j > l && (l = j);
    }
  return Math.max(i, l);
}
function ba(t, s) {
  if (s === "in")
    return Jt.find((i) => i > t + 1e-6) ?? _t;
  for (let n = Jt.length - 1; n >= 0; n--) {
    const i = Jt[n];
    if (i < t - 1e-6)
      return i;
  }
  return It;
}
function js(t) {
  const s = t.settings.fps, n = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const l of i.markers)
        if (l.kind === "beat" && l.beat) {
          const u = na(l.time, s);
          u.value >= 0 && n.push({
            id: l.beat.id,
            frame: u.value,
            time: u,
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
        const u = na(l.sourceRange.duration, s);
        for (const c of l.beatMarkers) {
          if (c.time.value < 0 || Wa(c.time, u) > 0) continue;
          const j = Va(l.timelineStart, c.time, s);
          j.value >= 0 && n.push({
            id: c.id,
            frame: j.value,
            time: j,
            isDownbeat: c.isDownbeat,
            strength: c.strength,
            barIndex: c.barIndex,
            beatIndex: c.beatIndex,
            trackId: i.id,
            clipId: l.id
          });
        }
      }
    }
  return n.sort((i, l) => i.frame !== l.frame ? i.frame - l.frame : i.isDownbeat !== l.isDownbeat ? i.isDownbeat ? -1 : 1 : i.strength !== l.strength ? l.strength - i.strength : i.id.localeCompare(l.id)), n;
}
function ks(t, s, n) {
  const i = Math.max(0, Math.floor(t)), l = Math.max(1, i), u = Math.max(1, Math.round(s)), c = n >= 4 ? 0.5 : n >= 2 ? 1 : n >= 1 ? 2 : n >= 0.5 ? 3 : 5, j = Math.max(1, Math.round(u * c)), N = [4, 5, 3, 2].find(
    (S) => j >= S && j % S === 0
  ), k = N ?? (j >= 4 ? 4 : Math.max(1, j)), g = [];
  let _ = -1;
  for (let S = 0; S <= i; S += j) {
    S !== _ && (g.push({
      frame: S,
      pct: Math.min(100, S / l * 100),
      label: Ut(st(S, s)),
      isMajor: !0
    }), _ = S);
    for (let F = 1; F < k; F += 1) {
      const H = N ? S + j / N * F : S + Math.round(j * F / k);
      H <= _ || H >= S + j || H > i || (g.push({
        frame: H,
        pct: Math.min(100, H / l * 100),
        label: "",
        isMajor: !1
      }), _ = H);
    }
  }
  return g;
}
function Cs(t, s = 48) {
  let n = 2166136261;
  for (let u = 0; u < t.length; u++)
    n ^= t.charCodeAt(u), n = Math.imul(n, 16777619);
  const i = [], l = Math.max(8, s);
  for (let u = 0; u < l; u++) {
    n = Math.imul(n ^ u + 1, 1664525) + 1013904223;
    const c = (n >>> 0) % 1e3 / 1e3, j = 0.5 + 0.5 * Math.sin(u / l * Math.PI * 6), N = 0.2 + (0.45 * c + 0.3 * j);
    i.push(Number(Math.min(0.95, Math.max(0.18, N)).toFixed(3)));
  }
  return i;
}
function Nn(t) {
  return Ua(t);
}
function yn(t, s) {
  return Za(t, s);
}
const xa = Object.freeze([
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
]), jn = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), kn = Object.freeze([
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
function Cn(t, s = 120, n = 48e3) {
  const i = Math.max(1, Math.min(30, t)), l = Math.max(60, Math.min(200, s)), u = Math.round(i * n), c = new Float32Array(u), j = Math.round(60 / l * n), N = Math.round(0.025 * n);
  for (let k = 0; k < u; k += j) {
    const g = Math.min(u, k + N);
    for (let _ = k; _ < g; _ += 1) {
      const S = 1 - (_ - k) / N, F = (_ - k) / n;
      c[_] = 0.85 * S * Math.sin(2 * Math.PI * 120 * F);
    }
  }
  return c;
}
const Ta = "ovs.workbench.layout.v1", Ea = 356, Ct = 304, ws = 580, $a = 312, wt = 240, Ss = 540, Fa = 260, Qt = 168, Ms = 52, Bt = 8, Da = 42, Is = 360, _s = 260, Ts = 300, Ra = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Xe(t, s, n) {
  const i = Math.max(s, n), l = Math.round(t);
  return Math.max(s, Math.min(i, l));
}
function za(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function Es(t, s, n) {
  const i = (s ? Bt : 0) + (n ? Bt : 0), c = (s ? Ct : 0) + (n ? wt : Da) + i, j = Math.min(
    Is,
    Math.max(_s, t - c)
  );
  return t < 480 ? Math.min(j, Math.max(180, Math.floor(t * 0.45))) : j;
}
function ea(t, s, n, i) {
  const l = Number.isFinite(t) && t > 0 ? t : 1440, u = Number.isFinite(s) && s > 0 ? s : 900, c = i?.leftHubActive ?? !0, j = i?.rightDrawerOpen ?? !0, N = (c ? Bt : 0) + (j ? Bt : 0), k = Es(
    l,
    c,
    j
  ), g = Math.max(
    180,
    Math.min(ws, Math.floor(l * 0.45))
  ), _ = Math.max(
    180,
    Math.min(Ss, Math.floor(l * 0.4))
  );
  let S, F, H, P, E, z;
  if (c && j) {
    const Z = Math.max(
      0,
      Math.floor(l - N - k)
    ), A = Math.min(Ct, g), y = Math.min(wt, _);
    S = Xe(n.leftHubWidth, A, g), F = Xe(
      n.rightDrawerWidth,
      y,
      _
    );
    let h = S + F - Z;
    if (h > 0) {
      const q = Math.max(0, F - y), W = Math.min(h, q);
      F -= W, h -= W;
    }
    if (h > 0) {
      const q = Math.max(0, S - A), W = Math.min(h, q);
      S -= W, h -= W;
    }
    if (h > 0) {
      const q = Math.min(h, Math.max(0, F - 160));
      F -= q, h -= q;
    }
    if (h > 0) {
      const q = Math.min(h, Math.max(0, S - 180));
      S -= q, h -= q;
    }
    if (h > 0) {
      const q = Math.min(h, F);
      F -= q, h -= q, S = Math.max(0, S - h);
    }
    const J = Math.max(
      0,
      Math.floor(l - F - N - k)
    ), se = Math.max(
      0,
      Math.floor(l - S - N - k)
    );
    P = Math.max(S, Math.min(g, J)), H = Math.min(Ct, P), z = Math.max(F, Math.min(_, se)), E = Math.min(wt, z);
  } else if (c) {
    const Z = Math.max(
      0,
      Math.floor(
        l - Da - N - k
      )
    );
    P = Math.max(
      Math.min(Ct, Z),
      Math.min(g, Z)
    ), H = Math.min(Ct, P), S = Xe(n.leftHubWidth, H, P), z = _, E = Math.min(wt, z), F = Xe(n.rightDrawerWidth, E, z);
  } else if (j) {
    const Z = Math.max(
      0,
      Math.floor(l - N - k)
    );
    z = Math.max(
      Math.min(wt, Z),
      Math.min(_, Z)
    ), E = Math.min(wt, z), F = Xe(n.rightDrawerWidth, E, z), P = g, H = Math.min(Ct, P), S = Xe(n.leftHubWidth, H, P);
  } else
    P = g, H = Math.min(Ct, P), S = Xe(n.leftHubWidth, H, P), z = _, E = Math.min(wt, z), F = Xe(n.rightDrawerWidth, E, z);
  const K = Ms + Bt, O = Math.max(
    0,
    Math.floor(u - K - Qt)
  ), V = Math.min(
    Ts,
    O
  ), C = Math.max(
    Qt,
    Math.floor(u - K - V)
  ), f = Math.min(Qt, C), D = Xe(
    n.timelineHeight,
    f,
    C
  );
  return {
    leftHubWidth: S,
    rightDrawerWidth: F,
    timelineHeight: D,
    bounds: {
      leftMin: H,
      leftMax: P,
      rightMin: E,
      rightMax: z,
      timelineMin: f,
      timelineMax: C
    }
  };
}
function $s() {
  const t = {
    leftHubWidth: Ea,
    rightDrawerWidth: $a,
    timelineHeight: Fa,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const s = window.localStorage.getItem(Ta);
    if (!s) return t;
    const n = JSON.parse(s);
    if (!n || typeof n != "object") return t;
    const i = n, l = typeof i.leftHubWidth == "number" && Number.isFinite(i.leftHubWidth) && i.leftHubWidth > 0 ? Math.round(i.leftHubWidth) : t.leftHubWidth, u = typeof i.rightDrawerWidth == "number" && Number.isFinite(i.rightDrawerWidth) && i.rightDrawerWidth > 0 ? Math.round(i.rightDrawerWidth) : t.rightDrawerWidth, c = typeof i.timelineHeight == "number" && Number.isFinite(i.timelineHeight) && i.timelineHeight > 0 ? Math.round(i.timelineHeight) : t.timelineHeight, j = za(i.trackDensity) ? i.trackDensity : t.trackDensity;
    return {
      leftHubWidth: l,
      rightDrawerWidth: u,
      timelineHeight: c,
      trackDensity: j
    };
  } catch {
    return t;
  }
}
function Fs(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Ta,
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
function va() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, s = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: s };
}
function wn(t, s) {
  const n = s?.leftHubActive ?? !0, i = s?.rightDrawerOpen ?? !0, [l, u] = r.useState(
    () => $s()
  ), [c, j] = r.useState(() => va()), [N, k] = r.useState("none"), [g, _] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const W = () => {
      const Y = t.current?.getBoundingClientRect(), ee = va(), oe = Y && Number.isFinite(Y.width) && Y.width > 0 ? Math.round(Y.width) : ee.width, ve = Y && Number.isFinite(Y.height) && Y.height > 0 ? Math.round(Y.height) : ee.height;
      j(
        (ce) => ce.width === oe && ce.height === ve ? ce : { width: oe, height: ve }
      );
    };
    W(), window.addEventListener("resize", W);
    let L = null;
    return typeof ResizeObserver < "u" && t.current && (L = new ResizeObserver((B) => {
      const Y = B[0];
      if (!Y) return;
      const { width: ee, height: oe } = Y.contentRect;
      if (ee > 0 && oe > 0) {
        const ve = Math.round(ee), ce = Math.round(oe);
        j(
          (x) => x.width === ve && x.height === ce ? x : { width: ve, height: ce }
        );
      }
    }), L.observe(t.current)), () => {
      window.removeEventListener("resize", W), L?.disconnect();
    };
  }, [t]);
  const S = r.useMemo(
    () => ea(
      c.width,
      c.height,
      {
        leftHubWidth: l.leftHubWidth,
        rightDrawerWidth: l.rightDrawerWidth,
        timelineHeight: l.timelineHeight
      },
      { leftHubActive: n, rightDrawerOpen: i }
    ),
    [
      c.width,
      c.height,
      l.leftHubWidth,
      l.rightDrawerWidth,
      l.timelineHeight,
      n,
      i
    ]
  ), { bounds: F, leftHubWidth: H, rightDrawerWidth: P, timelineHeight: E } = S, z = l.trackDensity, K = Ra[z], O = r.useCallback(
    (W) => {
      u((L) => {
        const B = W(L);
        return Fs(B), B;
      });
    },
    []
  ), V = r.useCallback(
    (W) => {
      Number.isFinite(W) && O((L) => {
        const B = ea(
          c.width,
          c.height,
          {
            leftHubWidth: L.leftHubWidth,
            rightDrawerWidth: L.rightDrawerWidth,
            timelineHeight: L.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: i }
        ), Y = Xe(
          W,
          B.bounds.leftMin,
          B.bounds.leftMax
        ), ee = n && i && L.rightDrawerWidth > B.rightDrawerWidth ? B.rightDrawerWidth : L.rightDrawerWidth;
        return L.leftHubWidth === Y && L.rightDrawerWidth === ee ? L : { ...L, leftHubWidth: Y, rightDrawerWidth: ee };
      });
    },
    [c.width, c.height, n, i, O]
  ), C = r.useCallback(() => {
    V(Ea);
  }, [V]), f = r.useCallback(
    (W) => {
      Number.isFinite(W) && O((L) => {
        const B = ea(
          c.width,
          c.height,
          {
            leftHubWidth: L.leftHubWidth,
            rightDrawerWidth: L.rightDrawerWidth,
            timelineHeight: L.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: i }
        ), Y = Xe(
          W,
          B.bounds.rightMin,
          B.bounds.rightMax
        ), ee = n && i && L.leftHubWidth > B.leftHubWidth ? B.leftHubWidth : L.leftHubWidth;
        return L.rightDrawerWidth === Y && L.leftHubWidth === ee ? L : { ...L, leftHubWidth: ee, rightDrawerWidth: Y };
      });
    },
    [c.width, c.height, n, i, O]
  ), D = r.useCallback(() => {
    f($a);
  }, [f]), Z = r.useCallback(
    (W) => {
      if (!Number.isFinite(W)) return;
      const L = Xe(
        W,
        F.timelineMin,
        F.timelineMax
      );
      O(
        (B) => B.timelineHeight === L ? B : { ...B, timelineHeight: L }
      );
    },
    [F.timelineMin, F.timelineMax, O]
  ), A = r.useCallback(() => {
    const W = Xe(
      Fa,
      F.timelineMin,
      F.timelineMax
    );
    O((L) => ({ ...L, timelineHeight: W }));
  }, [F.timelineMin, F.timelineMax, O]), y = r.useCallback(
    (W) => {
      za(W) && O(
        (L) => L.trackDensity === W ? L : { ...L, trackDensity: W }
      );
    },
    [O]
  ), h = r.useCallback(() => {
    k((W) => W === "preview" ? "none" : "preview");
  }, []), J = r.useCallback(() => {
    k((W) => W === "timeline" ? "none" : "timeline");
  }, []), se = r.useCallback(() => {
    k("none");
  }, []), q = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${H}px`,
      "--aio-right-drawer-width": `${P}px`,
      "--aio-timeline-height": `${E}px`,
      "--aio-track-row-height": `${K}px`
    }),
    [H, P, E, K]
  );
  return {
    leftHubWidth: H,
    rightDrawerWidth: P,
    timelineHeight: E,
    trackDensity: z,
    trackRowHeight: K,
    bounds: F,
    expandedZone: N,
    isResizing: g,
    layoutStyle: q,
    setLeftHubWidth: V,
    resetLeftHubWidth: C,
    setRightDrawerWidth: f,
    resetRightDrawerWidth: D,
    setTimelineHeight: Z,
    resetTimelineHeight: A,
    setTrackDensity: y,
    toggleExpandPreview: h,
    toggleExpandTimeline: J,
    restoreExpandedZone: se,
    setIsResizing: _
  };
}
const Ds = 16;
function Sn({
  testId: t,
  orientation: s,
  ariaLabel: n,
  value: i,
  min: l,
  max: u,
  reverseDelta: c = !1,
  stepPx: j = Ds,
  title: N,
  onResizeStart: k,
  onResize: g,
  onResizeEnd: _,
  onReset: S
}) {
  const [F, H] = r.useState(!1), P = r.useRef(null), E = r.useRef(null), z = r.useRef({
    min: l,
    max: u,
    reverseDelta: c,
    orientation: s,
    onResize: g,
    onResizeEnd: _
  });
  z.current = {
    min: l,
    max: u,
    reverseDelta: c,
    orientation: s,
    onResize: g,
    onResizeEnd: _
  };
  const K = r.useCallback(() => {
    const C = P.current;
    if (C) {
      if (P.current = null, E.current = null, C.cleanup(), C.captureElement && typeof C.captureElement.releasePointerCapture == "function")
        try {
          C.captureElement.releasePointerCapture(C.pointerId);
        } catch {
        }
      H(!1), z.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    K();
  }, [K]);
  const O = (C) => {
    if (typeof C.button == "number" && C.button !== 0) return;
    C.preventDefault(), C.stopPropagation(), K();
    const f = C.currentTarget, D = C.pointerId;
    if (E.current = D, typeof f.setPointerCapture == "function")
      try {
        f.setPointerCapture(D);
      } catch {
      }
    const Z = s === "vertical" ? C.clientX : C.clientY, A = i, y = (J) => {
      const se = J;
      if (E.current !== null && typeof se.pointerId == "number" && se.pointerId !== E.current)
        return;
      const q = z.current, W = q.orientation === "vertical" ? se.clientX : se.clientY;
      if (!Number.isFinite(W)) return;
      const L = W - Z, B = q.reverseDelta ? -L : L, Y = Math.max(
        q.min,
        Math.min(Math.max(q.min, q.max), Math.round(A + B))
      );
      q.onResize(Y);
    }, h = (J) => {
      J.type !== "blur" && E.current !== null && typeof J.pointerId == "number" && J.pointerId !== E.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", y), window.addEventListener("pointerup", h), window.addEventListener("pointercancel", h), window.addEventListener("blur", h)), P.current = {
      startPos: Z,
      startValue: A,
      pointerId: C.pointerId,
      captureElement: f,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", y), window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", h), window.removeEventListener("blur", h));
      }
    }, H(!0), k?.();
  }, V = (C) => {
    let f = 0;
    if (s === "vertical" ? C.key === "ArrowRight" ? f = 1 : C.key === "ArrowLeft" && (f = -1) : C.key === "ArrowDown" ? f = 1 : C.key === "ArrowUp" && (f = -1), f === 0) return;
    C.preventDefault();
    const D = (c ? -f : f) * j, Z = Math.max(
      l,
      Math.min(Math.max(l, u), Math.round(i + D))
    );
    g(Z);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": s,
      "aria-label": n,
      "aria-valuemin": l,
      "aria-valuemax": Math.max(l, u),
      "aria-valuenow": Math.round(i),
      tabIndex: 0,
      title: N ?? n,
      "data-testid": t,
      "data-dragging": F ? "true" : "false",
      className: `aio-split-resize-handle ${s === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${F ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: O,
      onKeyDown: V,
      onDoubleClick: (C) => {
        C.preventDefault(), C.stopPropagation(), S();
      }
    }
  );
}
function Rs(t, s) {
  const n = s?.liveSyncPhase;
  return n === "sync_error" ? "dot-error" : n === "proposals_pending" || n === "bots_active" ? "dot-active" : n === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function zs(t, s, n, i, l, u) {
  if (u > 0)
    return `Orca Bots · Needs Me ${u}`;
  if (l > 0)
    return t === "zh-CN" ? `Orca Bots · ${l} 条待采纳` : `Orca Bots · ${l} pending`;
  const c = n?.liveSyncPhase;
  return c === "bots_active" || i > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(i, n?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(i, n?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : s?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : s?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : s?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function As(t, s) {
  const n = s?.status ?? "not_connected", i = s?.branch ? ` · ${s.branch}` : "", l = s?.pendingChangeSummary?.length ?? 0;
  switch (n) {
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
function Mn({
  projectName: t,
  locale: s,
  carrierMode: n = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: l = null,
  splitCompareOpen: u = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: j,
  orcaHostProbe: N,
  activeBotCount: k,
  pendingProposalCount: g,
  pendingNeedsMeCount: _ = 0,
  githubBinding: S,
  orcaPopoverOpen: F,
  githubPopoverOpen: H,
  systemPopoverOpen: P,
  onRenameProject: E,
  onToggleOrcaPopover: z,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: O,
  onTogglePluginProposals: V,
  onOpenExportModal: C,
  onToggleLocale: f,
  onToggleSystemPopover: D
}) {
  const [Z, A] = r.useState(!1), [y, h] = r.useState(t), J = () => {
    A(!1);
    const B = y.trim();
    B && B !== t ? E(B) : h(t);
  }, se = Rs(N, j), q = zs(
    s,
    N,
    j,
    k,
    g,
    _
  ), W = As(s, S), L = g + _;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": n,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          Z ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: y,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (B) => h(B.target.value),
              onBlur: J,
              onKeyDown: (B) => {
                B.key === "Enter" && J(), B.key === "Escape" && (h(t), A(!1));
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
                h(t), A(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${se}`, "aria-hidden": "true" }),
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
              className: `aio-pill-btn ${c ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": c,
              "aria-haspopup": "dialog",
              onClick: V,
              children: /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${L})` : `Proposals / Needs Me (${L})` })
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
              onClick: C,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${P ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": P,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: D,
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
              className: `aio-pill-btn ${F ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": F,
              "aria-haspopup": "dialog",
              onClick: z,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${se}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: q })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${H ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": H,
              "aria-haspopup": "dialog",
              onClick: K,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${W.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: W.label })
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
              onClick: f,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${P ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": P,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: D,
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
const Ps = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Os(t, s, n) {
  const i = n?.x ?? 0.5, l = n?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + s * 110 + i * 80),
      y: Math.round(555 + l * 24)
    };
  const u = Ps[t] ?? { x: 480 + s * 90, y: 260 };
  return {
    x: Math.round(u.x + (i - 0.5) * 90),
    y: Math.round(u.y + (l - 0.5) * 40)
  };
}
function Ls(t, s, n) {
  if (t && typeof t.querySelector == "function") {
    const i = s.targetAnchor.replace(/"/g, '\\"'), l = t.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (l) {
      const u = t.getBoundingClientRect(), c = l.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const j = s.relativeOffset?.x ?? 0.5, N = s.relativeOffset?.y ?? 0.5, k = c.left - u.left + c.width * j, g = c.top - u.top + c.height * N, _ = Math.max(24, u.width - 320), S = Math.max(24, u.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(_, k))),
          y: Math.round(Math.max(12, Math.min(S, g)))
        };
      }
    }
  }
  return Os(s.targetAnchor, n, s.relativeOffset);
}
function Aa(t, s) {
  const n = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(n))
    return !0;
  const i = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return s - n <= i;
}
function In({
  presence: t,
  containerRef: s,
  hidden: n = !1,
  nowMs: i
}) {
  const [l, u] = r.useState(
    () => i ?? Date.now()
  ), [c, j] = r.useState(0), N = i ?? l;
  r.useEffect(() => {
    if (i !== void 0 || t.length === 0) return;
    u(Date.now());
    const g = setInterval(() => {
      u(Date.now());
    }, 1e3);
    return () => clearInterval(g);
  }, [i, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const g = () => j((S) => S + 1);
    window.addEventListener("resize", g);
    const _ = typeof requestAnimationFrame == "function" ? requestAnimationFrame(g) : null;
    return () => {
      window.removeEventListener("resize", g), _ !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(_);
    };
  }, [t, n]);
  const k = r.useMemo(
    () => t.filter((g) => Aa(g, N)).map((g, _) => ({
      bot: g,
      point: Ls(s?.current, g, _)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, N, s, c]
  );
  return n || k.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: k.map(({ bot: g, point: _ }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${g.status}`,
          "data-testid": `bot-cursor-${g.botId}`,
          "data-bot-role": g.role,
          "data-target-anchor": g.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${_.x}px, ${_.y}px, 0)`,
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
                    fill: g.colorHex,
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
                  background: g.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: g.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: g.actionBubbleZh })
                ]
              }
            )
          ]
        },
        g.botId
      ))
    }
  );
}
const Bs = 8, At = 0.05, Hs = 184;
function fa(t) {
  let s = !0, n = !1;
  const i = () => {
    n || (n = !0, t.onEndTransaction?.());
  }, l = (N) => {
    s && t.onMove(N);
  }, u = () => {
    t.windowTarget.removeEventListener("pointermove", l), t.windowTarget.removeEventListener("pointerup", j), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (s) {
      s = !1, u();
      try {
        t.onAbort();
      } finally {
        i();
      }
    }
  }, j = () => {
    if (s) {
      s = !1, u();
      try {
        t.onCommit();
      } catch (N) {
        t.onCommitError?.(N);
      } finally {
        i();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", l), t.windowTarget.addEventListener("pointerup", j), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => s,
    dispose: () => {
      c();
    }
  };
}
function Ws() {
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
function Vs(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const s = t.tagName;
  return s === "INPUT" || s === "TEXTAREA" || s === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Us(t, s) {
  const n = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, i = /* @__PURE__ */ new Map();
  for (const l of t) {
    n[l.kind] += 1;
    const u = n[l.kind];
    if (l.kind === "video") {
      const c = `V${u}`;
      i.set(l.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? u === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (l.kind === "take-candidates") {
      const c = `T${u}`;
      i.set(l.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (l.kind === "audio") {
      const c = `A${u}`;
      i.set(l.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? u === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${u}`;
      i.set(l.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
      });
    }
  }
  return i;
}
function Zs(t) {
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
function Ks(t, s) {
  const n = Math.max(1, vt(t, s)), l = Math.max(0, t.sourceRange.startTime.value) + n;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(l, c);
  }
  const u = t.metadata?.mediaDurationFrames;
  return typeof u == "number" && Number.isFinite(u) && u > 0 ? Math.max(l, Math.round(u)) : l;
}
function Gs(t, s) {
  const n = t >= 0 ? "+" : "", i = (t / Math.max(1, s)).toFixed(2);
  return `${n}${t}f / ${n}${i}s`;
}
function ga(t) {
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
function _n({
  locale: t,
  project: s,
  tracks: n,
  playhead: i,
  selectedClipId: l,
  botPresence: u,
  botActions: c,
  canUndo: j = !1,
  canRedo: N = !1,
  lastTimelineError: k = null,
  nowMs: g,
  onSelectClip: _,
  onScrubPlayhead: S,
  onSplitAtPlayhead: F,
  onSplitClipAtFrame: H,
  onMoveClip: P,
  onTrimClip: E,
  onRippleDeleteClip: z,
  onCloseTrackGaps: K,
  onSnapCutsToBeats: O,
  onToggleTrackSolo: V,
  onToggleTrackMute: C,
  onToggleTrackLock: f,
  onAddVideoTrack: D,
  onAddAudioTrack: Z,
  onInsertMediaClip: A,
  onUpsertSubtitleCue: y,
  onUndo: h,
  onRedo: J,
  onBeginTimelineTransaction: se,
  onEndTimelineTransaction: q,
  trackDensity: W,
  onChangeTrackDensity: L,
  isExpanded: B = !1,
  onToggleExpand: Y
}) {
  const [ee, oe] = r.useState("select"), [ve, ce] = r.useState(!0), [x, ye] = r.useState(1), [we, Le] = r.useState("standard"), Ee = W ?? we, Je = r.useCallback(
    (o) => {
      L ? L(o) : Le(o);
    },
    [L]
  ), pe = r.useCallback((o) => {
    if (!Number.isFinite(o)) return 1;
    const w = Math.max(It, Math.min(_t, o)), a = Math.round(w / At) * At, m = Math.max(It, Math.min(_t, a));
    return Number(m.toFixed(2));
  }, []), [Ie, Ue] = r.useState(!1), [je, _e] = r.useState(null), [$e, ue] = r.useState(
    null
  ), [me, ke] = r.useState(null), [de, he] = r.useState(null), [Te, Pe] = r.useState(null), [Be, Fe] = r.useState(
    () => g ?? Date.now()
  ), Se = r.useRef(null), He = r.useRef(null), fe = r.useRef(null), Re = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), De = r.useRef(null), v = r.useRef(null), p = r.useRef(null);
  p.current = me;
  const $ = r.useRef(null);
  $.current = de;
  const U = r.useRef(
    Ws()
  ), te = r.useRef(null), be = r.useRef(null), Ne = g ?? Be;
  r.useEffect(() => {
    if (g !== void 0 || u.length === 0) return;
    Fe(Date.now());
    const o = setInterval(() => {
      Fe(Date.now());
    }, 1e3);
    return () => clearInterval(o);
  }, [g, u]), r.useEffect(() => () => {
    te.current?.dispose(), te.current = null, De.current && clearTimeout(De.current), v.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(v.current);
  }, []);
  const ae = r.useCallback((o) => {
    Pe(o), De.current && clearTimeout(De.current), De.current = setTimeout(() => {
      Pe(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!k) {
      be.current = null;
      return;
    }
    k !== be.current && (be.current = k, ae(k));
  }, [k, ae]);
  const G = s.settings.fps, ze = ys(s, 15), Q = x < 1 ? Math.max(ze, Math.round(ze / x)) : ze, Ae = r.useMemo(
    () => n.reduce((o, w) => o + w.clips.length, 0),
    [n]
  ) === 0, qe = r.useMemo(
    () => Us(n, t),
    [n, t]
  ), We = r.useMemo(() => js(s), [s]), ft = r.useMemo(
    () => We.filter((o) => o.isDownbeat).map((o) => o.frame),
    [We]
  ), ot = r.useMemo(
    () => Ka(s),
    [s]
  ), Et = r.useMemo(
    () => ks(Q, G, x),
    [Q, G, x]
  ), ut = Math.min(
    100,
    Math.max(0, i.value / Math.max(1, Q) * 100)
  );
  Re.current = { zoom: x, displayTotalFrames: Q, playheadPct: ut };
  const Ke = r.useCallback(
    (o, w) => {
      const a = o.getBoundingClientRect(), m = Se.current?.getBoundingClientRect() ?? null, T = o.scrollLeft, M = o.clientWidth > 0 ? o.clientWidth : a.width, I = m && m.width > 0 ? Math.max(0, m.left - a.left + T) : Hs, ne = m && m.width > 0 ? m.width : o.scrollWidth > I ? o.scrollWidth - I : M > I ? Math.max(
        1,
        (w > 1 ? M * w : M) - I
      ) : 0, Ce = o.scrollWidth > M ? o.scrollWidth - M : w > 1 && M > 0 ? Math.max(0, Math.round(M * w) - M) : 0;
      return {
        scrollRect: a,
        rulerRect: m,
        oldScrollLeft: T,
        viewportWidth: M,
        gutterWidth: I,
        trackWidth: ne,
        maxScrollLeft: Ce
      };
    },
    []
  ), rt = r.useCallback(
    (o) => {
      const w = He.current;
      if (!w) return;
      const a = Re.current, m = Ke(w, a.zoom);
      if (m.trackWidth <= 0) return;
      let T;
      if (typeof o == "number" && Number.isFinite(o))
        T = o;
      else {
        const Ce = m.scrollRect.left + m.gutterWidth - m.oldScrollLeft + a.playheadPct / 100 * m.trackWidth, Ve = m.scrollRect.left + m.gutterWidth, nt = m.scrollRect.left + m.viewportWidth;
        Ce >= Ve && Ce <= nt ? T = Ce : T = Ve + Math.max(0, nt - Ve) / 2;
      }
      const M = T - m.scrollRect.left - m.gutterWidth, ne = (m.oldScrollLeft + M) / m.trackWidth * Math.max(1, a.displayTotalFrames);
      fe.current = {
        anchorFrame: ne,
        anchorViewportOffset: M,
        gutterWidth: m.gutterWidth
      };
    },
    [Ke]
  ), Ze = r.useCallback(
    (o, w) => {
      fe.current || rt(w), ye((a) => {
        const m = typeof o == "function" ? o(a) : o;
        return pe(m);
      });
    },
    [rt, pe]
  );
  r.useLayoutEffect(() => {
    const o = fe.current;
    if (!o) return;
    fe.current = null;
    const w = He.current;
    if (!w) return;
    const a = Ke(w, x);
    if (a.trackWidth <= 0) return;
    const T = o.anchorFrame / Math.max(1, Q) * a.trackWidth - o.anchorViewportOffset, M = Math.max(
      0,
      Math.min(a.maxScrollLeft, Math.round(T))
    );
    w.scrollLeft = M;
  }, [x, Q, Ke]), r.useEffect(() => {
    const o = He.current;
    if (!o) return;
    const w = (a) => {
      if (!(a.ctrlKey || a.metaKey)) return;
      a.preventDefault();
      const m = a.deltaY < 0, T = m ? 1.2 : 1 / 1.2;
      Ze((M) => {
        let I = pe(M * T);
        return m && I <= M && M < _t ? I = pe(M + At) : !m && I >= M && M > It && (I = pe(M - At)), I;
      }, a.clientX);
    };
    return o.addEventListener("wheel", w, { passive: !1 }), () => {
      o.removeEventListener("wheel", w);
    };
  }, [pe, Ze]);
  const mt = r.useCallback(
    (o) => {
      const w = o && o > 0 ? o : Se.current?.getBoundingClientRect().width || 960, a = Math.max(1, Q / Math.max(1, G));
      return Math.max(10, w / a);
    },
    [Q, G]
  ), pt = r.useCallback(
    (o) => {
      const w = [];
      for (const a of n)
        for (const m of a.clips) {
          if (o && m.id === o) continue;
          const T = m.timelineStart.value, M = T + vt(m, G);
          w.push(T, M);
        }
      return w;
    },
    [n, G]
  ), Ge = r.useCallback(
    (o, w) => Ga({
      rawFrame: o,
      snappingEnabled: ve,
      snapTolerancePx: Bs,
      zoomPxPerSec: mt(w?.laneWidthPx),
      fps: G,
      playheadFrame: w?.excludePlayhead ? -1 : i.value,
      clipEdgeFrames: pt(w?.excludeClipId),
      downbeatFrames: ft
    }),
    [
      ve,
      mt,
      G,
      i.value,
      pt,
      ft
    ]
  ), Oe = r.useCallback(
    (o) => o ? n.find((w) => w.clips.some((a) => a.id === o)) ?? null : null,
    [n]
  ), ge = r.useCallback(
    (o) => {
      if (!o || !o.locked) return !1;
      const a = qe.get(o.id)?.shortLabel ?? o.name;
      return ae(
        t === "zh-CN" ? `「${a}」轨道已锁定，请先解锁后再编辑` : `Track "${a}" is locked. Unlock it before editing.`
      ), !0;
    },
    [qe, ae, t]
  ), et = r.useCallback(() => {
    if (!l) return;
    const o = Oe(l);
    ge(o) || F(l);
  }, [l, Oe, ge, F]), gt = r.useCallback(() => {
    if (!l || !z) return;
    const o = Oe(l);
    ge(o) || (z(l), ae(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    l,
    z,
    Oe,
    ge,
    ae,
    t
  ]), ht = r.useCallback(() => {
    const o = Oe(l), w = o && o.kind === "video" ? o : n.find((a) => a.kind === "video") ?? n[0];
    w && (ge(w) || K(w.id));
  }, [l, Oe, n, ge, K]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const o = (w) => {
      if (Vs(w.target)) return;
      const a = w.key.toLowerCase();
      if ((w.metaKey || w.ctrlKey) && a === "b") {
        w.preventDefault(), et();
        return;
      }
      if (!(w.metaKey || w.ctrlKey || w.altKey)) {
        if (w.shiftKey && a === "z") {
          w.preventDefault(), ye(1);
          return;
        }
        if (a === "a" || a === "v") {
          w.preventDefault(), oe("select"), _e(null);
          return;
        }
        if (a === "b") {
          w.preventDefault(), oe("blade");
          return;
        }
        if (a === "n") {
          w.preventDefault(), ce((m) => !m);
          return;
        }
        (w.key === "Delete" || w.key === "Backspace") && l && z && (w.preventDefault(), gt());
      }
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [
    et,
    gt,
    l,
    z
  ]);
  const Nt = r.useCallback(
    (o, w) => {
      const a = Math.max(1, w.width), m = Math.min(1, Math.max(0, (o - w.left) / a)), T = Math.min(ze, Math.round(m * Q)), M = Ge(T, {
        excludePlayhead: !0,
        laneWidthPx: a
      });
      ue(M.guideFrame), S(st(M.frame, G));
    },
    [ze, Q, Ge, S, G]
  ), $t = (o) => {
    if (o.button !== 0) return;
    const w = Se.current;
    if (!w) return;
    o.preventDefault(), te.current?.dispose(), te.current = null;
    let a = null;
    const m = () => {
      v.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(v.current), v.current = null), a = null;
    }, T = () => {
      v.current = null, !(a === null || !Se.current) && (Nt(a, Se.current.getBoundingClientRect()), a = null);
    }, M = fa({
      windowTarget: window,
      captureTarget: o.currentTarget,
      onBeginTransaction: se,
      onEndTransaction: () => {
        te.current = null, q?.();
      },
      onMove: (I) => {
        a = I.clientX, typeof requestAnimationFrame == "function" ? v.current === null && (v.current = requestAnimationFrame(T)) : T();
      },
      onCommit: () => {
        const I = a;
        m(), I !== null && Se.current && Nt(I, Se.current.getBoundingClientRect()), ue(null);
      },
      onAbort: () => {
        m(), ue(null);
      },
      onCommitError: (I) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", I);
      }
    });
    te.current = M;
    try {
      const I = w.getBoundingClientRect();
      Nt(o.clientX, I);
    } catch (I) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", I), M.dispose();
    }
  }, lt = (o, w, a, m) => {
    if (o.button !== 0 || ee === "blade" && w === "move" || (o.stopPropagation(), ge(a))) return;
    te.current?.dispose(), te.current = null;
    const M = o.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), I = Math.max(1, M?.width ?? 960), ne = m.timelineStart.value, Ce = Math.max(1, vt(m, G)), Ve = ne + Ce, nt = Math.max(0, m.sourceRange.startTime.value), Rt = Ks(m, G);
    let dt = 0, ie;
    if (a.kind === "video" || a.kind === "subtitle")
      for (const le of a.clips) {
        if (le.id === m.id) continue;
        const X = le.timelineStart.value, jt = X + vt(le, G);
        jt <= ne && jt > dt && (dt = jt), X >= Ve && (ie === void 0 || X < ie) && (ie = X);
      }
    _(m.id);
    const Me = {
      kind: w,
      clipId: m.id,
      sourceTrackId: a.id,
      sourceTrackKind: a.kind,
      startClientX: o.clientX,
      origStartFrame: ne,
      origDurationFrames: Ce,
      origSourceInFrame: nt,
      mediaDurationFrames: Rt,
      minNeighborStartFrame: dt,
      maxNeighborEndFrame: ie,
      laneWidthPx: I,
      currentStartFrame: ne,
      currentDurationFrames: Ce,
      targetTrackId: a.id,
      targetTrackKind: a.kind,
      deltaFrames: 0
    };
    ke(Me), p.current = Me;
    const xe = (le) => {
      const X = p.current;
      if (!X) return;
      const jt = le.clientX - X.startClientX, Xt = Math.round(jt / X.laneWidthPx * Q);
      if (X.kind === "move") {
        const kt = Math.max(0, X.origStartFrame + Xt), xt = Ge(kt, {
          excludeClipId: X.clipId,
          laneWidthPx: X.laneWidthPx
        });
        ue(xt.guideFrame);
        let at = X.targetTrackId, it = X.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const La = document.elementsFromPoint(
            le.clientX,
            le.clientY
          );
          for (const Ba of La) {
            const ra = Ba.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ra) {
              const qt = n.find((Ha) => Ha.id === ra);
              qt && (at = qt.id, it = qt.kind);
              break;
            }
          }
        }
        const zt = {
          ...X,
          currentStartFrame: xt.frame,
          targetTrackId: at,
          targetTrackKind: it,
          deltaFrames: xt.frame - X.origStartFrame
        };
        p.current = zt, ke(zt);
      } else if (X.kind === "trim-in") {
        const kt = X.origStartFrame + Xt, xt = Ge(kt, {
          excludeClipId: X.clipId,
          laneWidthPx: X.laneWidthPx
        }), at = ca({
          edge: "in",
          currentStartFrame: X.origStartFrame,
          currentEndFrame: X.origStartFrame + X.origDurationFrames,
          currentSourceInFrame: X.origSourceInFrame,
          currentSourceOutFrame: X.origSourceInFrame + X.origDurationFrames,
          mediaDurationFrames: X.mediaDurationFrames,
          requestedFrame: xt.frame,
          fps: G,
          minStartFrame: X.minNeighborStartFrame
        });
        ue(xt.snapped ? at.clampedFrame : null);
        const it = {
          ...X,
          currentStartFrame: at.nextStartFrame,
          currentDurationFrames: at.nextEndFrame - at.nextStartFrame,
          deltaFrames: at.nextStartFrame - X.origStartFrame
        };
        p.current = it, ke(it);
      } else {
        const kt = X.origStartFrame + X.origDurationFrames, xt = kt + Xt, at = Ge(xt, {
          excludeClipId: X.clipId,
          laneWidthPx: X.laneWidthPx
        }), it = ca({
          edge: "out",
          currentStartFrame: X.origStartFrame,
          currentEndFrame: kt,
          currentSourceInFrame: X.origSourceInFrame,
          currentSourceOutFrame: X.origSourceInFrame + X.origDurationFrames,
          mediaDurationFrames: X.mediaDurationFrames,
          requestedFrame: at.frame,
          fps: G,
          maxEndFrame: X.maxNeighborEndFrame
        });
        ue(at.snapped ? it.clampedFrame : null);
        const zt = {
          ...X,
          currentDurationFrames: it.nextEndFrame - it.nextStartFrame,
          deltaFrames: it.nextEndFrame - kt
        };
        p.current = zt, ke(zt);
      }
    }, Ye = fa({
      windowTarget: window,
      captureTarget: o.currentTarget,
      onBeginTransaction: se,
      onEndTransaction: () => {
        te.current = null, q?.();
      },
      onMove: xe,
      onAbort: () => {
        p.current = null, ke(null), ue(null);
      },
      onCommit: () => {
        const le = p.current;
        if (p.current = null, ke(null), ue(null), !!le)
          if (le.kind === "move") {
            const X = n.find(
              (jt) => jt.id === le.targetTrackId
            );
            X && X.kind !== le.sourceTrackKind ? ae(
              t === "zh-CN" ? `「${ga(le.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${le.sourceTrackKind} clip onto ${X.kind} track`
            ) : X && X.locked ? ge(X) : P && (le.currentStartFrame !== le.origStartFrame || le.targetTrackId !== le.sourceTrackId) && P(
              le.clipId,
              le.targetTrackId,
              st(le.currentStartFrame, G)
            );
          } else le.kind === "trim-in" && E ? le.deltaFrames !== 0 && E(
            le.clipId,
            "in",
            st(le.deltaFrames, G)
          ) : le.kind === "trim-out" && E && le.deltaFrames !== 0 && E(
            le.clipId,
            "out",
            st(le.deltaFrames, G)
          );
      },
      onCommitError: (le) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", le), ae(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    te.current = Ye;
  }, yt = (o, w) => {
    const a = w.timelineStart.value, m = Math.max(1, vt(w, G)), T = a + m, I = o.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ne;
    if (I && I.width > 0) {
      const nt = Math.min(
        1,
        Math.max(0, (o.clientX - I.left) / I.width)
      );
      ne = Math.round(nt * Q);
    } else
      ne = Math.round(a + m / 2);
    const Ce = Ge(ne, {
      excludeClipId: w.id,
      laneWidthPx: I?.width
    }), Ve = da(G);
    return m >= Ve * 2 ? Math.min(T - Ve, Math.max(a + Ve, Ce.frame)) : Math.min(T - 1, Math.max(a + 1, Ce.frame));
  }, Mt = (o, w, a) => {
    if (ee === "blade") {
      if (o.stopPropagation(), ge(w)) return;
      const m = a.timelineStart.value, T = Math.max(1, vt(a, G)), M = m + T, I = da(G), ne = je && je.clipId === a.id ? je.frame : yt(o, a);
      if (T < I * 2 || ne - m < I || M - ne < I) {
        ae(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${I} 帧` : `Cannot split: both resulting segments must be at least ${I} frames`
        ), _e(null);
        return;
      }
      H ? H(a.id, ne) : (S(st(ne, G)), F(a.id)), _e(null);
      return;
    }
    _(a.id);
  }, d = (o, w, a) => {
    if (!A) return;
    const m = o.kind === "audio" ? "audio" : "video", T = w ? n.find((I) => I.id === w) : (() => {
      const I = n.filter((Ce) => Ce.kind === m);
      return I.find((Ce) => !Ce.locked) ?? I[0];
    })();
    if (!T) return;
    if (T.kind !== m) {
      ae(
        t === "zh-CN" ? `「${o.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${ga(T.kind)}」轨道` : `Incompatible track kind for ${o.label}`
      );
      return;
    }
    if (ge(T)) return;
    A(T.id, {
      mediaAssetId: o.mediaAssetId,
      label: o.label,
      kind: o.kind,
      atFrame: a ?? i.value,
      durationFrames: Math.min(o.durationFrames, Math.round(G * 4)),
      mode: "insert"
    });
    const M = qe.get(T.id);
    ae(
      t === "zh-CN" ? `已将素材插入到 ${M?.shortLabel ?? T.name}` : `Inserted media onto ${M?.shortLabel ?? T.name}`
    );
  }, b = (o, w) => {
    o.preventDefault();
    const a = o.dataTransfer?.getData("application/x-ovs-media");
    if (a)
      try {
        const m = JSON.parse(a), T = o.currentTarget.getBoundingClientRect(), M = T.width > 0 ? Math.min(1, Math.max(0, (o.clientX - T.left) / T.width)) : 0, I = Math.round(M * Q);
        d(m, w.id, I);
      } catch {
      }
  }, R = r.useCallback(() => {
    const o = $.current;
    if (!o || !y) {
      $.current = null, he(null);
      return;
    }
    const w = o.text.trim();
    if (!w) {
      $.current = null, he(null);
      return;
    }
    const a = Math.max(0, Math.round(o.startFrame)), m = Math.max(a + 1, Math.round(o.endFrame));
    $.current = null, he(null), y(o.trackId, o.clipId, {
      id: o.cueId,
      range: la(
        st(a, G),
        st(m - a, G)
      ),
      text: w
    });
  }, [y, G]), re = r.useCallback(() => {
    $.current = null, he(null);
  }, []), tt = (o) => {
    if (ge(o) || !y) return;
    const w = o.clips[0];
    if (!w) return;
    const a = Math.max(0, i.value), m = Math.max(12, Math.round(G * 2)), T = `cue_custom_${Date.now().toString(36).slice(-5)}`, M = {
      id: T,
      range: la(
        st(a, G),
        st(m, G)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    y(o.id, w.id, M), U.current.open();
    const I = {
      trackId: o.id,
      clipId: w.id,
      cueId: T,
      text: M.text,
      startFrame: a,
      endFrame: a + m
    };
    $.current = I, he(I);
  }, Ft = u.filter(
    (o) => Aa(o, Ne)
  ), Dt = c.slice(-3).reverse(), Ht = Dt.length > 0 ? Dt.map((o) => ({
    id: o.id,
    name: St[o.role].displayNameZh,
    color: St[o.role].colorHex,
    text: o.summaryZh
  })) : Ft.map((o) => ({
    id: o.botId,
    name: o.displayNameZh,
    color: o.colorHex,
    text: o.actionBubbleZh
  })), bt = (o) => Ft.find((w) => w.targetAnchor === o) ?? null, Gt = (o) => {
    const w = Cs(o.id, 36), a = w.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${a} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: w.map((m, T) => {
          const M = Math.max(2, m * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: T * 4 + 0.5,
              y: (14 - M) / 2,
              width: 2.5,
              height: M,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            T
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${ee === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": ee,
      "data-snapping-enabled": ve ? "true" : "false",
      "data-track-density": Ee,
      style: {
        "--aio-track-row-height": `${Ra[Ee]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Ht.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: t === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : Ht.map((o) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Te && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Te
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
                  className: `aio-tool-btn ${ee === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": ee === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    oe("select"), _e(null);
                  },
                  children: t === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ee === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": ee === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => oe("blade"),
                  children: t === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${ve ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": ve,
                title: "磁吸对齐开关 (N)",
                onClick: () => ce((o) => !o),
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
                disabled: Ae || !l,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: et,
                children: t === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Ae || !l || !z,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: gt,
                children: t === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Ae,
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
                disabled: Ae,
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
                disabled: !j || !h,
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
                disabled: !N || !J,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => J?.(),
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Ie ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Ie,
                onClick: () => Ue((o) => !o),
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
                children: Ut(i)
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
                max: ze,
                step: 1,
                value: i.value,
                onChange: (o) => S(st(Number(o.target.value), G))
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
                    className: `aio-density-btn ${Ee === o.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${o.id}`,
                    "aria-pressed": Ee === o.id,
                    title: `${t === "zh-CN" ? o.zh : o.en} (${o.px}px)`,
                    onClick: () => Je(o.id),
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
                  disabled: x <= It,
                  onClick: () => Ze((o) => ba(o, "out")),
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
                  min: It,
                  max: _t,
                  step: At,
                  value: x,
                  onChange: (o) => Ze(Number(o.target.value))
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
                  disabled: x >= _t,
                  onClick: () => Ze((o) => ba(o, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(x * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => ye(1),
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${B ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": B,
                title: B ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Y?.(),
                children: B ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ie && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: ot.map((o) => {
            const w = Tt(o.label), a = (o.durationFrames / Math.max(1, G)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (m) => {
                  m.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(o)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: w }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    a,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${o.mediaAssetId}`,
                      onClick: () => d(o),
                      children: t === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              o.mediaAssetId
            );
          }) })
        ] }),
        Ae && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: t === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: He, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: x > 1 ? `${Math.round(x * 100)}%` : "100%" },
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
                      disabled: !D,
                      onClick: () => D?.(),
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
                      disabled: !Z,
                      onClick: () => Z?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: Se,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": ze,
                    "aria-valuenow": i.value,
                    tabIndex: 0,
                    onPointerDown: $t,
                    children: [
                      Et.map((o) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${o.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${o.pct}%` },
                          children: o.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: o.label })
                        },
                        o.frame
                      )),
                      $e !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, $e / Math.max(1, Q) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${ut}%` },
                          title: Ut(i)
                        }
                      )
                    ]
                  }
                )
              ] }),
              n.map((o) => {
                const w = qe.get(o.id), a = w?.anchor ?? `track:${o.id}`, m = w?.shortLabel ?? o.name, T = bt(a), M = me !== null && me.kind === "move" && me.targetTrackId === o.id && me.sourceTrackId !== o.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${o.locked ? "aio-track-locked" : ""} ${M ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${o.id}`,
                    "data-track-id": o.id,
                    "data-track-kind": o.kind,
                    "data-track-locked": o.locked ? "true" : "false",
                    "data-ovs-target": a,
                    style: T ? {
                      boxShadow: `inset 0 0 0 1.5px ${T.colorHex}`,
                      background: `${T.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: m }),
                          T && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${a}`,
                              style: { background: T.colorHex },
                              children: T.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          o.kind === "subtitle" && y && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => tt(o),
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
                              onClick: () => V?.(o.id),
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
                              onClick: () => C(o.id),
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
                              onClick: () => f(o.id),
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
                          onDragOver: (I) => I.preventDefault(),
                          onDrop: (I) => b(I, o),
                          onMouseLeave: () => {
                            je?.trackId === o.id && _e(null);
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
                            We.filter((I) => I.isDownbeat).map((I) => {
                              const ne = Math.min(
                                100,
                                I.frame / Math.max(1, Q) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ne}%` },
                                  "aria-hidden": "true"
                                },
                                `${o.id}-${I.id}`
                              );
                            }),
                            $e !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, $e / Math.max(1, Q) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            je && je.trackId === o.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, je.frame / Math.max(1, Q) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${ut}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            o.kind === "subtitle" ? o.clips.flatMap(
                              (I) => I.subtitleCues.map((ne) => {
                                const Ce = ne.range.startTime.value, Ve = Math.max(1, ne.range.duration.value), nt = Ce / Math.max(1, Q) * 100, Rt = Math.max(
                                  8,
                                  Ve / Math.max(1, Q) * 100
                                ), dt = de !== null && de.cueId === ne.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${dt ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${ne.id}`,
                                    style: {
                                      left: `${nt}%`,
                                      width: `${Rt}%`,
                                      opacity: o.muted ? 0.45 : 1
                                    },
                                    onClick: () => _(I.id),
                                    onDoubleClick: (ie) => {
                                      if (ie.stopPropagation(), ge(o)) return;
                                      U.current.open();
                                      const Me = {
                                        trackId: o.id,
                                        clipId: I.id,
                                        cueId: ne.id,
                                        text: ne.text,
                                        startFrame: Ce,
                                        endFrame: Ce + Ve
                                      };
                                      $.current = Me, he(Me);
                                    },
                                    children: dt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (ie) => ie.stopPropagation(),
                                        onPointerDown: (ie) => ie.stopPropagation(),
                                        onBlur: (ie) => {
                                          const Me = ie.relatedTarget, xe = !!(Me && ie.currentTarget.contains(Me));
                                          U.current.handleBlur(
                                            xe,
                                            R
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
                                              value: de.text,
                                              onChange: (ie) => {
                                                const Me = ie.target.value;
                                                he((xe) => {
                                                  const Ye = xe ? { ...xe, text: Me } : null;
                                                  return $.current = Ye, Ye;
                                                });
                                              },
                                              onKeyDown: (ie) => {
                                                (ie.key === "Enter" || ie.key === "Escape") && (ie.preventDefault(), U.current.handleKeyDown(
                                                  ie.key,
                                                  R,
                                                  re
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
                                              value: de.startFrame,
                                              onChange: (ie) => {
                                                const Me = Number(ie.target.value);
                                                he((xe) => {
                                                  const Ye = xe ? { ...xe, startFrame: Me } : null;
                                                  return $.current = Ye, Ye;
                                                });
                                              },
                                              onKeyDown: (ie) => {
                                                (ie.key === "Enter" || ie.key === "Escape") && (ie.preventDefault(), U.current.handleKeyDown(
                                                  ie.key,
                                                  R,
                                                  re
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
                                              value: de.endFrame,
                                              onChange: (ie) => {
                                                const Me = Number(ie.target.value);
                                                he((xe) => {
                                                  const Ye = xe ? { ...xe, endFrame: Me } : null;
                                                  return $.current = Ye, Ye;
                                                });
                                              },
                                              onKeyDown: (ie) => {
                                                (ie.key === "Enter" || ie.key === "Escape") && (ie.preventDefault(), U.current.handleKeyDown(
                                                  ie.key,
                                                  R,
                                                  re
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
                                                U.current.handleExplicitSave(
                                                  R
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
                                        children: ne.text
                                      }
                                    )
                                  },
                                  ne.id
                                );
                              })
                            ) : o.clips.map((I) => {
                              const ne = me?.clipId === I.id, Ce = ne ? me.currentStartFrame : I.timelineStart.value, Ve = ne ? me.currentDurationFrames : Math.max(1, vt(I, G)), nt = Ce / Math.max(1, Q) * 100, Rt = Math.max(
                                4,
                                Ve / Math.max(1, Q) * 100
                              ), dt = I.id === l, ie = `clip:${I.id}`, Me = bt(ie);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": dt,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": Ce,
                                  "data-clip-duration-frames": Ve,
                                  "data-ovs-target": ie,
                                  className: `timeline-clip ${Zs(o.kind)} ${dt ? "clip-selected" : ""} ${ne ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${nt}%`,
                                    width: `${Rt}%`,
                                    opacity: o.muted ? 0.45 : 1,
                                    ...Me ? {
                                      borderColor: Me.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Me.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (xe) => lt(xe, "move", o, I),
                                  onMouseMove: (xe) => {
                                    if (ee !== "blade" || o.locked) return;
                                    const Ye = yt(xe, I);
                                    _e({
                                      trackId: o.id,
                                      clipId: I.id,
                                      frame: Ye
                                    });
                                  },
                                  onClick: (xe) => Mt(xe, o, I),
                                  onKeyDown: (xe) => {
                                    (xe.key === "Enter" || xe.key === " ") && (xe.preventDefault(), _(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (xe) => lt(xe, "trim-in", o, I)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: I.name }),
                                      Me && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: Me.colorHex },
                                          children: Me.displayNameZh
                                        }
                                      )
                                    ] }),
                                    o.kind === "audio" && Gt(I),
                                    ne && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Gs(me.deltaFrames, G)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (xe) => lt(xe, "trim-out", o, I)
                                      }
                                    )
                                  ]
                                },
                                I.id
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
const Xs = {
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
function qs(t, s) {
  return s ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Pa({
  locale: t,
  card: s,
  activePlan: n,
  conflictSession: i,
  autoApprovePolicy: l,
  conflictAuditLog: u,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: j,
  onSelectOption: N,
  onFreeformReply: k,
  onToggleSplitComparePatch: g,
  onToggleAutoApprovePolicy: _,
  onRollbackConflictAudit: S
}) {
  const [F, H] = r.useState(""), [P, E] = r.useState({}), z = Xs[s.triggerKind], K = l ?? Xa, O = [...s.options].sort((y, h) => y.recommended && !h.recommended ? -1 : !y.recommended && h.recommended ? 1 : 0), V = n ? Math.round(
    n.steps.reduce((y, h) => {
      const J = P[h.stepId], se = J?.enabledByUser ?? h.enabledByUser, q = !!J?.downgradeToLocal;
      return !se || q || h.routeTier !== "external_paid_hero" ? y : y + h.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, C = (y) => {
    y.preventDefault();
    const h = F.trim();
    h && (k(s, h), H(""));
  }, f = i?.candidates[0] ?? null, D = Tt(s.pausedNodeId), Z = new Set(c), A = (u ?? []).filter(
    (y) => !Z.has(y.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${z.toneClass}`,
      "data-testid": `needs-me-card-${s.triggerKind}`,
      "data-decision-id": s.decisionId,
      "data-paused-node": s.pausedNodeId,
      "data-orca-needs-you-sync": s.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": z.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? z.badgeZh : z.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${D}` : `Paused: ${D}` })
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
                    (V ?? n.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  n.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: n.steps.map((y) => {
                const h = P[y.stepId], J = h?.enabledByUser ?? y.enabledByUser, se = !!h?.downgradeToLocal, q = qs(y, se);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${J ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${y.stepId}`,
                    "data-route-tier": se ? "local_zero_cost" : y.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: J,
                            onChange: (W) => E((L) => ({
                              ...L,
                              [y.stepId]: {
                                ...L[y.stepId],
                                enabledByUser: W.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: y.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${q.cls}`, children: q.label }),
                        y.routeTier === "external_paid_hero" && !se && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${y.stepId}`,
                            onClick: () => E((W) => ({
                              ...W,
                              [y.stepId]: {
                                ...W[y.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  y.stepId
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
                /* @__PURE__ */ e.jsx("ul", { children: i.failingQcItemsZh.map((y) => /* @__PURE__ */ e.jsx("li", { children: y }, y)) })
              ] }),
              f && i.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    f.score.weightedTotal,
                    " 分"
                  ] }),
                  g && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${j === f.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => g(
                        f.candidateId,
                        f.patchPayload
                      ),
                      children: j === f.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: f.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: f.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: f.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: f.score.narrativeIntegrityScore
                  }
                ].map((y) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: y.label }),
                    /* @__PURE__ */ e.jsx("span", { children: y.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${y.val}%` }
                    }
                  ) })
                ] }, y.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: i.candidates.map((y, h) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${y.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      h + 1,
                      " ",
                      y.origin === "hybrid_merged" ? "融合最优" : y.authorBotIds.map((J) => Tt(J)).join(" + "),
                      " · ",
                      y.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      y.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                y.candidateId
              )) }),
              _ && /* @__PURE__ */ e.jsx(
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
                        checked: K.mode === "authorized_bot_auto",
                        onChange: (y) => _(y.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      K.mode === "authorized_bot_auto" ? `开启 · >=${K.minOutcomeScore}分且领先+${K.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              A.length > 0 && S && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: A.slice(-2).map((y, h) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  h + 1,
                  " · ",
                  y.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${y.auditId}`,
                    onClick: () => S(y.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, y.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: s.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: O.map((y) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${y.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${y.optionId}`,
            "data-action-type": y.actionType,
            onClick: () => N(s, y, P),
            children: y.labelZh
          },
          y.optionId
        )) }),
        s.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: C, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${s.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: F,
              onChange: (y) => H(y.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const Ys = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], Js = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Qs(t) {
  return St[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Na(t) {
  const s = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(s) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(s) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(s) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(s) ? "project" : "file";
}
function en(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function Tn({
  locale: t,
  demoBusy: s,
  demoStatusMessage: n,
  pendingPatches: i,
  takeProposals: l,
  activeComparePatchId: u,
  activeCompareCandidateId: c = null,
  guardrailMessage: j,
  permissionMode: N = "ask_before_generating",
  budgetGuard: k = Ma,
  costLedger: g = [],
  activeExecutionPlan: _ = null,
  pendingNeedsMeCards: S = [],
  conflictSessions: F = [],
  autoApprovePolicy: H,
  conflictAuditLog: P = [],
  rolledBackAuditIds: E = [],
  initialCostLedgerOpen: z = !1,
  roomTitle: K = null,
  roomMode: O = "local_builtin_studio",
  orcaConnected: V = !1,
  discoveredBots: C,
  defaultResponderBotId: f = "director-bot",
  roomMessages: D = [],
  harnessManifest: Z,
  continueInOrcaNote: A = null,
  queuedFollowUps: y = [],
  initialTeamMenuOpen: h = !1,
  initialMoreMenuOpen: J = !1,
  initialMembersPopoverOpen: se = !1,
  onSetDefaultResponderBotId: q,
  onOpenManageBotsDrawer: W,
  onOpenImportOrcaGroupWizard: L,
  onOpenCreateTeamTemplateWizard: B,
  onContinueInOrca: Y,
  onSendRoomMessage: ee,
  onInterruptTurn: oe,
  onQueueFollowUp: ve,
  onRunFourBotDemo: ce,
  onSendInstruction: x,
  onAcceptPatch: ye,
  onRetryPatch: we,
  onRejectPatch: Le,
  onToggleComparePatch: Ee,
  onPromoteTakeProposal: Je,
  onChangePermissionMode: pe,
  onUpdateBudgetCap: Ie,
  onSelectNeedsMeOption: Ue,
  onFreeformNeedsMeReply: je,
  onToggleSplitCompareCandidate: _e,
  onToggleAutoApprovePolicy: $e,
  onRollbackConflictAudit: ue,
  shotRoutingPreview: me = null,
  onOpenModelSettings: ke
}) {
  const [de, he] = r.useState(""), [Te, Pe] = r.useState(h), [Be, Fe] = r.useState(J), [Se, He] = r.useState(
    se
  ), [fe, Re] = r.useState(z), [De, v] = r.useState([]), [p, $] = r.useState(!1), [U, te] = r.useState(""), [be, Ne] = r.useState(!1), [ae, G] = r.useState(!1), [ze, Q] = r.useState(!1), [Qe, Ae] = r.useState({}), qe = r.useRef(null), We = r.useRef(null), ft = r.useRef(null), ot = r.useRef(null), Et = Sa(g), ut = C && C.length > 0 ? C : qa(f), Ke = O === "orca_linked_group" ? ut.filter(
    (a) => a.origin === "orca_real_bot" && (a.linkState === "linked_ready" || a.linkState === "needs_mcp_setup")
  ) : ut.filter((a) => a.origin === "builtin_local_perspective"), rt = Ke.filter(
    (a) => a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused
  ).length, Ze = rt > 0 ? "orca_linked_group" : "local_builtin_studio", mt = Ke.find((a) => a.botId === f) ?? Ke[0] ?? null, pt = Z ?? Ya({
    roomMode: Ze,
    orcaConnected: V,
    linkedBotCount: rt
  }), Ge = [...D].reverse().find(
    (a) => a.turnTrace && (a.turnTrace.state === "working" || a.turnTrace.state === "thinking" || a.turnTrace.state === "queued")
  ), Oe = () => {
    Pe(!1), Fe(!1), He(!1);
  }, ge = () => {
    $(!1), Q(!1), Ne(!1), G(!1), Re(!1);
  }, et = Te || Be || Se || p || ze || be || ae || fe;
  r.useEffect(() => {
    if (!et) return;
    const a = (T) => {
      T.key === "Escape" && (Oe(), ge());
    }, m = (T) => {
      const M = T.target;
      if (M instanceof Node) {
        if (!qe.current?.contains(M)) {
          Oe(), ge();
          return;
        }
        We.current?.contains(M) || Oe(), ft.current?.contains(M) || ge();
      }
    };
    return document.addEventListener("keydown", a), document.addEventListener("mousedown", m), () => {
      document.removeEventListener("keydown", a), document.removeEventListener("mousedown", m);
    };
  }, [et]);
  const gt = (a) => {
    a && (a.style.height = "auto", a.style.height = `${Math.min(120, Math.max(40, a.scrollHeight))}px`);
  }, ht = (a) => {
    he(a), a.startsWith("/") ? (Ne(!0), Q(!1), G(!1), Re(!1)) : Ne(!1), /(?:^|\s)@[^\s"]*$/.test(a) ? (Q(!0), G(!1), Re(!1)) : Q(!1);
  }, Nt = (a) => {
    const m = a.trim().replace(/^["']|["']$/g, "");
    if (!m) return;
    const T = m.split(/[/\\]/).pop() ?? m, M = {
      attachmentId: `att_${Date.now()}_${De.length + 1}`,
      kind: Na(T),
      filePath: m,
      displayName: T
    };
    v(
      (I) => I.some((ne) => ne.filePath === m) ? I : [...I, M]
    ), te(""), $(!1);
  }, $t = (a) => {
    a.preventDefault();
    const m = Array.from(a.dataTransfer?.files ?? []);
    if (m.length === 0) return;
    const T = m.map((M, I) => ({
      attachmentId: `att_drop_${Date.now()}_${I}`,
      kind: Na(M.name),
      filePath: M.path || `/dropped/${M.name}`,
      displayName: M.name,
      ...M.type ? { mimeType: M.type } : {},
      ...Number.isFinite(M.size) ? { sizeBytes: M.size } : {}
    }));
    v((M) => [...M, ...T]);
  }, lt = (a = !1) => {
    const m = de.trim();
    if (!(!m && De.length === 0)) {
      if (a && ve) {
        ve(m), he(""), ot.current && (ot.current.style.height = "auto");
        return;
      }
      ee ? ee({
        content: m,
        ...De.length > 0 ? { attachments: De } : {}
      }) : x(m), he(""), v([]), ge(), ot.current && (ot.current.style.height = "auto");
    }
  }, yt = (a) => {
    a.preventDefault(), lt(!1);
  }, Mt = (a) => {
    a.key === "Enter" && !a.shiftKey && !a.nativeEvent.isComposing && (a.preventDefault(), lt(!!Ge));
  }, d = (a) => {
    const m = a.displayName.replace(/\s+/g, ""), T = de.replace(
      /(?:^|\s)@[^\s"]*$/,
      (M) => M.startsWith(" ") ? ` @${m} ` : `@${m} `
    );
    he(
      T === de ? `${de}@${m} ` : T
    ), Q(!1);
  }, b = (a) => {
    Ae((m) => ({
      ...m,
      [a]: !m[a]
    }));
  }, R = () => {
    pe?.(N === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, re = mt ? mt.displayName : "分镜导演", tt = pt.mcpServers[0], Ft = K?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Dt = Ze === "orca_linked_group" ? `${rt} 位真实 Bot 已连接 · 默认负责人：${re}` : `本地协作模式 · 默认负责人：${re}（连接 Orca 后可切换真实团队）`, Ht = new Set(E), bt = [...P].reverse().find((a) => !Ht.has(a.auditId)), Gt = i.length > 0 || l.length > 0, o = D.length > 0 || S.length > 0 || !!(me && me.length > 0) || !!(bt && ue), w = `$${Et.toFixed(2)}/$${en(
    k.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: qe,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Ze,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: We,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Ze === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Ze === "orca_linked_group" ? "green" : "muted",
                    title: Dt,
                    "aria-label": Dt
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: Ft, children: Ft }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Se,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${re}）`,
                    onClick: () => {
                      const a = !Se;
                      Oe(), He(a);
                    },
                    children: [
                      Ke.length,
                      " 人"
                    ]
                  }
                ),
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
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${Te ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Te,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !Te;
                      Oe(), Pe(a);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Be ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Be,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !Be;
                      Oe(), Fe(a);
                    },
                    children: "···"
                  }
                )
              ] }),
              Se && /* @__PURE__ */ e.jsxs(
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
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Ze === "orca_linked_group" ? `${rt} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Ke.map((a) => {
                      const m = a.botId === mt?.botId, T = a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused, M = T ? "dot-ok" : a.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${m ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${a.botId}`,
                          "data-origin": a.origin,
                          "data-link-state": a.linkState,
                          "data-default-lead": String(m),
                          "data-online-dot": T ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${M}`,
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
                                className: `ovs-crown-btn ${m ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${a.botId}`,
                                title: m ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${a.displayName}）`,
                                "aria-label": `设 ${a.displayName} 为默认负责人`,
                                "aria-pressed": m,
                                onClick: () => {
                                  q?.(a.botId), He(!1);
                                },
                                children: m ? "★ 默认" : "☆ 设为默认"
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
              Te && /* @__PURE__ */ e.jsxs(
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
                          Pe(!1), L?.();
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
                          Pe(!1), B?.();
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
                          Pe(!1), W?.();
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
                          Pe(!1), Y?.();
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
              Be && /* @__PURE__ */ e.jsxs(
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
                          Fe(!1), ce("brand-15s-flagship");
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
                          Fe(!1), ce("tech-unboxing-15s");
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
                          Fe(!1), ce("mood-color-demo");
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
                          Fe(!1), ge(), Re((a) => !a);
                        },
                        children: [
                          "费用账本（",
                          w,
                          "）"
                        ]
                      }
                    ),
                    ke && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          Fe(!1), ke();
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
            onClick: Oe,
            children: [
              A && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: A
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
              j && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: j
                }
              ),
              !o && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Ys.map((a) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      ee ? ee({ content: a }) : x(a);
                    },
                    children: a
                  },
                  a
                )) })
              ] }),
              D.map((a) => {
                const m = a.turnTrace, T = !!Qe[a.messageId];
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${a.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${a.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: a.senderName }),
                        m && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${m.state}`,
                            "data-testid": `turn-state-pill-${a.messageId}`,
                            children: Js[m.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: a.content }),
                      a.attachments && a.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: a.attachments.map((M) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        M.displayName
                      ] }, M.attachmentId)) }),
                      m?.thinkingSummary && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${a.messageId}`,
                          children: [
                            "💭 ",
                            m.thinkingSummary
                          ]
                        }
                      ),
                      m && m.toolCalls.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${a.messageId}`,
                            "aria-expanded": T,
                            onClick: () => b(a.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                m.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: T ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        T && /* @__PURE__ */ e.jsx(
                          "ul",
                          {
                            className: "ovs-tool-calls-list",
                            "data-testid": `turn-tool-calls-drawer-${a.messageId}`,
                            children: m.toolCalls.map((M) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                                /* @__PURE__ */ e.jsx("code", { children: M.toolName }),
                                /* @__PURE__ */ e.jsxs("span", { children: [
                                  Math.round(M.durationMs),
                                  "ms"
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                                "参数：",
                                M.argsPreview
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                                "结果：",
                                M.outputSummary
                              ] })
                            ] }, M.callId))
                          }
                        )
                      ] }),
                      m?.artifactLinks && m.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${a.messageId}`,
                          children: m.artifactLinks.map((M) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            M.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            M.labelZh
                          ] }, M.artifactId))
                        }
                      ),
                      m && (m.state === "working" || m.state === "thinking" || m.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${a.messageId}`,
                          onClick: () => oe?.(a.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  a.messageId
                );
              }),
              me && me.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        me.reduce((a, m) => a + m.estimatedCostUsd, 0).toFixed(2)
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: me.map((a, m) => {
                      const T = a.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${m + 1}`,
                          "data-channel": a.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              m + 1,
                              " 镜 ·",
                              " ",
                              a.shotSemanticClass === "title_typography" ? "标题字卡" : a.shotSemanticClass === "infographic_motion" ? "数据动效" : a.shotSemanticClass === "brand_endcard" ? "品牌落版" : a.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: T ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: T ? "本地动效 / AE · $0.00" : `${a.selectedModelIds.map((M) => Tt(M)).join(" + ")} · $${a.estimatedCostUsd.toFixed(2)}`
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
              S.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: S.map((a) => {
                const m = a.conflictId ? F.find(
                  (M) => M.conflictId === a.conflictId
                ) ?? null : null, T = (a.planId && _?.planId === a.planId, _);
                return /* @__PURE__ */ e.jsx(
                  Pa,
                  {
                    locale: t,
                    card: a,
                    activePlan: T,
                    conflictSession: m,
                    autoApprovePolicy: H,
                    conflictAuditLog: P,
                    rolledBackAuditIds: E,
                    activeCompareCandidateId: c,
                    onSelectOption: (M, I, ne) => Ue?.(M, I, ne),
                    onFreeformReply: (M, I) => je?.(M, I),
                    onToggleSplitComparePatch: _e,
                    onToggleAutoApprovePolicy: $e,
                    onRollbackConflictAudit: ue
                  },
                  a.decisionId
                );
              }) }),
              bt && ue && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      bt.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      bt.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => ue(bt.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              o && Gt && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + l.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((a) => {
                    const m = Qs(a.authorBotId), T = u === a.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${a.patchId}`,
                        style: { borderLeftColor: m.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${m.colorHex}26`,
                                  color: m.colorHex,
                                  borderColor: `${m.colorHex}66`
                                },
                                children: m.displayNameZh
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
                                onClick: () => ye(a.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${T ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${a.patchId}`,
                                onClick: () => Ee(a.patchId),
                                children: T ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${a.patchId}`,
                                onClick: () => we(a.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${a.patchId}`,
                                onClick: () => Le(a.patchId),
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
                        borderLeftColor: St["director-bot"].colorHex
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
                              children: St["director-bot"].displayNameZh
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
                            onClick: () => Je(a.clipId, a.takeId),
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
            ref: ft,
            className: "ovs-composer-dock",
            "data-testid": "bot-chat-form",
            onSubmit: yt,
            onDragOver: (a) => a.preventDefault(),
            onDrop: $t,
            children: [
              fe && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        k.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        w
                      ] })
                    ] }),
                    Ie && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((a) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${k.runCostCapUsd === a.run ? "aio-btn-active" : ""}`,
                          onClick: () => Ie(a.run, a.proj),
                          children: a.label
                        },
                        a.label
                      )),
                      ke && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: ke,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    g.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: g.slice(-6).map((a) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        Tt(a.stepId),
                        " ·",
                        " ",
                        Tt(a.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (a.actualCostUsd ?? a.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, a.entryId)) })
                  ]
                }
              ),
              p && /* @__PURE__ */ e.jsxs(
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
                        value: U,
                        onChange: (a) => te(a.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => Nt(U),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              ze && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: Ke.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${a.botId}`,
                      onClick: () => d(a),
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
              be && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: pt.slashCommands.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${a.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${a.command.slice(1)}`,
                      disabled: !a.available,
                      onClick: () => {
                        he(`${a.command} `), Ne(!1);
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
              ae && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: pt.installedSkills.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${a.skillId}`,
                      onClick: () => {
                        he(a.triggerPromptZh), G(!1);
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
                De.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: De.map((a) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => v(
                                (m) => m.filter(
                                  (T) => T.attachmentId !== a.attachmentId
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
                y.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      y.length,
                      "）：",
                      y[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: ot,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${re}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: de,
                    onChange: (a) => {
                      ht(a.target.value), gt(a.target);
                    },
                    onKeyDown: Mt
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
                            className: `ovs-composer-icon-btn ${p ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const a = !p;
                              ge(), $(a);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${ze ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const a = !ze;
                              ge(), Q(a);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${be ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const a = !be;
                              ge(), Ne(a);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${ae ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const a = !ae;
                              ge(), G(a);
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
                            className: `ovs-composer-pill-btn ${N === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": N,
                            "aria-pressed": N === "generate_without_asking",
                            title: N === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: R,
                            children: N === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${fe ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": fe,
                            title: `点击展开费用账本（单次上限 $${k.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const a = !fe;
                              ge(), Re(a);
                            },
                            children: w
                          }
                        ),
                        Ge ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => oe?.(Ge.messageId),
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
                              onClick: () => lt(!0),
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
const ia = 0.25, oa = 4, ta = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], ya = [0.5, 1, 1.5, 2, 3], Pt = 480, Ot = 270;
function ja(t) {
  if (!Number.isFinite(t)) return 1;
  const s = Math.max(ia, Math.min(oa, t));
  return Math.round(s * 100) / 100;
}
function ka(t, s) {
  if (s === "in")
    return ta.find((i) => i > t + 1e-4) ?? oa;
  for (let n = ta.length - 1; n >= 0; n -= 1) {
    const i = ta[n];
    if (i < t - 1e-4)
      return i;
  }
  return ia;
}
function tn(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function aa(t, s) {
  const n = Zt(t.rate), i = Zt(s);
  return n.num === i.num && n.den === i.den ? t.value : wa(t, s, "nearest").value;
}
function an(t, s, n) {
  const i = Number.isFinite(n) && n > 0 ? n : 24, l = Math.max(0, aa(s, i)), u = t.filter((k) => k.kind === "subtitle");
  if (u.length === 0) return [];
  const c = u.some((k) => k.solo), j = u.filter(
    (k) => !k.muted && (!c || k.solo)
  ), N = [];
  for (const k of j)
    for (const g of k.clips)
      if (g.enabled)
        for (const _ of g.subtitleCues) {
          if (!_.text || _.text.trim().length === 0) continue;
          const S = Math.max(0, aa(_.range.startTime, i)), F = Math.max(1, aa(_.range.duration, i)), H = S + F;
          S <= l && l < H && N.push(_);
        }
  return N;
}
function En({
  locale: t,
  project: s,
  activeClip: n,
  activeGraph: i,
  luts: l,
  playhead: u,
  isPlaying: c,
  canUndo: j,
  canRedo: N,
  cursorsHidden: k,
  splitCompareOpen: g,
  splitPositionPct: _,
  comparePatch: S,
  isExpanded: F = !1,
  onToggleExpand: H,
  onTogglePlay: P,
  onUndo: E,
  onRedo: z,
  onToggleCursorsHidden: K,
  onToggleSplitCompare: O,
  onChangeSplitPosition: V
}) {
  const [C, f] = r.useState("16:9"), [D, Z] = r.useState(!1), [A, y] = r.useState("fit"), [h, J] = r.useState(1), [se, q] = r.useState({
    x: 0,
    y: 0
  }), [W, L] = r.useState(!1), [B, Y] = r.useState({ width: 0, height: 0 }), ee = r.useRef(null), oe = r.useRef(null), ve = r.useRef(null), ce = r.useRef(null), x = r.useRef(null), ye = r.useRef(null), we = r.useRef(null), Le = r.useRef(null), Ee = r.useRef(null), [Je, pe] = r.useState(!1);
  r.useEffect(() => {
    const p = ee.current;
    if (!p) return;
    (() => {
      const te = p.getBoundingClientRect();
      if (te.width > 0 && te.height > 0) {
        const be = Math.floor(te.width), Ne = Math.floor(te.height);
        Y(
          (ae) => ae.width === be && ae.height === Ne ? ae : { width: be, height: Ne }
        );
      }
    })();
    let U = null;
    return typeof ResizeObserver < "u" && (U = new ResizeObserver((te) => {
      const be = te[0];
      if (!be) return;
      const Ne = Math.floor(be.contentRect.width), ae = Math.floor(be.contentRect.height);
      Ne > 0 && ae > 0 && Y(
        (G) => G.width === Ne && G.height === ae ? G : { width: Ne, height: ae }
      );
    }), U.observe(p)), () => {
      U?.disconnect();
    };
  }, []);
  const Ie = r.useMemo(() => {
    if (B.width <= 0 || B.height <= 0) return null;
    const p = tn(C), $ = Math.max(1, B.width - 4), U = Math.max(1, B.height - 4), te = Math.max(1, Math.floor(Math.min($, U * p))), be = Math.max(1, Math.floor(te / p));
    return { width: te, height: be };
  }, [B.width, B.height, C]), Ue = A === "fit" ? 1 : h, je = A === "custom" && h > 1, _e = r.useMemo(() => {
    if (!je) return { maxX: 0, maxY: 0 };
    const p = Ie?.width ?? Pt, $ = Ie?.height ?? Ot, U = B.width > 0 ? B.width : p, te = B.height > 0 ? B.height : $;
    return {
      maxX: Math.max(0, Math.round((p * h - U) / 2)),
      maxY: Math.max(0, Math.round(($ * h - te) / 2))
    };
  }, [je, Ie, B.width, B.height, h]), $e = r.useCallback(
    (p, $) => ({
      x: Math.max(-_e.maxX, Math.min(_e.maxX, Math.round(p))),
      y: Math.max(-_e.maxY, Math.min(_e.maxY, Math.round($)))
    }),
    [_e.maxX, _e.maxY]
  ), ue = r.useMemo(
    () => je ? $e(se.x, se.y) : { x: 0, y: 0 },
    [je, $e, se.x, se.y]
  ), me = r.useCallback(() => {
    y("fit"), J(1), q({ x: 0, y: 0 });
  }, []), ke = r.useCallback((p) => {
    const $ = ja(p);
    y("custom"), J($), $ <= 1 && q({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const p = ee.current;
    if (!p) return;
    const $ = (U) => {
      if (!(U.ctrlKey || U.metaKey)) return;
      U.preventDefault();
      const te = U.deltaY < 0 ? 1.2 : 1 / 1.2;
      y("custom"), J((be) => {
        const Ne = ja(be * te);
        return Ne <= 1 && q({ x: 0, y: 0 }), Ne;
      });
    };
    return p.addEventListener("wheel", $, { passive: !1 }), () => {
      p.removeEventListener("wheel", $);
    };
  }, []), r.useEffect(() => () => {
    we.current?.(), we.current = null;
  }, []);
  const de = r.useMemo(() => Kt(l), [l]), he = r.useMemo(
    () => an(
      s.tracks,
      u,
      s.settings.fps
    ),
    [s.tracks, u, s.settings.fps]
  ), Te = r.useMemo(() => {
    if (!g || !i)
      return null;
    const p = S ?? {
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
      const $ = Ja(s, {
        ...p,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: $.nodeGraphs.find((te) => te.id === i.id) ?? $.nodeGraphs[0] ?? i,
        luts: Kt($.luts),
        label: p.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: i,
        luts: de,
        label: p.summaryZh ?? "Bot 新方案"
      };
    }
  }, [g, i, S, s, de]);
  r.useEffect(() => {
    let p = !1;
    const $ = ma(), U = ma();
    return x.current = $, ye.current = U, Promise.all([
      $.initialize(ve.current),
      U.initialize(ce.current)
    ]).then(() => {
      p || pe(!0);
    }), () => {
      p = !0, $.dispose(), U.dispose(), x.current = null, ye.current = null;
    };
  }, []), r.useEffect(() => {
    !Je || !i || !ua(i)?.ok || (pa({
      graph: i,
      luts: de,
      activeClip: n,
      playhead: u,
      width: Pt,
      height: Ot,
      renderer: x.current ?? void 0
    }), g && Te && ce.current && (ye.current?.attachFallbackCanvas(ce.current), ua(Te.graph)?.ok && pa({
      graph: Te.graph,
      luts: Te.luts,
      activeClip: n,
      playhead: u,
      width: Pt,
      height: Ot,
      renderer: ye.current ?? void 0
    })));
  }, [
    Je,
    i,
    de,
    n,
    u,
    g,
    Te
  ]);
  const Pe = (p) => {
    const $ = oe.current;
    if (!$) return;
    const U = $.getBoundingClientRect();
    if (U.width <= 0) return;
    const te = Math.round(
      Math.max(0, Math.min(100, (p - U.left) / U.width * 100))
    );
    V(te);
  }, Be = (p) => {
    if (p.stopPropagation(), p.preventDefault(), Ee.current = p.pointerId, Z(!0), typeof p.currentTarget.setPointerCapture == "function")
      try {
        p.currentTarget.setPointerCapture(p.pointerId);
      } catch {
      }
    Pe(p.clientX);
  }, Fe = (p) => {
    D && (Ee.current !== null && typeof p.pointerId == "number" && p.pointerId !== Ee.current || (p.stopPropagation(), Pe(p.clientX)));
  }, Se = (p) => {
    if (D && !(Ee.current !== null && typeof p.pointerId == "number" && p.pointerId !== Ee.current) && (p.stopPropagation(), Ee.current = null, Z(!1), typeof p.currentTarget.releasePointerCapture == "function"))
      try {
        p.currentTarget.releasePointerCapture(p.pointerId);
      } catch {
      }
  }, He = (p) => {
    if (!je || typeof p.button == "number" && p.button !== 0 || p.target instanceof Element && p.target.closest('[data-testid="split-compare-divider"]'))
      return;
    p.preventDefault(), we.current?.(), we.current = null;
    const $ = p.currentTarget, U = p.pointerId;
    if (Le.current = U, typeof $.setPointerCapture == "function")
      try {
        $.setPointerCapture(U);
      } catch {
      }
    const te = p.clientX, be = p.clientY, Ne = ue.x, ae = ue.y, G = (Qe) => {
      const Ae = Qe;
      if (Le.current !== null && typeof Ae.pointerId == "number" && Ae.pointerId !== Le.current || !Number.isFinite(Ae.clientX) || !Number.isFinite(Ae.clientY))
        return;
      const qe = Ae.clientX - te, We = Ae.clientY - be;
      q($e(Ne + qe, ae + We));
    }, ze = () => {
      if (Le.current = null, typeof window < "u" && (window.removeEventListener("pointermove", G), window.removeEventListener("pointerup", Q), window.removeEventListener("pointercancel", Q), window.removeEventListener("blur", Q)), typeof $.releasePointerCapture == "function")
        try {
          $.releasePointerCapture(U);
        } catch {
        }
    }, Q = (Qe) => {
      Qe.type !== "blur" && Le.current !== null && typeof Qe.pointerId == "number" && Qe.pointerId !== Le.current || (we.current = null, ze(), L(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", G), window.addEventListener("pointerup", Q), window.addEventListener("pointercancel", Q), window.addEventListener("blur", Q)), we.current = ze, L(!0);
  }, fe = Math.max(0, Math.min(100, _)), Re = A === "custom" && ya.some((p) => Math.abs(p - h) < 1e-4), De = A === "fit" ? "fit" : String(h), v = {
    ...Ie ? {
      width: `${Ie.width}px`,
      height: `${Ie.height}px`
    } : {},
    ...A === "custom" ? {
      transform: `translate3d(${ue.x}px, ${ue.y}px, 0) scale(${Ue})`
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: n?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: A === "custom" && h <= ia,
                  onClick: () => ke(ka(Ue, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: De,
                  onChange: (p) => {
                    const $ = p.target.value;
                    $ === "fit" ? me() : ke(Number($));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    A === "custom" && !Re && /* @__PURE__ */ e.jsxs("option", { value: String(h), children: [
                      Math.round(h * 100),
                      "%"
                    ] }),
                    ya.map((p) => /* @__PURE__ */ e.jsxs("option", { value: String(p), children: [
                      Math.round(p * 100),
                      "%"
                    ] }, p))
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
                  disabled: A === "custom" && h >= oa,
                  onClick: () => ke(ka(Ue, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${A === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: me,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${g ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": g,
                onClick: O,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !k,
                onClick: K,
                children: k ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${F ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": F,
                title: F ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => H?.(),
                children: F ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: ee,
              className: `aio-viewport-stage-box ${je ? "aio-viewport-pannable" : ""} ${W ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: oe,
                  className: `aio-viewport-frame aio-aspect-${C.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": A,
                  "data-preview-zoom-scale": Ue.toFixed(2),
                  "data-preview-pan-x": String(ue.x),
                  "data-preview-pan-y": String(ue.y),
                  style: v,
                  onPointerDown: He,
                  onDoubleClick: (p) => {
                    p.target instanceof Element && p.target.closest('[data-testid="split-compare-divider"]') || me();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ve,
                        width: Pt,
                        height: Ot,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    he.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: he.map((p) => /* @__PURE__ */ e.jsx(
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
                    g && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${fe}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: ce,
                                  width: Pt,
                                  height: Ot,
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
                              "aria-valuenow": fe,
                              tabIndex: 0,
                              style: { left: `${fe}%` },
                              onMouseDown: (p) => p.stopPropagation(),
                              onDoubleClick: (p) => p.stopPropagation(),
                              onPointerDown: Be,
                              onPointerMove: Fe,
                              onPointerUp: Se,
                              onPointerCancel: Se,
                              onKeyDown: (p) => {
                                p.key === "ArrowLeft" ? (p.preventDefault(), V(Math.max(0, fe - 5))) : p.key === "ArrowRight" && (p.preventDefault(), V(Math.min(100, fe + 5)));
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
          g && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: fe,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (p) => V(Number(p.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              fe,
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
                onClick: E,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !N,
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
                onClick: P,
                children: c ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Ut(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((p) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${C === p ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${p}`,
              onClick: () => f(p),
              children: p
            },
            p
          )) })
        ] })
      ]
    }
  );
}
function $n({
  locale: t,
  open: s,
  project: n,
  activeClip: i,
  activeGraph: l,
  luts: u,
  onToggleOpen: c,
  onUpdateColorGrade: j,
  onUpdateLut3d: N,
  onUpdateAudioMix: k,
  onSnapCutsToBeats: g,
  onApplyMotionTemplate: _,
  onUpdateSubtitleCue: S
}) {
  const [F, H] = r.useState(
    xa[0]?.id ?? "ovs_tpl_kinetic_title"
  ), P = l?.nodes.find((h) => h.kind === "color_grade"), E = l?.nodes.find((h) => h.kind === "lut_3d"), z = P && P.kind === "color_grade" ? P.params : Qa, K = Kt(u), O = n.audioMixSpec, V = O && O.targetLufs <= -15 ? -16 : -14, C = O?.ducking.enabled ?? !0, f = O?.ducking.attenuationDb ?? -8, D = n.tracks.find((h) => h.kind === "subtitle"), Z = D?.clips[0] ?? null, A = Z?.subtitleCues[0] ?? null, y = (h) => {
    !l || !P || P.kind !== "color_grade" || j(l.id, P.id, {
      ...z,
      ...h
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
                    z.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: z.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (h) => y({ exposure: Number(h.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    z.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: z.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (h) => y({ contrast: Number(h.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    z.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: z.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (h) => y({ saturation: Number(h.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    z.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: z.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (h) => y({ temperature: Number(h.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    z.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: z.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (h) => {
                        const J = Number(h.target.value);
                        y({ lift: [J, J, J] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    z.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: z.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (h) => {
                        const J = Number(h.target.value);
                        y({ gamma: [J, J, J] });
                      }
                    }
                  )
                ] }),
                E && E.kind === "lut_3d" && l && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: E.params.lutId ?? "__none__",
                        onChange: (h) => N(
                          l.id,
                          E.id,
                          h.target.value === "__none__" ? null : h.target.value,
                          E.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          K.map((h) => /* @__PURE__ */ e.jsx("option", { value: h.id, children: h.title }, h.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(E.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: E.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (h) => N(
                          l.id,
                          E.id,
                          E.params.lutId,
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
                      onClick: () => k(-14, C, f),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${V === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => k(-16, C, f),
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
                      onChange: (h) => k(
                        V,
                        h.target.checked,
                        f
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    f,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: g,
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
                      value: F,
                      onChange: (h) => H(h.target.value),
                      children: xa.map((h) => /* @__PURE__ */ e.jsx("option", { value: h.id, children: h.name }, h.id))
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      disabled: !i,
                      onClick: () => {
                        i && _(i.id, F);
                      },
                      children: "套用"
                    }
                  )
                ] }),
                D && Z && A && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      value: A.text,
                      onChange: (h) => S(D.id, Z.id, {
                        ...A,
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
const sn = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Fn({
  open: t,
  locale: s,
  projectName: n,
  orcaHostProbe: i,
  orcaConnection: l,
  botPresence: u,
  boundProjectPath: c,
  probing: j,
  onClose: N,
  onRecheckHost: k,
  onOpenOrcaApp: g,
  onBindAndWatchProject: _,
  onCopyText: S
}) {
  const [F, H] = r.useState(null), [P, E] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const z = i?.status ?? "not_installed", K = i?.installPluginCommand ?? es, O = c ?? l?.boundProjectPath ?? null, V = l?.liveSyncPhase ?? (O ? "watching" : "unbound"), C = async () => {
    const D = await S(K);
    H(
      D ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${K}`
    );
  }, f = async () => {
    let D = O;
    D || (D = await _());
    const Z = D ?? "/Users/creator/Projects/brand-promo.ovs.json", A = ts({
      projectFilePath: Z,
      projectName: n,
      userIntentZh: P.trim() || "请四位 Bot 协同优化当前视频工程"
    }), y = await S(A);
    H(
      y ? `已复制多 Bot 协作指令（已嵌入工程路径：${Z}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": z,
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
              onClick: N,
              children: "×"
            }
          )
        ] }),
        z === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: K }),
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
              disabled: j,
              onClick: k,
              children: j ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        z === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-open-app-btn",
                onClick: g,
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
                onClick: k,
                children: j ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        z === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: K }),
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
              disabled: j,
              onClick: k,
              children: j ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        z === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: sn[V] ?? V })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (D) => {
              const Z = St[D], A = u.find((y) => y.role === D);
              return /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: Z.colorHex },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: Z.displayNameZh }),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: A ? A.status === "waiting_approval" ? "待采纳" : A.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, D);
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
                value: P,
                onChange: (D) => E(D.target.value)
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
                  _().then((D) => {
                    D && H(`已绑定并开启 Live Sync：${D}`);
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
                onClick: () => void f(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        F && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: F })
      ]
    }
  );
}
const nn = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Oa = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function on(t, s) {
  const n = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", i = `${s ?? ""} ${n}`.replace(/`/g, "").trim(), l = i.toUpperCase(), u = i.toLowerCase();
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
  const c = n.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !c || Oa.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
}
function Lt(t, s) {
  const n = s.repoSlug.trim(), i = s.commitMessage.trim(), l = s.branchName.trim();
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
        branchName: l || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: i || "剪辑方案评审 PR"
      };
  }
}
function Dn({
  open: t,
  locale: s,
  githubBinding: n,
  boundProjectPath: i,
  busy: l,
  statusMessage: u,
  onClose: c,
  onBindProject: j,
  onRunAction: N
}) {
  const [k, g] = r.useState(n?.repoFullName ?? ""), [_, S] = r.useState("variant/warm-cut"), [F, H] = r.useState("保存 15s 品牌大片剪辑版本"), P = r.useRef(n?.repoFullName);
  if (r.useEffect(() => {
    const C = n?.repoFullName;
    C && C !== P.current && (P.current = C, g((f) => f.trim().length === 0 ? C : f));
  }, [n?.repoFullName]), !t) return null;
  const E = n?.status ?? "not_connected", z = n?.pendingChangeSummary ?? [], K = {
    repoSlug: k,
    commitMessage: F,
    branchName: _
  }, O = n?.repoFullName ? `ovs-offline://github.com/${n.repoFullName}` : null, V = u ? Oa.test(u) ? on(u) : u.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": s === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": E,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: s === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: nn[E] ?? E })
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
        E === "auth_required" && /* @__PURE__ */ e.jsxs(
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
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: n?.repoFullName ?? "未关联" })
          ] }),
          O && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: O })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: n?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              z.length,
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
                value: k,
                onChange: (C) => g(C.target.value)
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
                value: F,
                onChange: (C) => H(C.target.value)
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
                value: _,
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
              disabled: l,
              onClick: () => N(
                "init_backup",
                Lt("init_backup", K)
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
              onClick: () => N(
                "connect_repo",
                Lt("connect_repo", K)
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
              onClick: () => N(
                "commit_version",
                Lt("commit_version", K)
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
              onClick: () => N(
                "create_variant_branch",
                Lt("create_variant_branch", K)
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
              onClick: () => N(
                "open_review_pr",
                Lt("open_review_pr", K)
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
function Rn({
  open: t,
  locale: s,
  revision: n,
  invariantsValid: i,
  boundProjectPath: l,
  diagnostics: u,
  statusNote: c,
  onClose: j,
  onOpenProjectFile: N,
  onSaveProjectFile: k,
  onOpenModelSettings: g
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
              onClick: j,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          N && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: N,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          k && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: k,
              children: "保存工程"
            }
          ),
          g && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                j(), g();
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
const rn = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function zn({
  project: t,
  open: s,
  initialFormat: n = "otio",
  manifests: i = t.exportManifests,
  outputDir: l = ".work/renders",
  provider: u,
  onClose: c,
  onPlanExport: j
}) {
  const [N, k] = r.useState(n), [g, _] = r.useState(!0), [S, F] = r.useState(!0), [H, P] = r.useState(
    "relative"
  ), [E, z] = r.useState("h264_videotoolbox"), [K, O] = r.useState(!1), V = E === "prores_ks" && K, C = r.useMemo(
    () => gs(t, N, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: S, mediaPathMode: H },
      localRender: {
        videoCodec: E,
        container: E === "prores_ks" ? "mov" : "mp4",
        audioCodec: E === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${E === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: V ? "straight" : "none",
      outputDir: l,
      provider: u
    }),
    [
      t,
      N,
      g,
      S,
      H,
      E,
      V,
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
                      i.length,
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
                children: vs.map((f) => {
                  const D = f.format === N;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": D,
                      className: `btn ${D ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => k(f.format),
                      children: f.label
                    },
                    f.format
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
                  N === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: g,
                        onChange: (f) => _(f.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  N === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: S,
                          onChange: (f) => F(f.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: H,
                          onChange: (f) => P(
                            f.target.value === "absolute" ? "absolute" : "relative"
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
                  N === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: E,
                          onChange: (f) => z(
                            f.target.value
                          ),
                          children: rn.map((f) => /* @__PURE__ */ e.jsx("option", { value: f.value, children: f.label }, f.value))
                        }
                      )
                    ] }),
                    E === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: K,
                          onChange: (f) => O(f.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              C.metrics.map((f) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                f.label,
                ": ",
                f.value
              ] }, f.label)),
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
                children: C.warnings.map((f, D) => /* @__PURE__ */ e.jsx("div", { children: f }, D))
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
                children: C.validationIssues.map((f, D) => /* @__PURE__ */ e.jsx("div", { children: f }, D))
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
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: j && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !C.validationValid,
                      onClick: () => j(N),
                      children: [
                        "Queue ",
                        N.toUpperCase(),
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
const ln = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], sa = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
};
function dn(t) {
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
function An({
  open: t,
  locale: s,
  modelPoolConfig: n = ss,
  budgetGuard: i = Ma,
  costLedger: l = [],
  cycleSpentUsd: u,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: j,
  initialEncryptionAvailable: N = !0,
  onClose: k,
  onUpdateModelPool: g,
  onUpdateBudgetGuard: _,
  onListVaultSecrets: S,
  onUpsertVaultSecret: F,
  onDeleteVaultSecret: H,
  onVerifyVaultSecret: P
}) {
  const [E, z] = r.useState("fal"), [K, O] = r.useState(j ?? []), [V, C] = r.useState(
    N
  ), [f, D] = r.useState(""), [Z, A] = r.useState(!1), [y, h] = r.useState(null), [J, se] = r.useState(!1), [q, W] = r.useState(""), [L, B] = r.useState(""), [Y, ee] = r.useState(
    "video"
  ), [oe, ve] = r.useState("0.28"), [ce, x] = r.useState(
    null
  ), [ye, we] = r.useState(
    i.runCostCapUsd.toFixed(2)
  ), [Le, Ee] = r.useState(
    i.projectCostCapUsd.toFixed(2)
  ), [Je, pe] = r.useState(
    i.cycleCostCapUsd.toFixed(2)
  ), [Ie, Ue] = r.useState(
    i.cyclePeriod
  ), [je, _e] = r.useState(null);
  r.useEffect(() => {
    we(i.runCostCapUsd.toFixed(2)), Ee(i.projectCostCapUsd.toFixed(2)), pe(i.cycleCostCapUsd.toFixed(2)), Ue(i.cyclePeriod);
  }, [
    i.runCostCapUsd,
    i.projectCostCapUsd,
    i.cycleCostCapUsd,
    i.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !S) return;
    let v = !0;
    return S().then((p) => {
      v && (C(p.encryptionAvailable), O(p.records));
    }).catch(() => {
    }), () => {
      v = !1;
    };
  }, [t, S]);
  const $e = r.useMemo(
    () => as(
      n.customFalEndpoints,
      is
    ),
    [n.customFalEndpoints]
  ), ue = r.useMemo(
    () => Sa(l),
    [l]
  ), me = Math.max(u ?? 0, ue), ke = r.useMemo(
    () => ns({
      budgetGuard: i,
      runSpentUsd: c,
      projectSpentUsd: ue,
      cycleSpentUsd: me
    }),
    [i, c, ue, me]
  );
  if (!t) return null;
  const de = K.find((v) => v.providerId === E) ?? null, he = async () => {
    if (!S) return;
    const v = await S();
    C(v.encryptionAvailable), O(v.records);
  }, Te = async () => {
    const v = f.trim();
    if (!v) {
      h("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!F) {
      h("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    A(!0), h(null);
    try {
      const p = await F({
        providerId: E,
        rawApiKey: v
      });
      D(""), h(p.messageZh), p.ok && p.record ? O(($) => [
        ...$.filter((U) => U.providerId !== p.record.providerId),
        p.record
      ]) : await he();
    } finally {
      A(!1);
    }
  }, Pe = async () => {
    if (!P) {
      h("当前预览环境未连接连通性测试通道。");
      return;
    }
    A(!0), h(null);
    try {
      const v = await P(E);
      h(v.messageZh), v.record ? O((p) => [
        ...p.filter(($) => $.providerId !== v.record.providerId),
        v.record
      ]) : await he();
    } finally {
      A(!1);
    }
  }, Be = async () => {
    if (H) {
      A(!0), h(null);
      try {
        await H(E), O(
          (v) => v.filter((p) => p.providerId !== E)
        ), D(""), h(`已清除 ${E} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        A(!1);
      }
    }
  }, Fe = (v) => {
    const $ = n.enabledModelIds.includes(v) ? n.enabledModelIds.filter((U) => U !== v) : [...n.enabledModelIds, v];
    g({ enabledModelIds: $ });
  }, Se = () => {
    x(null);
    const v = q.trim().toLowerCase();
    if (!os(v)) {
      x(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const p = Number(oe);
    if (!Number.isFinite(p) || p < 0 || p > 100) {
      x("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const $ = rs.parse({
      modelId: v,
      displayName: L.trim() || `自定义 · ${v}`,
      modality: Y,
      isCustomEndpoint: !0,
      supportsImageToVideo: Y === "video",
      estimatedUnitCostUsd: p,
      typicalLatencySec: Y === "video" ? 30 : 6,
      strengthTags: Y === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), U = [
      ...n.customFalEndpoints.filter(
        (be) => be.modelId !== $.modelId
      ),
      $
    ], te = n.enabledModelIds.includes($.modelId) ? n.enabledModelIds : [...n.enabledModelIds, $.modelId];
    g({
      customFalEndpoints: U,
      enabledModelIds: te
    }), W(""), B(""), se(!1);
  }, He = (v) => {
    g(v === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : v === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, fe = () => {
    const v = Number(ye), p = Number(Le), $ = Number(Je), U = ls.safeParse({
      ...i,
      runCostCapUsd: v,
      projectCostCapUsd: p,
      cycleCostCapUsd: $,
      cyclePeriod: Ie,
      autoFallbackToAskOnCap: !0
    });
    if (!U.success) {
      _e({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    _(U.data), _e({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${U.data.runCostCapUsd.toFixed(2)} / 工程 $${U.data.projectCostCapUsd.toFixed(2)} / ${sa[U.data.cyclePeriod]} $${U.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Re = n.defaultDispatchMode === "single" ? "single" : n.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", De = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: ke.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: ke.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${sa[ke.cyclePeriod]}）`,
      usage: ke.cycle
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
              onClick: k,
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: ln.map((v) => {
                  const p = K.find(($) => $.providerId === v.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": E === v.id,
                      "data-testid": `vault-provider-tab-${v.id}`,
                      className: `ovs-provider-tab ${E === v.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        z(v.id), D(""), h(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: v.labelZh }),
                        p && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    v.id
                  );
                }) }),
                de ? /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-vault-stored-row",
                    "data-testid": `vault-stored-record-${de.providerId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                        /* @__PURE__ */ e.jsx(
                          "code",
                          {
                            className: "ovs-masked-key-preview",
                            "data-testid": "vault-masked-preview",
                            children: de.maskedPreview
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: de.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                      ] }),
                      (() => {
                        const v = dn(
                          de.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${v.tone}`,
                            "data-testid": "vault-verify-status",
                            children: v.text
                          }
                        );
                      })()
                    ]
                  }
                ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                  "当前未配置 ",
                  E,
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
                      placeholder: E === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${E} API Key（硬件加密，永不写入工程文件）`,
                      value: f,
                      onChange: (v) => D(v.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: Z,
                      onClick: () => void Te(),
                      children: "加密保存"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-verify-key-btn",
                      disabled: Z,
                      onClick: () => void Pe(),
                      children: "测试连通"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-delete-key-btn",
                      disabled: Z || !de,
                      onClick: () => void Be(),
                      children: "清除"
                    }
                  )
                ] }),
                y && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-settings-feedback",
                    role: "status",
                    "data-testid": "vault-feedback",
                    children: y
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
                        onChange: (v) => g({
                          preferMotionGraphicForGraphics: v.target.checked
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
                      ].map((v) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${v.id}`,
                          className: `ovs-mode-pill ${Re === v.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => He(v.id),
                          children: v.label
                        },
                        v.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: $e.map((v) => {
                  const p = n.enabledModelIds.includes(
                    v.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${p ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${v.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: p,
                            onChange: () => Fe(v.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: v.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              v.modality === "image" ? "图像" : "视频",
                              v.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: v.modelId,
                                children: v.modelId
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              v.estimatedUnitCostUsd !== null ? `约 $${v.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              v.typicalLatencySec,
                              "s"
                            ] })
                          ] })
                        ] })
                      ]
                    },
                    v.modelId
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
                        se((v) => !v), x(null);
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
                J && /* @__PURE__ */ e.jsxs(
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
                          value: q,
                          onChange: (v) => W(v.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: L,
                          onChange: (v) => B(v.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: Y,
                          onChange: (v) => ee(v.target.value),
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
                          value: oe,
                          onChange: (v) => ve(v.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Se,
                          children: "确认添加"
                        }
                      ),
                      ce && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: ce })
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
                      children: ["daily", "weekly", "monthly"].map((v) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${v}`,
                          className: `ovs-mode-pill ${Ie === v ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ue(v),
                          children: sa[v]
                        },
                        v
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
                        value: ye,
                        onChange: (v) => we(v.target.value)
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
                        value: Le,
                        onChange: (v) => Ee(v.target.value)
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
                        value: Je,
                        onChange: (v) => pe(v.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: fe,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                je && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: je.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: je.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: De.map(({ key: v, labelZh: p, usage: $ }) => {
                  const U = Math.min(100, Math.round($.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${v}`,
                      "data-tone": $.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: p }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            $.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            $.capUsd.toFixed(2),
                            " · 剩余 $",
                            $.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${$.tone}`,
                            style: { width: `${U}%` }
                          }
                        ) })
                      ]
                    },
                    v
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
function Pn({
  open: t,
  locale: s,
  discoveredBots: n,
  defaultResponderBotId: i,
  probeDurationMs: l,
  refreshing: u = !1,
  statusMessage: c = null,
  statusTone: j = "info",
  handoffPromptText: N = null,
  autoExpandPrompt: k = !1,
  onClose: g,
  onRefresh: _,
  onAuthorizeBot: S,
  onSetDefaultLead: F,
  onProposeNewBot: H,
  onCopyPrompt: P
}) {
  const [E, z] = r.useState(!1), [K, O] = r.useState(!1), [V, C] = r.useState(k), [f, D] = r.useState(k);
  k && !f ? (D(!0), C(!0)) : !k && f && D(!1);
  const [Z, A] = r.useState("idle"), [y, h] = r.useState("VideoDirectorBot"), [J, se] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    A("idle");
  }, [N]), !t) return null;
  const q = Array.isArray(n) ? n : [], W = q.filter((x) => x.origin === "orca_real_bot"), L = W.filter(
    (x) => x.linkState === "linked_ready" || x.linkState === "needs_mcp_setup"
  ), B = W.filter(
    (x) => x.linkState === "capable_unbound"
  ), Y = W.filter(
    (x) => x.linkState === "unrelated_hidden"
  ), ee = q.filter(
    (x) => x.origin === "builtin_local_perspective"
  ), oe = (x) => {
    x.preventDefault();
    const ye = y.trim(), we = J.trim();
    !ye || !we || (A("idle"), H(ye, we));
  }, ve = async () => {
    if (!N || !P) return;
    let x = !1;
    try {
      x = !!await P(N);
    } catch {
      x = !1;
    }
    x ? A("copied") : (A("failed"), C(!0));
  }, ce = (x) => {
    const ye = x.hostLabel ?? (x.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${x.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${x.botId}`,
        children: ye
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
                onClick: _,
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
                onClick: g,
                children: "×"
              }
            )
          ] })
        ] }),
        c && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${j}`,
            role: j === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": j,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: c }),
              N && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": V,
                    onClick: () => C((x) => !x),
                    children: V ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                V && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: N
                    }
                  ),
                  P && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: Z === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": Z,
                      onClick: () => {
                        ve();
                      },
                      children: Z === "copied" ? "已重新复制 ✓" : Z === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: L.length })
                ] }),
                L.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ee.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: L.map((x) => {
                  const ye = x.botId === i, we = x.linkState === "linked_ready" && !x.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${x.botId}`,
                      "data-link-state": x.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${we ? "dot-ok" : x.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
                              ce(x),
                              ye && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              x.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              x.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: x.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          x.linkState === "linked_ready" && !ye && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${x.botId}`,
                              onClick: () => F(x.botId),
                              children: "设为默认"
                            }
                          ),
                          x.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${x.botId}`,
                              onClick: () => S(x.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${x.botId}`,
                              onClick: () => S(x.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    x.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: B.length })
                ] }),
                B.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: B.map((x) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${x.botId}`,
                    "data-link-state": x.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
                            ce(x),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: x.signals.hasVideoStudioMcp ? "视频工具已就绪" : x.signals.installedOvsSkills.length > 0 ? `含 ${x.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: x.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${x.botId}`,
                          onClick: () => S(
                            x.botId,
                            "bind",
                            !x.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  x.botId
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
                    "aria-expanded": E,
                    onClick: () => z((x) => !x),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        Y.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: E ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                E && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: Y.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Y.map((x) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${x.botId}`,
                        "data-link-state": x.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
                                ce(x),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: x.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${x.botId}`,
                              onClick: () => S(x.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      x.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: K ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: oe,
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
                    onChange: (x) => h(x.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: J,
                    onChange: (x) => se(x.target.value)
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
                    onClick: () => O(!1),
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
            onClick: () => O(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const cn = Object.freeze([]), Ca = Object.freeze({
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
function un(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function mn(t) {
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
function ct(t, s, n) {
  if (s.length === 0) return "";
  if (n && s.includes(n))
    return n;
  const i = new Set(s), l = t.filter((u) => i.has(u.botId));
  return l.find((u) => u.hasVideoStudioMcp)?.botId ?? l[0]?.botId ?? s[0] ?? "";
}
function Vt(t) {
  return t.filter((s) => !s.isRemoteHost && un(s)).map((s) => s.botId);
}
function On({
  open: t,
  initialTab: s = "import-group",
  locale: n,
  provisioningMode: i,
  existingGroups: l,
  discoveredBots: u = cn,
  loadingGroups: c = !1,
  busy: j = !1,
  provisioningResult: N = null,
  statusMessage: k = null,
  statusTone: g = "info",
  errorMessage: _ = null,
  autoExpandPrompt: S = !1,
  onClose: F,
  onRefreshGroups: H,
  onImportGroup: P,
  onProvisionTemplate: E,
  onRefreshTemplateStatus: z,
  onCopyGuidedSetup: K
}) {
  const O = r.useMemo(
    () => l.filter((d) => d.groupKind !== "custom_bots"),
    [l]
  ), V = r.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const b of u)
      b.origin === "orca_real_bot" && !d.has(b.botId) && d.set(b.botId, mn(b));
    for (const b of l)
      for (const R of b.members)
        d.has(R.botId) || d.set(R.botId, R);
    return Array.from(d.values());
  }, [u, l]), C = O.length > 0, f = O.find((d) => d.isVideoStudioCapable !== !1) ?? O[0] ?? null, [D, Z] = r.useState(s), [A, y] = r.useState(
    () => C ? "orca-group" : "custom-bots"
  ), [h, J] = r.useState(!1), [se, q] = r.useState("all"), [W, L] = r.useState(
    () => f?.groupId ?? ""
  ), [B, Y] = r.useState(
    () => C && f ? f.members.map((d) => d.botId) : Vt(V)
  ), [ee, oe] = r.useState(() => {
    const d = C && f ? f.members.map((R) => R.botId) : Vt(V), b = C && f ? f.members : V;
    return ct(b, d, "");
  }), [ve, ce] = r.useState(!0), [x, ye] = r.useState(!1), [we, Le] = r.useState(""), [Ee, Je] = r.useState("ai-ad-4bot-crew"), pe = r.useMemo(
    () => Wt.find(
      (d) => d.templateId === Ee
    ) ?? Wt[0],
    [Ee]
  ), [Ie, Ue] = r.useState(
    pe.defaultGroupName
  ), [je, _e] = r.useState(""), [$e, ue] = r.useState(
    () => pe.members.map((d) => d.roleKey)
  ), [me, ke] = r.useState(
    () => Object.fromEntries(
      pe.members.map((d) => [d.roleKey, d.defaultName])
    )
  ), [de, he] = r.useState(
    () => pe.members.find((d) => d.isDefaultLead)?.roleKey ?? pe.members[0].roleKey
  ), [Te, Pe] = r.useState(!1), [Be, Fe] = r.useState(S), [Se, He] = r.useState(S);
  S && !Se ? (He(!0), Fe(!0)) : !S && Se && He(!1);
  const [fe, Re] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (Z(s), J(!1));
  }, [t, s]);
  const De = r.useMemo(() => {
    const d = O.map((R) => `${R.groupId}:${R.members.map((re) => re.botId).join(",")}`).join("|"), b = V.map((R) => R.botId).join(",");
    return `${d}::${b}`;
  }, [O, V]);
  r.useEffect(() => {
    if (!h) {
      const d = O.length > 0 ? "orca-group" : "custom-bots";
      if (y(d), d === "orca-group") {
        const b = O.find((R) => R.groupId === W) ?? O.find((R) => R.isVideoStudioCapable !== !1) ?? O[0];
        if (b) {
          L(b.groupId);
          const R = b.members.map((re) => re.botId);
          Y(R), oe(
            (re) => ct(b.members, R, re)
          );
        }
      } else {
        const b = Vt(V);
        Y(b), oe(
          (R) => ct(V, b, R)
        );
      }
    }
  }, [De, h]);
  const v = (d) => {
    const b = Wt.find(
      (R) => R.templateId === d
    );
    b && (Je(b.templateId), Ue(b.defaultGroupName), ue(b.members.map((R) => R.roleKey)), ke(
      Object.fromEntries(b.members.map((R) => [R.roleKey, R.defaultName]))
    ), he(
      b.members.find((R) => R.isDefaultLead)?.roleKey ?? b.members[0].roleKey
    ), Re("idle"));
  }, p = (d) => {
    ue((b) => {
      if (b.includes(d)) {
        if (b.length <= 1) return b;
        const R = b.filter((re) => re !== d);
        return de === d && R[0] && he(R[0]), R;
      }
      return [...b, d];
    });
  };
  if (!t) return null;
  const $ = O.filter(
    (d) => d.isVideoStudioCapable !== !1
  ), U = O.filter(
    (d) => d.isVideoStudioCapable === !1
  ), te = we.trim().toLowerCase(), be = te ? U.map((d) => ({
    ...d,
    members: d.members.filter(
      (b) => b.displayName.toLowerCase().includes(te) || b.specialtySummary.toLowerCase().includes(te)
    )
  })).filter(
    (d) => d.name.toLowerCase().includes(te) || d.members.length > 0
  ) : U, Ne = $.length > 0 ? x ? [...$, ...be] : $ : x ? be : [], ae = Ne.find((d) => d.groupId === W) ?? Ne[0] ?? null, G = (d) => {
    if (J(!0), y(d), d === "custom-bots") {
      const b = Vt(V);
      Y(b), oe(ct(V, b, ""));
    } else if (ae) {
      const b = ae.members.map((R) => R.botId);
      Y(b), oe(ct(ae.members, b, ""));
    }
  }, ze = (d) => {
    L(d.groupId);
    const b = d.members.map((R) => R.botId);
    Y(b), oe(ct(d.members, b, ""));
  }, Q = A === "orca-group" ? ae?.members ?? [] : V, Qe = A === "custom-bots" && se === "local" ? V.filter((d) => !d.isRemoteHost) : Q, Ae = new Set(B), qe = Q.filter(
    (d) => Ae.has(d.botId)
  ), We = qe.length, ft = Q.length, ot = Q.some((d) => !d.isRemoteHost), Et = Q.some((d) => d.isRemoteHost === !0), ut = ot && Et, Ke = (d) => {
    Y((b) => {
      const R = b.includes(d), re = R ? b.filter((tt) => tt !== d) : [...b, d];
      return R && ee === d ? oe(ct(Q, re, "")) : !R && !ee && oe(d), re;
    });
  }, rt = (d) => {
    Y((b) => b.includes(d) ? b : [...b, d]), oe(d);
  }, Ze = () => {
    const d = Qe.map((b) => b.botId);
    Y((b) => {
      const R = Array.from(/* @__PURE__ */ new Set([...b, ...d]));
      return oe(
        (re) => ct(Q, R, re)
      ), R;
    });
  }, mt = () => {
    Y([]), oe("");
  }, pt = () => {
    const d = Q.filter((b) => !b.isRemoteHost).map((b) => b.botId);
    Y(d), oe(
      (b) => ct(Q, d, b)
    );
  }, Ge = () => {
    if (We === 0) return;
    const d = qe.map((R) => R.botId), b = ee && d.includes(ee) ? ee : d[0] ?? null;
    if (A === "orca-group" && ae) {
      P({
        groupId: ae.groupId,
        groupName: ae.name,
        memberBotIds: d,
        defaultResponderBotId: b,
        attachMissingMcp: ve
      });
      return;
    }
    P({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: d,
      defaultResponderBotId: b,
      attachMissingMcp: ve
    });
  }, Oe = () => {
    const d = {};
    for (const R of $e) {
      const re = (me[R] ?? "").trim();
      re && (d[R] = re);
    }
    const b = je.trim();
    Re("idle"), E({
      templateId: pe.templateId,
      groupName: Ie.trim() || pe.defaultGroupName,
      selectedRoleKeys: [...$e],
      memberNameOverrides: d,
      defaultLeadRoleKey: de,
      ...b ? { worktreeSelector: b } : {},
      attachMissingMcp: !0
    });
  }, ge = () => {
    const d = pe.members.filter((b) => $e.includes(b.roleKey)).map((b) => ({
      roleKey: b.roleKey,
      requestedName: (me[b.roleKey] ?? b.defaultName).trim(),
      isDefaultLead: b.roleKey === de
    }));
    z({
      templateId: pe.templateId,
      groupName: Ie.trim() || pe.defaultGroupName,
      memberRequests: d,
      attachMissingMcp: !0
    });
  }, et = N?.botPromptText ?? N?.guidedGroupSetupPayload?.starterPromptZh ?? null, gt = async () => {
    if (!et || !K) return;
    let d = !1;
    try {
      d = !!await K(et);
    } catch {
      d = !1;
    }
    d ? Re("copied") : (Re("failed"), Fe(!0));
  }, ht = N?.memberStatuses ?? [], Nt = ht.filter(
    (d) => d.state === "ready_linked"
  ).length, $t = ht.length, lt = O.length === 0 && V.length === 0, yt = j ? "正在接入本工程…" : A === "orca-group" && ae ? `导入「${ae.name}」（${We} 位成员）` : `接入已选 ${We} 位 Bot`, Mt = (d) => /* @__PURE__ */ e.jsxs(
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
                onClick: Ze,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: mt,
                children: "清空"
              }
            ),
            ut && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: pt,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            We,
            " / ",
            ft,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Qe.map((b) => {
          const R = Ae.has(b.botId), re = R && b.botId === ee, tt = b.hostLabel ?? (b.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${R ? "" : "ovs-bot-row-muted"}`,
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
                      checked: R,
                      onChange: () => Ke(b.botId)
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
                    onClick: () => rt(b.botId),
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
              checked: ve,
              onChange: (b) => ce(b.target.checked)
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
      "aria-label": n === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": i,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: n === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接导入真实 Orca 协作群，或按 Bot 自由勾选专属成员" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-drawer-head-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-team-wizard-btn",
              "aria-label": "关闭",
              onClick: F,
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
              "aria-selected": D === "import-group",
              className: `ovs-wizard-tab-btn ${D === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => Z("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": D === "create-template",
              className: `ovs-wizard-tab-btn ${D === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => Z("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        k && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${g}`,
            role: g === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": g,
            children: k
          }
        ),
        _ && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: _
          }
        ),
        D === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${A === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": A === "orca-group",
                          onClick: () => G("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${A === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": A === "custom-bots",
                          onClick: () => G("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  A === "orca-group" && U.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    x && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: we,
                        onChange: (d) => Le(d.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": x,
                        onClick: () => ye((d) => !d),
                        children: x ? "收起其他项目群组" : `展开其他项目群组 (${U.length})`
                      }
                    )
                  ] }),
                  A === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${se === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": se === "local",
                            onClick: () => q("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${se === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": se === "all",
                            onClick: () => q("all"),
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
                      disabled: c,
                      onClick: H,
                      children: c ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              lt ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => Z("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : A === "orca-group" ? Ne.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      V.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => G("custom-bots"),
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
                    children: Ne.map((d) => {
                      const b = ae?.groupId === d.groupId, R = d.hostLabel ?? (d.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${b ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${d.groupId}`,
                          "aria-pressed": b,
                          onClick: () => ze(d),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: d.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${d.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${d.groupId}`,
                                    children: R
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
                ae && Mt(`成员勾选：${ae.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: j || !ae || We === 0,
                    onClick: Ge,
                    children: yt
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                Mt("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: j || We === 0,
                    onClick: Ge,
                    children: yt
                  }
                ) })
              ] })
            ]
          }
        ),
        D === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: Wt.map((d) => {
                    const b = d.templateId === pe.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${b ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${d.templateId}`,
                        "aria-pressed": b,
                        onClick: () => v(d.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: d.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              d.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: d.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: d.members.map((R) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: R.isDefaultLead ? `★ ${R.defaultName}` : R.defaultName }, R.roleKey)) })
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
                  "aria-expanded": Te,
                  onClick: () => Pe((d) => !d),
                  children: Te ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              Te && /* @__PURE__ */ e.jsxs(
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
                            value: Ie,
                            onChange: (d) => Ue(d.target.value),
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
                            value: je,
                            onChange: (d) => _e(d.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: pe.members.map((d) => {
                      const b = $e.includes(d.roleKey), R = d.roleKey === de;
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
                                onChange: () => p(d.roleKey)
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
                                    value: me[d.roleKey] ?? d.defaultName,
                                    onChange: (re) => ke((tt) => ({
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
                                    className: `ovs-crown-btn ${R ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${d.roleKey}`,
                                    onClick: () => he(d.roleKey),
                                    children: R ? "★ 默认" : "☆"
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
                    disabled: j || $e.length === 0,
                    onClick: Oe,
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
                    onClick: ge,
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
                            Nt,
                            " / ",
                            $t
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: ht.map((d) => {
                      const b = Ca[d.state] ?? Ca.awaiting_bot_chat_handoff;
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
              et && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": Be,
                    onClick: () => Fe((d) => !d),
                    children: Be ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Be && /* @__PURE__ */ e.jsxs(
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
                          children: et
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: fe === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": fe,
                          onClick: () => {
                            gt();
                          },
                          children: fe === "copied" ? "已重新复制 ✓" : fe === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function pn(t) {
  return St[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Ln({
  open: t,
  locale: s,
  pendingPatches: n,
  pendingNeedsMeCards: i,
  activeExecutionPlan: l,
  conflictSessions: u,
  autoApprovePolicy: c,
  conflictAuditLog: j,
  rolledBackAuditIds: N,
  activeComparePatchId: k,
  activeCompareCandidateId: g,
  onClose: _,
  onAcceptPatch: S,
  onRejectPatch: F,
  onToggleComparePatch: H,
  onSelectNeedsMeOption: P,
  onFreeformNeedsMeReply: E,
  onToggleSplitCompareCandidate: z,
  onToggleAutoApprovePolicy: K,
  onRollbackConflictAudit: O
}) {
  if (!t) return null;
  const V = new Set(N), C = [...j].reverse().find((f) => !V.has(f.auditId));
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
              onClick: _,
              children: "×"
            }
          )
        ] }),
        i.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: i.map((f) => {
              const D = f.conflictId ? u.find((Z) => Z.conflictId === f.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Pa,
                {
                  locale: s,
                  card: f,
                  activePlan: l,
                  conflictSession: D,
                  autoApprovePolicy: c,
                  conflictAuditLog: j,
                  rolledBackAuditIds: N,
                  activeCompareCandidateId: g,
                  onSelectOption: P,
                  onFreeformReply: E,
                  onToggleSplitComparePatch: z,
                  onToggleAutoApprovePolicy: K,
                  onRollbackConflictAudit: O
                },
                f.decisionId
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
        n.length === 0 && i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: n.map((f) => {
          const D = pn(f.authorBotId), Z = k === f.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${f.patchId}`,
              style: { borderLeftColor: D.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${D.colorHex}26`,
                        color: D.colorHex,
                        borderColor: `${D.colorHex}66`
                      },
                      children: D.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: f.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${f.patchId}`,
                      onClick: () => S(f.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Z ? "aio-btn-active" : ""}`,
                      onClick: () => H(f.patchId),
                      children: Z ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => F(f.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            f.patchId
          );
        }) })
      ]
    }
  );
}
export {
  Mn as A,
  xs as B,
  kn as D,
  zn as E,
  Dn as G,
  jn as I,
  In as M,
  Fn as O,
  Ln as P,
  Rn as S,
  On as T,
  xa as W,
  Nn as a,
  gs as b,
  ha as c,
  ys as d,
  yn as e,
  gn as f,
  Tn as g,
  Sn as h,
  Aa as i,
  En as j,
  $n as k,
  _n as l,
  An as m,
  Pn as n,
  on as o,
  fn as p,
  pa as r,
  Cn as s,
  wn as u
};
