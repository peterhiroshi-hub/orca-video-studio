/* Bundled offline from IcestoneTech/video-studio-core@1ebeed1fea84ec7204ab5632e9cb8d242d063b9b (@ovs/workbench-ui) */
import { N as Jt, n as Ya, q as Ja, Q as Zt, f as it, y as $a, u as Kt, U as Qa, X as es, Y as ts, Z as as, e as ua, _ as Tt, $ as Dt, a0 as ma, a1 as pa, a2 as ss, a3 as Fa, a4 as ns, a5 as is, a6 as Da, w as ot, x as ha, a7 as os, a8 as rs, M as ls, a9 as ds, aa as cs, ab as us, ac as ms, ad as ps, ae as hs, af as bs, ag as xs, ah as fs, ai as Vt } from "./core-schema.js";
import { r as l, j as e } from "./react-vendor.js";
import { c as vs, e as gs, N as Ns, g as Qt, a as ba, r as xa, W as ys, p as js, C as ks, b as Ra, d as Cs, f as ws, h as Ss, i as ea } from "./ovs-engines.js";
const Is = vs();
function Gt(t) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const i of [...t, ...Is])
    n.has(i.id) || (n.add(i.id), s.push(i));
  return s;
}
function fa(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: gs(t) };
  } catch (n) {
    return n instanceof Ns ? {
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
function va() {
  return new ys();
}
function En(t) {
  return js(t);
}
function ga(t) {
  const n = t.width ?? 320, s = t.height ?? 180, i = Qt(n, s, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = Gt(t.luts), d = t.transitionBlend;
  if (d) {
    const u = d.fadeFromBlack ? ba(n, s, [10, 14, 24, 255]) : d.fromSeed && d.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? Qt(n, s, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: d.fromSeed
    }) : i, y = d.fadeToBlack ? ba(n, s, [10, 14, 24, 255]) : d.toSeed && d.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? Qt(n, s, {
      frameIndex: t.playhead.value + 8,
      clipSeed: d.toSeed,
      includeChromaPatch: !0
    }) : i, k = t.graph.nodes.find((p) => p.kind === "output"), h = k ? t.graph.edges.find((p) => p.toNodeId === k.id) : void 0;
    if (k && h) {
      const p = {
        id: `${t.graph.id}_tr`,
        name: `${t.graph.name} (Transition)`,
        nodes: [
          ...t.graph.nodes,
          {
            id: "__tr_in_secondary",
            kind: "input",
            label: "Transition Secondary",
            position: { x: 0, y: 240 },
            enabled: !0,
            params: { sourceSlot: "secondary" }
          },
          {
            id: "__vfx_transition_live",
            kind: "vfx_transition",
            label: `Transition (${d.presetId})`,
            position: { x: k.position.x - 120, y: k.position.y },
            enabled: !0,
            params: {
              presetId: d.presetId,
              progress: Math.max(0, Math.min(1, d.progress)),
              easing: d.easing ?? "easeInOut",
              smoothness: d.smoothness ?? 0.25,
              strength: d.strength ?? 0.4,
              squaresX: d.squaresX ?? 16,
              squaresY: d.squaresY ?? 10
            }
          }
        ],
        edges: [
          ...t.graph.edges.filter((C) => C.id !== h.id),
          {
            id: "__tr_e_primary",
            fromNodeId: h.fromNodeId,
            fromPort: h.fromPort,
            toNodeId: "__vfx_transition_live",
            toPort: "in"
          },
          {
            id: "__tr_e_secondary",
            fromNodeId: "__tr_in_secondary",
            fromPort: "out",
            toNodeId: "__vfx_transition_live",
            toPort: "b"
          },
          {
            id: "__tr_e_out",
            fromNodeId: "__vfx_transition_live",
            fromPort: "out",
            toNodeId: k.id,
            toPort: h.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: p,
        sourceFrame: u,
        secondarySources: { secondary: y },
        luts: o
      }) : xa(
        {
          graph: p,
          sourceFrame: u,
          secondarySources: { secondary: y },
          luts: o
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: i,
    luts: o
  }) : xa(
    {
      graph: t.graph,
      sourceFrame: i,
      luts: o
    },
    t.capability
  );
}
const Ms = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Pa = null;
function Oa(t, n = {}) {
  const s = n.videoCodec ?? "h264_videotoolbox", i = n.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: i,
    videoCodec: s,
    audioCodec: n.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: n.width ?? t.settings.width,
    height: n.height ?? t.settings.height,
    fps: n.fps ?? t.settings.fps,
    bitrateKbps: n.bitrateKbps ?? 18e3,
    pixelFormat: n.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: n.outputFileName ?? `${t.id}-rev${t.revision}.${i}`
  };
}
function _s(t, n, s) {
  const i = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (C) => C.kind !== "take-candidates"
  ), d = t.tracks.length - o.length, u = o.reduce(
    (C, b) => C + b.clips.length,
    0
  ), y = t.tracks.reduce((C, b) => C + b.clips.length, 0);
  if (n === "otio") {
    const C = Na(t, "otio", s);
    return {
      format: n,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: C,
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
        { label: "Schema", value: `OTIO ${C.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const C = Na(t, "fcpxml", s);
    return {
      format: n,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: C,
          nonLeakagePolicy: {
            committedTracks: o.length,
            committedClips: u,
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
        { label: "Committed Clips", value: String(u) },
        {
          label: "Excluded Take Tracks",
          value: String(d)
        }
      ]
    };
  }
  const k = Oa(t, s.localRender), h = s.alphaMode ?? "none", p = s.outputDir ?? ".work/renders";
  return {
    format: n,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: k.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: p,
        alphaMode: h,
        localRender: k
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
      { label: "Codec", value: k.videoCodec },
      { label: "Container", value: k.container },
      { label: "Alpha", value: h }
    ]
  };
}
function Ts(t, n, s = {}) {
  const i = s.provider !== void 0 ? s.provider : Pa;
  if (!i)
    return _s(t, n, s);
  const o = `${t.id}-rev${t.revision}`;
  if (n === "otio") {
    const b = i.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), x = i.validateOtioDocument(b.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: b.json,
      validationValid: x.valid,
      validationIssues: x.issues.map((M) => `${M.path}: ${M.message}`),
      warnings: b.warnings,
      metrics: [
        { label: "Tracks", value: String(x.summary.trackCount) },
        { label: "Clips", value: String(x.summary.clipCount) },
        { label: "Gaps", value: String(x.summary.gapCount) },
        { label: "Markers", value: String(x.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const b = i.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), x = i.validateFcpxmlDocument(
      b.xml,
      t
    );
    return {
      format: n,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: b.xml,
      validationValid: x.valid,
      validationIssues: x.issues.map((M) => `${M.path}: ${M.message}`),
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
  const d = i.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), u = s.outputDir ?? ".work/renders";
  let y = s.overlayAssets;
  if (!y && s.captureOverlayAssets) {
    const b = s.captureOverlayAssets(t, d, { outputDir: u });
    b && typeof b == "object" && !("then" in b && typeof b.then == "function") && (y = b);
  }
  const k = y !== void 0 && Object.keys(y).length > 0, h = i.planFfmpegRender(t, d, {
    outputDir: u,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...k ? { commercialMotionOverlayMap: y } : {}
  }), p = [...h.warnings];
  !k && !s.captureOverlayAssets && p.push(
    "Browser/plugin environment: generated deterministic FFmpeg CLI plan only without local offscreen motion compositing; use the Electron desktop host for local offscreen capture & FFmpeg execution."
  );
  const C = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${h.outputPath}`,
    `# Codec: ${h.videoCodec} (${h.pixelFormat}, alpha=${h.alphaMode}) + ${h.audioCodec}`,
    `# Duration: ${h.durationSeconds.toFixed(2)}s @ ${h.fps} fps (${h.width}x${h.height})`,
    "",
    h.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(h.args, null, 2)
  ];
  return {
    format: n,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: d.outputFileName,
    mimeType: "text/plain",
    content: C.join(`
`),
    validationValid: h.args.length > 0 && h.executable === "ffmpeg",
    validationIssues: [],
    warnings: p,
    metrics: [
      { label: "Codec", value: h.videoCodec },
      { label: "Pixel Format", value: h.pixelFormat },
      { label: "Alpha", value: h.alphaMode },
      { label: "argv Tokens", value: String(h.args.length) }
    ]
  };
}
function Na(t, n, s = {}) {
  const i = s.id ?? `exp_${n}_${t.exportManifests.length + 1}`, o = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Jt.parse({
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
      createdAt: o
    });
  if (n === "fcpxml")
    return Jt.parse({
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
      createdAt: o
    });
  const d = s.provider !== void 0 ? s.provider : Pa, u = d ? d.createDefaultLocalRenderSpec(t, s.localRender) : Oa(t, s.localRender);
  return Jt.parse({
    id: i,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: u,
    createdAt: o
  });
}
const $t = 0.25, Ft = 8, ta = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Es(t, n) {
  const s = Kt(t), i = Kt(n);
  return s.num === i.num && s.den === i.den;
}
function ra(t, n) {
  return Es(t.rate, n) ? { value: t.value, rate: n } : $a(t, n, "nearest");
}
function $n(t) {
  if (!t.selectedClipId) return null;
  for (const n of t.tracks) {
    const s = n.clips.find((i) => i.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function yt(t, n) {
  return ra(t.sourceRange.duration, n).value;
}
function $s(t, n = 15) {
  const s = t.settings.fps, i = Math.max(1, Math.round(s));
  let o = i * n;
  for (const d of t.tracks)
    for (const u of d.clips) {
      const y = u.timelineStart.value + yt(u, s);
      y > o && (o = y);
    }
  return Math.max(i, o);
}
function ya(t, n) {
  if (n === "in")
    return ta.find((i) => i > t + 1e-6) ?? Ft;
  for (let s = ta.length - 1; s >= 0; s--) {
    const i = ta[s];
    if (i < t - 1e-6)
      return i;
  }
  return $t;
}
function Fs(t) {
  const n = t.settings.fps, s = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const o of i.markers)
        if (o.kind === "beat" && o.beat) {
          const d = ra(o.time, n);
          d.value >= 0 && s.push({
            id: o.beat.id,
            frame: d.value,
            time: d,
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
        const d = ra(o.sourceRange.duration, n);
        for (const u of o.beatMarkers) {
          if (u.time.value < 0 || Ya(u.time, d) > 0) continue;
          const y = Ja(o.timelineStart, u.time, n);
          y.value >= 0 && s.push({
            id: u.id,
            frame: y.value,
            time: y,
            isDownbeat: u.isDownbeat,
            strength: u.strength,
            barIndex: u.barIndex,
            beatIndex: u.beatIndex,
            trackId: i.id,
            clipId: o.id
          });
        }
      }
    }
  return s.sort((i, o) => i.frame !== o.frame ? i.frame - o.frame : i.isDownbeat !== o.isDownbeat ? i.isDownbeat ? -1 : 1 : i.strength !== o.strength ? o.strength - i.strength : i.id.localeCompare(o.id)), s;
}
function Ds(t, n, s) {
  const i = Math.max(0, Math.floor(t)), o = Math.max(1, i), d = Math.max(1, Math.round(n)), u = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, y = Math.max(1, Math.round(d * u)), k = [4, 5, 3, 2].find(
    (b) => y >= b && y % b === 0
  ), h = k ?? (y >= 4 ? 4 : Math.max(1, y)), p = [];
  let C = -1;
  for (let b = 0; b <= i; b += y) {
    b !== C && (p.push({
      frame: b,
      pct: Math.min(100, b / o * 100),
      label: Zt(it(b, n)),
      isMajor: !0
    }), C = b);
    for (let x = 1; x < h; x += 1) {
      const M = k ? b + y / k * x : b + Math.round(y * x / h);
      M <= C || M >= b + y || M > i || (p.push({
        frame: M,
        pct: Math.min(100, M / o * 100),
        label: "",
        isMajor: !1
      }), C = M);
    }
  }
  return p;
}
function Rs(t, n = 48) {
  let s = 2166136261;
  for (let d = 0; d < t.length; d++)
    s ^= t.charCodeAt(d), s = Math.imul(s, 16777619);
  const i = [], o = Math.max(8, n);
  for (let d = 0; d < o; d++) {
    s = Math.imul(s ^ d + 1, 1664525) + 1013904223;
    const u = (s >>> 0) % 1e3 / 1e3, y = 0.5 + 0.5 * Math.sin(d / o * Math.PI * 6), k = 0.2 + (0.45 * u + 0.3 * y);
    i.push(Number(Math.min(0.95, Math.max(0.18, k)).toFixed(3)));
  }
  return i;
}
function Fn(t) {
  return Qa(t);
}
function Dn(t, n) {
  return es(t, n);
}
const ja = Object.freeze([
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
]), Rn = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Pn = Object.freeze([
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
function On(t, n = 120, s = 48e3) {
  const i = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, n)), d = Math.round(i * s), u = new Float32Array(d), y = Math.round(60 / o * s), k = Math.round(0.025 * s);
  for (let h = 0; h < d; h += y) {
    const p = Math.min(d, h + k);
    for (let C = h; C < p; C += 1) {
      const b = 1 - (C - h) / k, x = (C - h) / s;
      u[C] = 0.85 * b * Math.sin(2 * Math.PI * 120 * x);
    }
  }
  return u;
}
const Aa = "ovs.workbench.layout.v1", za = 356, Mt = 304, Ps = 580, La = 312, _t = 240, Os = 540, Ba = 260, aa = 168, As = 52, Ht = 8, Ha = 42, zs = 360, Ls = 260, Bs = 300, Wa = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Je(t, n, s) {
  const i = Math.max(n, s), o = Math.round(t);
  return Math.max(n, Math.min(i, o));
}
function Va(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function Hs(t, n, s) {
  const i = (n ? Ht : 0) + (s ? Ht : 0), u = (n ? Mt : 0) + (s ? _t : Ha) + i, y = Math.min(
    zs,
    Math.max(Ls, t - u)
  );
  return t < 480 ? Math.min(y, Math.max(180, Math.floor(t * 0.45))) : y;
}
function sa(t, n, s, i) {
  const o = Number.isFinite(t) && t > 0 ? t : 1440, d = Number.isFinite(n) && n > 0 ? n : 900, u = i?.leftHubActive ?? !0, y = i?.rightDrawerOpen ?? !0, k = (u ? Ht : 0) + (y ? Ht : 0), h = Hs(
    o,
    u,
    y
  ), p = Math.max(
    180,
    Math.min(Ps, Math.floor(o * 0.45))
  ), C = Math.max(
    180,
    Math.min(Os, Math.floor(o * 0.4))
  );
  let b, x, M, z, P, B;
  if (u && y) {
    const F = Math.max(
      0,
      Math.floor(o - k - h)
    ), O = Math.min(Mt, p), w = Math.min(_t, C);
    b = Je(s.leftHubWidth, O, p), x = Je(
      s.rightDrawerWidth,
      w,
      C
    );
    let _ = b + x - F;
    if (_ > 0) {
      const X = Math.max(0, x - w), U = Math.min(_, X);
      x -= U, _ -= U;
    }
    if (_ > 0) {
      const X = Math.max(0, b - O), U = Math.min(_, X);
      b -= U, _ -= U;
    }
    if (_ > 0) {
      const X = Math.min(_, Math.max(0, x - 160));
      x -= X, _ -= X;
    }
    if (_ > 0) {
      const X = Math.min(_, Math.max(0, b - 180));
      b -= X, _ -= X;
    }
    if (_ > 0) {
      const X = Math.min(_, x);
      x -= X, _ -= X, b = Math.max(0, b - _);
    }
    const ie = Math.max(
      0,
      Math.floor(o - x - k - h)
    ), ne = Math.max(
      0,
      Math.floor(o - b - k - h)
    );
    z = Math.max(b, Math.min(p, ie)), M = Math.min(Mt, z), B = Math.max(x, Math.min(C, ne)), P = Math.min(_t, B);
  } else if (u) {
    const F = Math.max(
      0,
      Math.floor(
        o - Ha - k - h
      )
    );
    z = Math.max(
      Math.min(Mt, F),
      Math.min(p, F)
    ), M = Math.min(Mt, z), b = Je(s.leftHubWidth, M, z), B = C, P = Math.min(_t, B), x = Je(s.rightDrawerWidth, P, B);
  } else if (y) {
    const F = Math.max(
      0,
      Math.floor(o - k - h)
    );
    B = Math.max(
      Math.min(_t, F),
      Math.min(C, F)
    ), P = Math.min(_t, B), x = Je(s.rightDrawerWidth, P, B), z = p, M = Math.min(Mt, z), b = Je(s.leftHubWidth, M, z);
  } else
    z = p, M = Math.min(Mt, z), b = Je(s.leftHubWidth, M, z), B = C, P = Math.min(_t, B), x = Je(s.rightDrawerWidth, P, B);
  const H = As + Ht, W = Math.max(
    0,
    Math.floor(d - H - aa)
  ), K = Math.min(
    Bs,
    W
  ), E = Math.max(
    aa,
    Math.floor(d - H - K)
  ), $ = Math.min(aa, E), R = Je(
    s.timelineHeight,
    $,
    E
  );
  return {
    leftHubWidth: b,
    rightDrawerWidth: x,
    timelineHeight: R,
    bounds: {
      leftMin: M,
      leftMax: z,
      rightMin: P,
      rightMax: B,
      timelineMin: $,
      timelineMax: E
    }
  };
}
function Ws() {
  const t = {
    leftHubWidth: za,
    rightDrawerWidth: La,
    timelineHeight: Ba,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const n = window.localStorage.getItem(Aa);
    if (!n) return t;
    const s = JSON.parse(n);
    if (!s || typeof s != "object") return t;
    const i = s, o = typeof i.leftHubWidth == "number" && Number.isFinite(i.leftHubWidth) && i.leftHubWidth > 0 ? Math.round(i.leftHubWidth) : t.leftHubWidth, d = typeof i.rightDrawerWidth == "number" && Number.isFinite(i.rightDrawerWidth) && i.rightDrawerWidth > 0 ? Math.round(i.rightDrawerWidth) : t.rightDrawerWidth, u = typeof i.timelineHeight == "number" && Number.isFinite(i.timelineHeight) && i.timelineHeight > 0 ? Math.round(i.timelineHeight) : t.timelineHeight, y = Va(i.trackDensity) ? i.trackDensity : t.trackDensity;
    return {
      leftHubWidth: o,
      rightDrawerWidth: d,
      timelineHeight: u,
      trackDensity: y
    };
  } catch {
    return t;
  }
}
function Vs(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Aa,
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
function ka() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: n };
}
function An(t, n) {
  const s = n?.leftHubActive ?? !0, i = n?.rightDrawerOpen ?? !0, [o, d] = l.useState(
    () => Ws()
  ), [u, y] = l.useState(() => ka()), [k, h] = l.useState("none"), [p, C] = l.useState(!1);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const U = () => {
      const Y = t.current?.getBoundingClientRect(), J = ka(), ae = Y && Number.isFinite(Y.width) && Y.width > 0 ? Math.round(Y.width) : J.width, re = Y && Number.isFinite(Y.height) && Y.height > 0 ? Math.round(Y.height) : J.height;
      y(
        (ve) => ve.width === ae && ve.height === re ? ve : { width: ae, height: re }
      );
    };
    U(), window.addEventListener("resize", U);
    let L = null;
    return typeof ResizeObserver < "u" && t.current && (L = new ResizeObserver((V) => {
      const Y = V[0];
      if (!Y) return;
      const { width: J, height: ae } = Y.contentRect;
      if (J > 0 && ae > 0) {
        const re = Math.round(J), ve = Math.round(ae);
        y(
          (f) => f.width === re && f.height === ve ? f : { width: re, height: ve }
        );
      }
    }), L.observe(t.current)), () => {
      window.removeEventListener("resize", U), L?.disconnect();
    };
  }, [t]);
  const b = l.useMemo(
    () => sa(
      u.width,
      u.height,
      {
        leftHubWidth: o.leftHubWidth,
        rightDrawerWidth: o.rightDrawerWidth,
        timelineHeight: o.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: i }
    ),
    [
      u.width,
      u.height,
      o.leftHubWidth,
      o.rightDrawerWidth,
      o.timelineHeight,
      s,
      i
    ]
  ), { bounds: x, leftHubWidth: M, rightDrawerWidth: z, timelineHeight: P } = b, B = o.trackDensity, H = Wa[B], W = l.useCallback(
    (U) => {
      d((L) => {
        const V = U(L);
        return Vs(V), V;
      });
    },
    []
  ), K = l.useCallback(
    (U) => {
      Number.isFinite(U) && W((L) => {
        const V = sa(
          u.width,
          u.height,
          {
            leftHubWidth: L.leftHubWidth,
            rightDrawerWidth: L.rightDrawerWidth,
            timelineHeight: L.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: i }
        ), Y = Je(
          U,
          V.bounds.leftMin,
          V.bounds.leftMax
        ), J = s && i && L.rightDrawerWidth > V.rightDrawerWidth ? V.rightDrawerWidth : L.rightDrawerWidth;
        return L.leftHubWidth === Y && L.rightDrawerWidth === J ? L : { ...L, leftHubWidth: Y, rightDrawerWidth: J };
      });
    },
    [u.width, u.height, s, i, W]
  ), E = l.useCallback(() => {
    K(za);
  }, [K]), $ = l.useCallback(
    (U) => {
      Number.isFinite(U) && W((L) => {
        const V = sa(
          u.width,
          u.height,
          {
            leftHubWidth: L.leftHubWidth,
            rightDrawerWidth: L.rightDrawerWidth,
            timelineHeight: L.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: i }
        ), Y = Je(
          U,
          V.bounds.rightMin,
          V.bounds.rightMax
        ), J = s && i && L.leftHubWidth > V.leftHubWidth ? V.leftHubWidth : L.leftHubWidth;
        return L.rightDrawerWidth === Y && L.leftHubWidth === J ? L : { ...L, leftHubWidth: J, rightDrawerWidth: Y };
      });
    },
    [u.width, u.height, s, i, W]
  ), R = l.useCallback(() => {
    $(La);
  }, [$]), F = l.useCallback(
    (U) => {
      if (!Number.isFinite(U)) return;
      const L = Je(
        U,
        x.timelineMin,
        x.timelineMax
      );
      W(
        (V) => V.timelineHeight === L ? V : { ...V, timelineHeight: L }
      );
    },
    [x.timelineMin, x.timelineMax, W]
  ), O = l.useCallback(() => {
    const U = Je(
      Ba,
      x.timelineMin,
      x.timelineMax
    );
    W((L) => ({ ...L, timelineHeight: U }));
  }, [x.timelineMin, x.timelineMax, W]), w = l.useCallback(
    (U) => {
      Va(U) && W(
        (L) => L.trackDensity === U ? L : { ...L, trackDensity: U }
      );
    },
    [W]
  ), _ = l.useCallback(() => {
    h((U) => U === "preview" ? "none" : "preview");
  }, []), ie = l.useCallback(() => {
    h((U) => U === "timeline" ? "none" : "timeline");
  }, []), ne = l.useCallback(() => {
    h("none");
  }, []), X = l.useMemo(
    () => ({
      "--aio-left-hub-width": `${M}px`,
      "--aio-right-drawer-width": `${z}px`,
      "--aio-timeline-height": `${P}px`,
      "--aio-track-row-height": `${H}px`
    }),
    [M, z, P, H]
  );
  return {
    leftHubWidth: M,
    rightDrawerWidth: z,
    timelineHeight: P,
    trackDensity: B,
    trackRowHeight: H,
    bounds: x,
    expandedZone: k,
    isResizing: p,
    layoutStyle: X,
    setLeftHubWidth: K,
    resetLeftHubWidth: E,
    setRightDrawerWidth: $,
    resetRightDrawerWidth: R,
    setTimelineHeight: F,
    resetTimelineHeight: O,
    setTrackDensity: w,
    toggleExpandPreview: _,
    toggleExpandTimeline: ie,
    restoreExpandedZone: ne,
    setIsResizing: C
  };
}
const Us = 16;
function zn({
  testId: t,
  orientation: n,
  ariaLabel: s,
  value: i,
  min: o,
  max: d,
  reverseDelta: u = !1,
  stepPx: y = Us,
  title: k,
  onResizeStart: h,
  onResize: p,
  onResizeEnd: C,
  onReset: b
}) {
  const [x, M] = l.useState(!1), z = l.useRef(null), P = l.useRef(null), B = l.useRef({
    min: o,
    max: d,
    reverseDelta: u,
    orientation: n,
    onResize: p,
    onResizeEnd: C
  });
  B.current = {
    min: o,
    max: d,
    reverseDelta: u,
    orientation: n,
    onResize: p,
    onResizeEnd: C
  };
  const H = l.useCallback(() => {
    const E = z.current;
    if (E) {
      if (z.current = null, P.current = null, E.cleanup(), E.captureElement && typeof E.captureElement.releasePointerCapture == "function")
        try {
          E.captureElement.releasePointerCapture(E.pointerId);
        } catch {
        }
      M(!1), B.current.onResizeEnd?.();
    }
  }, []);
  l.useEffect(() => () => {
    H();
  }, [H]);
  const W = (E) => {
    if (typeof E.button == "number" && E.button !== 0) return;
    E.preventDefault(), E.stopPropagation(), H();
    const $ = E.currentTarget, R = E.pointerId;
    if (P.current = R, typeof $.setPointerCapture == "function")
      try {
        $.setPointerCapture(R);
      } catch {
      }
    const F = n === "vertical" ? E.clientX : E.clientY, O = i, w = (ie) => {
      const ne = ie;
      if (P.current !== null && typeof ne.pointerId == "number" && ne.pointerId !== P.current)
        return;
      const X = B.current, U = X.orientation === "vertical" ? ne.clientX : ne.clientY;
      if (!Number.isFinite(U)) return;
      const L = U - F, V = X.reverseDelta ? -L : L, Y = Math.max(
        X.min,
        Math.min(Math.max(X.min, X.max), Math.round(O + V))
      );
      X.onResize(Y);
    }, _ = (ie) => {
      ie.type !== "blur" && P.current !== null && typeof ie.pointerId == "number" && ie.pointerId !== P.current || H();
    };
    typeof window < "u" && (window.addEventListener("pointermove", w), window.addEventListener("pointerup", _), window.addEventListener("pointercancel", _), window.addEventListener("blur", _)), z.current = {
      startPos: F,
      startValue: O,
      pointerId: E.pointerId,
      captureElement: $,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), window.removeEventListener("blur", _));
      }
    }, M(!0), h?.();
  }, K = (E) => {
    let $ = 0;
    if (n === "vertical" ? E.key === "ArrowRight" ? $ = 1 : E.key === "ArrowLeft" && ($ = -1) : E.key === "ArrowDown" ? $ = 1 : E.key === "ArrowUp" && ($ = -1), $ === 0) return;
    E.preventDefault();
    const R = (u ? -$ : $) * y, F = Math.max(
      o,
      Math.min(Math.max(o, d), Math.round(i + R))
    );
    p(F);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": n,
      "aria-label": s,
      "aria-valuemin": o,
      "aria-valuemax": Math.max(o, d),
      "aria-valuenow": Math.round(i),
      tabIndex: 0,
      title: k ?? s,
      "data-testid": t,
      "data-dragging": x ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${x ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: W,
      onKeyDown: K,
      onDoubleClick: (E) => {
        E.preventDefault(), E.stopPropagation(), b();
      }
    }
  );
}
function Zs(t, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Ks(t, n, s, i, o, d) {
  if (d > 0)
    return `Orca Bots · Needs Me ${d}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const u = s?.liveSyncPhase;
  return u === "bots_active" || i > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(i, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(i, s?.connectedBotNames.length ?? 0)} live` : u === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : u === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Gs(t, n) {
  const s = n?.status ?? "not_connected", i = n?.branch ? ` · ${n.branch}` : "", o = n?.pendingChangeSummary?.length ?? 0;
  switch (s) {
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
function Ln({
  projectName: t,
  locale: n,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: o = null,
  splitCompareOpen: d = !1,
  pluginProposalsOpen: u = !1,
  orcaConnection: y,
  orcaHostProbe: k,
  activeBotCount: h,
  pendingProposalCount: p,
  pendingNeedsMeCount: C = 0,
  githubBinding: b,
  orcaPopoverOpen: x,
  githubPopoverOpen: M,
  systemPopoverOpen: z,
  onRenameProject: P,
  onToggleOrcaPopover: B,
  onToggleGitHubPopover: H,
  onToggleSplitCompare: W,
  onTogglePluginProposals: K,
  onOpenExportModal: E,
  onToggleLocale: $,
  onToggleSystemPopover: R
}) {
  const [F, O] = l.useState(!1), [w, _] = l.useState(t), ie = () => {
    O(!1);
    const V = w.trim();
    V && V !== t ? P(V) : _(t);
  }, ne = Zs(k, y), X = Ks(
    n,
    k,
    y,
    h,
    p,
    C
  ), U = Gs(n, b), L = p + C;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          F ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: w,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (V) => _(V.target.value),
              onBlur: ie,
              onKeyDown: (V) => {
                V.key === "Enter" && ie(), V.key === "Escape" && (_(t), O(!1));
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
                _(t), O(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${ne}`, "aria-hidden": "true" }),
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
              className: `aio-pill-btn ${u ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": u,
              "aria-haspopup": "dialog",
              onClick: K,
              children: /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? `待采纳提案 / Needs Me (${L})` : `Proposals / Needs Me (${L})` })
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
              onClick: W,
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
              onClick: E,
              children: n === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${z ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": z,
              "aria-haspopup": "dialog",
              title: n === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: R,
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
              className: `aio-pill-btn ${x ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": x,
              "aria-haspopup": "dialog",
              onClick: B,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${ne}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: X })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${M ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": M,
              "aria-haspopup": "dialog",
              onClick: H,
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
              onClick: E,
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
              onClick: $,
              children: n === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${z ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": z,
              "aria-haspopup": "dialog",
              title: n === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: R,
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
const Xs = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function qs(t, n, s) {
  const i = s?.x ?? 0.5, o = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + n * 110 + i * 80),
      y: Math.round(555 + o * 24)
    };
  const d = Xs[t] ?? { x: 480 + n * 90, y: 260 };
  return {
    x: Math.round(d.x + (i - 0.5) * 90),
    y: Math.round(d.y + (o - 0.5) * 40)
  };
}
function Ys(t, n, s) {
  if (t && typeof t.querySelector == "function") {
    const i = n.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (o) {
      const d = t.getBoundingClientRect(), u = o.getBoundingClientRect();
      if (u.width > 0 && u.height > 0) {
        const y = n.relativeOffset?.x ?? 0.5, k = n.relativeOffset?.y ?? 0.5, h = u.left - d.left + u.width * y, p = u.top - d.top + u.height * k, C = Math.max(24, d.width - 320), b = Math.max(24, d.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(C, h))),
          y: Math.round(Math.max(12, Math.min(b, p)))
        };
      }
    }
  }
  return qs(n.targetAnchor, s, n.relativeOffset);
}
function Ua(t, n) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const i = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return n - s <= i;
}
function Bn({
  presence: t,
  containerRef: n,
  hidden: s = !1,
  nowMs: i
}) {
  const [o, d] = l.useState(
    () => i ?? Date.now()
  ), [u, y] = l.useState(0), k = i ?? o;
  l.useEffect(() => {
    if (i !== void 0 || t.length === 0) return;
    d(Date.now());
    const p = setInterval(() => {
      d(Date.now());
    }, 1e3);
    return () => clearInterval(p);
  }, [i, t]), l.useEffect(() => {
    if (typeof window > "u") return;
    const p = () => y((b) => b + 1);
    window.addEventListener("resize", p);
    const C = typeof requestAnimationFrame == "function" ? requestAnimationFrame(p) : null;
    return () => {
      window.removeEventListener("resize", p), C !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(C);
    };
  }, [t, s]);
  const h = l.useMemo(
    () => t.filter((p) => Ua(p, k)).map((p, C) => ({
      bot: p,
      point: Ys(n?.current, p, C)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, k, n, u]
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
      children: h.map(({ bot: p, point: C }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${p.status}`,
          "data-testid": `bot-cursor-${p.botId}`,
          "data-bot-role": p.role,
          "data-target-anchor": p.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${C.x}px, ${C.y}px, 0)`,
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
                    fill: p.colorHex,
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
                  background: p.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: p.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: p.actionBubbleZh })
                ]
              }
            )
          ]
        },
        p.botId
      ))
    }
  );
}
const Js = 8, Lt = 0.05, Qs = 184;
function Ca(t) {
  let n = !0, s = !1;
  const i = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, o = (k) => {
    n && t.onMove(k);
  }, d = () => {
    t.windowTarget.removeEventListener("pointermove", o), t.windowTarget.removeEventListener("pointerup", y), t.windowTarget.removeEventListener("pointercancel", u), t.windowTarget.removeEventListener("blur", u), t.windowTarget.removeEventListener("lostpointercapture", u), t.captureTarget?.removeEventListener("lostpointercapture", u);
  }, u = () => {
    if (n) {
      n = !1, d();
      try {
        t.onAbort();
      } finally {
        i();
      }
    }
  }, y = () => {
    if (n) {
      n = !1, d();
      try {
        t.onCommit();
      } catch (k) {
        t.onCommitError?.(k);
      } finally {
        i();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", o), t.windowTarget.addEventListener("pointerup", y), t.windowTarget.addEventListener("pointercancel", u), t.windowTarget.addEventListener("blur", u), t.windowTarget.addEventListener("lostpointercapture", u), t.captureTarget?.addEventListener("lostpointercapture", u), {
    isActive: () => n,
    dispose: () => {
      u();
    }
  };
}
function en() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (n, s, i) => n === "Enter" ? t ? !1 : (t = !0, s(), !0) : n === "Escape" ? t ? !1 : (t = !0, i(), !0) : !1,
    handleExplicitSave: (n) => t ? !1 : (t = !0, n(), !0),
    handleBlur: (n, s) => t || n ? !1 : (t = !0, s(), !0)
  };
}
function tn(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const n = t.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function an(t, n) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, i = /* @__PURE__ */ new Map();
  for (const o of t) {
    s[o.kind] += 1;
    const d = s[o.kind];
    if (o.kind === "video") {
      const u = `V${d}`;
      i.set(o.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: n === "zh-CN" ? d === 1 ? "V1 主画面" : `${u} 叠加画面` : `${u} Video`
      });
    } else if (o.kind === "take-candidates") {
      const u = `T${d}`;
      i.set(o.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: n === "zh-CN" ? `${u} 候选镜头` : `${u} Takes`
      });
    } else if (o.kind === "audio") {
      const u = `A${d}`;
      i.set(o.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: n === "zh-CN" ? d === 1 ? "A1 音乐节拍" : `${u} 辅助音频` : `${u} Audio`
      });
    } else {
      const u = `S${d}`;
      i.set(o.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: n === "zh-CN" ? `${u} 字幕轨` : `${u} Captions`
      });
    }
  }
  return i;
}
function sn(t) {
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
function nn(t, n) {
  const s = Math.max(1, yt(t, n)), o = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const u = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, u);
  }
  const d = t.metadata?.mediaDurationFrames;
  return typeof d == "number" && Number.isFinite(d) && d > 0 ? Math.max(o, Math.round(d)) : o;
}
function on(t, n) {
  const s = t >= 0 ? "+" : "", i = (t / Math.max(1, n)).toFixed(2);
  return `${s}${t}f / ${s}${i}s`;
}
function wa(t) {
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
function Hn({
  locale: t,
  project: n,
  tracks: s,
  playhead: i,
  selectedClipId: o,
  botPresence: d,
  botActions: u,
  canUndo: y = !1,
  canRedo: k = !1,
  lastTimelineError: h = null,
  nowMs: p,
  onSelectClip: C,
  onScrubPlayhead: b,
  onSplitAtPlayhead: x,
  onSplitClipAtFrame: M,
  onMoveClip: z,
  onTrimClip: P,
  onRippleDeleteClip: B,
  onCloseTrackGaps: H,
  onSnapCutsToBeats: W,
  onToggleTrackSolo: K,
  onToggleTrackMute: E,
  onToggleTrackLock: $,
  onAddVideoTrack: R,
  onAddAudioTrack: F,
  onInsertMediaClip: O,
  onUpsertSubtitleCue: w,
  onUndo: _,
  onRedo: ie,
  onBeginTimelineTransaction: ne,
  onEndTimelineTransaction: X,
  trackDensity: U,
  onChangeTrackDensity: L,
  isExpanded: V = !1,
  onToggleExpand: Y
}) {
  const [J, ae] = l.useState("select"), [re, ve] = l.useState(!0), [f, ge] = l.useState(1), [Se, Re] = l.useState("standard"), Ie = U ?? Se, Oe = l.useCallback(
    (r) => {
      L ? L(r) : Re(r);
    },
    [L]
  ), pe = l.useCallback((r) => {
    if (!Number.isFinite(r)) return 1;
    const S = Math.max($t, Math.min(Ft, r)), a = Math.round(S / Lt) * Lt, m = Math.max($t, Math.min(Ft, a));
    return Number(m.toFixed(2));
  }, []), [Te, T] = l.useState(!1), [ce, Pe] = l.useState(null), [$e, ke] = l.useState(
    null
  ), [be, Me] = l.useState(null), [xe, fe] = l.useState(null), [He, Ce] = l.useState(null), [we, Ee] = l.useState(
    () => p ?? Date.now()
  ), Fe = l.useRef(null), Ue = l.useRef(null), Ae = l.useRef(null), Le = l.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Be = l.useRef(null), g = l.useRef(null), te = l.useRef(null);
  te.current = be;
  const se = l.useRef(null);
  se.current = xe;
  const me = l.useRef(
    en()
  ), N = l.useRef(null), G = l.useRef(null), oe = p ?? we;
  l.useEffect(() => {
    if (p !== void 0 || d.length === 0) return;
    Ee(Date.now());
    const r = setInterval(() => {
      Ee(Date.now());
    }, 1e3);
    return () => clearInterval(r);
  }, [p, d]), l.useEffect(() => () => {
    N.current?.dispose(), N.current = null, Be.current && clearTimeout(Be.current), g.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(g.current);
  }, []);
  const q = l.useCallback((r) => {
    Ce(r), Be.current && clearTimeout(Be.current), Be.current = setTimeout(() => {
      Ce(null);
    }, 3200);
  }, []);
  l.useEffect(() => {
    if (!h) {
      G.current = null;
      return;
    }
    h !== G.current && (G.current = h, q(h));
  }, [h, q]);
  const Z = n.settings.fps, Ne = $s(n, 15), Q = f < 1 ? Math.max(Ne, Math.round(Ne / f)) : Ne, Xe = l.useMemo(
    () => s.reduce((r, S) => r + S.clips.length, 0),
    [s]
  ) === 0, We = l.useMemo(
    () => an(s, t),
    [s, t]
  ), ze = l.useMemo(() => Fs(n), [n]), Ke = l.useMemo(
    () => ze.filter((r) => r.isDownbeat).map((r) => r.frame),
    [ze]
  ), tt = l.useMemo(
    () => ts(n),
    [n]
  ), jt = l.useMemo(
    () => Ds(Q, Z, f),
    [Q, Z, f]
  ), pt = Math.min(
    100,
    Math.max(0, i.value / Math.max(1, Q) * 100)
  );
  Le.current = { zoom: f, displayTotalFrames: Q, playheadPct: pt };
  const qe = l.useCallback(
    (r, S) => {
      const a = r.getBoundingClientRect(), m = Fe.current?.getBoundingClientRect() ?? null, D = r.scrollLeft, I = r.clientWidth > 0 ? r.clientWidth : a.width, j = m && m.width > 0 ? Math.max(0, m.left - a.left + D) : Qs, le = m && m.width > 0 ? m.width : r.scrollWidth > j ? r.scrollWidth - j : I > j ? Math.max(
        1,
        (S > 1 ? I * S : I) - j
      ) : 0, _e = r.scrollWidth > I ? r.scrollWidth - I : S > 1 && I > 0 ? Math.max(0, Math.round(I * S) - I) : 0;
      return {
        scrollRect: a,
        rulerRect: m,
        oldScrollLeft: D,
        viewportWidth: I,
        gutterWidth: j,
        trackWidth: le,
        maxScrollLeft: _e
      };
    },
    []
  ), dt = l.useCallback(
    (r) => {
      const S = Ue.current;
      if (!S) return;
      const a = Le.current, m = qe(S, a.zoom);
      if (m.trackWidth <= 0) return;
      let D;
      if (typeof r == "number" && Number.isFinite(r))
        D = r;
      else {
        const _e = m.scrollRect.left + m.gutterWidth - m.oldScrollLeft + a.playheadPct / 100 * m.trackWidth, Ze = m.scrollRect.left + m.gutterWidth, rt = m.scrollRect.left + m.viewportWidth;
        _e >= Ze && _e <= rt ? D = _e : D = Ze + Math.max(0, rt - Ze) / 2;
      }
      const I = D - m.scrollRect.left - m.gutterWidth, le = (m.oldScrollLeft + I) / m.trackWidth * Math.max(1, a.displayTotalFrames);
      Ae.current = {
        anchorFrame: le,
        anchorViewportOffset: I,
        gutterWidth: m.gutterWidth
      };
    },
    [qe]
  ), Ge = l.useCallback(
    (r, S) => {
      Ae.current || dt(S), ge((a) => {
        const m = typeof r == "function" ? r(a) : r;
        return pe(m);
      });
    },
    [dt, pe]
  );
  l.useLayoutEffect(() => {
    const r = Ae.current;
    if (!r) return;
    Ae.current = null;
    const S = Ue.current;
    if (!S) return;
    const a = qe(S, f);
    if (a.trackWidth <= 0) return;
    const D = r.anchorFrame / Math.max(1, Q) * a.trackWidth - r.anchorViewportOffset, I = Math.max(
      0,
      Math.min(a.maxScrollLeft, Math.round(D))
    );
    S.scrollLeft = I;
  }, [f, Q, qe]), l.useEffect(() => {
    const r = Ue.current;
    if (!r) return;
    const S = (a) => {
      if (!(a.ctrlKey || a.metaKey)) return;
      a.preventDefault();
      const m = a.deltaY < 0, D = m ? 1.2 : 1 / 1.2;
      Ge((I) => {
        let j = pe(I * D);
        return m && j <= I && I < Ft ? j = pe(I + Lt) : !m && j >= I && I > $t && (j = pe(I - Lt)), j;
      }, a.clientX);
    };
    return r.addEventListener("wheel", S, { passive: !1 }), () => {
      r.removeEventListener("wheel", S);
    };
  }, [pe, Ge]);
  const ht = l.useCallback(
    (r) => {
      const S = r && r > 0 ? r : Fe.current?.getBoundingClientRect().width || 960, a = Math.max(1, Q / Math.max(1, Z));
      return Math.max(10, S / a);
    },
    [Q, Z]
  ), bt = l.useCallback(
    (r) => {
      const S = [];
      for (const a of s)
        for (const m of a.clips) {
          if (r && m.id === r) continue;
          const D = m.timelineStart.value, I = D + yt(m, Z);
          S.push(D, I);
        }
      return S;
    },
    [s, Z]
  ), Ye = l.useCallback(
    (r, S) => as({
      rawFrame: r,
      snappingEnabled: re,
      snapTolerancePx: Js,
      zoomPxPerSec: ht(S?.laneWidthPx),
      fps: Z,
      playheadFrame: S?.excludePlayhead ? -1 : i.value,
      clipEdgeFrames: bt(S?.excludeClipId),
      downbeatFrames: Ke
    }),
    [
      re,
      ht,
      Z,
      i.value,
      bt,
      Ke
    ]
  ), Ve = l.useCallback(
    (r) => r ? s.find((S) => S.clips.some((a) => a.id === r)) ?? null : null,
    [s]
  ), je = l.useCallback(
    (r) => {
      if (!r || !r.locked) return !1;
      const a = We.get(r.id)?.shortLabel ?? r.name;
      return q(
        t === "zh-CN" ? `「${a}」轨道已锁定，请先解锁后再编辑` : `Track "${a}" is locked. Unlock it before editing.`
      ), !0;
    },
    [We, q, t]
  ), at = l.useCallback(() => {
    if (!o) return;
    const r = Ve(o);
    je(r) || x(o);
  }, [o, Ve, je, x]), kt = l.useCallback(() => {
    if (!o || !B) return;
    const r = Ve(o);
    je(r) || (B(o), q(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    B,
    Ve,
    je,
    q,
    t
  ]), xt = l.useCallback(() => {
    const r = Ve(o), S = r && r.kind === "video" ? r : s.find((a) => a.kind === "video") ?? s[0];
    S && (je(S) || H(S.id));
  }, [o, Ve, s, je, H]);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const r = (S) => {
      if (tn(S.target)) return;
      const a = S.key.toLowerCase();
      if ((S.metaKey || S.ctrlKey) && a === "b") {
        S.preventDefault(), at();
        return;
      }
      if (!(S.metaKey || S.ctrlKey || S.altKey)) {
        if (S.shiftKey && a === "z") {
          S.preventDefault(), ge(1);
          return;
        }
        if (a === "a" || a === "v") {
          S.preventDefault(), ae("select"), Pe(null);
          return;
        }
        if (a === "b") {
          S.preventDefault(), ae("blade");
          return;
        }
        if (a === "n") {
          S.preventDefault(), ve((m) => !m);
          return;
        }
        (S.key === "Delete" || S.key === "Backspace") && o && B && (S.preventDefault(), kt());
      }
    };
    return window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r);
  }, [
    at,
    kt,
    o,
    B
  ]);
  const Ct = l.useCallback(
    (r, S) => {
      const a = Math.max(1, S.width), m = Math.min(1, Math.max(0, (r - S.left) / a)), D = Math.min(Ne, Math.round(m * Q)), I = Ye(D, {
        excludePlayhead: !0,
        laneWidthPx: a
      });
      ke(I.guideFrame), b(it(I.frame, Z));
    },
    [Ne, Q, Ye, b, Z]
  ), Rt = (r) => {
    if (r.button !== 0) return;
    const S = Fe.current;
    if (!S) return;
    r.preventDefault(), N.current?.dispose(), N.current = null;
    let a = null;
    const m = () => {
      g.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(g.current), g.current = null), a = null;
    }, D = () => {
      g.current = null, !(a === null || !Fe.current) && (Ct(a, Fe.current.getBoundingClientRect()), a = null);
    }, I = Ca({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: ne,
      onEndTransaction: () => {
        N.current = null, X?.();
      },
      onMove: (j) => {
        a = j.clientX, typeof requestAnimationFrame == "function" ? g.current === null && (g.current = requestAnimationFrame(D)) : D();
      },
      onCommit: () => {
        const j = a;
        m(), j !== null && Fe.current && Ct(j, Fe.current.getBoundingClientRect()), ke(null);
      },
      onAbort: () => {
        m(), ke(null);
      },
      onCommitError: (j) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", j);
      }
    });
    N.current = I;
    try {
      const j = S.getBoundingClientRect();
      Ct(r.clientX, j);
    } catch (j) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", j), I.dispose();
    }
  }, ct = (r, S, a, m) => {
    if (r.button !== 0 || J === "blade" && S === "move" || (r.stopPropagation(), je(a))) return;
    N.current?.dispose(), N.current = null;
    const I = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), j = Math.max(1, I?.width ?? 960), le = m.timelineStart.value, _e = Math.max(1, yt(m, Z)), Ze = le + _e, rt = Math.max(0, m.sourceRange.startTime.value), At = nn(m, Z);
    let ut = 0, de;
    if (a.kind === "video" || a.kind === "subtitle")
      for (const he of a.clips) {
        if (he.id === m.id) continue;
        const ee = he.timelineStart.value, St = ee + yt(he, Z);
        St <= le && St > ut && (ut = St), ee >= Ze && (de === void 0 || ee < de) && (de = ee);
      }
    C(m.id);
    const De = {
      kind: S,
      clipId: m.id,
      sourceTrackId: a.id,
      sourceTrackKind: a.kind,
      startClientX: r.clientX,
      origStartFrame: le,
      origDurationFrames: _e,
      origSourceInFrame: rt,
      mediaDurationFrames: At,
      minNeighborStartFrame: ut,
      maxNeighborEndFrame: de,
      laneWidthPx: j,
      currentStartFrame: le,
      currentDurationFrames: _e,
      targetTrackId: a.id,
      targetTrackKind: a.kind,
      deltaFrames: 0
    };
    Me(De), te.current = De;
    const ye = (he) => {
      const ee = te.current;
      if (!ee) return;
      const St = he.clientX - ee.startClientX, qt = Math.round(St / ee.laneWidthPx * Q);
      if (ee.kind === "move") {
        const It = Math.max(0, ee.origStartFrame + qt), vt = Ye(It, {
          excludeClipId: ee.clipId,
          laneWidthPx: ee.laneWidthPx
        });
        ke(vt.guideFrame);
        let nt = ee.targetTrackId, lt = ee.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Ga = document.elementsFromPoint(
            he.clientX,
            he.clientY
          );
          for (const Xa of Ga) {
            const ca = Xa.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ca) {
              const Yt = s.find((qa) => qa.id === ca);
              Yt && (nt = Yt.id, lt = Yt.kind);
              break;
            }
          }
        }
        const zt = {
          ...ee,
          currentStartFrame: vt.frame,
          targetTrackId: nt,
          targetTrackKind: lt,
          deltaFrames: vt.frame - ee.origStartFrame
        };
        te.current = zt, Me(zt);
      } else if (ee.kind === "trim-in") {
        const It = ee.origStartFrame + qt, vt = Ye(It, {
          excludeClipId: ee.clipId,
          laneWidthPx: ee.laneWidthPx
        }), nt = pa({
          edge: "in",
          currentStartFrame: ee.origStartFrame,
          currentEndFrame: ee.origStartFrame + ee.origDurationFrames,
          currentSourceInFrame: ee.origSourceInFrame,
          currentSourceOutFrame: ee.origSourceInFrame + ee.origDurationFrames,
          mediaDurationFrames: ee.mediaDurationFrames,
          requestedFrame: vt.frame,
          fps: Z,
          minStartFrame: ee.minNeighborStartFrame
        });
        ke(vt.snapped ? nt.clampedFrame : null);
        const lt = {
          ...ee,
          currentStartFrame: nt.nextStartFrame,
          currentDurationFrames: nt.nextEndFrame - nt.nextStartFrame,
          deltaFrames: nt.nextStartFrame - ee.origStartFrame
        };
        te.current = lt, Me(lt);
      } else {
        const It = ee.origStartFrame + ee.origDurationFrames, vt = It + qt, nt = Ye(vt, {
          excludeClipId: ee.clipId,
          laneWidthPx: ee.laneWidthPx
        }), lt = pa({
          edge: "out",
          currentStartFrame: ee.origStartFrame,
          currentEndFrame: It,
          currentSourceInFrame: ee.origSourceInFrame,
          currentSourceOutFrame: ee.origSourceInFrame + ee.origDurationFrames,
          mediaDurationFrames: ee.mediaDurationFrames,
          requestedFrame: nt.frame,
          fps: Z,
          maxEndFrame: ee.maxNeighborEndFrame
        });
        ke(nt.snapped ? lt.clampedFrame : null);
        const zt = {
          ...ee,
          currentDurationFrames: lt.nextEndFrame - lt.nextStartFrame,
          deltaFrames: lt.nextEndFrame - It
        };
        te.current = zt, Me(zt);
      }
    }, et = Ca({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: ne,
      onEndTransaction: () => {
        N.current = null, X?.();
      },
      onMove: ye,
      onAbort: () => {
        te.current = null, Me(null), ke(null);
      },
      onCommit: () => {
        const he = te.current;
        if (te.current = null, Me(null), ke(null), !!he)
          if (he.kind === "move") {
            const ee = s.find(
              (St) => St.id === he.targetTrackId
            );
            ee && ee.kind !== he.sourceTrackKind ? q(
              t === "zh-CN" ? `「${wa(he.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${he.sourceTrackKind} clip onto ${ee.kind} track`
            ) : ee && ee.locked ? je(ee) : z && (he.currentStartFrame !== he.origStartFrame || he.targetTrackId !== he.sourceTrackId) && z(
              he.clipId,
              he.targetTrackId,
              it(he.currentStartFrame, Z)
            );
          } else he.kind === "trim-in" && P ? he.deltaFrames !== 0 && P(
            he.clipId,
            "in",
            it(he.deltaFrames, Z)
          ) : he.kind === "trim-out" && P && he.deltaFrames !== 0 && P(
            he.clipId,
            "out",
            it(he.deltaFrames, Z)
          );
      },
      onCommitError: (he) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", he), q(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    N.current = et;
  }, wt = (r, S) => {
    const a = S.timelineStart.value, m = Math.max(1, yt(S, Z)), D = a + m, j = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let le;
    if (j && j.width > 0) {
      const rt = Math.min(
        1,
        Math.max(0, (r.clientX - j.left) / j.width)
      );
      le = Math.round(rt * Q);
    } else
      le = Math.round(a + m / 2);
    const _e = Ye(le, {
      excludeClipId: S.id,
      laneWidthPx: j?.width
    }), Ze = ma(Z);
    return m >= Ze * 2 ? Math.min(D - Ze, Math.max(a + Ze, _e.frame)) : Math.min(D - 1, Math.max(a + 1, _e.frame));
  }, Et = (r, S, a) => {
    if (J === "blade") {
      if (r.stopPropagation(), je(S)) return;
      const m = a.timelineStart.value, D = Math.max(1, yt(a, Z)), I = m + D, j = ma(Z), le = ce && ce.clipId === a.id ? ce.frame : wt(r, a);
      if (D < j * 2 || le - m < j || I - le < j) {
        q(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${j} 帧` : `Cannot split: both resulting segments must be at least ${j} frames`
        ), Pe(null);
        return;
      }
      M ? M(a.id, le) : (b(it(le, Z)), x(a.id)), Pe(null);
      return;
    }
    C(a.id);
  }, c = (r, S, a) => {
    if (!O) return;
    const m = r.kind === "audio" ? "audio" : "video", D = S ? s.find((j) => j.id === S) : (() => {
      const j = s.filter((_e) => _e.kind === m);
      return j.find((_e) => !_e.locked) ?? j[0];
    })();
    if (!D) return;
    if (D.kind !== m) {
      q(
        t === "zh-CN" ? `「${r.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${wa(D.kind)}」轨道` : `Incompatible track kind for ${r.label}`
      );
      return;
    }
    if (je(D)) return;
    O(D.id, {
      mediaAssetId: r.mediaAssetId,
      label: r.label,
      kind: r.kind,
      atFrame: a ?? i.value,
      durationFrames: Math.min(r.durationFrames, Math.round(Z * 4)),
      mode: "insert"
    });
    const I = We.get(D.id);
    q(
      t === "zh-CN" ? `已将素材插入到 ${I?.shortLabel ?? D.name}` : `Inserted media onto ${I?.shortLabel ?? D.name}`
    );
  }, v = (r, S) => {
    r.preventDefault();
    const a = r.dataTransfer?.getData("application/x-ovs-media");
    if (a)
      try {
        const m = JSON.parse(a), D = r.currentTarget.getBoundingClientRect(), I = D.width > 0 ? Math.min(1, Math.max(0, (r.clientX - D.left) / D.width)) : 0, j = Math.round(I * Q);
        c(m, S.id, j);
      } catch {
      }
  }, A = l.useCallback(() => {
    const r = se.current;
    if (!r || !w) {
      se.current = null, fe(null);
      return;
    }
    const S = r.text.trim();
    if (!S) {
      se.current = null, fe(null);
      return;
    }
    const a = Math.max(0, Math.round(r.startFrame)), m = Math.max(a + 1, Math.round(r.endFrame));
    se.current = null, fe(null), w(r.trackId, r.clipId, {
      id: r.cueId,
      range: ua(
        it(a, Z),
        it(m - a, Z)
      ),
      text: S
    });
  }, [w, Z]), ue = l.useCallback(() => {
    se.current = null, fe(null);
  }, []), st = (r) => {
    if (je(r) || !w) return;
    const S = r.clips[0];
    if (!S) return;
    const a = Math.max(0, i.value), m = Math.max(12, Math.round(Z * 2)), D = `cue_custom_${Date.now().toString(36).slice(-5)}`, I = {
      id: D,
      range: ua(
        it(a, Z),
        it(m, Z)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    w(r.id, S.id, I), me.current.open();
    const j = {
      trackId: r.id,
      clipId: S.id,
      cueId: D,
      text: I.text,
      startFrame: a,
      endFrame: a + m
    };
    se.current = j, fe(j);
  }, Pt = d.filter(
    (r) => Ua(r, oe)
  ), Ot = u.slice(-3).reverse(), Wt = Ot.length > 0 ? Ot.map((r) => ({
    id: r.id,
    name: Tt[r.role].displayNameZh,
    color: Tt[r.role].colorHex,
    text: r.summaryZh
  })) : Pt.map((r) => ({
    id: r.botId,
    name: r.displayNameZh,
    color: r.colorHex,
    text: r.actionBubbleZh
  })), ft = (r) => Pt.find((S) => S.targetAnchor === r) ?? null, Xt = (r) => {
    const S = Rs(r.id, 36), a = S.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${a} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: S.map((m, D) => {
          const I = Math.max(2, m * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: D * 4 + 0.5,
              y: (14 - I) / 2,
              width: 2.5,
              height: I,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            D
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${J === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": J,
      "data-snapping-enabled": re ? "true" : "false",
      "data-track-density": Ie,
      style: {
        "--aio-track-row-height": `${Wa[Ie]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Wt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: t === "zh-CN" ? "多 Bot 就绪，可手动精细剪辑或让 Bots 协作提交提案" : "Bots ready — edit directly or review Bot proposals" }) : Wt.map((r) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              He && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: He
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
                  className: `aio-tool-btn ${J === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": J === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    ae("select"), Pe(null);
                  },
                  children: t === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${J === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": J === "blade",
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
                className: `aio-tool-btn ${re ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": re,
                title: "磁吸对齐开关 (N)",
                onClick: () => ve((r) => !r),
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
                disabled: Xe || !o,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: at,
                children: t === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Xe || !o || !B,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: kt,
                children: t === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Xe,
                onClick: xt,
                children: t === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Xe,
                onClick: W,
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
                disabled: !y || !_,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => _?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !k || !ie,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => ie?.(),
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Te ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Te,
                onClick: () => T((r) => !r),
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
                children: Zt(i)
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
                max: Ne,
                step: 1,
                value: i.value,
                onChange: (r) => b(it(Number(r.target.value), Z))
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
                ].map((r) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Ie === r.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${r.id}`,
                    "aria-pressed": Ie === r.id,
                    title: `${t === "zh-CN" ? r.zh : r.en} (${r.px}px)`,
                    onClick: () => Oe(r.id),
                    children: t === "zh-CN" ? r.zh : r.en
                  },
                  r.id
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
                  disabled: f <= $t,
                  onClick: () => Ge((r) => ya(r, "out")),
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
                  min: $t,
                  max: Ft,
                  step: Lt,
                  value: f,
                  onChange: (r) => Ge(Number(r.target.value))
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
                  disabled: f >= Ft,
                  onClick: () => Ge((r) => ya(r, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(f * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => ge(1),
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${V ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": V,
                title: V ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Y?.(),
                children: V ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Te && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: tt.map((r) => {
            const S = Dt(r.label), a = (r.durationFrames / Math.max(1, Z)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (m) => {
                  m.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(r)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: S }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    a,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${r.mediaAssetId}`,
                      onClick: () => c(r),
                      children: t === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              r.mediaAssetId
            );
          }) })
        ] }),
        Xe && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: t === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: Ue, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: f > 1 ? `${Math.round(f * 100)}%` : "100%" },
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
                      disabled: !R,
                      onClick: () => R?.(),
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
                      disabled: !F,
                      onClick: () => F?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: Fe,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Ne,
                    "aria-valuenow": i.value,
                    tabIndex: 0,
                    onPointerDown: Rt,
                    children: [
                      jt.map((r) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${r.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${r.pct}%` },
                          children: r.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: r.label })
                        },
                        r.frame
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
                          style: { left: `${pt}%` },
                          title: Zt(i)
                        }
                      )
                    ]
                  }
                )
              ] }),
              s.map((r) => {
                const S = We.get(r.id), a = S?.anchor ?? `track:${r.id}`, m = S?.shortLabel ?? r.name, D = ft(a), I = be !== null && be.kind === "move" && be.targetTrackId === r.id && be.sourceTrackId !== r.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${r.locked ? "aio-track-locked" : ""} ${I ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${r.id}`,
                    "data-track-id": r.id,
                    "data-track-kind": r.kind,
                    "data-track-locked": r.locked ? "true" : "false",
                    "data-ovs-target": a,
                    style: D ? {
                      boxShadow: `inset 0 0 0 1.5px ${D.colorHex}`,
                      background: `${D.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: m }),
                          D && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${a}`,
                              style: { background: D.colorHex },
                              children: D.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          r.kind === "subtitle" && w && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => st(r),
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
                              onClick: () => K?.(r.id),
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
                              onClick: () => E(r.id),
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
                              onClick: () => $(r.id),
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
                          onDragOver: (j) => j.preventDefault(),
                          onDrop: (j) => v(j, r),
                          onMouseLeave: () => {
                            ce?.trackId === r.id && Pe(null);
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
                            ze.filter((j) => j.isDownbeat).map((j) => {
                              const le = Math.min(
                                100,
                                j.frame / Math.max(1, Q) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${le}%` },
                                  "aria-hidden": "true"
                                },
                                `${r.id}-${j.id}`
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
                            ce && ce.trackId === r.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, ce.frame / Math.max(1, Q) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${pt}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            r.kind === "subtitle" ? r.clips.flatMap(
                              (j) => j.subtitleCues.map((le) => {
                                const _e = le.range.startTime.value, Ze = Math.max(1, le.range.duration.value), rt = _e / Math.max(1, Q) * 100, At = Math.max(
                                  8,
                                  Ze / Math.max(1, Q) * 100
                                ), ut = xe !== null && xe.cueId === le.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${ut ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${le.id}`,
                                    style: {
                                      left: `${rt}%`,
                                      width: `${At}%`,
                                      opacity: r.muted ? 0.45 : 1
                                    },
                                    onClick: () => C(j.id),
                                    onDoubleClick: (de) => {
                                      if (de.stopPropagation(), je(r)) return;
                                      me.current.open();
                                      const De = {
                                        trackId: r.id,
                                        clipId: j.id,
                                        cueId: le.id,
                                        text: le.text,
                                        startFrame: _e,
                                        endFrame: _e + Ze
                                      };
                                      se.current = De, fe(De);
                                    },
                                    children: ut ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (de) => de.stopPropagation(),
                                        onPointerDown: (de) => de.stopPropagation(),
                                        onBlur: (de) => {
                                          const De = de.relatedTarget, ye = !!(De && de.currentTarget.contains(De));
                                          me.current.handleBlur(
                                            ye,
                                            A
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
                                              value: xe.text,
                                              onChange: (de) => {
                                                const De = de.target.value;
                                                fe((ye) => {
                                                  const et = ye ? { ...ye, text: De } : null;
                                                  return se.current = et, et;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), me.current.handleKeyDown(
                                                  de.key,
                                                  A,
                                                  ue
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
                                              value: xe.startFrame,
                                              onChange: (de) => {
                                                const De = Number(de.target.value);
                                                fe((ye) => {
                                                  const et = ye ? { ...ye, startFrame: De } : null;
                                                  return se.current = et, et;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), me.current.handleKeyDown(
                                                  de.key,
                                                  A,
                                                  ue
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
                                              value: xe.endFrame,
                                              onChange: (de) => {
                                                const De = Number(de.target.value);
                                                fe((ye) => {
                                                  const et = ye ? { ...ye, endFrame: De } : null;
                                                  return se.current = et, et;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), me.current.handleKeyDown(
                                                  de.key,
                                                  A,
                                                  ue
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
                                                me.current.handleExplicitSave(
                                                  A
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
                                        children: le.text
                                      }
                                    )
                                  },
                                  le.id
                                );
                              })
                            ) : r.clips.map((j) => {
                              const le = be?.clipId === j.id, _e = le ? be.currentStartFrame : j.timelineStart.value, Ze = le ? be.currentDurationFrames : Math.max(1, yt(j, Z)), rt = _e / Math.max(1, Q) * 100, At = Math.max(
                                4,
                                Ze / Math.max(1, Q) * 100
                              ), ut = j.id === o, de = `clip:${j.id}`, De = ft(de);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": ut,
                                  "data-testid": `timeline-clip-${j.id}`,
                                  "data-clip-start-frame": _e,
                                  "data-clip-duration-frames": Ze,
                                  "data-ovs-target": de,
                                  className: `timeline-clip ${sn(r.kind)} ${ut ? "clip-selected" : ""} ${le ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${rt}%`,
                                    width: `${At}%`,
                                    opacity: r.muted ? 0.45 : 1,
                                    ...De ? {
                                      borderColor: De.colorHex,
                                      boxShadow: `0 0 0 1.5px ${De.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (ye) => ct(ye, "move", r, j),
                                  onMouseMove: (ye) => {
                                    if (J !== "blade" || r.locked) return;
                                    const et = wt(ye, j);
                                    Pe({
                                      trackId: r.id,
                                      clipId: j.id,
                                      frame: et
                                    });
                                  },
                                  onClick: (ye) => Et(ye, r, j),
                                  onKeyDown: (ye) => {
                                    (ye.key === "Enter" || ye.key === " ") && (ye.preventDefault(), C(j.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${j.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ye) => ct(ye, "trim-in", r, j)
                                      }
                                    ),
                                    j.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${j.id}`,
                                        title: `入场转场 · ${j.transitionIn.presetId} (${j.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          j.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: j.name }),
                                      De && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${j.id}`,
                                          style: { background: De.colorHex },
                                          children: De.displayNameZh
                                        }
                                      )
                                    ] }),
                                    r.kind === "audio" && Xt(j),
                                    j.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${j.id}`,
                                        title: `出场转场 · ${j.transitionOut.presetId} (${j.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          j.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    le && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: on(be.deltaFrames, Z)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${j.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ye) => ct(ye, "trim-out", r, j)
                                      }
                                    )
                                  ]
                                },
                                j.id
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
const rn = {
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
function ln(t, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Za({
  locale: t,
  card: n,
  activePlan: s,
  conflictSession: i,
  autoApprovePolicy: o,
  conflictAuditLog: d,
  rolledBackAuditIds: u = [],
  activeCompareCandidateId: y,
  onSelectOption: k,
  onFreeformReply: h,
  onToggleSplitComparePatch: p,
  onToggleAutoApprovePolicy: C,
  onRollbackConflictAudit: b
}) {
  const [x, M] = l.useState(""), [z, P] = l.useState({}), B = rn[n.triggerKind], H = o ?? ss, W = [...n.options].sort((w, _) => w.recommended && !_.recommended ? -1 : !w.recommended && _.recommended ? 1 : 0), K = s ? Math.round(
    s.steps.reduce((w, _) => {
      const ie = z[_.stepId], ne = ie?.enabledByUser ?? _.enabledByUser, X = !!ie?.downgradeToLocal;
      return !ne || X || _.routeTier !== "external_paid_hero" ? w : w + _.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, E = (w) => {
    w.preventDefault();
    const _ = x.trim();
    _ && (h(n, _), M(""));
  }, $ = i?.candidates[0] ?? null, R = Dt(n.pausedNodeId), F = new Set(u), O = (d ?? []).filter(
    (w) => !F.has(w.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${B.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": B.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? B.badgeZh : B.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${R}` : `Paused: ${R}` })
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
                    (K ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((w) => {
                const _ = z[w.stepId], ie = _?.enabledByUser ?? w.enabledByUser, ne = !!_?.downgradeToLocal, X = ln(w, ne);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${ie ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${w.stepId}`,
                    "data-route-tier": ne ? "local_zero_cost" : w.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ie,
                            onChange: (U) => P((L) => ({
                              ...L,
                              [w.stepId]: {
                                ...L[w.stepId],
                                enabledByUser: U.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: w.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${X.cls}`, children: X.label }),
                        w.routeTier === "external_paid_hero" && !ne && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${w.stepId}`,
                            onClick: () => P((U) => ({
                              ...U,
                              [w.stepId]: {
                                ...U[w.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  w.stepId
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
        n.triggerKind === "multi_bot_conflict_decision" && i && /* @__PURE__ */ e.jsxs(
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
                /* @__PURE__ */ e.jsx("ul", { children: i.failingQcItemsZh.map((w) => /* @__PURE__ */ e.jsx("li", { children: w }, w)) })
              ] }),
              $ && i.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    $.score.weightedTotal,
                    " 分"
                  ] }),
                  p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${y === $.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => p(
                        $.candidateId,
                        $.patchPayload
                      ),
                      children: y === $.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: $.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: $.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: $.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: $.score.narrativeIntegrityScore
                  }
                ].map((w) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: w.label }),
                    /* @__PURE__ */ e.jsx("span", { children: w.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${w.val}%` }
                    }
                  ) })
                ] }, w.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: i.candidates.map((w, _) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      _ + 1,
                      " ",
                      w.origin === "hybrid_merged" ? "融合最优" : w.authorBotIds.map((ie) => Dt(ie)).join(" + "),
                      " · ",
                      w.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      w.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                w.candidateId
              )) }),
              C && /* @__PURE__ */ e.jsx(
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
                        checked: H.mode === "authorized_bot_auto",
                        onChange: (w) => C(w.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      H.mode === "authorized_bot_auto" ? `开启 · >=${H.minOutcomeScore}分且领先+${H.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              O.length > 0 && b && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: O.slice(-2).map((w, _) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  _ + 1,
                  " · ",
                  w.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${w.auditId}`,
                    onClick: () => b(w.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, w.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: W.map((w) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${w.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${w.optionId}`,
            "data-action-type": w.actionType,
            onClick: () => k(n, w, z),
            children: w.labelZh
          },
          w.optionId
        )) }),
        n.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: E, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: x,
              onChange: (w) => M(w.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const dn = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], cn = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function un(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Sa(t) {
  const n = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(n) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(n) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(n) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(n) ? "project" : "file";
}
function mn(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function Wn({
  locale: t,
  demoBusy: n,
  demoStatusMessage: s,
  pendingPatches: i,
  takeProposals: o,
  activeComparePatchId: d,
  activeCompareCandidateId: u = null,
  guardrailMessage: y,
  permissionMode: k = "ask_before_generating",
  budgetGuard: h = Da,
  costLedger: p = [],
  activeExecutionPlan: C = null,
  pendingNeedsMeCards: b = [],
  conflictSessions: x = [],
  autoApprovePolicy: M,
  conflictAuditLog: z = [],
  rolledBackAuditIds: P = [],
  initialCostLedgerOpen: B = !1,
  roomTitle: H = null,
  roomMode: W = "local_builtin_studio",
  orcaConnected: K = !1,
  discoveredBots: E,
  defaultResponderBotId: $ = "director-bot",
  roomMessages: R = [],
  harnessManifest: F,
  continueInOrcaNote: O = null,
  queuedFollowUps: w = [],
  initialTeamMenuOpen: _ = !1,
  initialMoreMenuOpen: ie = !1,
  initialMembersPopoverOpen: ne = !1,
  onSetDefaultResponderBotId: X,
  onOpenManageBotsDrawer: U,
  onOpenImportOrcaGroupWizard: L,
  onOpenCreateTeamTemplateWizard: V,
  onContinueInOrca: Y,
  onSendRoomMessage: J,
  onInterruptTurn: ae,
  onQueueFollowUp: re,
  onRunFourBotDemo: ve,
  onSendInstruction: f,
  onAcceptPatch: ge,
  onRetryPatch: Se,
  onRejectPatch: Re,
  onToggleComparePatch: Ie,
  onPromoteTakeProposal: Oe,
  onChangePermissionMode: pe,
  onUpdateBudgetCap: Te,
  onSelectNeedsMeOption: T,
  onFreeformNeedsMeReply: ce,
  onToggleSplitCompareCandidate: Pe,
  onToggleAutoApprovePolicy: $e,
  onRollbackConflictAudit: ke,
  shotRoutingPreview: be = null,
  onOpenModelSettings: Me
}) {
  const [xe, fe] = l.useState(""), [He, Ce] = l.useState(_), [we, Ee] = l.useState(ie), [Fe, Ue] = l.useState(
    ne
  ), [Ae, Le] = l.useState(B), [Be, g] = l.useState([]), [te, se] = l.useState(!1), [me, N] = l.useState(""), [G, oe] = l.useState(!1), [q, Z] = l.useState(!1), [Ne, Q] = l.useState(!1), [Qe, Xe] = l.useState({}), We = l.useRef(null), ze = l.useRef(null), Ke = l.useRef(null), tt = l.useRef(null), jt = Fa(p), pt = E && E.length > 0 ? E : ns($), qe = W === "orca_linked_group" ? pt.filter(
    (a) => a.origin === "orca_real_bot" && (a.linkState === "linked_ready" || a.linkState === "needs_mcp_setup")
  ) : pt.filter((a) => a.origin === "builtin_local_perspective"), dt = qe.filter(
    (a) => a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused
  ).length, Ge = dt > 0 ? "orca_linked_group" : "local_builtin_studio", ht = qe.find((a) => a.botId === $) ?? qe[0] ?? null, bt = F ?? is({
    roomMode: Ge,
    orcaConnected: K,
    linkedBotCount: dt
  }), Ye = [...R].reverse().find(
    (a) => a.turnTrace && (a.turnTrace.state === "working" || a.turnTrace.state === "thinking" || a.turnTrace.state === "queued")
  ), Ve = () => {
    Ce(!1), Ee(!1), Ue(!1);
  }, je = () => {
    se(!1), Q(!1), oe(!1), Z(!1), Le(!1);
  }, at = He || we || Fe || te || Ne || G || q || Ae;
  l.useEffect(() => {
    if (!at) return;
    const a = (D) => {
      D.key === "Escape" && (Ve(), je());
    }, m = (D) => {
      const I = D.target;
      if (I instanceof Node) {
        if (!We.current?.contains(I)) {
          Ve(), je();
          return;
        }
        ze.current?.contains(I) || Ve(), Ke.current?.contains(I) || je();
      }
    };
    return document.addEventListener("keydown", a), document.addEventListener("mousedown", m), () => {
      document.removeEventListener("keydown", a), document.removeEventListener("mousedown", m);
    };
  }, [at]);
  const kt = (a) => {
    a && (a.style.height = "auto", a.style.height = `${Math.min(120, Math.max(40, a.scrollHeight))}px`);
  }, xt = (a) => {
    fe(a), a.startsWith("/") ? (oe(!0), Q(!1), Z(!1), Le(!1)) : oe(!1), /(?:^|\s)@[^\s"]*$/.test(a) ? (Q(!0), Z(!1), Le(!1)) : Q(!1);
  }, Ct = (a) => {
    const m = a.trim().replace(/^["']|["']$/g, "");
    if (!m) return;
    const D = m.split(/[/\\]/).pop() ?? m, I = {
      attachmentId: `att_${Date.now()}_${Be.length + 1}`,
      kind: Sa(D),
      filePath: m,
      displayName: D
    };
    g(
      (j) => j.some((le) => le.filePath === m) ? j : [...j, I]
    ), N(""), se(!1);
  }, Rt = (a) => {
    a.preventDefault();
    const m = Array.from(a.dataTransfer?.files ?? []);
    if (m.length === 0) return;
    const D = m.map((I, j) => ({
      attachmentId: `att_drop_${Date.now()}_${j}`,
      kind: Sa(I.name),
      filePath: I.path || `/dropped/${I.name}`,
      displayName: I.name,
      ...I.type ? { mimeType: I.type } : {},
      ...Number.isFinite(I.size) ? { sizeBytes: I.size } : {}
    }));
    g((I) => [...I, ...D]);
  }, ct = (a = !1) => {
    const m = xe.trim();
    if (!(!m && Be.length === 0)) {
      if (a && re) {
        re(m), fe(""), tt.current && (tt.current.style.height = "auto");
        return;
      }
      J ? J({
        content: m,
        ...Be.length > 0 ? { attachments: Be } : {}
      }) : f(m), fe(""), g([]), je(), tt.current && (tt.current.style.height = "auto");
    }
  }, wt = (a) => {
    a.preventDefault(), ct(!1);
  }, Et = (a) => {
    a.key === "Enter" && !a.shiftKey && !a.nativeEvent.isComposing && (a.preventDefault(), ct(!!Ye));
  }, c = (a) => {
    const m = a.displayName.replace(/\s+/g, ""), D = xe.replace(
      /(?:^|\s)@[^\s"]*$/,
      (I) => I.startsWith(" ") ? ` @${m} ` : `@${m} `
    );
    fe(
      D === xe ? `${xe}@${m} ` : D
    ), Q(!1);
  }, v = (a) => {
    Xe((m) => ({
      ...m,
      [a]: !m[a]
    }));
  }, A = () => {
    pe?.(k === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, ue = ht ? ht.displayName : "分镜导演", st = bt.mcpServers[0], Pt = H?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ot = Ge === "orca_linked_group" ? `${dt} 位真实 Bot 已连接 · 默认负责人：${ue}` : `本地协作模式 · 默认负责人：${ue}（连接 Orca 后可切换真实团队）`, Wt = new Set(P), ft = [...z].reverse().find((a) => !Wt.has(a.auditId)), Xt = i.length > 0 || o.length > 0, r = R.length > 0 || b.length > 0 || !!(be && be.length > 0) || !!(ft && ke), S = `$${jt.toFixed(2)}/$${mn(
    h.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: We,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Ge,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: ze,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Ge === "orca_linked_group" ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Ge === "orca_linked_group" ? "green" : "muted",
                    title: Ot,
                    "aria-label": Ot
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", title: Pt, children: Pt }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Fe,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${ue}）`,
                    onClick: () => {
                      const a = !Fe;
                      Ve(), Ue(a);
                    },
                    children: [
                      qe.length,
                      " 人"
                    ]
                  }
                ),
                b.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      b.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${He ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": He,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !He;
                      Ve(), Ce(a);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${we ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": we,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const a = !we;
                      Ve(), Ee(a);
                    },
                    children: "···"
                  }
                )
              ] }),
              Fe && /* @__PURE__ */ e.jsxs(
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
                        ue,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Ge === "orca_linked_group" ? `${dt} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    qe.map((a) => {
                      const m = a.botId === ht?.botId, D = a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused, I = D ? "dot-ok" : a.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${m ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${a.botId}`,
                          "data-origin": a.origin,
                          "data-link-state": a.linkState,
                          "data-default-lead": String(m),
                          "data-online-dot": D ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${I}`,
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
                                  X?.(a.botId), Ue(!1);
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
              He && /* @__PURE__ */ e.jsxs(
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
                          Ce(!1), L?.();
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
                          Ce(!1), V?.();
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
                          Ce(!1), U?.();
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
                          Ce(!1), Y?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    st && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${st.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: st.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              we && /* @__PURE__ */ e.jsxs(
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
                        disabled: n,
                        onClick: () => {
                          Ee(!1), ve("brand-15s-flagship");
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
                        disabled: n,
                        onClick: () => {
                          Ee(!1), ve("tech-unboxing-15s");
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
                        disabled: n,
                        onClick: () => {
                          Ee(!1), ve("mood-color-demo");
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
                          Ee(!1), je(), Le((a) => !a);
                        },
                        children: [
                          "费用账本（",
                          S,
                          "）"
                        ]
                      }
                    ),
                    Me && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          Ee(!1), Me();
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
            onClick: Ve,
            children: [
              O && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: O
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
              y && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: y
                }
              ),
              !r && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: dn.map((a) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      J ? J({ content: a }) : f(a);
                    },
                    children: a
                  },
                  a
                )) })
              ] }),
              R.map((a) => {
                const m = a.turnTrace, D = !!Qe[a.messageId];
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
                            children: cn[m.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: a.content }),
                      a.attachments && a.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: a.attachments.map((I) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        I.displayName
                      ] }, I.attachmentId)) }),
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
                            "aria-expanded": D,
                            onClick: () => v(a.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                m.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: D ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        D && /* @__PURE__ */ e.jsx(
                          "ul",
                          {
                            className: "ovs-tool-calls-list",
                            "data-testid": `turn-tool-calls-drawer-${a.messageId}`,
                            children: m.toolCalls.map((I) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                                /* @__PURE__ */ e.jsx("code", { children: I.toolName }),
                                /* @__PURE__ */ e.jsxs("span", { children: [
                                  Math.round(I.durationMs),
                                  "ms"
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                                "参数：",
                                I.argsPreview
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                                "结果：",
                                I.outputSummary
                              ] })
                            ] }, I.callId))
                          }
                        )
                      ] }),
                      m?.artifactLinks && m.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${a.messageId}`,
                          children: m.artifactLinks.map((I) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            I.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            I.labelZh
                          ] }, I.artifactId))
                        }
                      ),
                      m && (m.state === "working" || m.state === "thinking" || m.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${a.messageId}`,
                          onClick: () => ae?.(a.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  a.messageId
                );
              }),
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
                        be.reduce((a, m) => a + m.estimatedCostUsd, 0).toFixed(2)
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: be.map((a, m) => {
                      const D = a.chosenChannel === "local_motion_graphic_ae";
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
                                className: D ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: D ? "本地动效 / AE · $0.00" : `${a.selectedModelIds.map((I) => Dt(I)).join(" + ")} · $${a.estimatedCostUsd.toFixed(2)}`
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
              b.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: b.map((a) => {
                const m = a.conflictId ? x.find(
                  (I) => I.conflictId === a.conflictId
                ) ?? null : null, D = (a.planId && C?.planId === a.planId, C);
                return /* @__PURE__ */ e.jsx(
                  Za,
                  {
                    locale: t,
                    card: a,
                    activePlan: D,
                    conflictSession: m,
                    autoApprovePolicy: M,
                    conflictAuditLog: z,
                    rolledBackAuditIds: P,
                    activeCompareCandidateId: u,
                    onSelectOption: (I, j, le) => T?.(I, j, le),
                    onFreeformReply: (I, j) => ce?.(I, j),
                    onToggleSplitComparePatch: Pe,
                    onToggleAutoApprovePolicy: $e,
                    onRollbackConflictAudit: ke
                  },
                  a.decisionId
                );
              }) }),
              ft && ke && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      ft.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      ft.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => ke(ft.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              r && Xt && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + o.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((a) => {
                    const m = un(a.authorBotId), D = d === a.patchId;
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
                                onClick: () => ge(a.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${D ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${a.patchId}`,
                                onClick: () => Ie(a.patchId),
                                children: D ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${a.patchId}`,
                                onClick: () => Se(a.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${a.patchId}`,
                                onClick: () => Re(a.patchId),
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
                        borderLeftColor: Tt["director-bot"].colorHex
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
                              children: Tt["director-bot"].displayNameZh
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
                            onClick: () => Oe(a.clipId, a.takeId),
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
            ref: Ke,
            className: "ovs-composer-dock",
            "data-testid": "bot-chat-form",
            onSubmit: wt,
            onDragOver: (a) => a.preventDefault(),
            onDrop: Rt,
            children: [
              Ae && /* @__PURE__ */ e.jsxs(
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
                        S
                      ] })
                    ] }),
                    Te && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((a) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${h.runCostCapUsd === a.run ? "aio-btn-active" : ""}`,
                          onClick: () => Te(a.run, a.proj),
                          children: a.label
                        },
                        a.label
                      )),
                      Me && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: Me,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    p.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: p.slice(-6).map((a) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        Dt(a.stepId),
                        " ·",
                        " ",
                        Dt(a.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (a.actualCostUsd ?? a.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, a.entryId)) })
                  ]
                }
              ),
              te && /* @__PURE__ */ e.jsxs(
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
                        value: me,
                        onChange: (a) => N(a.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => Ct(me),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              Ne && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: qe.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `mention-option-${a.botId}`,
                      onClick: () => c(a),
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
              G && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: bt.slashCommands.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${a.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${a.command.slice(1)}`,
                      disabled: !a.available,
                      onClick: () => {
                        fe(`${a.command} `), oe(!1);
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
              q && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: bt.installedSkills.map((a) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${a.skillId}`,
                      onClick: () => {
                        fe(a.triggerPromptZh), Z(!1);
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
                Be.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Be.map((a) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => g(
                                (m) => m.filter(
                                  (D) => D.attachmentId !== a.attachmentId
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
                w.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      w.length,
                      "）：",
                      w[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: tt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${ue}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: xe,
                    onChange: (a) => {
                      xt(a.target.value), kt(a.target);
                    },
                    onKeyDown: Et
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
                            className: `ovs-composer-icon-btn ${te ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              const a = !te;
                              je(), se(a);
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ne ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const a = !Ne;
                              je(), Q(a);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${G ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const a = !G;
                              je(), oe(a);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${q ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const a = !q;
                              je(), Z(a);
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
                            className: `ovs-composer-pill-btn ${k === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": k,
                            "aria-pressed": k === "generate_without_asking",
                            title: k === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: A,
                            children: k === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${Ae ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": Ae,
                            title: `点击展开费用账本（单次上限 $${h.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const a = !Ae;
                              je(), Le(a);
                            },
                            children: S
                          }
                        ),
                        Ye ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => ae?.(Ye.messageId),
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
                              onClick: () => ct(!0),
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
const la = 0.25, da = 4, na = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Ia = [0.5, 1, 1.5, 2, 3], gt = 480, Nt = 270;
function Ma(t) {
  if (!Number.isFinite(t)) return 1;
  const n = Math.max(la, Math.min(da, t));
  return Math.round(n * 100) / 100;
}
function _a(t, n) {
  if (n === "in")
    return na.find((i) => i > t + 1e-4) ?? da;
  for (let s = na.length - 1; s >= 0; s -= 1) {
    const i = na[s];
    if (i < t - 1e-4)
      return i;
  }
  return la;
}
function pn(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function ia(t, n) {
  const s = Kt(t.rate), i = Kt(n);
  return s.num === i.num && s.den === i.den ? t.value : $a(t, n, "nearest").value;
}
function hn(t, n, s) {
  const i = Number.isFinite(s) && s > 0 ? s : 24, o = Math.max(0, ia(n, i)), d = t.filter((h) => h.kind === "subtitle");
  if (d.length === 0) return [];
  const u = d.some((h) => h.solo), y = d.filter(
    (h) => !h.muted && (!u || h.solo)
  ), k = [];
  for (const h of y)
    for (const p of h.clips)
      if (p.enabled)
        for (const C of p.subtitleCues) {
          if (!C.text || C.text.trim().length === 0) continue;
          const b = Math.max(0, ia(C.range.startTime, i)), x = Math.max(1, ia(C.range.duration, i)), M = b + x;
          b <= o && o < M && k.push(C);
        }
  return k;
}
function bn(t, n, s) {
  const i = Math.max(0, ot(s));
  let o = null;
  for (const x of t.tracks)
    if (!(x.kind !== "video" || x.muted)) {
      for (const M of x.clips) {
        if (!M.enabled) continue;
        const z = ot(M.timelineStart), P = z + Math.max(0.04, ot(M.sourceRange.duration));
        if (i >= z - 1e-4 && i <= P + 1e-4) {
          if (M.transitionIn || M.transitionOut) {
            o = M;
            break;
          }
          o || (o = M);
        }
      }
      if (o && (o.transitionIn || o.transitionOut))
        break;
    }
  if (o || (o = n), !o || !o.transitionIn && !o.transitionOut)
    return null;
  const d = ot(o.timelineStart), u = Math.max(0.04, ot(o.sourceRange.duration)), y = d + u;
  if (i < d - 1e-4 || i > y + 1e-4)
    return null;
  const k = t.tracks.find(
    (x) => x.clips.some((M) => M.id === o.id)
  ), h = k ? [...k.clips].sort(
    (x, M) => ot(x.timelineStart) - ot(M.timelineStart)
  ) : [], p = h.findIndex((x) => x.id === o.id), C = p > 0 ? h[p - 1] ?? null : null, b = p >= 0 && p < h.length - 1 ? h[p + 1] ?? null : null;
  if (o.transitionIn) {
    const x = o.transitionIn, M = Math.max(0.04, Math.min(x.durationSec, u * 0.5)), z = i - d;
    if (z >= -1e-4 && z <= M + 1e-4) {
      const P = Math.max(0.02, Math.min(0.98, z / M)), B = ha(x.presetId);
      return {
        edge: "in",
        clipId: o.id,
        transition: x,
        progress: P,
        displayNameZh: B.displayNameZh,
        displayNameEn: B.displayNameEn,
        blendOptions: {
          presetId: x.presetId,
          progress: P,
          easing: x.easing,
          smoothness: x.params?.smoothness,
          strength: x.params?.strength,
          squaresX: x.params?.squaresX,
          squaresY: x.params?.squaresY,
          fromSeed: C?.id,
          toSeed: o.id,
          fadeFromBlack: C === null
        }
      };
    }
  }
  if (o.transitionOut) {
    const x = o.transitionOut, M = Math.max(0.04, Math.min(x.durationSec, u * 0.5)), z = y - M;
    if (i >= z - 1e-4 && i <= y + 1e-4) {
      const P = Math.max(0.02, Math.min(0.98, (i - z) / M)), B = ha(x.presetId);
      return {
        edge: "out",
        clipId: o.id,
        transition: x,
        progress: P,
        displayNameZh: B.displayNameZh,
        displayNameEn: B.displayNameEn,
        blendOptions: {
          presetId: x.presetId,
          progress: P,
          easing: x.easing,
          smoothness: x.params?.smoothness,
          strength: x.params?.strength,
          squaresX: x.params?.squaresX,
          squaresY: x.params?.squaresY,
          fromSeed: o.id,
          toSeed: b?.id,
          fadeToBlack: b === null
        }
      };
    }
  }
  return null;
}
function Ta(t) {
  const n = t?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, i = ks.safeParse(s.templateId);
  if (!i.success) return null;
  const o = Ra(i.data), d = Cs.safeParse({
    ...o.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: i.data,
    nameZh: o.nameZh,
    nameEn: o.nameEn,
    params: d.success ? d.data : o.defaultParams
  };
}
function xn(t, n, s, i) {
  const o = Math.max(0, ot(s));
  let d = null, u = null;
  for (const h of t.tracks)
    if (!(h.kind !== "video" || h.muted)) {
      for (const p of h.clips) {
        if (!p.enabled) continue;
        const C = ot(p.timelineStart), b = Math.max(0.04, ot(p.sourceRange.duration)), x = C + b;
        if (o >= C - 1e-4 && o <= x + 1e-4) {
          const M = Ta(p);
          if (M) {
            d = p, u = M;
            break;
          }
        }
      }
      if (d && u)
        break;
    }
  if (d && u) {
    const h = ot(d.timelineStart), p = Math.max(0, o - h), C = Math.min(u.params.durationSec, p);
    return {
      ...u,
      clipId: d.id,
      mode: i ? "playback" : "scrub",
      localTimeSec: C
    };
  }
  if (i)
    return null;
  const y = Ta(n);
  if (!n || !y)
    return null;
  const k = Math.min(
    y.params.durationSec,
    Math.max(0.35, y.params.durationSec * 0.35)
  );
  return {
    ...y,
    clipId: n.id,
    mode: "audition",
    localTimeSec: k
  };
}
function Vn({
  locale: t,
  project: n,
  activeClip: s,
  activeGraph: i,
  luts: o,
  playhead: d,
  isPlaying: u,
  canUndo: y,
  canRedo: k,
  cursorsHidden: h,
  splitCompareOpen: p,
  splitPositionPct: C,
  comparePatch: b,
  isExpanded: x = !1,
  onToggleExpand: M,
  onTogglePlay: z,
  onUndo: P,
  onRedo: B,
  onToggleCursorsHidden: H,
  onToggleSplitCompare: W,
  onChangeSplitPosition: K
}) {
  const [E, $] = l.useState("16:9"), [R, F] = l.useState(!1), [O, w] = l.useState("fit"), [_, ie] = l.useState(1), [ne, X] = l.useState({
    x: 0,
    y: 0
  }), [U, L] = l.useState(!1), [V, Y] = l.useState({ width: 0, height: 0 }), J = l.useRef(null), ae = l.useRef(null), re = l.useRef(null), ve = l.useRef(null), f = l.useRef(null), ge = l.useRef(null), Se = l.useRef(null), Re = l.useRef(null), Ie = l.useRef(null), Oe = l.useRef(null), [pe, Te] = l.useState(!1);
  l.useEffect(() => {
    const N = J.current;
    if (!N) return;
    (() => {
      const q = N.getBoundingClientRect();
      if (q.width > 0 && q.height > 0) {
        const Z = Math.floor(q.width), Ne = Math.floor(q.height);
        Y(
          (Q) => Q.width === Z && Q.height === Ne ? Q : { width: Z, height: Ne }
        );
      }
    })();
    let oe = null;
    return typeof ResizeObserver < "u" && (oe = new ResizeObserver((q) => {
      const Z = q[0];
      if (!Z) return;
      const Ne = Math.floor(Z.contentRect.width), Q = Math.floor(Z.contentRect.height);
      Ne > 0 && Q > 0 && Y(
        (Qe) => Qe.width === Ne && Qe.height === Q ? Qe : { width: Ne, height: Q }
      );
    }), oe.observe(N)), () => {
      oe?.disconnect();
    };
  }, []);
  const T = l.useMemo(() => {
    if (V.width <= 0 || V.height <= 0) return null;
    const N = pn(E), G = Math.max(1, V.width - 4), oe = Math.max(1, V.height - 4), q = Math.max(1, Math.floor(Math.min(G, oe * N))), Z = Math.max(1, Math.floor(q / N));
    return { width: q, height: Z };
  }, [V.width, V.height, E]), ce = O === "fit" ? 1 : _, Pe = O === "custom" && _ > 1, $e = l.useMemo(() => {
    if (!Pe) return { maxX: 0, maxY: 0 };
    const N = T?.width ?? gt, G = T?.height ?? Nt, oe = V.width > 0 ? V.width : N, q = V.height > 0 ? V.height : G;
    return {
      maxX: Math.max(0, Math.round((N * _ - oe) / 2)),
      maxY: Math.max(0, Math.round((G * _ - q) / 2))
    };
  }, [Pe, T, V.width, V.height, _]), ke = l.useCallback(
    (N, G) => ({
      x: Math.max(-$e.maxX, Math.min($e.maxX, Math.round(N))),
      y: Math.max(-$e.maxY, Math.min($e.maxY, Math.round(G)))
    }),
    [$e.maxX, $e.maxY]
  ), be = l.useMemo(
    () => Pe ? ke(ne.x, ne.y) : { x: 0, y: 0 },
    [Pe, ke, ne.x, ne.y]
  ), Me = l.useCallback(() => {
    w("fit"), ie(1), X({ x: 0, y: 0 });
  }, []), xe = l.useCallback((N) => {
    const G = Ma(N);
    w("custom"), ie(G), G <= 1 && X({ x: 0, y: 0 });
  }, []);
  l.useEffect(() => {
    const N = J.current;
    if (!N) return;
    const G = (oe) => {
      if (!(oe.ctrlKey || oe.metaKey)) return;
      oe.preventDefault();
      const q = oe.deltaY < 0 ? 1.2 : 1 / 1.2;
      w("custom"), ie((Z) => {
        const Ne = Ma(Z * q);
        return Ne <= 1 && X({ x: 0, y: 0 }), Ne;
      });
    };
    return N.addEventListener("wheel", G, { passive: !1 }), () => {
      N.removeEventListener("wheel", G);
    };
  }, []), l.useEffect(() => () => {
    Re.current?.(), Re.current = null;
  }, []);
  const fe = l.useMemo(() => Gt(o), [o]), He = l.useMemo(
    () => hn(
      n.tracks,
      d,
      n.settings.fps
    ),
    [n.tracks, d, n.settings.fps]
  ), Ce = l.useMemo(
    () => bn(n, s, d),
    [n, s, d]
  ), we = l.useMemo(
    () => xn(
      n,
      s,
      d,
      u
    ),
    [n, s, d, u]
  ), Ee = l.useMemo(() => {
    if (!p || !i)
      return null;
    const N = b ?? {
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
      const G = os(n, {
        ...N,
        mode: "human_confirmed_apply",
        expectedRevision: n.revision
      });
      return {
        graph: G.nodeGraphs.find((q) => q.id === i.id) ?? G.nodeGraphs[0] ?? i,
        luts: Gt(G.luts),
        label: N.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: i,
        luts: fe,
        label: N.summaryZh ?? "Bot 新方案"
      };
    }
  }, [p, i, b, n, fe]);
  l.useEffect(() => {
    let N = !1;
    const G = va(), oe = va();
    return ge.current = G, Se.current = oe, Promise.all([
      G.initialize(re.current),
      oe.initialize(f.current)
    ]).then(() => {
      N || Te(!0);
    }), () => {
      N = !0, G.dispose(), oe.dispose(), ge.current = null, Se.current = null;
    };
  }, []), l.useEffect(() => {
    !pe || !i || !fa(i)?.ok || (ga({
      graph: i,
      luts: fe,
      activeClip: s,
      playhead: d,
      width: gt,
      height: Nt,
      renderer: ge.current ?? void 0,
      transitionBlend: Ce?.blendOptions ?? null
    }), p && Ee && f.current && (Se.current?.attachFallbackCanvas(f.current), fa(Ee.graph)?.ok && ga({
      graph: Ee.graph,
      luts: Ee.luts,
      activeClip: s,
      playhead: d,
      width: gt,
      height: Nt,
      renderer: Se.current ?? void 0,
      transitionBlend: Ce?.blendOptions ?? null
    })));
  }, [
    pe,
    i,
    fe,
    s,
    d,
    p,
    Ee,
    Ce
  ]), l.useEffect(() => {
    const N = ve.current;
    if (!N) return;
    const G = N.getContext("2d");
    if (!G) return;
    if (!we) {
      G.clearRect(0, 0, gt, Nt);
      return;
    }
    const oe = ws({
      templateId: we.templateId,
      timeSec: we.localTimeSec,
      params: we.params,
      width: gt,
      height: Nt
    });
    Ss(G, oe);
  }, [we]);
  const Fe = (N) => {
    const G = ae.current;
    if (!G) return;
    const oe = G.getBoundingClientRect();
    if (oe.width <= 0) return;
    const q = Math.round(
      Math.max(0, Math.min(100, (N - oe.left) / oe.width * 100))
    );
    K(q);
  }, Ue = (N) => {
    if (N.stopPropagation(), N.preventDefault(), Oe.current = N.pointerId, F(!0), typeof N.currentTarget.setPointerCapture == "function")
      try {
        N.currentTarget.setPointerCapture(N.pointerId);
      } catch {
      }
    Fe(N.clientX);
  }, Ae = (N) => {
    R && (Oe.current !== null && typeof N.pointerId == "number" && N.pointerId !== Oe.current || (N.stopPropagation(), Fe(N.clientX)));
  }, Le = (N) => {
    if (R && !(Oe.current !== null && typeof N.pointerId == "number" && N.pointerId !== Oe.current) && (N.stopPropagation(), Oe.current = null, F(!1), typeof N.currentTarget.releasePointerCapture == "function"))
      try {
        N.currentTarget.releasePointerCapture(N.pointerId);
      } catch {
      }
  }, Be = (N) => {
    if (!Pe || typeof N.button == "number" && N.button !== 0 || N.target instanceof Element && N.target.closest('[data-testid="split-compare-divider"]'))
      return;
    N.preventDefault(), Re.current?.(), Re.current = null;
    const G = N.currentTarget, oe = N.pointerId;
    if (Ie.current = oe, typeof G.setPointerCapture == "function")
      try {
        G.setPointerCapture(oe);
      } catch {
      }
    const q = N.clientX, Z = N.clientY, Ne = be.x, Q = be.y, Qe = (ze) => {
      const Ke = ze;
      if (Ie.current !== null && typeof Ke.pointerId == "number" && Ke.pointerId !== Ie.current || !Number.isFinite(Ke.clientX) || !Number.isFinite(Ke.clientY))
        return;
      const tt = Ke.clientX - q, jt = Ke.clientY - Z;
      X(ke(Ne + tt, Q + jt));
    }, Xe = () => {
      if (Ie.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Qe), window.removeEventListener("pointerup", We), window.removeEventListener("pointercancel", We), window.removeEventListener("blur", We)), typeof G.releasePointerCapture == "function")
        try {
          G.releasePointerCapture(oe);
        } catch {
        }
    }, We = (ze) => {
      ze.type !== "blur" && Ie.current !== null && typeof ze.pointerId == "number" && ze.pointerId !== Ie.current || (Re.current = null, Xe(), L(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Qe), window.addEventListener("pointerup", We), window.addEventListener("pointercancel", We), window.addEventListener("blur", We)), Re.current = Xe, L(!0);
  }, g = Math.max(0, Math.min(100, C)), te = O === "custom" && Ia.some((N) => Math.abs(N - _) < 1e-4), se = O === "fit" ? "fit" : String(_), me = {
    ...T ? {
      width: `${T.width}px`,
      height: `${T.height}px`
    } : {},
    ...O === "custom" ? {
      transform: `translate3d(${be.x}px, ${be.y}px, 0) scale(${ce})`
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
                  disabled: O === "custom" && _ <= la,
                  onClick: () => xe(_a(ce, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: se,
                  onChange: (N) => {
                    const G = N.target.value;
                    G === "fit" ? Me() : xe(Number(G));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    O === "custom" && !te && /* @__PURE__ */ e.jsxs("option", { value: String(_), children: [
                      Math.round(_ * 100),
                      "%"
                    ] }),
                    Ia.map((N) => /* @__PURE__ */ e.jsxs("option", { value: String(N), children: [
                      Math.round(N * 100),
                      "%"
                    ] }, N))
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
                  disabled: O === "custom" && _ >= da,
                  onClick: () => xe(_a(ce, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${O === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Me,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${p ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": p,
                onClick: W,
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
                onClick: H,
                children: h ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${x ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": x,
                title: x ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => M?.(),
                children: x ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: J,
              className: `aio-viewport-stage-box ${Pe ? "aio-viewport-pannable" : ""} ${U ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: ae,
                  className: `aio-viewport-frame aio-aspect-${E.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": O,
                  "data-preview-zoom-scale": ce.toFixed(2),
                  "data-preview-pan-x": String(be.x),
                  "data-preview-pan-y": String(be.y),
                  style: me,
                  onPointerDown: Be,
                  onDoubleClick: (N) => {
                    N.target instanceof Element && N.target.closest('[data-testid="split-compare-divider"]') || Me();
                  },
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: re,
                        width: gt,
                        height: Nt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-active-transition-preset": Ce?.transition.presetId ?? "",
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ve,
                        width: gt,
                        height: Nt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": we?.templateId ?? "",
                        "data-motion-window-mode": we?.mode ?? "",
                        "aria-hidden": "true"
                      }
                    ),
                    Ce && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${Ce.displayNameZh} ${Math.round(Ce.progress * 100)}%` : `Transition · ${Ce.displayNameEn} ${Math.round(Ce.progress * 100)}%`
                      }
                    ),
                    !Ce && we && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${we.nameZh}` : `Motion · ${we.nameEn}`
                      }
                    ),
                    He.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: He.map((N) => /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            "data-testid": `preview-subtitle-cue-${N.id}`,
                            children: N.text
                          },
                          N.id
                        ))
                      }
                    ),
                    p && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${g}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: f,
                                  width: gt,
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
                              "aria-valuenow": g,
                              tabIndex: 0,
                              style: { left: `${g}%` },
                              onMouseDown: (N) => N.stopPropagation(),
                              onDoubleClick: (N) => N.stopPropagation(),
                              onPointerDown: Ue,
                              onPointerMove: Ae,
                              onPointerUp: Le,
                              onPointerCancel: Le,
                              onKeyDown: (N) => {
                                N.key === "ArrowLeft" ? (N.preventDefault(), K(Math.max(0, g - 5))) : N.key === "ArrowRight" && (N.preventDefault(), K(Math.min(100, g + 5)));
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
          p && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: g,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (N) => K(Number(N.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              g,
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
                onClick: P,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !k,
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
                onClick: z,
                children: u ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Zt(d) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((N) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${E === N ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${N}`,
              onClick: () => $(N),
              children: N
            },
            N
          )) })
        ] })
      ]
    }
  );
}
function Un({
  locale: t,
  open: n,
  project: s,
  activeClip: i,
  activeGraph: o,
  luts: d,
  onToggleOpen: u,
  onUpdateColorGrade: y,
  onUpdateLut3d: k,
  onUpdateAudioMix: h,
  onSnapCutsToBeats: p,
  onApplyMotionTemplate: C,
  onSetClipTransition: b,
  onApplyCommercialMotion: x,
  onClearCommercialMotion: M,
  onUpdateSubtitleCue: z
}) {
  const [P, B] = l.useState(
    ja[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [H, W] = l.useState("in"), [K, E] = l.useState("circleopen"), [$, R] = l.useState(0.6), [F, O] = l.useState("kinetic_title"), [w, _] = l.useState(
    ea[0].defaultParams.title
  ), [ie, ne] = l.useState(
    ea[0].defaultParams.subtitle
  ), [X, U] = l.useState(320), [L, V] = l.useState("#38BDF8"), Y = (T) => {
    O(T);
    const ce = Ra(T);
    _(ce.defaultParams.title), ne(ce.defaultParams.subtitle), U(ce.defaultParams.kpiValue), V(ce.defaultParams.accentColor);
  }, J = o?.nodes.find((T) => T.kind === "color_grade"), ae = o?.nodes.find((T) => T.kind === "lut_3d"), re = J && J.kind === "color_grade" ? J.params : rs, ve = Gt(d), f = s.audioMixSpec, ge = f && f.targetLufs <= -15 ? -16 : -14, Se = f?.ducking.enabled ?? !0, Re = f?.ducking.attenuationDb ?? -8, Ie = s.tracks.find((T) => T.kind === "subtitle"), Oe = Ie?.clips[0] ?? null, pe = Oe?.subtitleCues[0] ?? null, Te = (T) => {
    !o || !J || J.kind !== "color_grade" || y(o.id, J.id, {
      ...re,
      ...T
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
            onClick: u,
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
                    re.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: re.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (T) => Te({ exposure: Number(T.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    re.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: re.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (T) => Te({ contrast: Number(T.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    re.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: re.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (T) => Te({ saturation: Number(T.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    re.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: re.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (T) => Te({ temperature: Number(T.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    re.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: re.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (T) => {
                        const ce = Number(T.target.value);
                        Te({ lift: [ce, ce, ce] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    t === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    re.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: re.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (T) => {
                        const ce = Number(T.target.value);
                        Te({ gamma: [ce, ce, ce] });
                      }
                    }
                  )
                ] }),
                ae && ae.kind === "lut_3d" && o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: ae.params.lutId ?? "__none__",
                        onChange: (T) => k(
                          o.id,
                          ae.id,
                          T.target.value === "__none__" ? null : T.target.value,
                          ae.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          ve.map((T) => /* @__PURE__ */ e.jsx("option", { value: T.id, children: T.title }, T.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      t === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(ae.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: ae.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (T) => k(
                          o.id,
                          ae.id,
                          ae.params.lutId,
                          Number(T.target.value)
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
                      className: `btn btn-secondary btn-compact ${ge === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => h(-14, Se, Re),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${ge === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => h(-16, Se, Re),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Se,
                      onChange: (T) => h(
                        ge,
                        T.target.checked,
                        Re
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Re,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: p,
                    children: "重新对齐音频节拍点"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "aio-pro-group",
                  "data-testid": "pro-drawer-motion-transitions",
                  children: [
                    /* @__PURE__ */ e.jsx("h4", { children: t === "zh-CN" ? "动效与转场" : "Motion & Transitions" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-subblock", children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${H === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => W("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${H === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => W("out"),
                            children: t === "zh-CN" ? "出场转场" : "Transition Out"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "转场预设（14 种）" : "Transition Preset (14)" }),
                        /* @__PURE__ */ e.jsx(
                          "select",
                          {
                            className: "aio-text-input",
                            "data-testid": "pro-transition-preset-select",
                            value: K,
                            onChange: (T) => E(
                              T.target.value
                            ),
                            children: ls.map((T) => /* @__PURE__ */ e.jsx("option", { value: T.presetId, children: t === "zh-CN" ? `${T.displayNameZh} (${T.presetId})` : T.displayNameEn }, T.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          $.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: $,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (T) => R(Number(T.target.value))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": "pro-transition-apply-btn",
                            disabled: !i,
                            onClick: () => {
                              i && b?.(i.id, H, {
                                id: `tr_${i.id}_${H}`,
                                presetId: K,
                                durationSec: $,
                                easing: "easeInOut"
                              });
                            },
                            children: t === "zh-CN" ? "应用转场" : "Apply"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            "data-testid": "pro-transition-clear-btn",
                            disabled: !i || !(H === "in" ? i.transitionIn : i.transitionOut),
                            onClick: () => {
                              i && b?.(i.id, H, null);
                            },
                            children: t === "zh-CN" ? "清除转场" : "Clear"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-subblock", children: [
                      /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: t === "zh-CN" ? "商业动效模板库（8 套）" : "Commercial Motion Templates (8)" }),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-pro-motion-gallery",
                          "data-testid": "pro-motion-template-gallery",
                          children: ea.map((T) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${F === T.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${T.id}`,
                              onClick: () => Y(T.id),
                              children: t === "zh-CN" ? T.nameZh : T.nameEn
                            },
                            T.id
                          ))
                        }
                      ),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "主标题 / 文案" : "Headline" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "pro-motion-param-title",
                            value: w,
                            onChange: (T) => _(T.target.value)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "副标题 / 说明" : "Subtitle" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "pro-motion-param-subtitle",
                            value: ie,
                            onChange: (T) => ne(T.target.value)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                        /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                          /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "KPI 数值" : "KPI Value" }),
                          /* @__PURE__ */ e.jsx(
                            "input",
                            {
                              type: "number",
                              className: "aio-text-input",
                              "data-testid": "pro-motion-param-kpi",
                              min: 0,
                              max: 1e6,
                              value: X,
                              onChange: (T) => U(Math.max(0, Number(T.target.value) || 0))
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "78px" }, children: [
                          /* @__PURE__ */ e.jsx("span", { children: t === "zh-CN" ? "强调色" : "Accent" }),
                          /* @__PURE__ */ e.jsx(
                            "input",
                            {
                              type: "color",
                              className: "aio-color-input",
                              "data-testid": "pro-motion-param-accent",
                              value: L,
                              onChange: (T) => V(T.target.value)
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": "pro-motion-apply-btn",
                            disabled: !i,
                            onClick: () => {
                              i && x?.(i.id, F, {
                                title: w.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ie,
                                kpiValue: X,
                                accentColor: L
                              });
                            },
                            children: t === "zh-CN" ? "应用商业动效" : "Apply Motion"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            "data-testid": "pro-motion-clear-btn",
                            disabled: !i || !i.metadata?.commercialMotion,
                            onClick: () => {
                              i && M?.(i.id);
                            },
                            children: t === "zh-CN" ? "移除动效" : "Clear"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          className: "aio-text-input",
                          "data-testid": "pro-ae-template-select",
                          value: P,
                          onChange: (T) => B(T.target.value),
                          children: ja.map((T) => /* @__PURE__ */ e.jsx("option", { value: T.id, children: T.name }, T.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !i,
                          onClick: () => {
                            i && C(i.id, P);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    Ie && Oe && pe && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: pe.text,
                          onChange: (T) => z(Ie.id, Oe.id, {
                            ...pe,
                            text: T.target.value
                          })
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const fn = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Zn({
  open: t,
  locale: n,
  projectName: s,
  orcaHostProbe: i,
  orcaConnection: o,
  botPresence: d,
  boundProjectPath: u,
  probing: y,
  onClose: k,
  onRecheckHost: h,
  onOpenOrcaApp: p,
  onBindAndWatchProject: C,
  onCopyText: b
}) {
  const [x, M] = l.useState(null), [z, P] = l.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const B = i?.status ?? "not_installed", H = i?.installPluginCommand ?? ds, W = u ?? o?.boundProjectPath ?? null, K = o?.liveSyncPhase ?? (W ? "watching" : "unbound"), E = async () => {
    const R = await b(H);
    M(
      R ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${H}`
    );
  }, $ = async () => {
    let R = W;
    R || (R = await C());
    const F = R ?? "/Users/creator/Projects/brand-promo.ovs.json", O = cs({
      projectFilePath: F,
      projectName: s,
      userIntentZh: z.trim() || "请四位 Bot 协同优化当前视频工程"
    }), w = await b(O);
    M(
      w ? `已复制多 Bot 协作指令（已嵌入工程路径：${F}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": B,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: i?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: k,
              children: "×"
            }
          )
        ] }),
        B === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: H }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void E(),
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
              onClick: h,
              children: y ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        B === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-open-app-btn",
                onClick: p,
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
                onClick: h,
                children: y ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        B === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: H }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void E(),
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
              onClick: h,
              children: y ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        B === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: fn[K] ?? K })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (R) => {
              const F = Tt[R], O = d.find((w) => w.role === R);
              return /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: F.colorHex },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: F.displayNameZh }),
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: O ? O.status === "waiting_approval" ? "待采纳" : O.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, R);
            }
          ) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: W ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: z,
                onChange: (R) => P(R.target.value)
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
                  C().then((R) => {
                    R && M(`已绑定并开启 Live Sync：${R}`);
                  });
                },
                children: W ? "在 Orca 中打开工程" : "保存并开启 Live Sync"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void $(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        x && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: x })
      ]
    }
  );
}
const vn = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Ka = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function gn(t, n) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", i = `${n ?? ""} ${s}`.replace(/`/g, "").trim(), o = i.toUpperCase(), d = i.toLowerCase();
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
  const u = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !u || Ka.test(u) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : u;
}
function Bt(t, n) {
  const s = n.repoSlug.trim(), i = n.commitMessage.trim(), o = n.branchName.trim();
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
        branchName: o || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: i || "剪辑方案评审 PR"
      };
  }
}
function Kn({
  open: t,
  locale: n,
  githubBinding: s,
  boundProjectPath: i,
  busy: o,
  statusMessage: d,
  onClose: u,
  onBindProject: y,
  onRunAction: k
}) {
  const [h, p] = l.useState(s?.repoFullName ?? ""), [C, b] = l.useState("variant/warm-cut"), [x, M] = l.useState("保存 15s 品牌大片剪辑版本"), z = l.useRef(s?.repoFullName);
  if (l.useEffect(() => {
    const E = s?.repoFullName;
    E && E !== z.current && (z.current = E, p(($) => $.trim().length === 0 ? E : $));
  }, [s?.repoFullName]), !t) return null;
  const P = s?.status ?? "not_connected", B = s?.pendingChangeSummary ?? [], H = {
    repoSlug: h,
    commitMessage: x,
    branchName: C
  }, W = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, K = d ? Ka.test(d) ? gn(d) : d.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": P,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: vn[P] ?? P })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: u,
              children: "×"
            }
          )
        ] }),
        P === "auth_required" && /* @__PURE__ */ e.jsxs(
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
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: s?.repoFullName ?? "未关联" })
          ] }),
          W && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: W })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: s?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              B.length,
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
                onChange: (E) => p(E.target.value)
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
                value: x,
                onChange: (E) => M(E.target.value)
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
                value: C,
                onChange: (E) => b(E.target.value)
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
              onClick: () => k(
                "init_backup",
                Bt("init_backup", H)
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
              onClick: () => k(
                "connect_repo",
                Bt("connect_repo", H)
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
              onClick: () => k(
                "commit_version",
                Bt("commit_version", H)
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
              onClick: () => k(
                "create_variant_branch",
                Bt("create_variant_branch", H)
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
              onClick: () => k(
                "open_review_pr",
                Bt("open_review_pr", H)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        K && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: K
          }
        )
      ]
    }
  );
}
function Gn({
  open: t,
  locale: n,
  revision: s,
  invariantsValid: i,
  boundProjectPath: o,
  diagnostics: d,
  statusNote: u,
  onClose: y,
  onOpenProjectFile: k,
  onSaveProjectFile: h,
  onOpenModelSettings: p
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
              onClick: y,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          k && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: k,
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
          p && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                y(), p();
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
            /* @__PURE__ */ e.jsx("span", { children: i ? "正常" : "需要修复" })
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
        u && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: u })
      ]
    }
  ) : null;
}
const Nn = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function Xn({
  project: t,
  open: n,
  initialFormat: s = "otio",
  manifests: i = t.exportManifests,
  outputDir: o = ".work/renders",
  overlayAssets: d,
  captureOverlayAssets: u,
  provider: y,
  onClose: k,
  onPlanExport: h
}) {
  const [p, C] = l.useState(s), [b, x] = l.useState(!0), [M, z] = l.useState(!0), [P, B] = l.useState(
    "relative"
  ), [H, W] = l.useState("h264_videotoolbox"), [K, E] = l.useState(!1), $ = H === "prores_ks" && K, R = l.useMemo(
    () => Ts(t, p, {
      otio: { includeTakeCandidates: b },
      fcpxml: { includeSubtitles: M, mediaPathMode: P },
      localRender: {
        videoCodec: H,
        container: H === "prores_ks" ? "mov" : "mp4",
        audioCodec: H === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${H === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: $ ? "straight" : "none",
      outputDir: o,
      overlayAssets: d,
      captureOverlayAssets: u,
      provider: y
    }),
    [
      t,
      p,
      b,
      M,
      P,
      H,
      $,
      o,
      d,
      u,
      y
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
                      i.length,
                      " queued manifest(s)"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${R.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: R.validationValid ? "Validated" : "Validation Failed"
                      }
                    ),
                    k && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: k,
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
                children: Ms.map((F) => {
                  const O = F.format === p;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": O,
                      className: `btn ${O ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => C(F.format),
                      children: F.label
                    },
                    F.format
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
                        checked: b,
                        onChange: (F) => x(F.target.checked)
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
                          checked: M,
                          onChange: (F) => z(F.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: P,
                          onChange: (F) => B(
                            F.target.value === "absolute" ? "absolute" : "relative"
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
                          value: H,
                          onChange: (F) => W(
                            F.target.value
                          ),
                          children: Nn.map((F) => /* @__PURE__ */ e.jsx("option", { value: F.value, children: F.label }, F.value))
                        }
                      )
                    ] }),
                    H === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: K,
                          onChange: (F) => E(F.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              R.metrics.map((F) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                F.label,
                ": ",
                F.value
              ] }, F.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "File: ",
                R.fileName
              ] })
            ] }),
            R.warnings.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: R.warnings.map((F, O) => /* @__PURE__ */ e.jsx("div", { children: F }, O))
              }
            ),
            R.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: R.validationIssues.map((F, O) => /* @__PURE__ */ e.jsx("div", { children: F }, O))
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
                children: R.content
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
                    R.title,
                    " (",
                    R.mimeType,
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: h && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !R.validationValid,
                      onClick: () => h(p),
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
const yn = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], oa = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
};
function jn(t) {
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
function qn({
  open: t,
  locale: n,
  modelPoolConfig: s = ms,
  budgetGuard: i = Da,
  costLedger: o = [],
  cycleSpentUsd: d,
  currentRunSpentUsd: u = 0,
  initialVaultRecords: y,
  initialEncryptionAvailable: k = !0,
  onClose: h,
  onUpdateModelPool: p,
  onUpdateBudgetGuard: C,
  onListVaultSecrets: b,
  onUpsertVaultSecret: x,
  onDeleteVaultSecret: M,
  onVerifyVaultSecret: z
}) {
  const [P, B] = l.useState("fal"), [H, W] = l.useState(y ?? []), [K, E] = l.useState(
    k
  ), [$, R] = l.useState(""), [F, O] = l.useState(!1), [w, _] = l.useState(null), [ie, ne] = l.useState(!1), [X, U] = l.useState(""), [L, V] = l.useState(""), [Y, J] = l.useState(
    "video"
  ), [ae, re] = l.useState("0.28"), [ve, f] = l.useState(
    null
  ), [ge, Se] = l.useState(
    i.runCostCapUsd.toFixed(2)
  ), [Re, Ie] = l.useState(
    i.projectCostCapUsd.toFixed(2)
  ), [Oe, pe] = l.useState(
    i.cycleCostCapUsd.toFixed(2)
  ), [Te, T] = l.useState(
    i.cyclePeriod
  ), [ce, Pe] = l.useState(null);
  l.useEffect(() => {
    Se(i.runCostCapUsd.toFixed(2)), Ie(i.projectCostCapUsd.toFixed(2)), pe(i.cycleCostCapUsd.toFixed(2)), T(i.cyclePeriod);
  }, [
    i.runCostCapUsd,
    i.projectCostCapUsd,
    i.cycleCostCapUsd,
    i.cyclePeriod
  ]), l.useEffect(() => {
    if (!t || !b) return;
    let g = !0;
    return b().then((te) => {
      g && (E(te.encryptionAvailable), W(te.records));
    }).catch(() => {
    }), () => {
      g = !1;
    };
  }, [t, b]);
  const $e = l.useMemo(
    () => us(
      s.customFalEndpoints,
      hs
    ),
    [s.customFalEndpoints]
  ), ke = l.useMemo(
    () => Fa(o),
    [o]
  ), be = Math.max(d ?? 0, ke), Me = l.useMemo(
    () => ps({
      budgetGuard: i,
      runSpentUsd: u,
      projectSpentUsd: ke,
      cycleSpentUsd: be
    }),
    [i, u, ke, be]
  );
  if (!t) return null;
  const xe = H.find((g) => g.providerId === P) ?? null, fe = async () => {
    if (!b) return;
    const g = await b();
    E(g.encryptionAvailable), W(g.records);
  }, He = async () => {
    const g = $.trim();
    if (!g) {
      _("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!x) {
      _("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    O(!0), _(null);
    try {
      const te = await x({
        providerId: P,
        rawApiKey: g
      });
      R(""), _(te.messageZh), te.ok && te.record ? W((se) => [
        ...se.filter((me) => me.providerId !== te.record.providerId),
        te.record
      ]) : await fe();
    } finally {
      O(!1);
    }
  }, Ce = async () => {
    if (!z) {
      _("当前预览环境未连接连通性测试通道。");
      return;
    }
    O(!0), _(null);
    try {
      const g = await z(P);
      _(g.messageZh), g.record ? W((te) => [
        ...te.filter((se) => se.providerId !== g.record.providerId),
        g.record
      ]) : await fe();
    } finally {
      O(!1);
    }
  }, we = async () => {
    if (M) {
      O(!0), _(null);
      try {
        await M(P), W(
          (g) => g.filter((te) => te.providerId !== P)
        ), R(""), _(`已清除 ${P} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        O(!1);
      }
    }
  }, Ee = (g) => {
    const se = s.enabledModelIds.includes(g) ? s.enabledModelIds.filter((me) => me !== g) : [...s.enabledModelIds, g];
    p({ enabledModelIds: se });
  }, Fe = () => {
    f(null);
    const g = X.trim().toLowerCase();
    if (!bs(g)) {
      f(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const te = Number(ae);
    if (!Number.isFinite(te) || te < 0 || te > 100) {
      f("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const se = xs.parse({
      modelId: g,
      displayName: L.trim() || `自定义 · ${g}`,
      modality: Y,
      isCustomEndpoint: !0,
      supportsImageToVideo: Y === "video",
      estimatedUnitCostUsd: te,
      typicalLatencySec: Y === "video" ? 30 : 6,
      strengthTags: Y === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), me = [
      ...s.customFalEndpoints.filter(
        (G) => G.modelId !== se.modelId
      ),
      se
    ], N = s.enabledModelIds.includes(se.modelId) ? s.enabledModelIds : [...s.enabledModelIds, se.modelId];
    p({
      customFalEndpoints: me,
      enabledModelIds: N
    }), U(""), V(""), ne(!1);
  }, Ue = (g) => {
    p(g === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : g === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ae = () => {
    const g = Number(ge), te = Number(Re), se = Number(Oe), me = fs.safeParse({
      ...i,
      runCostCapUsd: g,
      projectCostCapUsd: te,
      cycleCostCapUsd: se,
      cyclePeriod: Te,
      autoFallbackToAskOnCap: !0
    });
    if (!me.success) {
      Pe({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    C(me.data), Pe({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${me.data.runCostCapUsd.toFixed(2)} / 工程 $${me.data.projectCostCapUsd.toFixed(2)} / ${oa[me.data.cyclePeriod]} $${me.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Le = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Be = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Me.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Me.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${oa[Me.cyclePeriod]}）`,
      usage: Me.cycle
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
                      className: `ovs-vault-hw-badge ${K ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: K ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: yn.map((g) => {
                  const te = H.find((se) => se.providerId === g.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": P === g.id,
                      "data-testid": `vault-provider-tab-${g.id}`,
                      className: `ovs-provider-tab ${P === g.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        B(g.id), R(""), _(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: g.labelZh }),
                        te && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    g.id
                  );
                }) }),
                xe ? /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-vault-stored-row",
                    "data-testid": `vault-stored-record-${xe.providerId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                        /* @__PURE__ */ e.jsx(
                          "code",
                          {
                            className: "ovs-masked-key-preview",
                            "data-testid": "vault-masked-preview",
                            children: xe.maskedPreview
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: xe.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                      ] }),
                      (() => {
                        const g = jn(
                          xe.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${g.tone}`,
                            "data-testid": "vault-verify-status",
                            children: g.text
                          }
                        );
                      })()
                    ]
                  }
                ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                  "当前未配置 ",
                  P,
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
                      placeholder: P === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${P} API Key（硬件加密，永不写入工程文件）`,
                      value: $,
                      onChange: (g) => R(g.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: F,
                      onClick: () => void He(),
                      children: "加密保存"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-verify-key-btn",
                      disabled: F,
                      onClick: () => void Ce(),
                      children: "测试连通"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-delete-key-btn",
                      disabled: F || !xe,
                      onClick: () => void we(),
                      children: "清除"
                    }
                  )
                ] }),
                w && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-settings-feedback",
                    role: "status",
                    "data-testid": "vault-feedback",
                    children: w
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
                        onChange: (g) => p({
                          preferMotionGraphicForGraphics: g.target.checked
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
                      ].map((g) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${g.id}`,
                          className: `ovs-mode-pill ${Le === g.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ue(g.id),
                          children: g.label
                        },
                        g.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: $e.map((g) => {
                  const te = s.enabledModelIds.includes(
                    g.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${te ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${g.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: te,
                            onChange: () => Ee(g.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: g.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              g.modality === "image" ? "图像" : "视频",
                              g.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: g.modelId,
                                children: g.modelId
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              g.estimatedUnitCostUsd !== null ? `约 $${g.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              g.typicalLatencySec,
                              "s"
                            ] })
                          ] })
                        ] })
                      ]
                    },
                    g.modelId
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
                        ne((g) => !g), f(null);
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
                ie && /* @__PURE__ */ e.jsxs(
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
                          value: X,
                          onChange: (g) => U(g.target.value)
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
                          onChange: (g) => V(g.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: Y,
                          onChange: (g) => J(g.target.value),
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
                          value: ae,
                          onChange: (g) => re(g.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Fe,
                          children: "确认添加"
                        }
                      ),
                      ve && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: ve })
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
                      children: ["daily", "weekly", "monthly"].map((g) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${g}`,
                          className: `ovs-mode-pill ${Te === g ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => T(g),
                          children: oa[g]
                        },
                        g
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
                        value: ge,
                        onChange: (g) => Se(g.target.value)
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
                        value: Re,
                        onChange: (g) => Ie(g.target.value)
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
                        value: Oe,
                        onChange: (g) => pe(g.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Ae,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                ce && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: ce.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: ce.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Be.map(({ key: g, labelZh: te, usage: se }) => {
                  const me = Math.min(100, Math.round(se.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${g}`,
                      "data-tone": se.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: te }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            se.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            se.capUsd.toFixed(2),
                            " · 剩余 $",
                            se.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${se.tone}`,
                            style: { width: `${me}%` }
                          }
                        ) })
                      ]
                    },
                    g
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
function Yn({
  open: t,
  locale: n,
  discoveredBots: s,
  defaultResponderBotId: i,
  probeDurationMs: o,
  refreshing: d = !1,
  statusMessage: u = null,
  statusTone: y = "info",
  handoffPromptText: k = null,
  autoExpandPrompt: h = !1,
  onClose: p,
  onRefresh: C,
  onAuthorizeBot: b,
  onSetDefaultLead: x,
  onProposeNewBot: M,
  onCopyPrompt: z
}) {
  const [P, B] = l.useState(!1), [H, W] = l.useState(!1), [K, E] = l.useState(h), [$, R] = l.useState(h);
  h && !$ ? (R(!0), E(!0)) : !h && $ && R(!1);
  const [F, O] = l.useState("idle"), [w, _] = l.useState("VideoDirectorBot"), [ie, ne] = l.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (l.useEffect(() => {
    O("idle");
  }, [k]), !t) return null;
  const X = Array.isArray(s) ? s : [], U = X.filter((f) => f.origin === "orca_real_bot"), L = U.filter(
    (f) => f.linkState === "linked_ready" || f.linkState === "needs_mcp_setup"
  ), V = U.filter(
    (f) => f.linkState === "capable_unbound"
  ), Y = U.filter(
    (f) => f.linkState === "unrelated_hidden"
  ), J = X.filter(
    (f) => f.origin === "builtin_local_perspective"
  ), ae = (f) => {
    f.preventDefault();
    const ge = w.trim(), Se = ie.trim();
    !ge || !Se || (O("idle"), M(ge, Se));
  }, re = async () => {
    if (!k || !z) return;
    let f = !1;
    try {
      f = !!await z(k);
    } catch {
      f = !1;
    }
    f ? O("copied") : (O("failed"), E(!0));
  }, ve = (f) => {
    const ge = f.hostLabel ?? (f.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${f.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${f.botId}`,
        children: ge
      }
    );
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
                disabled: d,
                onClick: C,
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
                onClick: p,
                children: "×"
              }
            )
          ] })
        ] }),
        u && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${y}`,
            role: y === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": y,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: u }),
              k && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": K,
                    onClick: () => E((f) => !f),
                    children: K ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                K && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: k
                    }
                  ),
                  z && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: F === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": F,
                      onClick: () => {
                        re();
                      },
                      children: F === "copied" ? "已重新复制 ✓" : F === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                L.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: J.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: L.map((f) => {
                  const ge = f.botId === i, Se = f.linkState === "linked_ready" && !f.paused;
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
                              className: `aio-status-dot ${Se ? "dot-ok" : f.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: f.displayName }),
                              ve(f),
                              ge && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              f.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              f.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: f.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          f.linkState === "linked_ready" && !ge && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${f.botId}`,
                              onClick: () => x(f.botId),
                              children: "设为默认"
                            }
                          ),
                          f.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${f.botId}`,
                              onClick: () => b(f.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${f.botId}`,
                              onClick: () => b(f.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: V.length })
                ] }),
                V.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: V.map((f) => /* @__PURE__ */ e.jsxs(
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
                            ve(f),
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
                          onClick: () => b(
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
                    "aria-expanded": P,
                    onClick: () => B((f) => !f),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        Y.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: P ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                P && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: Y.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Y.map((f) => /* @__PURE__ */ e.jsxs(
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
                                ve(f),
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
                              onClick: () => b(f.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: H ? /* @__PURE__ */ e.jsxs(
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
                    value: w,
                    onChange: (f) => _(f.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: ie,
                    onChange: (f) => ne(f.target.value)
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
                    onClick: () => W(!1),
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
            onClick: () => W(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const kn = Object.freeze([]), Ea = Object.freeze({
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
function Cn(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function wn(t) {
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
function mt(t, n, s) {
  if (n.length === 0) return "";
  if (s && n.includes(s))
    return s;
  const i = new Set(n), o = t.filter((d) => i.has(d.botId));
  return o.find((d) => d.hasVideoStudioMcp)?.botId ?? o[0]?.botId ?? n[0] ?? "";
}
function Ut(t) {
  return t.filter((n) => !n.isRemoteHost && Cn(n)).map((n) => n.botId);
}
function Jn({
  open: t,
  initialTab: n = "import-group",
  locale: s,
  provisioningMode: i,
  existingGroups: o,
  discoveredBots: d = kn,
  loadingGroups: u = !1,
  busy: y = !1,
  provisioningResult: k = null,
  statusMessage: h = null,
  statusTone: p = "info",
  errorMessage: C = null,
  autoExpandPrompt: b = !1,
  onClose: x,
  onRefreshGroups: M,
  onImportGroup: z,
  onProvisionTemplate: P,
  onRefreshTemplateStatus: B,
  onCopyGuidedSetup: H
}) {
  const W = l.useMemo(
    () => o.filter((c) => c.groupKind !== "custom_bots"),
    [o]
  ), K = l.useMemo(() => {
    const c = /* @__PURE__ */ new Map();
    for (const v of d)
      v.origin === "orca_real_bot" && !c.has(v.botId) && c.set(v.botId, wn(v));
    for (const v of o)
      for (const A of v.members)
        c.has(A.botId) || c.set(A.botId, A);
    return Array.from(c.values());
  }, [d, o]), E = W.length > 0, $ = W.find((c) => c.isVideoStudioCapable !== !1) ?? W[0] ?? null, [R, F] = l.useState(n), [O, w] = l.useState(
    () => E ? "orca-group" : "custom-bots"
  ), [_, ie] = l.useState(!1), [ne, X] = l.useState("all"), [U, L] = l.useState(
    () => $?.groupId ?? ""
  ), [V, Y] = l.useState(
    () => E && $ ? $.members.map((c) => c.botId) : Ut(K)
  ), [J, ae] = l.useState(() => {
    const c = E && $ ? $.members.map((A) => A.botId) : Ut(K), v = E && $ ? $.members : K;
    return mt(v, c, "");
  }), [re, ve] = l.useState(!0), [f, ge] = l.useState(!1), [Se, Re] = l.useState(""), [Ie, Oe] = l.useState("ai-ad-4bot-crew"), pe = l.useMemo(
    () => Vt.find(
      (c) => c.templateId === Ie
    ) ?? Vt[0],
    [Ie]
  ), [Te, T] = l.useState(
    pe.defaultGroupName
  ), [ce, Pe] = l.useState(""), [$e, ke] = l.useState(
    () => pe.members.map((c) => c.roleKey)
  ), [be, Me] = l.useState(
    () => Object.fromEntries(
      pe.members.map((c) => [c.roleKey, c.defaultName])
    )
  ), [xe, fe] = l.useState(
    () => pe.members.find((c) => c.isDefaultLead)?.roleKey ?? pe.members[0].roleKey
  ), [He, Ce] = l.useState(!1), [we, Ee] = l.useState(b), [Fe, Ue] = l.useState(b);
  b && !Fe ? (Ue(!0), Ee(!0)) : !b && Fe && Ue(!1);
  const [Ae, Le] = l.useState(
    "idle"
  );
  l.useEffect(() => {
    t && (F(n), ie(!1));
  }, [t, n]);
  const Be = l.useMemo(() => {
    const c = W.map((A) => `${A.groupId}:${A.members.map((ue) => ue.botId).join(",")}`).join("|"), v = K.map((A) => A.botId).join(",");
    return `${c}::${v}`;
  }, [W, K]);
  l.useEffect(() => {
    if (!_) {
      const c = W.length > 0 ? "orca-group" : "custom-bots";
      if (w(c), c === "orca-group") {
        const v = W.find((A) => A.groupId === U) ?? W.find((A) => A.isVideoStudioCapable !== !1) ?? W[0];
        if (v) {
          L(v.groupId);
          const A = v.members.map((ue) => ue.botId);
          Y(A), ae(
            (ue) => mt(v.members, A, ue)
          );
        }
      } else {
        const v = Ut(K);
        Y(v), ae(
          (A) => mt(K, v, A)
        );
      }
    }
  }, [Be, _]);
  const g = (c) => {
    const v = Vt.find(
      (A) => A.templateId === c
    );
    v && (Oe(v.templateId), T(v.defaultGroupName), ke(v.members.map((A) => A.roleKey)), Me(
      Object.fromEntries(v.members.map((A) => [A.roleKey, A.defaultName]))
    ), fe(
      v.members.find((A) => A.isDefaultLead)?.roleKey ?? v.members[0].roleKey
    ), Le("idle"));
  }, te = (c) => {
    ke((v) => {
      if (v.includes(c)) {
        if (v.length <= 1) return v;
        const A = v.filter((ue) => ue !== c);
        return xe === c && A[0] && fe(A[0]), A;
      }
      return [...v, c];
    });
  };
  if (!t) return null;
  const se = W.filter(
    (c) => c.isVideoStudioCapable !== !1
  ), me = W.filter(
    (c) => c.isVideoStudioCapable === !1
  ), N = Se.trim().toLowerCase(), G = N ? me.map((c) => ({
    ...c,
    members: c.members.filter(
      (v) => v.displayName.toLowerCase().includes(N) || v.specialtySummary.toLowerCase().includes(N)
    )
  })).filter(
    (c) => c.name.toLowerCase().includes(N) || c.members.length > 0
  ) : me, oe = se.length > 0 ? f ? [...se, ...G] : se : f ? G : [], q = oe.find((c) => c.groupId === U) ?? oe[0] ?? null, Z = (c) => {
    if (ie(!0), w(c), c === "custom-bots") {
      const v = Ut(K);
      Y(v), ae(mt(K, v, ""));
    } else if (q) {
      const v = q.members.map((A) => A.botId);
      Y(v), ae(mt(q.members, v, ""));
    }
  }, Ne = (c) => {
    L(c.groupId);
    const v = c.members.map((A) => A.botId);
    Y(v), ae(mt(c.members, v, ""));
  }, Q = O === "orca-group" ? q?.members ?? [] : K, Qe = O === "custom-bots" && ne === "local" ? K.filter((c) => !c.isRemoteHost) : Q, Xe = new Set(V), We = Q.filter(
    (c) => Xe.has(c.botId)
  ), ze = We.length, Ke = Q.length, tt = Q.some((c) => !c.isRemoteHost), jt = Q.some((c) => c.isRemoteHost === !0), pt = tt && jt, qe = (c) => {
    Y((v) => {
      const A = v.includes(c), ue = A ? v.filter((st) => st !== c) : [...v, c];
      return A && J === c ? ae(mt(Q, ue, "")) : !A && !J && ae(c), ue;
    });
  }, dt = (c) => {
    Y((v) => v.includes(c) ? v : [...v, c]), ae(c);
  }, Ge = () => {
    const c = Qe.map((v) => v.botId);
    Y((v) => {
      const A = Array.from(/* @__PURE__ */ new Set([...v, ...c]));
      return ae(
        (ue) => mt(Q, A, ue)
      ), A;
    });
  }, ht = () => {
    Y([]), ae("");
  }, bt = () => {
    const c = Q.filter((v) => !v.isRemoteHost).map((v) => v.botId);
    Y(c), ae(
      (v) => mt(Q, c, v)
    );
  }, Ye = () => {
    if (ze === 0) return;
    const c = We.map((A) => A.botId), v = J && c.includes(J) ? J : c[0] ?? null;
    if (O === "orca-group" && q) {
      z({
        groupId: q.groupId,
        groupName: q.name,
        memberBotIds: c,
        defaultResponderBotId: v,
        attachMissingMcp: re
      });
      return;
    }
    z({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: c,
      defaultResponderBotId: v,
      attachMissingMcp: re
    });
  }, Ve = () => {
    const c = {};
    for (const A of $e) {
      const ue = (be[A] ?? "").trim();
      ue && (c[A] = ue);
    }
    const v = ce.trim();
    Le("idle"), P({
      templateId: pe.templateId,
      groupName: Te.trim() || pe.defaultGroupName,
      selectedRoleKeys: [...$e],
      memberNameOverrides: c,
      defaultLeadRoleKey: xe,
      ...v ? { worktreeSelector: v } : {},
      attachMissingMcp: !0
    });
  }, je = () => {
    const c = pe.members.filter((v) => $e.includes(v.roleKey)).map((v) => ({
      roleKey: v.roleKey,
      requestedName: (be[v.roleKey] ?? v.defaultName).trim(),
      isDefaultLead: v.roleKey === xe
    }));
    B({
      templateId: pe.templateId,
      groupName: Te.trim() || pe.defaultGroupName,
      memberRequests: c,
      attachMissingMcp: !0
    });
  }, at = k?.botPromptText ?? k?.guidedGroupSetupPayload?.starterPromptZh ?? null, kt = async () => {
    if (!at || !H) return;
    let c = !1;
    try {
      c = !!await H(at);
    } catch {
      c = !1;
    }
    c ? Le("copied") : (Le("failed"), Ee(!0));
  }, xt = k?.memberStatuses ?? [], Ct = xt.filter(
    (c) => c.state === "ready_linked"
  ).length, Rt = xt.length, ct = W.length === 0 && K.length === 0, wt = y ? "正在接入本工程…" : O === "orca-group" && q ? `导入「${q.name}」（${ze} 位成员）` : `接入已选 ${ze} 位 Bot`, Et = (c) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: c }),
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
                onClick: Ge,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: ht,
                children: "清空"
              }
            ),
            pt && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: bt,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            ze,
            " / ",
            Ke,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Qe.map((v) => {
          const A = Xe.has(v.botId), ue = A && v.botId === J, st = v.hostLabel ?? (v.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${A ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${v.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${v.botId}`,
                      "aria-label": `选择 ${v.displayName}`,
                      checked: A,
                      onChange: () => qe(v.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${v.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${v.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${v.botId}`,
                          children: st
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${v.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: v.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: v.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ue ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${v.botId}`,
                    "aria-pressed": ue,
                    onClick: () => dt(v.botId),
                    children: ue ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            v.botId
          );
        }) }),
        /* @__PURE__ */ e.jsxs("label", { className: "ovs-wizard-checkbox-row", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              "data-testid": "team-wizard-attach-mcp-checkbox",
              checked: re,
              onChange: (v) => ve(v.target.checked)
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
              "aria-selected": R === "import-group",
              className: `ovs-wizard-tab-btn ${R === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => F("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": R === "create-template",
              className: `ovs-wizard-tab-btn ${R === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => F("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        h && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${p}`,
            role: p === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": p,
            children: h
          }
        ),
        C && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: C
          }
        ),
        R === "import-group" && /* @__PURE__ */ e.jsxs(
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
                          className: `ovs-import-mode-btn ${O === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": O === "orca-group",
                          onClick: () => Z("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${O === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": O === "custom-bots",
                          onClick: () => Z("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  O === "orca-group" && me.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    f && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: Se,
                        onChange: (c) => Re(c.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": f,
                        onClick: () => ge((c) => !c),
                        children: f ? "收起其他项目群组" : `展开其他项目群组 (${me.length})`
                      }
                    )
                  ] }),
                  O === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${ne === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": ne === "local",
                            onClick: () => X("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${ne === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": ne === "all",
                            onClick: () => X("all"),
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
                      disabled: u,
                      onClick: M,
                      children: u ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              ct ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => F("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : O === "orca-group" ? oe.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      K.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => Z("custom-bots"),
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
                    children: oe.map((c) => {
                      const v = q?.groupId === c.groupId, A = c.hostLabel ?? (c.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${v ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${c.groupId}`,
                          "aria-pressed": v,
                          onClick: () => Ne(c),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: c.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${c.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${c.groupId}`,
                                    children: A
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  c.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: c.members.map((ue) => ue.displayName).join(" · ") })
                          ]
                        },
                        c.groupId
                      );
                    })
                  }
                ),
                q && Et(`成员勾选：${q.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: y || !q || ze === 0,
                    onClick: Ye,
                    children: wt
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                Et("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: y || ze === 0,
                    onClick: Ye,
                    children: wt
                  }
                ) })
              ] })
            ]
          }
        ),
        R === "create-template" && /* @__PURE__ */ e.jsxs(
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
                  children: Vt.map((c) => {
                    const v = c.templateId === pe.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${v ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${c.templateId}`,
                        "aria-pressed": v,
                        onClick: () => g(c.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: c.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              c.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: c.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: c.members.map((A) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: A.isDefaultLead ? `★ ${A.defaultName}` : A.defaultName }, A.roleKey)) })
                        ]
                      },
                      c.templateId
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
                  "aria-expanded": He,
                  onClick: () => Ce((c) => !c),
                  children: He ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              He && /* @__PURE__ */ e.jsxs(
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
                            value: Te,
                            onChange: (c) => T(c.target.value),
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
                            value: ce,
                            onChange: (c) => Pe(c.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: pe.members.map((c) => {
                      const v = $e.includes(c.roleKey), A = c.roleKey === xe;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${v ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${c.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${c.roleKey}`,
                                checked: v,
                                onChange: () => te(c.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${c.roleKey}`,
                                    disabled: !v,
                                    value: be[c.roleKey] ?? c.defaultName,
                                    onChange: (ue) => Me((st) => ({
                                      ...st,
                                      [c.roleKey]: ue.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !v,
                                    className: `ovs-crown-btn ${A ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${c.roleKey}`,
                                    onClick: () => fe(c.roleKey),
                                    children: A ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: c.purposeOneLine })
                            ] })
                          ] })
                        },
                        c.roleKey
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
                    disabled: y || $e.length === 0,
                    onClick: Ve,
                    children: y ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: y,
                    onClick: je,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              xt.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            Ct,
                            " / ",
                            Rt
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: xt.map((c) => {
                      const v = Ea[c.state] ?? Ea.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${c.roleKey}`,
                          "data-approval-state": c.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: c.isDefaultLead ? `★ ${c.displayName}` : c.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${v.cls}`, children: v.label })
                          ]
                        },
                        c.roleKey
                      );
                    }) })
                  ]
                }
              ),
              at && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": we,
                    onClick: () => Ee((c) => !c),
                    children: we ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                we && /* @__PURE__ */ e.jsxs(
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
                          children: at
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: Ae === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": Ae,
                          onClick: () => {
                            kt();
                          },
                          children: Ae === "copied" ? "已重新复制 ✓" : Ae === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Sn(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Qn({
  open: t,
  locale: n,
  pendingPatches: s,
  pendingNeedsMeCards: i,
  activeExecutionPlan: o,
  conflictSessions: d,
  autoApprovePolicy: u,
  conflictAuditLog: y,
  rolledBackAuditIds: k,
  activeComparePatchId: h,
  activeCompareCandidateId: p,
  onClose: C,
  onAcceptPatch: b,
  onRejectPatch: x,
  onToggleComparePatch: M,
  onSelectNeedsMeOption: z,
  onFreeformNeedsMeReply: P,
  onToggleSplitCompareCandidate: B,
  onToggleAutoApprovePolicy: H,
  onRollbackConflictAudit: W
}) {
  if (!t) return null;
  const K = new Set(k), E = [...y].reverse().find(($) => !K.has($.auditId));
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
              onClick: C,
              children: "×"
            }
          )
        ] }),
        i.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: i.map(($) => {
              const R = $.conflictId ? d.find((F) => F.conflictId === $.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Za,
                {
                  locale: n,
                  card: $,
                  activePlan: o,
                  conflictSession: R,
                  autoApprovePolicy: u,
                  conflictAuditLog: y,
                  rolledBackAuditIds: k,
                  activeCompareCandidateId: p,
                  onSelectOption: z,
                  onFreeformReply: P,
                  onToggleSplitComparePatch: B,
                  onToggleAutoApprovePolicy: H,
                  onRollbackConflictAudit: W
                },
                $.decisionId
              );
            })
          }
        ),
        E && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                E.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => W(E.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map(($) => {
          const R = Sn($.authorBotId), F = h === $.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${$.patchId}`,
              style: { borderLeftColor: R.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${R.colorHex}26`,
                        color: R.colorHex,
                        borderColor: `${R.colorHex}66`
                      },
                      children: R.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: $.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${$.patchId}`,
                      onClick: () => b($.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${F ? "aio-btn-active" : ""}`,
                      onClick: () => M($.patchId),
                      children: F ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => x($.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            $.patchId
          );
        }) })
      ]
    }
  );
}
export {
  Ln as A,
  Is as B,
  Pn as D,
  Xn as E,
  Kn as G,
  Rn as I,
  Bn as M,
  Zn as O,
  Qn as P,
  Gn as S,
  Jn as T,
  ja as W,
  Fn as a,
  Ts as b,
  Na as c,
  $s as d,
  Dn as e,
  $n as f,
  Wn as g,
  zn as h,
  Ua as i,
  Vn as j,
  Un as k,
  Hn as l,
  qn as m,
  Yn as n,
  gn as o,
  En as p,
  bn as q,
  ga as r,
  On as s,
  Ta as t,
  An as u
};
