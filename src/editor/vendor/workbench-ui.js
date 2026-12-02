/* Bundled offline from IcestoneTech/video-studio-core@8cac2bf7f4fa843f5fce3602a9cc872c8f15167b (@ovs/workbench-ui) */
import { r as f, j as e, c as It, R as Ee } from "./react-vendor.js";
import { $ as fe, B as wt, I as Rt, M as Tt, J as $e, a0 as Bt, a1 as Mt, a2 as At, a3 as Et, y as xe, v as De, q as $t, t as Dt, a4 as Ot, a5 as Ft, k as W, i as oe, a6 as Lt, a7 as Vt, a8 as q, a9 as Ye, aa as Ht, ab as zt, ac as Gt, ad as Ut, f as Zt, ae as et, af as Wt, ag as tt, ah as qt, O as Kt } from "./zod-schema.js";
import { ai as Ei, aj as $i, ak as Di, al as Oi, am as Fi } from "./zod-schema.js";
import { c as Xt, e as Jt, N as Qt, g as Yt, r as ea, W as ta, p as aa, D as ia, a as sa, b as na, v as oa, d as ra, f as ca, s as la, C as da, h as ua, A as pa, B as ha, i as ma, j as ba, k as ga, l as at, m as va, n as Oe, o as Fe, q as fa, t as de, u as Le, w as Ve, x as He, y as ze, z as xa, E as ya, F as ka, G as Na, H as Ca, I as Pa, J as Sa, T as ja, K as ye, L as _a, M as Ia, O as wa, P as Ra, Q as Ta, R as Ba, S as Ma, U as Aa } from "./ovs-engines.js";
const ue = Xt();
function pe(s) {
  const t = /* @__PURE__ */ new Set(), a = [];
  for (const i of [...s, ...ue])
    t.has(i.id) || (t.add(i.id), a.push(i));
  return a;
}
function Ge(s) {
  if (!s) return null;
  try {
    return { ok: !0, plan: Jt(s) };
  } catch (t) {
    return t instanceof Qt ? {
      ok: !1,
      errorCode: t.code,
      errorMessage: t.message,
      nodeIds: t.nodeIds
    } : {
      ok: !1,
      errorCode: "UNKNOWN_ERROR",
      errorMessage: t instanceof Error ? t.message : String(t),
      nodeIds: []
    };
  }
}
function Ue() {
  return new ta();
}
function Ea(s) {
  return aa(s);
}
function ke(s) {
  const t = s.width ?? 320, a = s.height ?? 180, i = Yt(t, a, {
    frameIndex: s.playhead.value,
    clipSeed: s.activeClip?.id ?? "empty_viewport"
  }), n = pe(s.luts);
  return s.renderer ? s.renderer.renderFrame({
    graph: s.graph,
    sourceFrame: i,
    luts: n
  }) : ea(
    {
      graph: s.graph,
      sourceFrame: i,
      luts: n
    },
    s.capability
  );
}
const $a = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let it = null;
function st(s, t = {}) {
  const a = t.videoCodec ?? "h264_videotoolbox", i = t.container ?? (a === "prores_ks" ? "mov" : "mp4");
  return {
    container: i,
    videoCodec: a,
    audioCodec: t.audioCodec ?? (a === "prores_ks" ? "pcm_s16le" : "aac"),
    width: t.width ?? s.settings.width,
    height: t.height ?? s.settings.height,
    fps: t.fps ?? s.settings.fps,
    bitrateKbps: t.bitrateKbps ?? 18e3,
    pixelFormat: t.pixelFormat ?? (a === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: t.outputFileName ?? `${s.id}-rev${s.revision}.${i}`
  };
}
function Da(s, t, a) {
  const i = `${s.id}-rev${s.revision}`, n = s.tracks.filter(
    (l) => l.kind !== "take-candidates"
  ), o = s.tracks.length - n.length, r = n.reduce(
    (l, m) => l + m.clips.length,
    0
  ), c = s.tracks.reduce((l, m) => l + m.clips.length, 0);
  if (t === "otio") {
    const l = Ne(s, "otio", a);
    return {
      format: t,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: l,
          summary: {
            projectId: s.id,
            revision: s.revision,
            tracks: s.tracks.length,
            clips: c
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
        { label: "Tracks", value: String(s.tracks.length) },
        { label: "Clips", value: String(c) },
        { label: "Schema", value: `OTIO ${l.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (t === "fcpxml") {
    const l = Ne(s, "fcpxml", a);
    return {
      format: t,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: l,
          nonLeakagePolicy: {
            committedTracks: n.length,
            committedClips: r,
            excludedTakeCandidateTracks: o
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
        { label: "Committed Tracks", value: String(n.length) },
        { label: "Committed Clips", value: String(r) },
        {
          label: "Excluded Take Tracks",
          value: String(o)
        }
      ]
    };
  }
  const d = st(s, a.localRender), p = a.alphaMode ?? "none", u = a.outputDir ?? ".work/renders";
  return {
    format: t,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: d.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: u,
        alphaMode: p,
        localRender: d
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
      { label: "Codec", value: d.videoCodec },
      { label: "Container", value: d.container },
      { label: "Alpha", value: p }
    ]
  };
}
function he(s, t, a = {}) {
  const i = a.provider !== void 0 ? a.provider : it;
  if (!i)
    return Da(s, t, a);
  const n = `${s.id}-rev${s.revision}`;
  if (t === "otio") {
    const d = i.serializeProjectToOtio(s, {
      schemaVersion: a.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
      includeMarkers: a.otio?.includeMarkers ?? !0,
      prettyPrint: a.otio?.prettyPrint ?? !0
    }), p = i.validateOtioDocument(d.json);
    return {
      format: t,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${n}.otio`,
      mimeType: "application/json",
      content: d.json,
      validationValid: p.valid,
      validationIssues: p.issues.map((u) => `${u.path}: ${u.message}`),
      warnings: d.warnings,
      metrics: [
        { label: "Tracks", value: String(p.summary.trackCount) },
        { label: "Clips", value: String(p.summary.clipCount) },
        { label: "Gaps", value: String(p.summary.gapCount) },
        { label: "Markers", value: String(p.summary.markerCount) }
      ]
    };
  }
  if (t === "fcpxml") {
    const d = i.exportProjectToFcpxml(s, {
      version: a.fcpxml?.version ?? "1.10",
      targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
    }), p = i.validateFcpxmlDocument(
      d.xml,
      s
    );
    return {
      format: t,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${n}.fcpxml`,
      mimeType: "application/xml",
      content: d.xml,
      validationValid: p.valid,
      validationIssues: p.issues.map((u) => `${u.path}: ${u.message}`),
      warnings: d.warnings,
      metrics: [
        { label: "Resources", value: String(d.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            d.summary.committedVideoClips + d.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(d.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(d.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const o = i.createDefaultLocalRenderSpec(
    s,
    a.localRender
  ), r = i.planFfmpegRender(s, o, {
    outputDir: a.outputDir ?? ".work/renders",
    alphaMode: a.alphaMode
  }), c = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${r.outputPath}`,
    `# Codec: ${r.videoCodec} (${r.pixelFormat}, alpha=${r.alphaMode}) + ${r.audioCodec}`,
    `# Duration: ${r.durationSeconds.toFixed(2)}s @ ${r.fps} fps (${r.width}x${r.height})`,
    "",
    r.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(r.args, null, 2)
  ];
  return {
    format: t,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: o.outputFileName,
    mimeType: "text/plain",
    content: c.join(`
`),
    validationValid: r.args.length > 0 && r.executable === "ffmpeg",
    validationIssues: [],
    warnings: r.warnings,
    metrics: [
      { label: "Codec", value: r.videoCodec },
      { label: "Pixel Format", value: r.pixelFormat },
      { label: "Alpha", value: r.alphaMode },
      { label: "argv Tokens", value: String(r.args.length) }
    ]
  };
}
function Ne(s, t, a = {}) {
  const i = a.id ?? `exp_${t}_${s.exportManifests.length + 1}`, n = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (t === "otio")
    return fe.parse({
      id: i,
      projectId: s.id,
      projectRevision: s.revision,
      format: "otio",
      otio: {
        schemaVersion: a.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
        includeMarkers: a.otio?.includeMarkers ?? !0,
        prettyPrint: a.otio?.prettyPrint ?? !0
      },
      createdAt: n
    });
  if (t === "fcpxml")
    return fe.parse({
      id: i,
      projectId: s.id,
      projectRevision: s.revision,
      format: "fcpxml",
      fcpxml: {
        version: a.fcpxml?.version ?? "1.10",
        targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: n
    });
  const o = a.provider !== void 0 ? a.provider : it, r = o ? o.createDefaultLocalRenderSpec(s, a.localRender) : st(s, a.localRender);
  return fe.parse({
    id: i,
    projectId: s.id,
    projectRevision: s.revision,
    format: "local-render",
    localRender: r,
    createdAt: n
  });
}
const Ze = "ovs.webgpu-compositor", We = "ovs.export-interop", qe = ia.id, Pe = {
  serializeProjectToOtio: la,
  validateOtioDocument: ca,
  exportProjectToFcpxml: ra,
  validateFcpxmlDocument: oa,
  createDefaultLocalRenderSpec: na,
  planFfmpegRender: sa
}, Oa = [
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock",
  "audio:tts",
  "audio:auto-ducking",
  "audio:loudness-norm",
  "audio:beat-detection",
  "subtitle:alignment",
  "av:frame-locked-mux"
];
function Ke(s) {
  const t = s.list(), a = t.filter(
    (p) => p.kind === "mcp-external" || p.tier === "external_enhanced"
  ), i = t.filter(
    (p) => p.tier === "builtin_baseline" && !p.isMock
  ), n = Oa.filter(
    (p) => t.some(
      (u) => !u.isMock && u.capabilities.includes(p)
    )
  ), o = a.length, r = o > 0 ? "external_enhanced" : "builtin_ready", c = o > 0 ? `Engine: External Enhanced (${o} MCP${o === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", d = o > 0 ? `${o} headless external MCP enhancement${o === 1 ? "" : "s"} connected with built-in fallback active.` : ga;
  return {
    mode: r,
    externalMcpCount: o,
    builtinPhase2Count: i.length,
    badgeLabel: c,
    notice: d,
    coveredCapabilities: n
  };
}
function Fa() {
  return {
    manifest: {
      id: Ze,
      version: "0.1.0",
      displayName: "OVS WebGPU Compositor",
      description: "Phase 1 WGSL color grading & 3D LUT compositor with truthful Canvas2D fallback.",
      kind: "webgpu-effect",
      capabilities: ["gpu:wgsl-shader", "gpu:color-grade", "gpu:lut-3d"],
      sandbox: {
        networkHosts: [],
        filesystemRoots: [],
        requiresHostBinary: !1,
        secretEnvVars: []
      },
      fallbackStrategy: "native_webgpu",
      isMock: !1
    },
    async healthCheck() {
      const s = Date.now(), t = await Ea(), a = Math.max(0, Date.now() - s);
      return {
        connectorId: Ze,
        status: t.supported && t.backend === "webgpu" ? "ready" : "degraded",
        latencyMs: a,
        checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
        diagnostics: {
          backend: t.backend,
          supported: t.supported,
          adapterLabel: t.adapterLabel
        },
        remediationHints: t.supported && t.backend === "webgpu" ? [] : [
          "Hardware WebGPU adapter unavailable in current runtime; Canvas2D fallback is active."
        ]
      };
    },
    async invoke(s) {
      return ke(s);
    }
  };
}
function La(s = Pe) {
  return {
    manifest: {
      id: We,
      version: "0.1.0",
      displayName: "OVS Export & Conform Interop",
      description: "Phase 1 OTIO 0.16 JSON, DaVinci Resolve FCPXML v1.10, and FFmpeg VideoToolbox argv[] planner.",
      kind: "exporter",
      capabilities: [
        "export:otio",
        "export:fcpxml",
        "export:ffmpeg-render",
        "export:videotoolbox"
      ],
      sandbox: {
        networkHosts: [],
        filesystemRoots: [],
        requiresHostBinary: !1,
        secretEnvVars: []
      },
      fallbackStrategy: "none",
      isMock: !1
    },
    async healthCheck() {
      return {
        connectorId: We,
        status: "ready",
        latencyMs: 0,
        checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
        diagnostics: {
          formats: "otio,fcpxml,local-render",
          otioSchemaVersion: "0.16",
          fcpxmlVersion: "1.10"
        },
        remediationHints: []
      };
    },
    async invoke(t) {
      return he(t.project, t.format, {
        ...t.options,
        provider: s
      });
    }
  };
}
function Va(s = {}, t = {}) {
  const a = t.exportProvider ?? Pe, i = new da(s);
  return i.register(Fa()), i.register(La(a)), ua(i, t.aiProviders), i.register(new pa(t.aeBridge)), i.register(new ha()), i.register(new ma()), i.register(ba()), i;
}
function Ha(s, t) {
  if (t.manifest.kind !== "ai-provider")
    throw new at(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${t.manifest.kind}")`,
      { connectorId: t.manifest.id, retryable: !1 }
    );
  return s.register(t);
}
function za(s, t) {
  if (t.manifest.kind !== "dcc-bridge")
    throw new at(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${t.manifest.kind}")`,
      { connectorId: t.manifest.id, retryable: !1 }
    );
  return s.register(t);
}
function Ga(s, t) {
  const a = $e(s), i = $e(t);
  return a.num === i.num && a.den === i.den;
}
function Ce(s, t) {
  return Ga(s.rate, t) ? { value: s.value, rate: t } : Tt(s, t, "nearest");
}
function nt(s) {
  if (!s.selectedClipId) return null;
  for (const t of s.tracks) {
    const a = t.clips.find((i) => i.id === s.selectedClipId);
    if (a) return a;
  }
  return null;
}
function ot(s, t) {
  return Ce(s.sourceRange.duration, t).value;
}
function rt(s, t = 15) {
  const a = s.settings.fps, i = Math.max(1, Math.round(a));
  let n = i * t;
  for (const o of s.tracks)
    for (const r of o.clips) {
      const c = r.timelineStart.value + ot(r, a);
      c > n && (n = c);
    }
  return Math.max(i, n);
}
function Ua(s) {
  const t = s.settings.fps, a = [];
  for (const i of s.tracks)
    if (i.kind === "audio") {
      for (const n of i.markers)
        if (n.kind === "beat" && n.beat) {
          const o = Ce(n.time, t);
          o.value >= 0 && a.push({
            id: n.beat.id,
            frame: o.value,
            time: o,
            isDownbeat: n.beat.isDownbeat,
            strength: n.beat.strength,
            barIndex: n.beat.barIndex,
            beatIndex: n.beat.beatIndex,
            trackId: i.id,
            clipId: null
          });
        }
      for (const n of i.clips) {
        if (!n.enabled) continue;
        const o = Ce(n.sourceRange.duration, t);
        for (const r of n.beatMarkers) {
          if (r.time.value < 0 || wt(r.time, o) > 0) continue;
          const c = Rt(n.timelineStart, r.time, t);
          c.value >= 0 && a.push({
            id: r.id,
            frame: c.value,
            time: c,
            isDownbeat: r.isDownbeat,
            strength: r.strength,
            barIndex: r.barIndex,
            beatIndex: r.beatIndex,
            trackId: i.id,
            clipId: n.id
          });
        }
      }
    }
  return a.sort((i, n) => i.frame !== n.frame ? i.frame - n.frame : i.isDownbeat !== n.isDownbeat ? i.isDownbeat ? -1 : 1 : i.strength !== n.strength ? n.strength - i.strength : i.id.localeCompare(n.id)), a;
}
function Za(s, t = 48) {
  let a = 2166136261;
  for (let o = 0; o < s.length; o++)
    a ^= s.charCodeAt(o), a = Math.imul(a, 16777619);
  const i = [], n = Math.max(8, t);
  for (let o = 0; o < n; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const r = (a >>> 0) % 1e3 / 1e3, c = 0.5 + 0.5 * Math.sin(o / n * Math.PI * 6), d = 0.2 + (0.45 * r + 0.3 * c);
    i.push(Number(Math.min(0.95, Math.max(0.18, d)).toFixed(3)));
  }
  return i;
}
function Wa(s) {
  return Bt(s);
}
function qa(s, t) {
  return Mt(s, t);
}
const me = Object.freeze([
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
]), Ka = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), re = Object.freeze([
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
function Xe(s, t = 120, a = 48e3) {
  const i = Math.max(1, Math.min(30, s)), n = Math.max(60, Math.min(200, t)), o = Math.round(i * a), r = new Float32Array(o), c = Math.round(60 / n * a), d = Math.round(0.025 * a);
  for (let p = 0; p < o; p += c) {
    const u = Math.min(o, p + d);
    for (let l = p; l < u; l += 1) {
      const m = 1 - (l - p) / d, v = (l - p) / a;
      r[l] = 0.85 * m * Math.sin(2 * Math.PI * 120 * v);
    }
  }
  return r;
}
const Xa = "ovs.ae.v1";
function Ja(s) {
  return {
    status: s.status,
    platform: s.platform,
    aerenderPath: s.aerenderPath,
    version: s.version,
    installedPlugins: [...s.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function Qa(s, t) {
  const a = me.find(
    (i) => i.id === s
  );
  return a ? {
    id: a.id,
    name: a.name,
    format: a.format,
    requiredPlugins: [...a.requiredPlugins],
    params: a.params.map((i) => ({
      id: i.id,
      name: i.name,
      kind: i.kind,
      defaultValue: i.defaultValue,
      required: i.required ?? !1,
      ...i.min !== void 0 ? { min: i.min } : {},
      ...i.max !== void 0 ? { max: i.max } : {}
    })),
    width: t.settings.width,
    height: t.settings.height,
    fps: t.settings.fps,
    durationSec: 5
  } : null;
}
function Ya(s, t) {
  const a = {};
  for (const i of s.connectors) {
    if (i.kind !== "ai-provider") continue;
    const o = t.get(i.id)?.manifest?.providerId;
    o && (a[o] = i.health ? i.health.status : "unchecked");
  }
  return a;
}
function ei(s) {
  const t = s.audioMixSpec ?? de(-14), a = s.voiceProfiles?.[0] ?? null;
  return {
    targetLufs: t.targetLufs <= -15 ? -16 : -14,
    truePeakLimitDbtp: t.truePeakDbtp,
    sampleRateHz: t.sampleRateHz,
    duckingEnabled: t.ducking.enabled,
    attenuationDb: t.ducking.attenuationDb,
    voiceLocked: a ? a.locked : !1,
    voiceProfileName: a ? a.displayName : "Built-in Narrator (Default)",
    status: t.truePeakDbtp <= -1 ? "ready" : "needs_config"
  };
}
function ti(s) {
  const t = s.settings.fps, a = s.settings.sampleRate === 44100 ? 44100 : 48e3, i = Number((1e3 / t).toFixed(2)), n = s.avSyncAnchors ?? [], o = n.filter((d) => d.kind === "beat_cut"), r = s.tracks.filter((d) => d.kind === "subtitle").flatMap((d) => d.clips.flatMap((p) => p.subtitleCues)), c = n.reduce((d, p) => {
    const u = p.provenance?.measuredDriftMs ?? 0;
    return u > d ? u : d;
  }, 0);
  return {
    fps: t,
    sampleRateHz: a,
    maxAllowedDriftMs: i,
    measuredDriftMs: Number(c.toFixed(2)),
    withinOneFrame: c <= i,
    beatLockedCutCount: o.length,
    alignedCueCount: r.length
  };
}
function ai(s) {
  const t = [];
  for (const a of s.tracks)
    if (a.kind === "video")
      for (const i of a.clips)
        for (const n of i.takes)
          n.status === "candidate" && t.push({
            id: `prop_${i.id}_${n.id}`,
            actor: "orca-plugin",
            clipId: i.id,
            takeId: n.id,
            label: n.label,
            summary: `Candidate take (${n.providerId}) ready for human promotion on ${i.name}`,
            status: "pending"
          });
  return t;
}
class ii {
  history;
  /**
   * Monotonic published revision counter. Increments strictly (+1) on every
   * mutation, undo(), and redo() so optimistic concurrency tokens
   * (`expectedRevision` / `expectedProjectRevision`) can never collide after undo.
   */
  publishedRevision;
  activeStage;
  exportStatusMessage = null;
  lastExportPreview = null;
  lastTimelineError = null;
  aiVariantTelemetry = {};
  aeHostDiagnostics = Ka;
  aeSelectedTemplateId = me[0]?.id ?? "ovs_tpl_kinetic_title";
  aeParamValues = {};
  aePluginGuard = null;
  aeLastProvenance = null;
  aeIsRendering = !1;
  aeRenderProgress = 0;
  lastCompiledReferencePack = null;
  lastBeatSnapReport = null;
  listeners = /* @__PURE__ */ new Set();
  connectorRegistry;
  exportProvider;
  consistencyEngine;
  constructor(t = Et(), a = {}) {
    if (!Number.isSafeInteger(t.revision) || t.revision < 0 || t.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${t.revision}`
      );
    this.publishedRevision = t.revision, this.activeStage = a.initialStage ?? "one_click", this.history = new At(t, {
      maxDepth: 100
    }), this.exportProvider = a.exportProvider ?? Pe, this.connectorRegistry = a.connectorRegistry ?? Va(a.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: a.aiProviders,
      aeBridge: a.aeBridge
    }), this.consistencyEngine = new va({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    });
  }
  allocateNextRevision() {
    if (!Number.isSafeInteger(this.publishedRevision) || this.publishedRevision >= Number.MAX_SAFE_INTEGER - 1)
      throw new RangeError(
        `WorkbenchStore revision overflow: cannot strictly advance beyond ${this.publishedRevision}`
      );
    const t = this.publishedRevision + 1;
    if (!Number.isSafeInteger(t) || t <= this.publishedRevision)
      throw new RangeError("WorkbenchStore revision failed to strictly increase");
    return t;
  }
  subscribe(t) {
    return this.listeners.add(t), () => {
      this.listeners.delete(t);
    };
  }
  emit() {
    for (const t of this.listeners)
      try {
        t();
      } catch (a) {
        console.error("[WorkbenchStore] listener error", a);
      }
  }
  getAuthoritativeProject() {
    return {
      ...this.history.current,
      revision: this.publishedRevision
    };
  }
  getProgressiveEngineStatus() {
    return Ke(this.connectorRegistry);
  }
  setStage(t) {
    this.activeStage !== t && (this.activeStage = t, this.emit());
  }
  applyExternalProjectDocument(t) {
    const a = xe.parse(t), i = a.revision > this.publishedRevision ? a.revision : this.allocateNextRevision(), n = {
      ...a,
      revision: i
    };
    this.history.execute({
      label: `Sync external project revision ${i}`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit();
  }
  getSnapshot() {
    const t = this.getAuthoritativeProject(), a = this.history.getUndoLabels(), i = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: t,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: a[a.length - 1] ?? null,
      invariants: De(t),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: i,
      progressiveEngineStatus: Ke(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Ya(
        i,
        this.connectorRegistry
      ),
      aeHostDiagnostics: this.aeHostDiagnostics,
      aeSelectedTemplateId: this.aeSelectedTemplateId,
      aeParamValues: { ...this.aeParamValues },
      aePluginGuard: this.aePluginGuard,
      aeLastProvenance: this.aeLastProvenance,
      aeIsRendering: this.aeIsRendering,
      aeRenderProgress: this.aeRenderProgress,
      lastCompiledReferencePack: this.lastCompiledReferencePack,
      lastBeatSnapReport: this.lastBeatSnapReport,
      audioQc: ei(t),
      syncQc: ti(t),
      botProposals: ai(t)
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Consistency, Audio, AV-Sync & Brand Replication (OVS-13/14/15/19)
  // ---------------------------------------------------------------------------
  upsertAssetReferenceAndLock(t, a) {
    const i = $t.parse(t), n = Dt.parse(a), o = this.getAuthoritativeProject(), r = [
      ...(o.assetReferences ?? []).filter((l) => l.id !== i.id),
      i
    ], c = [
      ...(o.consistencyLocks ?? []).filter((l) => l.id !== n.id),
      n
    ], d = Oe(r, c, {
      clipId: o.selectedClipId ?? void 0
    }), p = d.valid ? Fe(d, { tier: "builtin_baseline" }) : null, u = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${i.name} (${n.scope})`,
      apply: (l) => ({
        ...l,
        revision: u,
        assetReferences: r,
        consistencyLocks: c
      })
    }), this.publishedRevision = u, this.lastCompiledReferencePack = p, this.lastTimelineError = null, this.emit(), { ok: d.valid, referencePack: p };
  }
  upsertVoiceProfile(t) {
    const a = fa(t), n = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((r) => r.id !== a.id),
      a
    ], o = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${a.displayName}`,
      apply: (r) => ({
        ...r,
        revision: o,
        voiceProfiles: n
      })
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), a;
  }
  updateAudioMixSpec(t = -14, a = {}) {
    const i = de(t, a), n = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${i.targetLufs} LUFS`,
      apply: (o) => ({
        ...o,
        revision: n,
        audioMixSpec: {
          ...i,
          ducking: {
            ...i.ducking,
            dialogueTrackIds: [...i.ducking.dialogueTrackIds],
            bgmTrackIds: [...i.ducking.bgmTrackIds]
          }
        }
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit();
  }
  /**
   * Loads a validated `ReferenceVideoBreakdown` + `BrandReplicationBrief`
   * (`PRD-OVS-12 v1.3.1` §4.8.2) onto the project in a single atomic Undo/Redo
   * step: populates locked V1 shots, BPM beat markers, aligned captions,
   * brand asset locks, voice profile, recommended LUT, and `-14/-16 LUFS` mix spec.
   */
  loadReferenceVideoBreakdown(t, a) {
    const i = Ot.parse(t), n = Ft.parse(a), o = this.getAuthoritativeProject(), r = i.fps, c = Math.max(1, Math.round(r)), d = o.nodeGraphs[0]?.id ?? null, p = ue.find(
      (b) => b.id === i.recommendedLutId
    ), u = p && !o.luts.some((b) => b.id === p.id) ? [...o.luts, p] : [...o.luts], l = u.some(
      (b) => b.id === i.recommendedLutId
    ) ? i.recommendedLutId : u[0]?.id ?? null, m = o.nodeGraphs.map((b) => ({
      ...b,
      nodes: b.nodes.map(
        (A) => A.kind === "lut_3d" ? { ...A, params: { ...A.params, lutId: l } } : A
      )
    })), v = re[0], x = /* @__PURE__ */ new Map();
    for (const b of [...v.assets, ...o.assetReferences ?? []])
      x.set(b.id, b);
    const S = `asset_${i.id}_palette`;
    i.dominantPaletteHex.length > 0 && x.set(S, {
      id: S,
      kind: "brand_palette",
      name: `${n.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${i.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${n.targetBrandName} brand look`,
        `${i.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...i.dominantPaletteHex]
    });
    for (const b of n.targetAssetIds)
      x.has(b) || x.set(b, {
        id: b,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${b})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${b}.png`],
        framingAnchor: "product_hero"
      });
    const k = [...x.values()], g = /* @__PURE__ */ new Map();
    for (const b of o.consistencyLocks ?? [])
      g.set(b.id, b);
    for (const b of n.targetAssetIds) {
      const A = `lock_brand_${b}`;
      g.set(A, {
        id: A,
        assetId: b,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    i.dominantPaletteHex.length > 0 && g.set(`lock_${S}`, {
      id: `lock_${S}`,
      assetId: S,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const w = [...g.values()], R = Le({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), F = [
      ...(o.voiceProfiles ?? []).filter((b) => b.id !== R.id),
      R
    ], T = de(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let y = 0;
    const I = i.shots.map((b) => {
      const A = Math.max(1, Math.round(b.durationSec * c)), L = {
        id: `clip_rep_${b.shotIndex + 1}`,
        name: `${String(b.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${b.framing} (${b.cameraMotion})`,
        sourceRange: oe(
          W(0, r),
          W(A, r)
        ),
        timelineStart: W(y, r),
        mediaRef: {
          uri: `ovs://replication/${i.id}/shot-${b.shotIndex + 1}.mov`,
          kind: "generated",
          mimeType: "video/quicktime"
        },
        activeTakeId: null,
        takes: [],
        nodeGraphId: d,
        markers: [],
        subtitleCues: [],
        beatMarkers: [],
        enabled: !0,
        metadata: {
          framing: b.framing,
          cameraMotion: b.cameraMotion,
          visualSummary: b.visualSummary,
          cutOnBeat: b.cutOnBeat,
          breakdownId: i.id
        }
      };
      return y += A, L;
    }), B = Math.max(
      c,
      y > 0 ? y : Math.round(i.durationSec * c)
    ), E = Math.max(
      1,
      Math.round(60 / i.estimatedBpm * c)
    ), M = [];
    let N = 0;
    for (let b = 0; b < B; b += E)
      M.push({
        id: `beat_rep_${N + 1}`,
        time: W(b, r),
        strength: N % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(N / 4),
        beatIndex: N % 4,
        isDownbeat: N % 4 === 0
      }), N += 1;
    let H = 0;
    const C = i.shots.map((b) => {
      const A = Math.max(1, Math.round(b.durationSec * c)), _ = {
        id: `cue_rep_${b.shotIndex + 1}`,
        range: oe(
          W(H, r),
          W(A, r)
        ),
        text: b.onScreenText ?? b.voiceoverLine ?? b.visualSummary
      };
      return H += A, _;
    }), G = o.tracks.map((b) => {
      if (b.id === "trk_v1" && I.length > 0)
        return { ...b, clips: I };
      if (b.kind === "audio" && b.clips.length > 0) {
        const A = b.clips[0];
        return {
          ...b,
          name: `A1 Brand Bed (${Math.round(i.estimatedBpm)} BPM)`,
          clips: [
            {
              ...A,
              timelineStart: W(0, r),
              sourceRange: oe(
                W(0, r),
                W(B, r)
              ),
              beatMarkers: M
            }
          ]
        };
      }
      if (b.kind === "subtitle" && b.clips.length > 0 && C.length > 0) {
        const A = b.clips[0];
        return {
          ...b,
          clips: [
            {
              ...A,
              timelineStart: W(0, r),
              sourceRange: oe(
                W(0, r),
                W(B, r)
              ),
              subtitleCues: C
            }
          ]
        };
      }
      return b;
    }), z = Oe(k, w, {
      clipId: I[0]?.id
    }), $ = z.valid ? Fe(z, { tier: "builtin_baseline" }) : null, Z = this.allocateNextRevision(), j = {
      ...o,
      name: `${n.targetBrandName} — Replication (${i.aspectRatio})`,
      revision: Z,
      settings: {
        ...o.settings,
        fps: r
      },
      luts: u,
      nodeGraphs: m,
      tracks: G,
      selectedClipId: I[0]?.id ?? o.selectedClipId,
      playhead: W(0, r),
      assetReferences: k,
      consistencyLocks: w,
      voiceProfiles: F,
      audioMixSpec: {
        ...T,
        ducking: {
          ...T.ducking,
          dialogueTrackIds: [...T.ducking.dialogueTrackIds],
          bgmTrackIds: [...T.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: i,
      brandReplicationBrief: n
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${n.targetBrandName})`,
      apply: () => j
    }), this.publishedRevision = Z, this.lastCompiledReferencePack = $, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: $,
      shotCount: I.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(t) {
    const a = this.getAuthoritativeProject(), i = re.find((j) => j.id === t.assetPackId) ?? re[0], n = t.targetLufs ?? -14, o = t.voiceLanguage ?? "en-US", r = t.bpm ?? a.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const j of [...i.assets, ...a.assetReferences ?? []])
      c.set(j.id, j);
    const d = /* @__PURE__ */ new Map();
    for (const j of [...i.locks, ...a.consistencyLocks ?? []])
      d.set(j.id, j);
    const p = [...c.values()], u = [...d.values()], l = await this.consistencyEngine.compile({
      assets: p,
      locks: u,
      target: { clipId: a.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), m = Le({
      id: `voice_builtin_${o.toLowerCase().replace("-", "_")}`,
      language: o,
      locked: !0
    }), v = [
      ...(a.voiceProfiles ?? []).filter((j) => j.id !== m.id),
      m
    ], x = de(n, {
      sampleRateHz: 48e3
    }), S = t.lutId ?? a.luts[0]?.id ?? null, k = S !== null ? ue.find((j) => j.id === S) : void 0, g = k && !a.luts.some((j) => j.id === k.id) ? [...a.luts, k] : [...a.luts], w = S !== null && g.some((j) => j.id === S) ? a.nodeGraphs.map((j) => ({
      ...j,
      nodes: j.nodes.map(
        (b) => b.kind === "lut_3d" ? { ...b, params: { ...b.params, lutId: S } } : b
      )
    })) : a.nodeGraphs, R = a.settings.fps, F = Math.max(
      4,
      a.referenceBreakdown?.durationSec ?? 15
    ), T = Xe(F, r, 48e3), y = Ve({
      samples: T,
      sampleRateHz: 48e3,
      fps: R
    }), I = a.tracks.map((j) => {
      if (j.kind !== "audio" || j.clips.length === 0) return j;
      const b = j.clips[0];
      return {
        ...j,
        clips: [
          {
            ...b,
            beatMarkers: [...y.markers]
          },
          ...j.clips.slice(1)
        ]
      };
    }), B = t.creativeBrief.trim() || a.name;
    let E = {
      ...a,
      luts: g,
      nodeGraphs: w,
      tracks: I,
      assetReferences: p,
      consistencyLocks: u,
      voiceProfiles: v,
      audioMixSpec: {
        ...x,
        ducking: {
          ...x.ducking,
          dialogueTrackIds: [...x.ducking.dialogueTrackIds],
          bgmTrackIds: [...x.ducking.bgmTrackIds]
        }
      }
    };
    const M = E.tracks.find((j) => j.kind === "video");
    let N = 0;
    M && !M.locked && M.clips.length > 0 && (N = He(E, {
      trackId: M.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(R))
    }).cuts.length, E = ze(E, {
      trackId: M.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(R)),
      tier: l.tier
    }));
    const H = E.tracks.find((j) => j.kind === "subtitle"), C = E.tracks.find((j) => j.kind === "audio");
    if (H && !H.locked && H.clips[0] && C?.clips[0]) {
      const j = B.split(/[.!?。\n]+/).map((A) => A.trim()).filter((A) => A.length > 0), b = xa({
        scriptLines: j.length > 0 ? j : [B],
        audioDurationSec: F,
        fps: R,
        videoTrackId: M?.id ?? "trk_v1",
        videoClipId: M?.clips[0]?.id ?? "clip_hook",
        audioTrackId: C.id,
        audioClipId: C.clips[0].id
      });
      b.ok && (E = ya(E, {
        trackId: H.id,
        clipId: H.clips[0].id,
        alignment: b
      }));
    }
    const G = this.allocateNextRevision(), z = {
      ...E,
      revision: G
    };
    this.history.execute({
      label: `One-Click rough-cut (${l.tier}, ${n} LUFS)`,
      apply: () => z
    }), this.publishedRevision = G, this.lastCompiledReferencePack = l.pack;
    const $ = {
      detectedBeats: y.markers.length,
      estimatedBpm: Math.round(y.estimatedBpm || r),
      snappedCuts: N,
      elapsedMs: Number(y.elapsedMs.toFixed(2)),
      tier: l.tier
    };
    this.lastBeatSnapReport = $, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Z = De(z);
    return {
      ok: !0,
      tier: l.tier,
      referencePack: l.pack,
      beatReport: $,
      targetLufs: n,
      voiceProfileId: m.id,
      invariantsValid: Z.valid,
      message: `Rough-cut ready via ${l.tier} (${y.markers.length} beats, ${N} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(t = {}) {
    const a = this.getAuthoritativeProject(), i = a.settings.fps, n = t.bpm ?? a.referenceBreakdown?.estimatedBpm ?? 120, o = a.tracks.find((k) => k.kind === "audio"), r = !!o?.clips.some((k) => k.beatMarkers.length > 0);
    let c = a, d = o?.clips.reduce((k, g) => k + g.beatMarkers.length, 0) ?? 0, p = n, u = 0;
    if (!r || t.redetect) {
      const k = Math.max(4, a.referenceBreakdown?.durationSec ?? 15), g = Xe(k, n, 48e3), w = Ve({
        samples: g,
        sampleRateHz: 48e3,
        fps: i
      });
      d = w.markers.length, p = Math.round(w.estimatedBpm || n), u = Number(w.elapsedMs.toFixed(2)), c = {
        ...c,
        tracks: c.tracks.map((R) => {
          if (R.kind !== "audio" || R.clips.length === 0) return R;
          const F = R.clips[0];
          return {
            ...R,
            clips: [
              { ...F, beatMarkers: [...w.markers] },
              ...R.clips.slice(1)
            ]
          };
        })
      };
    }
    const l = c.tracks.find((k) => k.kind === "video");
    let m = 0;
    l && !l.locked && l.clips.length > 0 && (m = He(c, {
      trackId: l.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(i))
    }).cuts.length, c = ze(c, {
      trackId: l.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(i)),
      tier: "builtin_baseline"
    }));
    const v = this.allocateNextRevision(), x = {
      ...c,
      revision: v
    };
    this.history.execute({
      label: `Snap ${m} cuts to ${p} BPM beats`,
      apply: () => x
    }), this.publishedRevision = v;
    const S = {
      detectedBeats: d,
      estimatedBpm: p,
      snappedCuts: m,
      elapsedMs: u,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = S, this.lastTimelineError = null, this.emit(), S;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(t) {
    const a = this.getAuthoritativeProject(), i = nt(a);
    if (!i)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = re[0], o = a.assetReferences && a.assetReferences.length > 0 ? a.assetReferences : [...n.assets], r = a.consistencyLocks && a.consistencyLocks.length > 0 ? a.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
      assets: o,
      locks: r,
      target: { clipId: i.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), d = t?.trim() || (typeof i.metadata?.visualSummary == "string" ? i.metadata.visualSummary : i.name), p = c.pack.promptConstraintBlock ? `${d}
${c.pack.promptConstraintBlock}` : d, u = `take_locked_${i.id}_${this.publishedRevision + 1}`, l = {
      id: u,
      clipId: i.id,
      batchId: a.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${c.tier}) — ${i.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${u}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: p,
      seed: c.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${i.id}`,
      apply: (v) => ({
        ...v,
        revision: m,
        assetReferences: o,
        consistencyLocks: r,
        tracks: v.tracks.map((x) => ({
          ...x,
          clips: x.clips.map(
            (S) => S.id !== i.id ? S : {
              ...S,
              takes: [...S.takes, l]
            }
          )
        }))
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: i.id,
      takeId: u,
      tier: c.tier,
      referencePack: c.pack,
      promptInjected: p
    };
  }
  // ---------------------------------------------------------------------------
  // Connector Registry & Extension Hooks (OVS-11, OVS-4, OVS-10)
  // ---------------------------------------------------------------------------
  registerConnector(t) {
    const a = this.connectorRegistry.register(t);
    return this.emit(), a;
  }
  registerAiProviderConnector(t) {
    const a = Ha(
      this.connectorRegistry,
      t
    );
    return this.emit(), a;
  }
  registerDccBridgeConnector(t) {
    const a = za(
      this.connectorRegistry,
      t
    );
    return this.emit(), a;
  }
  async checkConnectorHealth(t) {
    const a = await this.connectorRegistry.healthCheckAll(t), i = a.reports[qe];
    if (i) {
      const n = i.diagnostics.hostStatus, o = i.diagnostics.platform, r = i.diagnostics.version, c = i.diagnostics.aerenderPath, d = i.diagnostics.remoteNodeHealthy, p = n === "ready" || n === "not_installed" || n === "binary_not_executable" || n === "unsupported_platform" ? n : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: p,
        platform: typeof o == "string" ? o : this.aeHostDiagnostics.platform,
        version: typeof r == "string" ? r : null,
        aerenderPath: typeof c == "string" ? c : null,
        remoteNodeHealthy: !!d,
        activeTier: p === "ready" ? "local_aerender" : "native_motion_webgpu"
      };
    }
    return this.emit(), a;
  }
  getConnectorDiagnostics() {
    return this.connectorRegistry.getDiagnosticsSnapshot();
  }
  // ---------------------------------------------------------------------------
  // AI Multi-Model Generation (OVS-4)
  // ---------------------------------------------------------------------------
  async submitAiGenerationBatch(t, a, i = {}) {
    const n = this.getAuthoritativeProject(), o = i.targetClipId !== void 0 ? i.targetClipId : n.selectedClipId ?? null, r = i.targetTrackId ?? n.tracks.find((m) => m.clips.some((v) => v.id === o))?.id ?? n.tracks.find((m) => m.kind === "video")?.id, d = await new ka({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: n.id,
      request: t,
      providers: a,
      ...r ? { targetTrackId: r } : {},
      ...o ? { targetClipId: o } : {},
      mockMode: i.mockMode,
      allowMockFallback: i.allowMockFallback ?? !0,
      timeoutMs: i.timeoutMs
    }), p = [], u = {
      ...this.aiVariantTelemetry
    };
    for (const m of d.results) {
      const v = `take_${m.variant.id}`;
      if (u[m.variant.id] = {
        isMock: m.isMock,
        takeId: v,
        ...m.resolution ? {
          resolution: `${m.resolution.width}x${m.resolution.height}`
        } : {},
        durationSeconds: d.batch.durationSeconds,
        fallbackUsed: m.fallbackUsed
      }, m.variant.status === "succeeded" && o) {
        const x = Na(m, d.batch, {
          takeId: v
        });
        p.push(
          Ca({
            take: x,
            targetClipId: o,
            status: "candidate"
          })
        );
      }
    }
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${d.batch.id} (${a.join(", ")})`,
      apply: (m) => ({
        ...m,
        revision: l,
        generationBatches: [d.batch, ...m.generationBatches],
        tracks: o && p.length > 0 ? m.tracks.map((v) => ({
          ...v,
          clips: v.clips.map(
            (x) => x.id !== o ? x : {
              ...x,
              takes: [...x.takes, ...p]
            }
          )
        })) : m.tracks
      })
    }), this.publishedRevision = l, this.aiVariantTelemetry = u, this.lastTimelineError = null, this.emit(), d;
  }
  // ---------------------------------------------------------------------------
  // After Effects 4-Tier Bridge & Native Motion (OVS-10)
  // ---------------------------------------------------------------------------
  selectAeTemplate(t) {
    this.aeSelectedTemplateId !== t && (this.aeSelectedTemplateId = t, this.aeParamValues = {}, this.aePluginGuard = null, this.emit());
  }
  setAeParamValue(t, a) {
    this.aeParamValues = {
      ...this.aeParamValues,
      [t]: a
    }, this.emit();
  }
  resolveAeRoute(t, a = {}) {
    return Pa({
      template: t,
      hostDiscovery: Ja(this.aeHostDiagnostics),
      preferredMode: a.preferredMode,
      allowAiVfxFallback: a.allowAiVfxFallback,
      hasNativeFallbackMapping: a.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(t, a, i = {}) {
    const n = this.getAuthoritativeProject(), o = typeof a == "string" ? Qa(a, n) : a;
    if (!o)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(a)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        qe,
        {
          operation: "render",
          template: o,
          params: i.params ?? this.aeParamValues,
          preferredMode: i.preferredMode,
          allowAiVfxFallback: i.allowAiVfxFallback,
          hasNativeFallbackMapping: i.hasNativeFallbackMapping,
          fallbackNativeTemplateId: i.fallbackNativeTemplateId,
          width: n.settings.width,
          height: n.settings.height
        },
        {
          requiredCapabilities: ["dcc:ae-bridge", "dcc:motion-graphics"],
          onProgress: (u) => {
            this.aeRenderProgress = u.progress;
          }
        }
      )).output;
      if (this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: c.hostDiscovery.status,
        platform: c.hostDiscovery.platform,
        version: c.hostDiscovery.version,
        aerenderPath: c.hostDiscovery.aerenderPath,
        installedPlugins: [...c.hostDiscovery.installedPlugins],
        activeTier: c.route.selectedMode ?? (c.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !c.executed || !c.provenance) {
        const u = c.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || c.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? c.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: u,
          message: c.route.reason,
          missingPlugins: [...c.route.missingPlugins],
          remediationOptions: c.route.remediationOptions.map((l) => ({
            tier: l.tier,
            action: l.action,
            label: l.label,
            description: l.description
          }))
        }, this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
          ok: !1,
          output: c,
          error: c.route.reason
        };
      }
      const d = this.getAuthoritativeProject(), p = this.commitAeRoundTrip({
        clipId: t,
        expectedProjectRevision: d.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: c.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = p.ok && p.applied ? 1 : 0, !p.ok || !p.applied ? (this.emit(), {
        ok: !1,
        output: c,
        roundTrip: p,
        error: p.ok ? "Round-trip proposal not applied" : p.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: c.provenance.compId,
        executionMode: c.provenance.executionMode,
        fidelity: c.provenance.fidelity,
        isMock: c.provenance.isMock,
        outputUri: c.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: c,
        roundTrip: p
      });
    } catch (r) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: r instanceof Error ? r.message : String(r)
      };
    }
  }
  commitAeRoundTrip(t) {
    const a = this.getAuthoritativeProject(), i = Sa({
      ...t,
      project: a
    });
    if (!i.ok || !i.applied)
      return i;
    const n = this.allocateNextRevision(), o = {
      ...i.project,
      revision: n,
      tracks: i.project.tracks.map(
        (r) => r.id !== i.trackId ? r : {
          ...r,
          clips: r.clips.map(
            (c) => c.id !== i.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: Xa
              }
            }
          )
        }
      )
    };
    return this.history.execute({
      label: `AE round-trip ${i.provenance.compId} onto ${i.clipId}`,
      apply: () => o
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...i,
      project: o
    };
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(t, a) {
    const i = this.getAuthoritativeProject();
    let n;
    try {
      n = a(i);
    } catch (c) {
      if (c instanceof ja)
        return this.lastTimelineError = c.message, this.emit(), !1;
      throw c;
    }
    if (n.revision === i.revision)
      return !1;
    const o = this.allocateNextRevision(), r = {
      ...n,
      revision: o
    };
    return this.history.execute({
      label: t,
      apply: () => r
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), !0;
  }
  selectClip(t) {
    if (this.history.current.selectedClipId === t) return;
    const a = this.allocateNextRevision();
    this.history.execute({
      label: t ? `Select clip ${t}` : "Clear clip selection",
      apply: (i) => ({
        ...i,
        revision: a,
        selectedClipId: t
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(t) {
    const a = W(Math.max(0, t.value), t.rate), i = this.history.current;
    if (i.playhead.value === a.value && i.playhead.rate === a.rate)
      return;
    const n = this.allocateNextRevision();
    this.history.execute({
      label: `Scrub playhead to frame ${a.value}`,
      apply: (o) => ({
        ...o,
        revision: n,
        playhead: a
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(t) {
    return this.runTimelineMutation(
      `Toggle mute on ${t}`,
      (a) => ye(a, t, "muted")
    );
  }
  toggleTrackSolo(t) {
    return this.runTimelineMutation(
      `Toggle solo on ${t}`,
      (a) => ye(a, t, "solo")
    );
  }
  toggleTrackLock(t) {
    return this.runTimelineMutation(
      `Toggle lock on ${t}`,
      (a) => ye(a, t, "locked")
    );
  }
  promoteTake(t, a) {
    return this.runTimelineMutation(
      `Promote take ${a} on ${t}`,
      (i) => _a(i, t, a)
    );
  }
  splitClipAtPlayhead(t) {
    return this.runTimelineMutation(
      `Split clip ${t} at frame ${this.history.current.playhead.value}`,
      (a) => Ia(a, t, a.playhead)
    );
  }
  moveClip(t, a, i, n) {
    return this.runTimelineMutation(
      `Move clip ${t} to ${a}@${i.value}`,
      (o) => wa(o, t, a, i, n)
    );
  }
  trimClip(t, a, i) {
    return this.runTimelineMutation(
      `Trim ${a} of ${t} by ${i.value}`,
      (n) => Ra(n, t, a, i)
    );
  }
  rippleDeleteClip(t) {
    return this.runTimelineMutation(
      `Ripple delete clip ${t}`,
      (a) => Ta(a, t)
    );
  }
  closeTrackGaps(t) {
    return this.runTimelineMutation(
      `Close gaps on track ${t}`,
      (a) => Ba(a, t)
    );
  }
  upsertSubtitleCue(t, a, i) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${i.id} on ${a}`,
      (n) => Ma(n, t, a, i)
    );
  }
  deleteSubtitleCue(t, a, i) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${i} on ${a}`,
      (n) => Aa(n, t, a, i)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(t, a, i) {
    const n = Lt.parse(i), r = this.history.current.nodeGraphs.find((p) => p.id === t), c = r?.nodes.find(
      (p) => p.id === a && p.kind === "color_grade"
    );
    if (!r || !c || c.kind !== "color_grade")
      return !1;
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${a}`,
      apply: (p) => ({
        ...p,
        revision: d,
        nodeGraphs: p.nodeGraphs.map(
          (u) => u.id !== t ? u : {
            ...u,
            nodes: u.nodes.map(
              (l) => l.id === a && l.kind === "color_grade" ? { ...l, params: n } : l
            )
          }
        )
      })
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(t, a, i, n) {
    const o = Math.min(
      1,
      Math.max(0, Number.isFinite(n) ? n : 1)
    ), r = this.history.current, c = r.nodeGraphs.find((l) => l.id === t), d = c?.nodes.find((l) => l.id === a && l.kind === "lut_3d");
    if (!c || !d || d.kind !== "lut_3d")
      return !1;
    const p = i !== null && !r.luts.some((l) => l.id === i) ? ue.find((l) => l.id === i) : void 0;
    if (i !== null && !r.luts.some((l) => l.id === i) && !p)
      return !1;
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${a}`,
      apply: (l) => ({
        ...l,
        revision: u,
        luts: p && !l.luts.some((m) => m.id === p.id) ? [...l.luts, p] : l.luts,
        nodeGraphs: l.nodeGraphs.map(
          (m) => m.id !== t ? m : {
            ...m,
            nodes: m.nodes.map(
              (v) => v.id === a && v.kind === "lut_3d" ? {
                ...v,
                params: { lutId: i, intensity: o }
              } : v
            )
          }
        )
      })
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(t, a, i) {
    const o = this.history.current.nodeGraphs.find((p) => p.id === t), r = o?.nodes.find((p) => p.id === a);
    if (!o || !r)
      return !1;
    const c = i ?? !r.enabled;
    if (c === r.enabled)
      return !1;
    const d = this.allocateNextRevision();
    return this.history.execute({
      label: `${c ? "Enable" : "Bypass"} pass ${a}`,
      apply: (p) => ({
        ...p,
        revision: d,
        nodeGraphs: p.nodeGraphs.map(
          (u) => u.id !== t ? u : {
            ...u,
            nodes: u.nodes.map(
              (l) => l.id === a ? { ...l, enabled: c } : l
            )
          }
        )
      })
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(t, a = {}) {
    return he(this.getAuthoritativeProject(), t, {
      ...a,
      provider: this.exportProvider
    });
  }
  planExport(t, a = {}) {
    const i = this.getAuthoritativeProject(), n = this.allocateNextRevision(), o = `exp_${t}_${i.exportManifests.length + 1}`, r = Ne(
      { ...i, revision: n },
      t,
      {
        ...a,
        id: o,
        provider: this.exportProvider
      }
    ), c = he(
      {
        ...i,
        revision: n,
        exportManifests: [...i.exportManifests, r]
      },
      t,
      {
        ...a,
        provider: this.exportProvider
      }
    );
    return this.history.execute({
      label: `Queue ${t.toUpperCase()} export plan`,
      apply: (d) => ({
        ...d,
        revision: n,
        exportManifests: [...d.exportManifests, r]
      })
    }), this.publishedRevision = n, this.lastExportPreview = c, this.exportStatusMessage = `Validated ${t.toUpperCase()} export (${o} · ${c.fileName}).`, this.lastTimelineError = null, this.emit(), r;
  }
  planExportStub(t) {
    return this.planExport(t);
  }
  // ---------------------------------------------------------------------------
  // Phase 2.1 All-in-One Multi-Bot Collaboration, Proposals & Live Sync (OVS-20)
  // ---------------------------------------------------------------------------
  renameProject(t) {
    const a = t.trim();
    if (!a || a === this.history.current.name)
      return !1;
    const i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${a}」`,
      apply: (o) => ({
        ...o,
        name: a,
        revision: i,
        updatedAt: n
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(t) {
    const a = this.getAuthoritativeProject(), i = Vt(a, t);
    if (!i.ok)
      return this.lastTimelineError = i.message, this.emit(), i;
    const o = i.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), c = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", d = q[c], p = {
      id: `act_${o.patchId}_${Date.now()}`,
      botId: o.authorBotId,
      role: c,
      targetAnchor: o.targetAnchor ?? d.defaultAnchor,
      summaryZh: o.summaryZh ?? `${d.displayNameZh} 提交了新调整提案`,
      timestampIso: r,
      proposalId: o.patchId
    }, u = {
      botId: o.authorBotId,
      role: c,
      displayNameZh: d.displayNameZh,
      colorHex: d.colorHex,
      status: "waiting_approval",
      targetAnchor: o.targetAnchor ?? d.defaultAnchor,
      actionBubbleZh: o.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: r,
      ttlMs: 8e3
    }, l = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${p.summaryZh}`,
      apply: (m) => {
        const v = (m.pendingBotPatches ?? []).filter(
          (k) => k.patchId !== o.patchId
        ), x = (m.botPresence ?? []).filter(
          (k) => k.botId !== u.botId
        ), S = (m.botActions ?? []).slice(-49);
        return {
          ...m,
          revision: l,
          updatedAt: r,
          pendingBotPatches: [...v, o],
          botPresence: [...x, u],
          botActions: [...S, p],
          ...m.orcaConnection ? {
            orcaConnection: {
              ...m.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: r
            }
          } : {}
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), i;
  }
  acceptBotPatch(t) {
    const a = this.getAuthoritativeProject(), i = (a.pendingBotPatches ?? []).find(
      (v) => v.patchId === t
    );
    if (!i)
      return { ok: !1, error: `未找到提案 ${t}` };
    const n = (/* @__PURE__ */ new Date()).toISOString(), o = {
      ...i,
      mode: "human_confirmed_apply",
      expectedRevision: a.revision
    };
    let r;
    try {
      r = Ye(a, o, {
        timestamp: n
      });
    } catch (v) {
      const x = v instanceof Error ? v.message : String(v);
      return this.lastTimelineError = x, this.emit(), { ok: !1, error: x };
    }
    const c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", d = q[c], p = {
      id: `act_accept_${t}_${Date.now()}`,
      botId: i.authorBotId,
      role: c,
      targetAnchor: i.targetAnchor ?? d.defaultAnchor,
      summaryZh: `已采纳：${i.summaryZh ?? d.displayNameZh}`,
      timestampIso: n,
      proposalId: t
    }, u = this.allocateNextRevision(), l = r.pendingBotPatches ?? [], m = {
      ...r,
      revision: u,
      updatedAt: n,
      botPresence: (r.botPresence ?? []).map(
        (v) => v.botId === i.authorBotId ? {
          ...v,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: n
        } : v
      ),
      botActions: [...(r.botActions ?? []).slice(-49), p],
      ...r.orcaConnection ? {
        orcaConnection: {
          ...r.orcaConnection,
          liveSyncPhase: l.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: n
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${i.summaryZh ?? t}`,
      apply: () => m
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), { ok: !0 };
  }
  rejectBotPatch(t) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((o) => o.patchId === t))
      return !1;
    const i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${t}`,
      apply: (o) => ({
        ...o,
        revision: i,
        updatedAt: n,
        pendingBotPatches: (o.pendingBotPatches ?? []).filter(
          (r) => r.patchId !== t
        )
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(t) {
    const a = this.getAuthoritativeProject(), i = (a.pendingBotPatches ?? []).find(
      (d) => d.patchId === t
    );
    if (!i) return null;
    const n = (/* @__PURE__ */ new Date()).toISOString(), o = `${i.patchId}_r${Date.now().toString(36).slice(-3)}`, r = {
      ...i,
      patchId: o,
      expectedRevision: a.revision,
      mode: "propose_only",
      ...i.gradeParams ? {
        gradeParams: {
          ...i.gradeParams,
          temperature: Math.max(
            -1,
            Math.min(1, (i.gradeParams.temperature ?? 0.25) + 0.1)
          ),
          contrast: Math.max(
            0.5,
            Math.min(1.5, (i.gradeParams.contrast ?? 1.08) + 0.04)
          )
        }
      } : {},
      summaryZh: `${i.summaryZh ?? "优化提案"}（重算精修版）`
    }, c = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${t}`,
      apply: (d) => ({
        ...d,
        revision: c,
        updatedAt: n,
        pendingBotPatches: [
          ...(d.pendingBotPatches ?? []).filter((p) => p.patchId !== t),
          r
        ]
      })
    }), this.publishedRevision = c, this.emit(), r;
  }
  setBotPresence(t, a) {
    const i = t.map(
      (c) => Ht.parse(c)
    ), n = a ? zt.parse(a) : void 0, o = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: n ? `Bot 动态：${n.summaryZh}` : "更新多 Bot 在线指针",
      apply: (c) => ({
        ...c,
        revision: o,
        updatedAt: r,
        botPresence: i,
        ...n ? {
          botActions: [
            ...(c.botActions ?? []).slice(-49),
            n
          ]
        } : {}
      })
    }), this.publishedRevision = o, this.emit();
  }
  setOrcaConnection(t) {
    const i = this.getAuthoritativeProject().orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, n = Gt.parse({
      ...i,
      ...t,
      lastSyncAtIso: t.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), o = this.allocateNextRevision();
    this.history.execute({
      label: `更新 Orca 协同状态 (${n.liveSyncPhase})`,
      apply: (r) => ({
        ...r,
        revision: o,
        orcaConnection: n
      })
    }), this.publishedRevision = o, this.emit();
  }
  setGitHubBinding(t) {
    const a = Ut.parse(t), i = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${a.status})`,
      apply: (n) => ({
        ...n,
        revision: i,
        githubBinding: a
      })
    }), this.publishedRevision = i, this.emit();
  }
  /**
   * Executes the real 0-MCP local 4-Bot 15s brand promo pipeline (`<= 10s`).
   * Emits live `botPresence` and `botActions` across all 4 canonical Bot roles,
   * populates playable timeline clips + WebGPU grade + audio beat markers, and
   * queues ready-to-compare Bot proposals in the Proposal Inbox.
   */
  async runFourBotDemoPipeline(t) {
    const a = Date.now(), i = t?.templateId ?? "brand-15s-flagship", n = t?.promptZh ?? (i === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : i === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: n,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: i === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: i === "tech-unboxing-15s" ? 128 : 120
    });
    const o = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), c = o.tracks.find((x) => x.kind === "video")?.clips ?? [], d = c[1]?.id ?? c[0]?.id ?? "clip_hero", p = c[0]?.id ?? "clip_hook", u = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: q["director-bot"].displayNameZh,
        colorHex: q["director-bot"].colorHex,
        status: "working",
        targetAnchor: `clip:${p}`,
        relativeOffset: { x: 0.35, y: 0.45 },
        actionBubbleZh: "已编排 15 秒三段品牌分镜与镜头节奏",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      },
      {
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        displayNameZh: q["visual-grade-bot"].displayNameZh,
        colorHex: q["visual-grade-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "zone:preview",
        relativeOffset: { x: 0.62, y: 0.42 },
        actionBubbleZh: "生成电影级暖调高对比调色提案，可点分屏对比",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      },
      {
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        displayNameZh: q["audio-beat-bot"].displayNameZh,
        colorHex: q["audio-beat-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:A1",
        relativeOffset: { x: 0.36, y: 0.45 },
        actionBubbleZh: "已对齐 120 拍重音并优化人声背景压低",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      },
      {
        botId: "edit-export-bot",
        role: "edit-export-bot",
        displayNameZh: q["edit-export-bot"].displayNameZh,
        colorHex: q["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      }
    ], l = [
      {
        id: `act_demo_dir_${Date.now()}`,
        botId: "director-bot",
        role: "director-bot",
        targetAnchor: `clip:${p}`,
        summaryZh: "完成 15s 品牌大片三段分镜编排与主镜头锁定",
        timestampIso: r
      },
      {
        id: `act_demo_vis_${Date.now() + 1}`,
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        targetAnchor: "zone:preview",
        summaryZh: "提交温暖电影质感调色提案（支持分屏对比）",
        timestampIso: r,
        proposalId: "patch_demo_visual_grade"
      },
      {
        id: `act_demo_aud_${Date.now() + 2}`,
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        targetAnchor: "track:A1",
        summaryZh: "提交副歌重拍卡点与旁白清晰度优化提案",
        timestampIso: r,
        proposalId: "patch_demo_audio_beat"
      },
      {
        id: `act_demo_edt_${Date.now() + 3}`,
        botId: "edit-export-bot",
        role: "edit-export-bot",
        targetAnchor: "track:S1",
        summaryZh: "提交品牌中文主字幕与片尾动态标版提案",
        timestampIso: r,
        proposalId: "patch_demo_subtitle_title"
      }
    ], m = this.allocateNextRevision(), v = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: m,
        gradeParams: {
          exposure: 0.25,
          contrast: 1.18,
          saturation: 1.16,
          temperature: 0.32,
          tint: -0.05,
          lift: -0.04,
          gamma: 1.06,
          gain: 1.12,
          lutId: "lut_preset_teal_orange",
          lutStrength: 0.88
        },
        summaryZh: "电影级暖调高对比方案（提亮高光、增强肤色与质感）",
        targetAnchor: "zone:preview"
      },
      {
        patchId: "patch_demo_audio_beat",
        authorBotId: "audio-beat-bot",
        mode: "propose_only",
        expectedRevision: m,
        audioMixParams: {
          targetLufs: -14,
          duckingEnabled: !0,
          duckingAttenuationDb: -9,
          voiceSpeakingRate: 1.05
        },
        timelineEdits: [
          {
            action: "snap_to_beats",
            trackId: "V1",
            payload: { toleranceSec: 1.5 }
          }
        ],
        summaryZh: "副歌重拍精准卡点 + 背景乐人声自动避让",
        targetAnchor: "track:A1"
      },
      {
        patchId: "patch_demo_subtitle_title",
        authorBotId: "edit-export-bot",
        mode: "propose_only",
        expectedRevision: m,
        timelineEdits: [
          {
            action: "upsert_subtitle",
            trackId: "S1",
            payload: {
              cueId: "cue_02",
              text: "四角色多 Bot 实时协同 · 一键成片",
              startSec: 4,
              durationSec: 6
            }
          },
          {
            action: "apply_ae_template",
            trackId: "V1",
            clipId: d,
            payload: {
              templateId: "ovs_tpl_kinetic_title",
              headline: "极光旗舰 · 15秒品牌大片"
            }
          }
        ],
        summaryZh: "更新品牌主字幕并套用片尾动态标版",
        targetAnchor: "track:S1"
      }
    ];
    return this.history.execute({
      label: "4 Bot 协同生成 15s 品牌大片",
      apply: (x) => ({
        ...x,
        name: i === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : i === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: m,
        updatedAt: r,
        botPresence: u,
        botActions: [...(x.botActions ?? []).slice(-46), ...l],
        pendingBotPatches: v
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - a,
      patchIds: v.map((x) => x.patchId),
      activeBotRoles: [
        "director-bot",
        "visual-grade-bot",
        "audio-beat-bot",
        "edit-export-bot"
      ],
      messageZh: "4 位 Bot 已完成 15s 品牌大片编排并提交 3 条待采纳提案，可点击「分屏对比」或「采纳」。"
    };
  }
  /**
   * Routes natural-language creator instructions into real `ovs_apply_bot_patch`
   * proposals or `ovs_github_sync_action` requests.
   */
  dispatchNaturalLanguageInstruction(t) {
    const a = t.trim();
    if (!a)
      return {
        ok: !1,
        kind: "bot_patch",
        summaryZh: "请输入想要 Bot 调整的指令",
        error: "EMPTY_INSTRUCTION"
      };
    const i = a.toLowerCase();
    if (i.includes("github") || a.includes("提交") || a.includes("备份") || a.includes("分支") || i.includes("pr") || a.includes("评审") || i.includes("commit") || i.includes("push")) {
      const d = a.includes("分支") || i.includes("branch") ? "create_variant_branch" : i.includes("pr") || a.includes("评审") ? "open_review_pr" : a.includes("初始化") || a.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: d,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${d}）`
      };
    }
    const n = this.getAuthoritativeProject(), o = `patch_nl_${Date.now().toString(36)}`;
    let r;
    if (a.includes("暖") || a.includes("冷") || a.includes("亮") || a.includes("暗") || a.includes("调色") || a.includes("电影") || a.includes("对比") || a.includes("饱和") || i.includes("warm") || i.includes("cool") || i.includes("color") || i.includes("grade")) {
      const d = a.includes("冷") || i.includes("cool"), p = a.includes("亮") || i.includes("bright");
      r = {
        patchId: o,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
        gradeParams: {
          temperature: d ? -0.3 : 0.36,
          exposure: p ? 0.35 : 0.16,
          contrast: 1.15,
          saturation: 1.14,
          lutStrength: 0.85
        },
        summaryZh: `调色方案：${a}`,
        targetAnchor: "zone:preview"
      };
    } else if (a.includes("节拍") || a.includes("卡点") || a.includes("重拍") || a.includes("副歌") || a.includes("配音") || a.includes("人声") || a.includes("音频") || a.includes("背景") || i.includes("beat") || i.includes("audio") || i.includes("voice"))
      r = {
        patchId: o,
        authorBotId: "audio-beat-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
        audioMixParams: {
          targetLufs: -14,
          duckingEnabled: !0,
          duckingAttenuationDb: -10,
          voiceSpeakingRate: 1.08
        },
        timelineEdits: [
          {
            action: "snap_to_beats",
            trackId: "V1",
            payload: { toleranceSec: 1.5 }
          }
        ],
        summaryZh: `节拍与混音方案：${a}`,
        targetAnchor: "track:A1"
      };
    else if (a.includes("字幕") || a.includes("标题") || a.includes("片头") || a.includes("片尾") || a.includes("模板") || i.includes("subtitle") || i.includes("caption") || i.includes("title"))
      r = {
        patchId: o,
        authorBotId: "edit-export-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
        timelineEdits: [
          {
            action: "upsert_subtitle",
            trackId: "S1",
            payload: {
              cueId: "cue_01",
              text: a.length > 28 ? `${a.slice(0, 28)}…` : a,
              startSec: 0,
              durationSec: 4
            }
          }
        ],
        summaryZh: `字幕与标版方案：${a}`,
        targetAnchor: "track:S1"
      };
    else {
      const d = n.tracks.find((p) => p.kind === "video")?.clips[0] ?? null;
      r = {
        patchId: o,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
        timelineEdits: d ? [
          {
            action: "trim_clip",
            trackId: "V1",
            clipId: d.id,
            payload: { durationSec: 3.5 }
          }
        ] : [],
        summaryZh: `镜头节奏方案：${a}`,
        targetAnchor: d ? `clip:${d.id}` : "track:V1"
      };
    }
    const c = this.proposeBotPatch({
      schemaVersion: Zt,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: n.id,
      expectedRevision: n.revision,
      patch: r
    });
    return c.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: r,
      summaryZh: `已提交提案：${r.summaryZh ?? r.patchId}`
    } : {
      ok: !1,
      kind: "bot_patch",
      summaryZh: c.message,
      error: c.code
    };
  }
  /**
   * Merges an external `.ovs.json` update (e.g. from Orca Bots Live Sync) while
   * preserving non-conflicting concurrent local edits to distinct entity IDs.
   */
  mergeExternalProjectDocument(t) {
    const a = xe.parse(t), i = this.getAuthoritativeProject(), n = /* @__PURE__ */ new Map();
    for (const u of i.pendingBotPatches ?? [])
      n.set(u.patchId, u);
    for (const u of a.pendingBotPatches ?? [])
      n.set(u.patchId, u);
    const o = /* @__PURE__ */ new Map();
    for (const u of i.botPresence ?? [])
      o.set(u.botId, u);
    for (const u of a.botPresence ?? [])
      o.set(u.botId, u);
    const r = /* @__PURE__ */ new Map();
    for (const u of i.botActions ?? [])
      r.set(u.id, u);
    for (const u of a.botActions ?? [])
      r.set(u.id, u);
    const c = a.tracks.map((u) => {
      const l = i.tracks.find((x) => x.id === u.id);
      if (!l) return u;
      const m = new Set(u.clips.map((x) => x.id)), v = l.clips.filter((x) => !m.has(x.id));
      return v.length === 0 ? u : {
        ...u,
        clips: [...u.clips, ...v]
      };
    }), d = Math.max(a.revision, this.publishedRevision) + 1, p = xe.parse({
      ...a,
      revision: d,
      tracks: c,
      botPresence: Array.from(o.values()),
      botActions: Array.from(r.values()).slice(-50),
      pendingBotPatches: Array.from(n.values()),
      ...a.orcaConnection ?? i.orcaConnection ? {
        orcaConnection: {
          ...i.orcaConnection ?? {},
          ...a.orcaConnection ?? {},
          lastSyncAtIso: (/* @__PURE__ */ new Date()).toISOString()
        }
      } : {},
      ...a.githubBinding ?? i.githubBinding ? {
        githubBinding: a.githubBinding ?? i.githubBinding
      } : {}
    });
    this.history.execute({
      label: `Live Sync 合并外部修订 #${d}`,
      apply: () => p
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Wa(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(t) {
    return qa(t, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const t = this.allocateNextRevision();
    return this.history.undo() ? (this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const t = this.allocateNextRevision();
    return this.history.redo() ? (this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0) : !1;
  }
}
function si(s, t) {
  const a = t?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || s?.status === "ready" ? "dot-ok" : s?.status === "plugin_missing" || s?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function ni(s, t, a, i, n) {
  if (n > 0)
    return s === "zh-CN" ? `Orca Bots · ${n} 条待采纳` : `Orca Bots · ${n} pending`;
  const o = a?.liveSyncPhase;
  return o === "bots_active" || i > 0 ? s === "zh-CN" ? `Orca Bots · ${Math.max(i, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(i, a?.connectedBotNames.length ?? 0)} live` : o === "watching" ? s === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : o === "sync_error" ? s === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : t?.status === "ready" ? s === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : t?.status === "installed_not_running" ? s === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : t?.status === "plugin_missing" ? s === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function oi(s, t) {
  const a = t?.status ?? "not_connected", i = t?.branch ? ` · ${t.branch}` : "", n = t?.pendingChangeSummary?.length ?? 0;
  switch (a) {
    case "bound_clean":
      return {
        label: `GitHub${i || (s === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: n > 0 ? `GitHub${i} · ${n}` : `GitHub${i || (s === "zh-CN" ? " · 有改动" : " · Dirty")}`,
        dotClass: "dot-warn"
      };
    case "auth_required":
      return {
        label: s === "zh-CN" ? "GitHub · 需登录" : "GitHub · Sign In",
        dotClass: "dot-warn"
      };
    case "syncing":
      return {
        label: s === "zh-CN" ? "GitHub · 同步中" : "GitHub · Syncing",
        dotClass: "dot-active"
      };
    case "error":
      return {
        label: s === "zh-CN" ? "GitHub · 异常" : "GitHub · Error",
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
function ri({
  projectName: s,
  locale: t,
  orcaConnection: a,
  orcaHostProbe: i,
  activeBotCount: n,
  pendingProposalCount: o,
  githubBinding: r,
  orcaPopoverOpen: c,
  githubPopoverOpen: d,
  systemPopoverOpen: p,
  onRenameProject: u,
  onToggleOrcaPopover: l,
  onToggleGitHubPopover: m,
  onOpenExportModal: v,
  onToggleLocale: x,
  onToggleSystemPopover: S
}) {
  const [k, g] = f.useState(!1), [w, R] = f.useState(s), F = () => {
    g(!1);
    const B = w.trim();
    B && B !== s ? u(B) : R(s);
  }, T = si(i, a), y = ni(
    t,
    i,
    a,
    n,
    o
  ), I = oi(t, r);
  return /* @__PURE__ */ e.jsxs("header", { className: "aio-topbar", "data-testid": "workspace-topbar", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
      /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
      k ? /* @__PURE__ */ e.jsx(
        "input",
        {
          type: "text",
          className: "aio-title-input",
          "data-testid": "topbar-project-title-input",
          value: w,
          "aria-label": t === "zh-CN" ? "编辑项目名称" : "Edit project title",
          onChange: (B) => R(B.target.value),
          onBlur: F,
          onKeyDown: (B) => {
            B.key === "Enter" && F(), B.key === "Escape" && (R(s), g(!1));
          },
          autoFocus: !0
        }
      ) : /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "aio-title-btn",
          "data-testid": "topbar-project-title",
          title: t === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
          onClick: () => {
            R(s), g(!0);
          },
          children: /* @__PURE__ */ e.jsx("span", { className: "aio-title-text", children: s })
        }
      )
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-controls", children: [
      /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          className: `aio-pill-btn ${c ? "aio-pill-btn-open" : ""}`,
          "data-topbar-control": "orca-bots",
          "data-testid": "topbar-orca-pill",
          "aria-expanded": c,
          "aria-haspopup": "dialog",
          onClick: l,
          children: [
            /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${T}`, "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: y })
          ]
        }
      ),
      /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          className: `aio-pill-btn ${d ? "aio-pill-btn-open" : ""}`,
          "data-topbar-control": "github",
          "data-testid": "topbar-github-pill",
          "aria-expanded": d,
          "aria-haspopup": "dialog",
          onClick: m,
          children: [
            /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${I.dotClass}`, "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: I.label })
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
          onClick: v,
          children: t === "zh-CN" ? "导出" : "Export"
        }
      ),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "aio-pill-btn aio-locale-btn",
          "data-topbar-control": "locale",
          "data-testid": "topbar-locale-toggle",
          "aria-label": t === "zh-CN" ? "切换语言" : "Switch language",
          onClick: x,
          children: t === "zh-CN" ? "中文 / EN" : "EN / 中文"
        }
      ),
      /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          className: `aio-icon-btn ${p ? "aio-pill-btn-open" : ""}`,
          "data-topbar-control": "system-status",
          "data-testid": "topbar-system-status-btn",
          "aria-label": t === "zh-CN" ? "工程与状态" : "Project & Status",
          "aria-expanded": p,
          "aria-haspopup": "dialog",
          title: t === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
          onClick: S,
          children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "⚙" })
          ]
        }
      )
    ] })
  ] });
}
const ci = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function li(s, t, a) {
  const i = a?.x ?? 0.5, n = a?.y ?? 0.5;
  if (s.startsWith("clip:"))
    return {
      x: Math.round(360 + t * 110 + i * 80),
      y: Math.round(555 + n * 24)
    };
  const o = ci[s] ?? { x: 480 + t * 90, y: 260 };
  return {
    x: Math.round(o.x + (i - 0.5) * 90),
    y: Math.round(o.y + (n - 0.5) * 40)
  };
}
function di(s, t, a) {
  if (s && typeof s.querySelector == "function") {
    const i = t.targetAnchor.replace(/"/g, '\\"'), n = s.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (n) {
      const o = s.getBoundingClientRect(), r = n.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const c = t.relativeOffset?.x ?? 0.5, d = t.relativeOffset?.y ?? 0.5, p = r.left - o.left + r.width * c, u = r.top - o.top + r.height * d, l = Math.max(24, o.width - 320), m = Math.max(24, o.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(l, p))),
          y: Math.round(Math.max(12, Math.min(m, u)))
        };
      }
    }
  }
  return li(t.targetAnchor, a, t.relativeOffset);
}
function Se(s, t) {
  const a = Date.parse(s.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const i = Number.isFinite(s.ttlMs) && s.ttlMs > 0 ? s.ttlMs : 8e3;
  return t - a <= i;
}
function ui({
  presence: s,
  containerRef: t,
  hidden: a = !1,
  nowMs: i
}) {
  const [n, o] = f.useState(
    () => i ?? Date.now()
  ), [r, c] = f.useState(0), d = i ?? n;
  f.useEffect(() => {
    if (i !== void 0 || s.length === 0) return;
    o(Date.now());
    const u = setInterval(() => {
      o(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [i, s]), f.useEffect(() => {
    if (typeof window > "u") return;
    const u = () => c((m) => m + 1);
    window.addEventListener("resize", u);
    const l = typeof requestAnimationFrame == "function" ? requestAnimationFrame(u) : null;
    return () => {
      window.removeEventListener("resize", u), l !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(l);
    };
  }, [s, a]);
  const p = f.useMemo(
    () => s.filter((u) => Se(u, d)).map((u, l) => ({
      bot: u,
      point: di(t?.current, u, l)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [s, d, t, r]
  );
  return a || p.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: p.map(({ bot: u, point: l }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${u.status}`,
          "data-testid": `bot-cursor-${u.botId}`,
          "data-bot-role": u.role,
          "data-target-anchor": u.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${l.x}px, ${l.y}px, 0)`,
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
                    fill: u.colorHex,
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
                  background: u.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: u.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: u.actionBubbleZh })
                ]
              }
            )
          ]
        },
        u.botId
      ))
    }
  );
}
function pi(s) {
  switch (s.kind) {
    case "video":
      return "track:V1";
    case "take-candidates":
      return "track:T1";
    case "audio":
      return "track:A1";
    case "subtitle":
      return "track:S1";
  }
}
function hi(s, t) {
  switch (s.kind) {
    case "video":
      return t === "zh-CN" ? "V1 主画面" : "V1 Video";
    case "take-candidates":
      return t === "zh-CN" ? "T1 候选镜头" : "T1 Takes";
    case "audio":
      return t === "zh-CN" ? "A1 音乐节拍" : "A1 Audio";
    case "subtitle":
      return t === "zh-CN" ? "S1 字幕轨" : "S1 Captions";
  }
}
function mi(s) {
  switch (s) {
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
function bi({
  locale: s,
  project: t,
  tracks: a,
  playhead: i,
  selectedClipId: n,
  botPresence: o,
  botActions: r,
  nowMs: c,
  onSelectClip: d,
  onScrubPlayhead: p,
  onSplitAtPlayhead: u,
  onCloseTrackGaps: l,
  onSnapCutsToBeats: m,
  onToggleTrackMute: v,
  onToggleTrackLock: x
}) {
  const [S, k] = f.useState(1), [g, w] = f.useState(
    () => c ?? Date.now()
  ), R = c ?? g;
  f.useEffect(() => {
    if (c !== void 0 || o.length === 0) return;
    w(Date.now());
    const C = setInterval(() => {
      w(Date.now());
    }, 1e3);
    return () => clearInterval(C);
  }, [c, o]);
  const F = o.filter(
    (C) => Se(C, R)
  ), T = t.settings.fps, y = rt(t, 15), I = Math.min(
    100,
    Math.max(0, i.value / Math.max(1, y) * 100)
  ), B = Ua(t), E = r.slice(-3).reverse(), M = E.length > 0 ? E.map((C) => ({
    id: C.id,
    name: q[C.role].displayNameZh,
    color: q[C.role].colorHex,
    text: C.summaryZh
  })) : F.map((C) => ({
    id: C.botId,
    name: C.displayNameZh,
    color: C.colorHex,
    text: C.actionBubbleZh
  })), N = (C) => F.find((G) => G.targetAnchor === C) ?? null, H = (C) => {
    const G = Za(C.id, 36), z = G.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${z} 16`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: G.map(($, Z) => {
          const j = Math.max(2, $ * 14);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: Z * 4 + 0.5,
              y: (16 - j) / 2,
              width: 2.5,
              height: j,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            Z
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-timeline-dock", "data-testid": "workspace-timeline", children: [
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: "aio-bot-ticker",
        "data-testid": "live-bot-action-ticker",
        "aria-live": "polite",
        children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: s === "zh-CN" ? "实时播报" : "Live Feed" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: M.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: s === "zh-CN" ? "多 Bot 就绪，发起协作指令后将在此实时播报每一步操作" : "Bots ready — live actions stream here" }) : M.map((C) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "aio-role-swatch",
                style: { background: C.color },
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ e.jsx("strong", { children: C.name }),
            /* @__PURE__ */ e.jsx("span", { children: C.text })
          ] }, C.id)) })
        ]
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-left", children: [
        /* @__PURE__ */ e.jsx("span", { className: "aio-timeline-heading", children: s === "zh-CN" ? "多轨时间轴" : "Timeline" }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "btn btn-secondary btn-compact",
            "data-testid": "timeline-split-btn",
            disabled: !n,
            onClick: () => {
              n && u(n);
            },
            children: s === "zh-CN" ? "切分镜头" : "Split"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "btn btn-secondary btn-compact",
            "data-testid": "timeline-beat-snap-btn",
            onClick: m,
            children: s === "zh-CN" ? "一键卡点对齐" : "Snap to Beats"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "btn btn-secondary btn-compact",
            "data-testid": "timeline-close-gaps-btn",
            onClick: () => {
              const C = a.find((G) => G.kind === "video") ?? a[0];
              C && l(C.id);
            },
            children: s === "zh-CN" ? "闭合空隙" : "Close Gaps"
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-zoom-group", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "aria-label": "缩小时间轴",
              onClick: () => k((C) => Math.max(1, Number((C - 0.5).toFixed(1)))),
              children: "−"
            }
          ),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
            Math.round(S * 100),
            "%"
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "aria-label": "放大时间轴",
              onClick: () => k((C) => Math.min(3, Number((C + 0.5).toFixed(1)))),
              children: "+"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-scrub-label", children: [
        /* @__PURE__ */ e.jsx("span", { children: et(i) }),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            type: "range",
            "data-testid": "timeline-scrub-range",
            min: 0,
            max: y,
            step: 1,
            value: i.value,
            onChange: (C) => p(W(Number(C.target.value), T))
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", children: /* @__PURE__ */ e.jsx(
      "div",
      {
        className: "aio-tracks-inner",
        style: { width: S > 1 ? `${Math.round(S * 100)}%` : "100%" },
        children: a.map((C) => {
          const G = pi(C), z = N(G);
          return /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "aio-track-row",
              "data-testid": `track-row-${C.id}`,
              "data-ovs-target": G,
              style: z ? {
                boxShadow: `inset 0 0 0 1.5px ${z.colorHex}`,
                background: `${z.colorHex}12`
              } : void 0,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: hi(C, s) }),
                    z && /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "aio-track-bot-badge",
                        "data-testid": `track-bot-highlight-${G}`,
                        style: { background: z.colorHex },
                        children: z.displayNameZh.split(" ")[0]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `mute-btn ${C.muted ? "mute-active" : ""}`,
                        "aria-pressed": C.muted,
                        title: "静音",
                        onClick: () => v(C.id),
                        children: "M"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: `mute-btn ${C.locked ? "aio-lock-active" : ""}`,
                        "aria-pressed": C.locked,
                        title: "锁定",
                        onClick: () => x(C.id),
                        children: "L"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-track-lane", children: [
                  B.filter(($) => $.isDownbeat).map(($) => {
                    const Z = Math.min(
                      100,
                      $.frame / Math.max(1, y) * 100
                    );
                    return /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "aio-beat-line",
                        style: { left: `${Z}%` },
                        "aria-hidden": "true"
                      },
                      `${C.id}-${$.id}`
                    );
                  }),
                  /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "playhead-line",
                      style: { left: `${I}%` },
                      "aria-hidden": "true"
                    }
                  ),
                  C.clips.map(($) => {
                    const Z = Math.max(1, ot($, T)), j = $.timelineStart.value / Math.max(1, y) * 100, b = Math.max(6, Z / Math.max(1, y) * 100), A = $.id === n, _ = `clip:${$.id}`, L = N(_);
                    return /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        role: "button",
                        tabIndex: 0,
                        "aria-selected": A,
                        "data-testid": `timeline-clip-${$.id}`,
                        "data-ovs-target": _,
                        className: `timeline-clip ${mi(C.kind)} ${A ? "clip-selected" : ""}`,
                        style: {
                          left: `${j}%`,
                          width: `${b}%`,
                          opacity: C.muted ? 0.45 : 1,
                          ...L ? {
                            borderColor: L.colorHex,
                            boxShadow: `0 0 0 1.5px ${L.colorHex}`
                          } : {}
                        },
                        onClick: () => d($.id),
                        onKeyDown: (U) => {
                          (U.key === "Enter" || U.key === " ") && (U.preventDefault(), d($.id));
                        },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: $.name }),
                            L && /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-clip-bot-pill",
                                "data-testid": `clip-bot-highlight-${$.id}`,
                                style: { background: L.colorHex },
                                children: L.displayNameZh
                              }
                            )
                          ] }),
                          C.kind === "audio" && H($),
                          C.kind === "subtitle" && $.subtitleCues.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-sub-preview", children: $.subtitleCues.map((U) => /* @__PURE__ */ e.jsx("span", { className: "aio-sub-chip", children: U.text }, U.id)) })
                        ]
                      },
                      $.id
                    );
                  })
                ] })
              ]
            },
            C.id
          );
        })
      }
    ) })
  ] });
}
const gi = [
  "把画面调暖一点",
  "副歌重拍再卡紧一点",
  "更新片尾中文品牌字幕",
  "提交到 GitHub"
];
function vi(s) {
  return q[s === "director-bot" || s === "visual-grade-bot" || s === "audio-beat-bot" || s === "edit-export-bot" ? s : "director-bot"];
}
function fi({
  locale: s,
  demoBusy: t,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: n,
  activeComparePatchId: o,
  guardrailMessage: r,
  onRunFourBotDemo: c,
  onSendInstruction: d,
  onAcceptPatch: p,
  onRetryPatch: u,
  onRejectPatch: l,
  onToggleComparePatch: m,
  onPromoteTakeProposal: v
}) {
  const [x, S] = f.useState(""), k = (g) => {
    g.preventDefault();
    const w = x.trim();
    w && (d(w), S(""));
  };
  return /* @__PURE__ */ e.jsxs("aside", { className: "aio-left-hub", "data-testid": "zone-bots-team-hub", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
      /* @__PURE__ */ e.jsx("h2", { children: s === "zh-CN" ? "Bots 协同中心" : "Bots Team Hub" }),
      /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: s === "zh-CN" ? "4 位专家待命" : "4 Bots Ready" })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "aio-starter-stack", children: [
      /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          className: "aio-hero-starter-card",
          "data-testid": "starter-card-4bot-demo",
          disabled: t,
          onClick: () => c("brand-15s-flagship"),
          children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-starter-eyebrow", children: s === "zh-CN" ? "一键零配置体验" : "1-Click Offline Demo" }),
            /* @__PURE__ */ e.jsx("strong", { className: "aio-starter-title", children: t ? "4 位 Bot 正在协同生成中…" : "《体验 4 Bot 协同生成 15s 品牌大片》" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-starter-desc", children: s === "zh-CN" ? "分镜 · 调色 · 节拍卡点 · 字幕同步上线，实时观看 4 色指针协作" : "Watch 4 colored Bot cursors edit shots, grade, beats & captions live" })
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
            disabled: t,
            onClick: () => c("tech-unboxing-15s"),
            children: /* @__PURE__ */ e.jsx("span", { children: "《科技新品开箱快剪 15s》" })
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "aio-mini-template-card",
            "data-testid": "starter-card-mood-color",
            disabled: t,
            onClick: () => c("mood-color-demo"),
            children: /* @__PURE__ */ e.jsx("span", { children: "《情绪氛围短片调色演示》" })
          }
        )
      ] }),
      a && /* @__PURE__ */ e.jsx(
        "div",
        {
          className: "aio-hub-banner",
          role: "status",
          "data-testid": "bots-hub-status",
          children: a
        }
      )
    ] }),
    /* @__PURE__ */ e.jsxs(
      "form",
      {
        className: "aio-chat-box",
        "data-testid": "bot-chat-form",
        onSubmit: k,
        children: [
          /* @__PURE__ */ e.jsx("label", { className: "aio-chat-label", htmlFor: "ovs-bot-chat-input", children: s === "zh-CN" ? "告诉 Bot 你想怎么改" : "Tell your Bots what to edit" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-chat-input-row", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                id: "ovs-bot-chat-input",
                type: "text",
                className: "aio-chat-input",
                "data-testid": "bot-chat-input",
                placeholder: s === "zh-CN" ? "例如：把画面调暖一点 / 副歌重拍再卡紧一点" : "e.g. Make the look warmer / tighten beat cuts",
                value: x,
                onChange: (g) => S(g.target.value)
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "submit",
                className: "btn btn-primary btn-compact",
                "data-testid": "bot-chat-send-btn",
                children: s === "zh-CN" ? "派发" : "Send"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-quick-chips", children: gi.map((g) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-chip-btn",
              onClick: () => d(g),
              children: g
            },
            g
          )) })
        ]
      }
    ),
    r && /* @__PURE__ */ e.jsx(
      "div",
      {
        className: "aio-guardrail-alert",
        role: "alert",
        "data-testid": "bot-guardrail-alert",
        children: r
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
        /* @__PURE__ */ e.jsx("h3", { children: s === "zh-CN" ? "提案收件箱" : "Proposal Inbox" }),
        /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + n.length })
      ] }),
      i.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: s === "zh-CN" ? "暂无待确认提案。点击上方 4 Bot 大片卡片或输入一句话指令开始创作。" : "No pending proposals yet. Run a starter card or send a Bot prompt." }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
        i.map((g) => {
          const w = vi(g.authorBotId), R = o === g.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `proposal-card-${g.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: g.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `proposal-accept-${g.patchId}`,
                      onClick: () => p(g.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${R ? "aio-btn-active" : ""}`,
                      "data-testid": `proposal-compare-${g.patchId}`,
                      onClick: () => m(g.patchId),
                      children: R ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `proposal-retry-${g.patchId}`,
                      onClick: () => u(g.patchId),
                      children: "重来"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `proposal-reject-${g.patchId}`,
                      onClick: () => l(g.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            g.patchId
          );
        }),
        n.slice(0, 3).map((g) => /* @__PURE__ */ e.jsxs(
          "article",
          {
            className: "aio-proposal-card",
            "data-testid": `take-proposal-card-${g.takeId}`,
            style: { borderLeftColor: q["director-bot"].colorHex },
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
                    children: q["director-bot"].displayNameZh
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
              ] }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: g.label }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": `take-proposal-accept-${g.takeId}`,
                  onClick: () => v(g.clipId, g.takeId),
                  children: "采纳替换"
                }
              ) })
            ]
          },
          g.id
        ))
      ] })
    ] })
  ] });
}
const ce = 480, le = 270;
function xi({
  locale: s,
  project: t,
  activeClip: a,
  activeGraph: i,
  luts: n,
  playhead: o,
  isPlaying: r,
  canUndo: c,
  canRedo: d,
  cursorsHidden: p,
  splitCompareOpen: u,
  splitPositionPct: l,
  comparePatch: m,
  onTogglePlay: v,
  onUndo: x,
  onRedo: S,
  onToggleCursorsHidden: k,
  onToggleSplitCompare: g,
  onChangeSplitPosition: w
}) {
  const [R, F] = f.useState("16:9"), [T, y] = f.useState(!1), I = f.useRef(null), B = f.useRef(null), E = f.useRef(null), M = f.useRef(null), N = f.useRef(null), [H, C] = f.useState(!1), G = f.useMemo(() => pe(n), [n]), z = f.useMemo(() => {
    if (!u || !i)
      return null;
    const _ = m ?? {
      patchId: "preview_split_synthetic",
      authorBotId: "visual-grade-bot",
      mode: "human_confirmed_apply",
      expectedRevision: t.revision,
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
      const L = Ye(t, {
        ..._,
        mode: "human_confirmed_apply",
        expectedRevision: t.revision
      });
      return {
        graph: L.nodeGraphs.find((Q) => Q.id === i.id) ?? L.nodeGraphs[0] ?? i,
        luts: pe(L.luts),
        label: _.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: i,
        luts: G,
        label: _.summaryZh ?? "Bot 新方案"
      };
    }
  }, [u, i, m, t, G]);
  f.useEffect(() => {
    let _ = !1;
    const L = Ue(), U = Ue();
    return M.current = L, N.current = U, Promise.all([
      L.initialize(B.current),
      U.initialize(E.current)
    ]).then(() => {
      _ || C(!0);
    }), () => {
      _ = !0, L.dispose(), U.dispose(), M.current = null, N.current = null;
    };
  }, []), f.useEffect(() => {
    !H || !i || !Ge(i)?.ok || (ke({
      graph: i,
      luts: G,
      activeClip: a,
      playhead: o,
      width: ce,
      height: le,
      renderer: M.current ?? void 0
    }), u && z && E.current && (N.current?.attachFallbackCanvas(E.current), Ge(z.graph)?.ok && ke({
      graph: z.graph,
      luts: z.luts,
      activeClip: a,
      playhead: o,
      width: ce,
      height: le,
      renderer: N.current ?? void 0
    })));
  }, [
    H,
    i,
    G,
    a,
    o,
    u,
    z
  ]);
  const $ = (_) => {
    const L = I.current;
    if (!L) return;
    const U = L.getBoundingClientRect();
    if (U.width <= 0) return;
    const Q = Math.round(
      Math.max(0, Math.min(100, (_ - U.left) / U.width * 100))
    );
    w(Q);
  }, Z = (_) => {
    if (y(!0), typeof _.currentTarget.setPointerCapture == "function")
      try {
        _.currentTarget.setPointerCapture(_.pointerId);
      } catch {
      }
    $(_.clientX);
  }, j = (_) => {
    T && $(_.clientX);
  }, b = (_) => {
    if (T && (y(!1), typeof _.currentTarget.releasePointerCapture == "function"))
      try {
        _.currentTarget.releasePointerCapture(_.pointerId);
      } catch {
      }
  }, A = Math.max(0, Math.min(100, l));
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "aio-preview-stage",
      "data-testid": "zone-preview-stage",
      "data-ovs-target": "zone:preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-head", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: a?.name ?? (s === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-head-right", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${u ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": u,
                onClick: g,
                children: s === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !p,
                onClick: k,
                children: p ? s === "zh-CN" ? "显示指针" : "Show Cursors" : s === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: I,
              className: `aio-viewport-frame aio-aspect-${R.replace(":", "-")}`,
              "data-testid": "preview-viewport-frame",
              children: [
                /* @__PURE__ */ e.jsx(
                  "canvas",
                  {
                    ref: B,
                    width: ce,
                    height: le,
                    className: "aio-preview-canvas",
                    "data-testid": "compositor-preview-canvas",
                    "aria-label": s === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                  }
                ),
                u && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "aio-split-compare-overlay",
                    "data-testid": "split-compare-overlay",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-split-after-clip",
                          style: { clipPath: `inset(0 0 0 ${A}%)` },
                          children: /* @__PURE__ */ e.jsx(
                            "canvas",
                            {
                              ref: E,
                              width: ce,
                              height: le,
                              className: "aio-preview-canvas aio-preview-canvas-after",
                              "data-testid": "split-compare-after-canvas"
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ e.jsx("span", { className: "aio-split-badge aio-split-badge-left", children: s === "zh-CN" ? "修改前" : "Before" }),
                      /* @__PURE__ */ e.jsx("span", { className: "aio-split-badge aio-split-badge-right", children: s === "zh-CN" ? "Bot 新方案" : "Bot Proposal" }),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-split-divider",
                          "data-testid": "split-compare-divider",
                          role: "separator",
                          "aria-orientation": "vertical",
                          "aria-label": s === "zh-CN" ? "拖动分屏对比线" : "Drag split compare divider",
                          "aria-valuemin": 0,
                          "aria-valuemax": 100,
                          "aria-valuenow": A,
                          tabIndex: 0,
                          style: { left: `${A}%` },
                          onPointerDown: Z,
                          onPointerMove: j,
                          onPointerUp: b,
                          onPointerCancel: b,
                          onKeyDown: (_) => {
                            _.key === "ArrowLeft" ? (_.preventDefault(), w(Math.max(0, A - 5))) : _.key === "ArrowRight" && (_.preventDefault(), w(Math.min(100, A + 5)));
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
          u && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: A,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (_) => w(Number(_.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              A,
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
                disabled: !c,
                title: "撤销 (Cmd+Z)",
                onClick: x,
                children: s === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !d,
                title: "重做 (Cmd+Shift+Z)",
                onClick: S,
                children: s === "zh-CN" ? "重做" : "Redo"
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
                onClick: v,
                children: r ? s === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : s === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: et(o) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((_) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${R === _ ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${_}`,
              onClick: () => F(_),
              children: _
            },
            _
          )) })
        ] })
      ]
    }
  );
}
function yi({
  locale: s,
  open: t,
  project: a,
  activeClip: i,
  activeGraph: n,
  luts: o,
  onToggleOpen: r,
  onUpdateColorGrade: c,
  onUpdateLut3d: d,
  onUpdateAudioMix: p,
  onSnapCutsToBeats: u,
  onApplyMotionTemplate: l,
  onUpdateSubtitleCue: m
}) {
  const [v, x] = f.useState(
    me[0]?.id ?? "ovs_tpl_kinetic_title"
  ), S = n?.nodes.find((N) => N.kind === "color_grade"), k = n?.nodes.find((N) => N.kind === "lut_3d"), g = S && S.kind === "color_grade" ? S.params : Wt, w = pe(o), R = a.audioMixSpec, F = R && R.targetLufs <= -15 ? -16 : -14, T = R?.ducking.enabled ?? !0, y = R?.ducking.attenuationDb ?? -8, I = a.tracks.find((N) => N.kind === "subtitle"), B = I?.clips[0] ?? null, E = B?.subtitleCues[0] ?? null, M = (N) => {
    !n || !S || S.kind !== "color_grade" || c(n.id, S.id, {
      ...g,
      ...N
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${t ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": t,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: r,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: t ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: s === "zh-CN" ? "Pro 检查器（Bots 托管中）" : "Pro Inspector (Bots)" })
            ]
          }
        ),
        t && /* @__PURE__ */ e.jsxs(
          "div",
          {
            id: "ovs-pro-inspector-body",
            className: "aio-pro-body",
            "data-testid": "pro-inspector-body",
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: s === "zh-CN" ? "默认由 4 位 Bot 全权代管参数，你也可以随时在此手动微调。" : "Managed by Bots by default — adjust any parameter manually below." }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: s === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    g.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: g.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (N) => M({ exposure: Number(N.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    g.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: g.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (N) => M({ contrast: Number(N.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    g.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: g.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (N) => M({ saturation: Number(N.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    g.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: g.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (N) => M({ temperature: Number(N.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    g.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: g.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (N) => {
                        const H = Number(N.target.value);
                        M({ lift: [H, H, H] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    s === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    g.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: g.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (N) => {
                        const H = Number(N.target.value);
                        M({ gamma: [H, H, H] });
                      }
                    }
                  )
                ] }),
                k && k.kind === "lut_3d" && n && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: k.params.lutId ?? "__none__",
                        onChange: (N) => d(
                          n.id,
                          k.id,
                          N.target.value === "__none__" ? null : N.target.value,
                          k.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          w.map((N) => /* @__PURE__ */ e.jsx("option", { value: N.id, children: N.title }, N.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      s === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(k.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: k.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (N) => d(
                          n.id,
                          k.id,
                          k.params.lutId,
                          Number(N.target.value)
                        )
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: s === "zh-CN" ? "音频响度与节拍" : "Audio & Beats" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${F === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => p(-14, T, y),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${F === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => p(-16, T, y),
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
                      onChange: (N) => p(
                        F,
                        N.target.checked,
                        y
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    y,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: u,
                    children: "重新对齐音频节拍点"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: s === "zh-CN" ? "动态模板与字幕" : "Motion & Subtitles" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "select",
                    {
                      className: "aio-text-input",
                      value: v,
                      onChange: (N) => x(N.target.value),
                      children: me.map((N) => /* @__PURE__ */ e.jsx("option", { value: N.id, children: N.name }, N.id))
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      disabled: !i,
                      onClick: () => {
                        i && l(i.id, v);
                      },
                      children: "套用"
                    }
                  )
                ] }),
                I && B && E && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                  /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "text",
                      className: "aio-text-input",
                      value: E.text,
                      onChange: (N) => m(I.id, B.id, {
                        ...E,
                        text: N.target.value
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
const ki = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Ni({
  open: s,
  locale: t,
  projectName: a,
  orcaHostProbe: i,
  orcaConnection: n,
  botPresence: o,
  boundProjectPath: r,
  probing: c,
  onClose: d,
  onRecheckHost: p,
  onOpenOrcaApp: u,
  onBindAndWatchProject: l,
  onCopyText: m
}) {
  const [v, x] = f.useState(null), [S, k] = f.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!s) return null;
  const g = i?.status ?? "not_installed", w = i?.installPluginCommand ?? tt, R = r ?? n?.boundProjectPath ?? null, F = n?.liveSyncPhase ?? (R ? "watching" : "unbound"), T = async () => {
    const I = await m(w);
    x(
      I ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${w}`
    );
  }, y = async () => {
    let I = R;
    I || (I = await l());
    const B = I ?? "/Users/creator/Projects/brand-promo.ovs.json", E = qt({
      projectFilePath: B,
      projectName: a,
      userIntentZh: S.trim() || "请四位 Bot 协同优化当前视频工程"
    }), M = await m(E);
    x(
      M ? `已复制多 Bot 协作指令（已嵌入工程路径：${B}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": g,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: i?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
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
        g === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: w }),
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
              disabled: c,
              onClick: p,
              children: c ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        g === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-open-app-btn",
                onClick: u,
                children: "一键打开 Orca"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: c,
                onClick: p,
                children: c ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        g === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: w }),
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
              disabled: c,
              onClick: p,
              children: c ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        g === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: ki[F] ?? F })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (I) => {
              const B = q[I], E = o.find((M) => M.role === I);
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
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: E ? E.status === "waiting_approval" ? "待采纳" : E.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, I);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: R ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: S,
                onChange: (I) => k(I.target.value)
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
                  l().then((I) => {
                    I && x(`已绑定并开启 Live Sync：${I}`);
                  });
                },
                children: R ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void y(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        v && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: v })
      ]
    }
  );
}
const Ci = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
};
function Pi({
  open: s,
  locale: t,
  githubBinding: a,
  boundProjectPath: i,
  busy: n,
  statusMessage: o,
  onClose: r,
  onRunAction: c
}) {
  const [d, p] = f.useState(a?.repoFullName ?? ""), [u, l] = f.useState("variant/warm-cut"), [m, v] = f.useState("保存 15s 品牌大片剪辑版本");
  if (!s) return null;
  const x = a?.status ?? "not_connected", S = a?.pendingChangeSummary ?? [];
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": x,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Ci[x] ?? x })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: r,
              children: "×"
            }
          )
        ] }),
        x === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: a?.authGuidanceText ?? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                "请在终端运行 ",
                /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }),
                " ",
                "完成官方登录。工作台绝不采集、输入或保存任何明文 Token。"
              ] }) }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: a?.repoFullName ?? "未关联" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: a?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              S.length,
              " 项"
            ] })
          ] }),
          a?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: a.lastCommitSha.slice(0, 10) })
          ] }),
          a?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: a.openPrUrl })
          ] })
        ] }),
        !i && /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
          "首次同步将先为您保存本地 ",
          /* @__PURE__ */ e.jsx("code", { children: ".ovs.json" }),
          " 工程，并自动配置",
          " ",
          /* @__PURE__ */ e.jsx("code", { children: ".gitignore" }),
          " 忽略大型媒体二进制。"
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "仓库标识（owner/repo，可选）" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-repo-input",
                placeholder: "例如 IcestoneTech/brand-promo-project",
                value: d,
                onChange: (k) => p(k.target.value)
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
                value: m,
                onChange: (k) => v(k.target.value)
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
                value: u,
                onChange: (k) => l(k.target.value)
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
              disabled: n,
              onClick: () => c("init_backup", { commitMessage: m }),
              children: "初始化安全备份"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-connect-repo",
              disabled: n,
              onClick: () => c("connect_repo", {
                repoFullName: d.trim() || void 0
              }),
              children: "绑定远程仓库"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "github-action-commit-version",
              disabled: n,
              onClick: () => c("commit_version", { commitMessage: m }),
              children: "提交当前版本"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-create-branch",
              disabled: n,
              onClick: () => c("create_variant_branch", {
                branchName: u.trim() || "variant/bot-cut"
              }),
              children: "新建剪辑变体分支"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-open-pr",
              disabled: n,
              onClick: () => c("open_review_pr", {
                prTitle: m.trim() || "剪辑方案评审 PR"
              }),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        o && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "github-popover-status", children: o })
      ]
    }
  );
}
function Si({
  open: s,
  locale: t,
  revision: a,
  invariantsValid: i,
  boundProjectPath: n,
  diagnostics: o,
  statusNote: r,
  onClose: c,
  onOpenProjectFile: d,
  onSaveProjectFile: p
}) {
  return s ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": t === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: t === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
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
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          d && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: d,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          p && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: p,
              children: "保存工程"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: n ?? "未保存到磁盘" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修订版本" }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "Rev ",
              a
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: i ? "正常" : "需要修复" })
          ] }),
          o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: o.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: o.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                o.platform,
                " / ",
                o.arch
              ] })
            ] })
          ] })
        ] }),
        r && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: r })
      ]
    }
  ) : null;
}
const ji = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function _i({
  project: s,
  open: t,
  initialFormat: a = "otio",
  manifests: i = s.exportManifests,
  outputDir: n = ".work/renders",
  provider: o,
  onClose: r,
  onPlanExport: c
}) {
  const [d, p] = f.useState(a), [u, l] = f.useState(!0), [m, v] = f.useState(!0), [x, S] = f.useState(
    "relative"
  ), [k, g] = f.useState("h264_videotoolbox"), [w, R] = f.useState(!1), F = k === "prores_ks" && w, T = f.useMemo(
    () => he(s, d, {
      otio: { includeTakeCandidates: u },
      fcpxml: { includeSubtitles: m, mediaPathMode: x },
      localRender: {
        videoCodec: k,
        container: k === "prores_ks" ? "mov" : "mp4",
        audioCodec: k === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${s.id}-rev${s.revision}.${k === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: F ? "straight" : "none",
      outputDir: n,
      provider: o
    }),
    [
      s,
      d,
      u,
      m,
      x,
      k,
      F,
      n,
      o
    ]
  );
  return t ? /* @__PURE__ */ e.jsx(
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
                      s.name
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: [
                      s.settings.width,
                      "x",
                      s.settings.height,
                      " ·",
                      " ",
                      s.settings.fps,
                      " fps · Rev ",
                      s.revision,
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
                    r && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: r,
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
                children: $a.map((y) => {
                  const I = y.format === d;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": I,
                      className: `btn ${I ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => p(y.format),
                      children: y.label
                    },
                    y.format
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
                  d === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: u,
                        onChange: (y) => l(y.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  d === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: m,
                          onChange: (y) => v(y.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: x,
                          onChange: (y) => S(
                            y.target.value === "absolute" ? "absolute" : "relative"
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
                  d === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: k,
                          onChange: (y) => g(
                            y.target.value
                          ),
                          children: ji.map((y) => /* @__PURE__ */ e.jsx("option", { value: y.value, children: y.label }, y.value))
                        }
                      )
                    ] }),
                    k === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: w,
                          onChange: (y) => R(y.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              T.metrics.map((y) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                y.label,
                ": ",
                y.value
              ] }, y.label)),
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
                children: T.warnings.map((y, I) => /* @__PURE__ */ e.jsx("div", { children: y }, I))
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
                children: T.validationIssues.map((y, I) => /* @__PURE__ */ e.jsx("div", { children: y }, I))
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
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: c && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !T.validationValid,
                      onClick: () => c(d),
                      children: [
                        "Queue ",
                        d.toUpperCase(),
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
const Je = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: tt,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Qe({
  store: s,
  hostAdapter: t,
  initialLocale: a = "zh-CN",
  initialExportModalOpen: i = !1,
  initialProInspectorOpen: n = !1,
  initialOrcaPopoverOpen: o = !1,
  initialGitHubPopoverOpen: r = !1,
  initialSplitCompareOpen: c = !1,
  initialOrcaHostProbe: d = null,
  initialTheme: p = "dark",
  botClockNowMs: u
} = {}) {
  const l = f.useMemo(
    () => s ?? new ii(),
    [s]
  ), m = f.useRef(null), [v, x] = f.useState(
    () => l.getSnapshot()
  ), [S, k] = f.useState(a), [g, w] = f.useState(p), [R, F] = f.useState(
    n
  ), [T, y] = f.useState(
    o
  ), [I, B] = f.useState(
    r
  ), [E, M] = f.useState(!1), [N, H] = f.useState(
    i
  ), [C, G] = f.useState("otio"), [z, $] = f.useState(!1), [Z, j] = f.useState(
    c
  ), [b, A] = f.useState(50), [_, L] = f.useState(null), [U, Q] = f.useState(!1), [ct, je] = f.useState(!1), [lt, be] = f.useState(null), [dt, Y] = f.useState(null), [_e, te] = f.useState(
    d
  ), [ut, ae] = f.useState(!1), [X, ee] = f.useState(
    () => l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [pt, ht] = f.useState(null), [mt, ie] = f.useState(null), [bt, Ie] = f.useState(!1), [gt, se] = f.useState(
    null
  );
  f.useEffect(() => (x(l.getSnapshot()), l.subscribe(() => {
    x(l.getSnapshot());
  })), [l]), f.useEffect(() => {
    if (!t) return;
    let h = !0;
    const P = t.subscribeProjectSync((D) => {
      l.mergeExternalProjectDocument(D);
    }), O = t.subscribeProjectFileChanges?.((D) => {
      D.filePath && ee(D.filePath), D.project ? (l.mergeExternalProjectDocument(D.project), ie(`已同步外部更新：${D.filePath.split(/[/\\]/).pop()}`)) : D.error && l.setOrcaConnection({
        liveSyncPhase: D.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: D.error
      });
    }), K = t.onThemeChange((D) => {
      w(D);
    });
    return t.probeOrcaHost && !d && (ae(!0), t.probeOrcaHost().then((D) => {
      h && (te(D), l.setOrcaConnection({
        hostMode: t.hostKind,
        orcaRuntimeDetected: D.runtimeReachable
      }));
    }).catch(() => {
      h && te(Je);
    }).finally(() => {
      h && ae(!1);
    })), t.getSystemDiagnostics && t.getSystemDiagnostics().then((D) => {
      h && (ht(D), D.boundProjectPath && ee(D.boundProjectPath));
    }).catch(() => {
    }), () => {
      h = !1, P(), O?.(), K();
    };
  }, [t, l, d]), f.useEffect(() => {
    if (typeof window > "u") return;
    const h = (P) => {
      const O = P.target;
      O && (O.tagName === "INPUT" || O.tagName === "TEXTAREA" || O.isContentEditable) || ((P.metaKey || P.ctrlKey) && P.key.toLowerCase() === "z" ? (P.preventDefault(), P.shiftKey ? l.redo() : l.undo()) : (P.metaKey || P.ctrlKey) && P.key.toLowerCase() === "y" && (P.preventDefault(), l.redo()));
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [l]), f.useEffect(() => {
    if (!U) return;
    const h = v.project.settings.fps, P = rt(v.project, 15), O = setInterval(() => {
      const K = l.getSnapshot().project.playhead.value, D = K + 2 >= P ? 0 : K + 2;
      l.scrubPlayhead(W(D, h));
    }, Math.max(40, Math.round(2e3 / Math.max(1, h))));
    return () => clearInterval(O);
  }, [U, v.project.settings.fps, l]);
  const { project: V } = v, ge = nt(V), we = V.nodeGraphs.find((h) => h.id === ge?.nodeGraphId) ?? V.nodeGraphs[0] ?? null, ne = V.pendingBotPatches ?? [], J = V.botPresence ?? [], vt = V.botActions ?? [], [ft, Re] = f.useState(
    () => u ?? Date.now()
  ), ve = u ?? ft;
  f.useEffect(() => {
    if (u !== void 0 || J.length === 0) return;
    Re(Date.now());
    const h = setInterval(() => {
      Re(Date.now());
    }, 1e3);
    return () => clearInterval(h);
  }, [u, J]);
  const xt = J.filter(
    (h) => Se(h, ve)
  ).length, Te = (_ ? ne.find((h) => h.patchId === _) : ne.find((h) => !!h.gradeParams)) ?? null, Be = () => {
    if (!t?.probeOrcaHost) {
      te(Je);
      return;
    }
    ae(!0), t.probeOrcaHost().then((h) => {
      te(h), l.setOrcaConnection({
        hostMode: t.hostKind,
        orcaRuntimeDetected: h.runtimeReachable
      });
    }).finally(() => {
      ae(!1);
    });
  }, yt = () => {
    t?.openOrcaApp && t.openOrcaApp().then((h) => {
      h.ok && Be();
    });
  }, Me = async () => {
    if (t?.bindAndWatchProjectFile) {
      const h = await t.bindAndWatchProjectFile(
        l.getSnapshot().project,
        X
      );
      return h.ok && h.filePath ? (ee(h.filePath), l.setOrcaConnection({
        hostMode: t.hostKind,
        boundProjectPath: h.filePath,
        liveSyncPhase: "watching"
      }), ie(`已绑定 Live Sync：${h.filePath.split(/[/\\]/).pop()}`), h.filePath) : null;
    }
    return X;
  }, kt = () => {
    t?.openProjectFile && t.openProjectFile().then((h) => {
      h && (l.applyExternalProjectDocument(h.project), ee(h.filePath), ie(`已打开：${h.filePath.split(/[/\\]/).pop()}`), t.inspectGitHubBinding && t.inspectGitHubBinding(h.filePath).then((P) => {
        l.setGitHubBinding(P);
      }));
    });
  }, Nt = () => {
    t?.saveProjectFile && t.saveProjectFile(l.getSnapshot().project, X).then((h) => {
      h.ok && h.filePath && (ee(h.filePath), ie(`已保存：${h.filePath.split(/[/\\]/).pop()}`));
    });
  }, Ct = (h) => {
    je(!0), Y(null), l.runFourBotDemoPipeline({ templateId: h }).then((P) => {
      be(
        `${P.messageZh}（耗时 ${(P.elapsedMs / 1e3).toFixed(2)}s）`
      ), P.patchIds[0] && L(P.patchIds[0]);
    }).finally(() => {
      je(!1);
    });
  }, Ae = (h, P) => {
    Ie(!0), se(null), (async () => {
      let O = X;
      !O && t?.bindAndWatchProjectFile && (O = await Me());
      const K = O ?? "project.ovs.json";
      if (!t?.runGitHubAction) {
        l.setGitHubBinding({
          status: "auth_required",
          authGuidanceText: "请在终端运行 gh auth login 完成本机 GitHub 登录，工作台不会采集任何明文 Token。",
          managedByBot: !0
        }), se("请先在桌面端通过 gh auth login 登录 GitHub CLI。");
        return;
      }
      const D = await t.runGitHubAction({
        action: h,
        projectFilePath: K,
        ...P?.repoFullName ? { repoFullName: P.repoFullName } : {},
        ...P?.branchName ? { branchName: P.branchName } : {},
        ...P?.commitMessage ? { commitMessage: P.commitMessage } : {},
        ...P?.prTitle ? { prTitle: P.prTitle } : {}
      });
      l.setGitHubBinding(D.binding), se(
        D.message ?? (D.ok ? `GitHub 同步成功${D.commitSha ? ` (${D.commitSha.slice(0, 8)})` : ""}` : "GitHub 同步未完成，请查看状态说明。")
      );
    })().catch((O) => {
      se(
        O instanceof Error ? O.message : String(O)
      );
    }).finally(() => {
      Ie(!1);
    });
  }, Pt = (h) => {
    Y(null);
    const P = l.dispatchNaturalLanguageInstruction(h);
    if (!P.ok) {
      Y(P.summaryZh);
      return;
    }
    be(P.summaryZh), P.kind === "github_action" && P.githubAction ? (y(!1), M(!1), B(!0), Ae(P.githubAction, {
      commitMessage: h
    })) : P.patch && L(P.patch.patchId);
  }, St = (h) => {
    Y(null);
    const P = l.acceptBotPatch(h);
    if (!P.ok) {
      Y(P.error ?? "采纳提案失败");
      return;
    }
    _ === h && L(null), be("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, jt = (h) => {
    l.planExport(h);
    const P = l.getSnapshot().lastExportPreview;
    if (t && P) {
      const O = typeof TextEncoder < "u" ? new TextEncoder() : null;
      t.saveExportArtifact({
        suggestedName: P.fileName,
        mimeType: P.mimeType,
        ...O ? { bytes: O.encode(P.content) } : {}
      });
    }
  }, _t = async (h) => {
    if (t?.copyToClipboard)
      return await t.copyToClipboard(h);
    try {
      if (typeof navigator < "u" && navigator.clipboard?.writeText)
        return await navigator.clipboard.writeText(h), !0;
    } catch {
    }
    return !1;
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      ref: m,
      className: "workbench-root aio-workbench-root",
      "data-theme": g,
      "data-locale": S,
      "data-host-kind": t?.hostKind ?? "web-standalone",
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ e.jsx(
          ri,
          {
            projectName: V.name,
            locale: S,
            orcaConnection: V.orcaConnection,
            orcaHostProbe: _e,
            activeBotCount: xt,
            pendingProposalCount: ne.length,
            githubBinding: V.githubBinding,
            orcaPopoverOpen: T,
            githubPopoverOpen: I,
            systemPopoverOpen: E,
            onRenameProject: (h) => l.renameProject(h),
            onToggleOrcaPopover: () => {
              M(!1), y((h) => !h);
            },
            onToggleGitHubPopover: () => {
              M(!1), B((h) => !h);
            },
            onOpenExportModal: () => {
              G("otio"), H(!0);
            },
            onToggleLocale: () => k((h) => h === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              y(!1), B(!1), M((h) => !h);
            }
          }
        ),
        /* @__PURE__ */ e.jsx(
          Ni,
          {
            open: T,
            locale: S,
            projectName: V.name,
            orcaHostProbe: _e,
            orcaConnection: V.orcaConnection,
            botPresence: J,
            boundProjectPath: X,
            probing: ut,
            onClose: () => y(!1),
            onRecheckHost: Be,
            onOpenOrcaApp: yt,
            onBindAndWatchProject: Me,
            onCopyText: _t
          }
        ),
        /* @__PURE__ */ e.jsx(
          Pi,
          {
            open: I,
            locale: S,
            githubBinding: V.githubBinding,
            boundProjectPath: X,
            busy: bt,
            statusMessage: gt,
            onClose: () => B(!1),
            onRunAction: Ae
          }
        ),
        /* @__PURE__ */ e.jsx(
          Si,
          {
            open: E,
            locale: S,
            revision: V.revision,
            invariantsValid: v.invariants.valid,
            boundProjectPath: X,
            diagnostics: pt,
            statusNote: mt,
            onClose: () => M(!1),
            onOpenProjectFile: t?.openProjectFile ? kt : void 0,
            onSaveProjectFile: t?.saveProjectFile ? Nt : void 0
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-main-stage", "data-testid": "aio-main-stage", children: [
          /* @__PURE__ */ e.jsx(
            fi,
            {
              locale: S,
              demoBusy: ct,
              demoStatusMessage: lt,
              pendingPatches: ne,
              takeProposals: v.botProposals,
              activeComparePatchId: Z ? Te?.patchId ?? null : null,
              guardrailMessage: dt,
              onRunFourBotDemo: Ct,
              onSendInstruction: Pt,
              onAcceptPatch: St,
              onRetryPatch: (h) => {
                l.retryBotPatch(h);
              },
              onRejectPatch: (h) => {
                l.rejectBotPatch(h), _ === h && L(null);
              },
              onToggleComparePatch: (h) => {
                Z && _ === h ? j(!1) : (L(h), j(!0));
              },
              onPromoteTakeProposal: (h, P) => {
                l.promoteTake(h, P);
              }
            }
          ),
          /* @__PURE__ */ e.jsx(
            xi,
            {
              locale: S,
              project: V,
              activeClip: ge,
              activeGraph: we,
              luts: V.luts,
              playhead: V.playhead,
              isPlaying: U,
              canUndo: v.canUndo,
              canRedo: v.canRedo,
              cursorsHidden: z,
              splitCompareOpen: Z,
              splitPositionPct: b,
              comparePatch: Te,
              onTogglePlay: () => Q((h) => !h),
              onUndo: () => l.undo(),
              onRedo: () => l.redo(),
              onToggleCursorsHidden: () => $((h) => !h),
              onToggleSplitCompare: () => j((h) => !h),
              onChangeSplitPosition: A
            }
          ),
          /* @__PURE__ */ e.jsx(
            yi,
            {
              locale: S,
              open: R,
              project: V,
              activeClip: ge,
              activeGraph: we,
              luts: V.luts,
              onToggleOpen: () => F((h) => !h),
              onUpdateColorGrade: (h, P, O) => l.updateColorGrade(h, P, O),
              onUpdateLut3d: (h, P, O, K) => l.updateLut3d(h, P, O, K),
              onUpdateAudioMix: (h, P, O) => {
                const K = V.tracks.filter((D) => D.kind === "audio").map((D) => D.id);
                l.updateAudioMixSpec(h, {
                  ducking: {
                    enabled: P,
                    attenuationDb: O,
                    bgmTrackIds: K
                  }
                });
              },
              onSnapCutsToBeats: () => {
                l.snapCutsToBeats({ redetect: !0 });
              },
              onApplyMotionTemplate: (h, P) => {
                l.renderAeMotionLayer(h, P);
              },
              onUpdateSubtitleCue: (h, P, O) => {
                l.upsertSubtitleCue(h, P, O);
              }
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx(
          bi,
          {
            locale: S,
            project: V,
            tracks: V.tracks,
            playhead: V.playhead,
            selectedClipId: V.selectedClipId ?? null,
            botPresence: J,
            botActions: vt,
            nowMs: ve,
            onSelectClip: (h) => l.selectClip(h),
            onScrubPlayhead: (h) => l.scrubPlayhead(h),
            onSplitAtPlayhead: (h) => l.splitClipAtPlayhead(h),
            onCloseTrackGaps: (h) => l.closeTrackGaps(h),
            onSnapCutsToBeats: () => {
              l.snapCutsToBeats({ redetect: !0 });
            },
            onToggleTrackMute: (h) => l.toggleTrackMute(h),
            onToggleTrackLock: (h) => l.toggleTrackLock(h)
          }
        ),
        /* @__PURE__ */ e.jsx(
          ui,
          {
            presence: J,
            containerRef: m,
            hidden: z,
            nowMs: ve
          }
        ),
        /* @__PURE__ */ e.jsx(
          _i,
          {
            project: V,
            open: N,
            initialFormat: C,
            manifests: V.exportManifests,
            provider: l.exportProvider,
            onClose: () => H(!1),
            onPlanExport: jt
          }
        )
      ]
    }
  );
}
const Ti = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "8cac2bf7f4fa843f5fce3602a9cc872c8f15167b",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Kt
});
function Bi(s, t) {
  const a = It.createRoot(s);
  return a.render(Ee.createElement(Qe, t)), {
    rerender(i) {
      a.render(Ee.createElement(Qe, i));
    },
    unmount() {
      a.unmount();
    }
  };
}
export {
  Ei as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  q as BOT_ROLE_DEFAULTS,
  zt as BotActionEventSchema,
  $i as BotDrivenParameterPatchSchema,
  Ht as BotPresenceStateSchema,
  Ut as GitHubBindingStateSchema,
  Di as GitHubBotActionRequestSchema,
  ui as MultiBotCursorLayer,
  tt as ORCA_PLUGIN_INSTALL_COMMAND,
  Kt as OVS_CORE_SCHEMA_VERSION,
  Oi as OrcaHostProbeResultSchema,
  xe as ProjectDocumentSchema,
  Ti as VENDOR_PROVENANCE,
  Qe as WorkbenchApp,
  ii as WorkbenchStore,
  Ye as applyConfirmedBotPatchToProject,
  qt as buildMultiBotCollabPrompt,
  Et as createInitialProject,
  W as createRationalTime,
  oe as createTimeRange,
  Vt as fromBridgeV1ApplyBotPatch,
  Fi as fromBridgeV1GitHubSyncAction,
  Se as isBotPresenceActive,
  Bi as mountWorkbenchUi,
  Bt as toBridgeV1Snapshot,
  De as validateProjectInvariants
};
