/* Bundled offline from IcestoneTech/video-studio-core@6ab745725c22bd2b112c0a763a18570152c29560 (@ovs/workbench-ui) */
import { N as Jt, n as qa, q as Ya, Q as Zt, f as it, y as Ea, u as Kt, U as Ja, X as Qa, Y as es, Z as ts, e as ua, _ as Tt, $ as Dt, a0 as ma, a1 as pa, a2 as as, a3 as $a, a4 as ss, a5 as ns, a6 as Fa, w as mt, x as ha, a7 as is, a8 as os, M as rs, a9 as ls, aa as ds, ab as cs, ac as us, ad as ms, ae as ps, af as hs, ag as bs, ah as xs, ai as Vt } from "./core-schema.js";
import { r as l, j as e } from "./react-vendor.js";
import { c as vs, e as fs, N as gs, g as Qt, a as ba, r as xa, W as Ns, p as ys, C as js, b as Da, d as Cs, f as ks, h as ws, i as ea } from "./ovs-engines.js";
const Ss = vs();
function Gt(t) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const i of [...t, ...Ss])
    n.has(i.id) || (n.add(i.id), s.push(i));
  return s;
}
function va(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: fs(t) };
  } catch (n) {
    return n instanceof gs ? {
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
function fa() {
  return new Ns();
}
function Tn(t) {
  return ys(t);
}
function ga(t) {
  const n = t.width ?? 320, s = t.height ?? 180, i = Qt(n, s, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = Gt(t.luts), d = t.transitionBlend;
  if (d) {
    const c = d.fadeFromBlack ? ba(n, s, [10, 14, 24, 255]) : d.fromSeed && d.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? Qt(n, s, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: d.fromSeed
    }) : i, y = d.fadeToBlack ? ba(n, s, [10, 14, 24, 255]) : d.toSeed && d.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? Qt(n, s, {
      frameIndex: t.playhead.value + 8,
      clipSeed: d.toSeed,
      includeChromaPatch: !0
    }) : i, f = t.graph.nodes.find((p) => p.kind === "output"), g = f ? t.graph.edges.find((p) => p.toNodeId === f.id) : void 0;
    if (f && g) {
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
            position: { x: f.position.x - 120, y: f.position.y },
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
          ...t.graph.edges.filter((_) => _.id !== g.id),
          {
            id: "__tr_e_primary",
            fromNodeId: g.fromNodeId,
            fromPort: g.fromPort,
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
            toNodeId: f.id,
            toPort: g.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: p,
        sourceFrame: c,
        secondarySources: { secondary: y },
        luts: o
      }) : xa(
        {
          graph: p,
          sourceFrame: c,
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
const Is = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Ra = null;
function Pa(t, n = {}) {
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
function Ms(t, n, s) {
  const i = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (_) => _.kind !== "take-candidates"
  ), d = t.tracks.length - o.length, c = o.reduce(
    (_, k) => _ + k.clips.length,
    0
  ), y = t.tracks.reduce((_, k) => _ + k.clips.length, 0);
  if (n === "otio") {
    const _ = Na(t, "otio", s);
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
          manifest: _,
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
        { label: "Schema", value: `OTIO ${_.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const _ = Na(t, "fcpxml", s);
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
          manifest: _,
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
  const f = Pa(t, s.localRender), g = s.alphaMode ?? "none", p = s.outputDir ?? ".work/renders";
  return {
    format: n,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: f.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: p,
        alphaMode: g,
        localRender: f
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
      { label: "Codec", value: f.videoCodec },
      { label: "Container", value: f.container },
      { label: "Alpha", value: g }
    ]
  };
}
function _s(t, n, s = {}) {
  const i = s.provider !== void 0 ? s.provider : Ra;
  if (!i)
    return Ms(t, n, s);
  const o = `${t.id}-rev${t.revision}`;
  if (n === "otio") {
    const f = i.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), g = i.validateOtioDocument(f.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: f.json,
      validationValid: g.valid,
      validationIssues: g.issues.map((p) => `${p.path}: ${p.message}`),
      warnings: f.warnings,
      metrics: [
        { label: "Tracks", value: String(g.summary.trackCount) },
        { label: "Clips", value: String(g.summary.clipCount) },
        { label: "Gaps", value: String(g.summary.gapCount) },
        { label: "Markers", value: String(g.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const f = i.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), g = i.validateFcpxmlDocument(
      f.xml,
      t
    );
    return {
      format: n,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: f.xml,
      validationValid: g.valid,
      validationIssues: g.issues.map((p) => `${p.path}: ${p.message}`),
      warnings: f.warnings,
      metrics: [
        { label: "Resources", value: String(f.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            f.summary.committedVideoClips + f.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(f.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(f.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const d = i.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), c = i.planFfmpegRender(t, d, {
    outputDir: s.outputDir ?? ".work/renders",
    alphaMode: s.alphaMode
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
    format: n,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: d.outputFileName,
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
  const d = s.provider !== void 0 ? s.provider : Ra, c = d ? d.createDefaultLocalRenderSpec(t, s.localRender) : Pa(t, s.localRender);
  return Jt.parse({
    id: i,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: o
  });
}
const $t = 0.25, Ft = 8, ta = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ts(t, n) {
  const s = Kt(t), i = Kt(n);
  return s.num === i.num && s.den === i.den;
}
function ra(t, n) {
  return Ts(t.rate, n) ? { value: t.value, rate: n } : Ea(t, n, "nearest");
}
function En(t) {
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
function Es(t, n = 15) {
  const s = t.settings.fps, i = Math.max(1, Math.round(s));
  let o = i * n;
  for (const d of t.tracks)
    for (const c of d.clips) {
      const y = c.timelineStart.value + yt(c, s);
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
function $s(t) {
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
        for (const c of o.beatMarkers) {
          if (c.time.value < 0 || qa(c.time, d) > 0) continue;
          const y = Ya(o.timelineStart, c.time, n);
          y.value >= 0 && s.push({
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
  return s.sort((i, o) => i.frame !== o.frame ? i.frame - o.frame : i.isDownbeat !== o.isDownbeat ? i.isDownbeat ? -1 : 1 : i.strength !== o.strength ? o.strength - i.strength : i.id.localeCompare(o.id)), s;
}
function Fs(t, n, s) {
  const i = Math.max(0, Math.floor(t)), o = Math.max(1, i), d = Math.max(1, Math.round(n)), c = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, y = Math.max(1, Math.round(d * c)), f = [4, 5, 3, 2].find(
    (k) => y >= k && y % k === 0
  ), g = f ?? (y >= 4 ? 4 : Math.max(1, y)), p = [];
  let _ = -1;
  for (let k = 0; k <= i; k += y) {
    k !== _ && (p.push({
      frame: k,
      pct: Math.min(100, k / o * 100),
      label: Zt(it(k, n)),
      isMajor: !0
    }), _ = k);
    for (let j = 1; j < g; j += 1) {
      const D = f ? k + y / f * j : k + Math.round(y * j / g);
      D <= _ || D >= k + y || D > i || (p.push({
        frame: D,
        pct: Math.min(100, D / o * 100),
        label: "",
        isMajor: !1
      }), _ = D);
    }
  }
  return p;
}
function Ds(t, n = 48) {
  let s = 2166136261;
  for (let d = 0; d < t.length; d++)
    s ^= t.charCodeAt(d), s = Math.imul(s, 16777619);
  const i = [], o = Math.max(8, n);
  for (let d = 0; d < o; d++) {
    s = Math.imul(s ^ d + 1, 1664525) + 1013904223;
    const c = (s >>> 0) % 1e3 / 1e3, y = 0.5 + 0.5 * Math.sin(d / o * Math.PI * 6), f = 0.2 + (0.45 * c + 0.3 * y);
    i.push(Number(Math.min(0.95, Math.max(0.18, f)).toFixed(3)));
  }
  return i;
}
function $n(t) {
  return Ja(t);
}
function Fn(t, n) {
  return Qa(t, n);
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
]), Dn = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Rn = Object.freeze([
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
function Pn(t, n = 120, s = 48e3) {
  const i = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, n)), d = Math.round(i * s), c = new Float32Array(d), y = Math.round(60 / o * s), f = Math.round(0.025 * s);
  for (let g = 0; g < d; g += y) {
    const p = Math.min(d, g + f);
    for (let _ = g; _ < p; _ += 1) {
      const k = 1 - (_ - g) / f, j = (_ - g) / s;
      c[_] = 0.85 * k * Math.sin(2 * Math.PI * 120 * j);
    }
  }
  return c;
}
const Oa = "ovs.workbench.layout.v1", za = 356, Mt = 304, Rs = 580, Aa = 312, _t = 240, Ps = 540, La = 260, aa = 168, Os = 52, Ht = 8, Ba = 42, zs = 360, As = 260, Ls = 300, Ha = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Je(t, n, s) {
  const i = Math.max(n, s), o = Math.round(t);
  return Math.max(n, Math.min(i, o));
}
function Wa(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function Bs(t, n, s) {
  const i = (n ? Ht : 0) + (s ? Ht : 0), c = (n ? Mt : 0) + (s ? _t : Ba) + i, y = Math.min(
    zs,
    Math.max(As, t - c)
  );
  return t < 480 ? Math.min(y, Math.max(180, Math.floor(t * 0.45))) : y;
}
function sa(t, n, s, i) {
  const o = Number.isFinite(t) && t > 0 ? t : 1440, d = Number.isFinite(n) && n > 0 ? n : 900, c = i?.leftHubActive ?? !0, y = i?.rightDrawerOpen ?? !0, f = (c ? Ht : 0) + (y ? Ht : 0), g = Bs(
    o,
    c,
    y
  ), p = Math.max(
    180,
    Math.min(Rs, Math.floor(o * 0.45))
  ), _ = Math.max(
    180,
    Math.min(Ps, Math.floor(o * 0.4))
  );
  let k, j, D, O, $, A;
  if (c && y) {
    const K = Math.max(
      0,
      Math.floor(o - f - g)
    ), L = Math.min(Mt, p), w = Math.min(_t, _);
    k = Je(s.leftHubWidth, L, p), j = Je(
      s.rightDrawerWidth,
      w,
      _
    );
    let T = k + j - K;
    if (T > 0) {
      const q = Math.max(0, j - w), W = Math.min(T, q);
      j -= W, T -= W;
    }
    if (T > 0) {
      const q = Math.max(0, k - L), W = Math.min(T, q);
      k -= W, T -= W;
    }
    if (T > 0) {
      const q = Math.min(T, Math.max(0, j - 160));
      j -= q, T -= q;
    }
    if (T > 0) {
      const q = Math.min(T, Math.max(0, k - 180));
      k -= q, T -= q;
    }
    if (T > 0) {
      const q = Math.min(T, j);
      j -= q, T -= q, k = Math.max(0, k - T);
    }
    const ie = Math.max(
      0,
      Math.floor(o - j - f - g)
    ), ne = Math.max(
      0,
      Math.floor(o - k - f - g)
    );
    O = Math.max(k, Math.min(p, ie)), D = Math.min(Mt, O), A = Math.max(j, Math.min(_, ne)), $ = Math.min(_t, A);
  } else if (c) {
    const K = Math.max(
      0,
      Math.floor(
        o - Ba - f - g
      )
    );
    O = Math.max(
      Math.min(Mt, K),
      Math.min(p, K)
    ), D = Math.min(Mt, O), k = Je(s.leftHubWidth, D, O), A = _, $ = Math.min(_t, A), j = Je(s.rightDrawerWidth, $, A);
  } else if (y) {
    const K = Math.max(
      0,
      Math.floor(o - f - g)
    );
    A = Math.max(
      Math.min(_t, K),
      Math.min(_, K)
    ), $ = Math.min(_t, A), j = Je(s.rightDrawerWidth, $, A), O = p, D = Math.min(Mt, O), k = Je(s.leftHubWidth, D, O);
  } else
    O = p, D = Math.min(Mt, O), k = Je(s.leftHubWidth, D, O), A = _, $ = Math.min(_t, A), j = Je(s.rightDrawerWidth, $, A);
  const U = Os + Ht, B = Math.max(
    0,
    Math.floor(d - U - aa)
  ), Z = Math.min(
    Ls,
    B
  ), I = Math.max(
    aa,
    Math.floor(d - U - Z)
  ), N = Math.min(aa, I), R = Je(
    s.timelineHeight,
    N,
    I
  );
  return {
    leftHubWidth: k,
    rightDrawerWidth: j,
    timelineHeight: R,
    bounds: {
      leftMin: D,
      leftMax: O,
      rightMin: $,
      rightMax: A,
      timelineMin: N,
      timelineMax: I
    }
  };
}
function Hs() {
  const t = {
    leftHubWidth: za,
    rightDrawerWidth: Aa,
    timelineHeight: La,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const n = window.localStorage.getItem(Oa);
    if (!n) return t;
    const s = JSON.parse(n);
    if (!s || typeof s != "object") return t;
    const i = s, o = typeof i.leftHubWidth == "number" && Number.isFinite(i.leftHubWidth) && i.leftHubWidth > 0 ? Math.round(i.leftHubWidth) : t.leftHubWidth, d = typeof i.rightDrawerWidth == "number" && Number.isFinite(i.rightDrawerWidth) && i.rightDrawerWidth > 0 ? Math.round(i.rightDrawerWidth) : t.rightDrawerWidth, c = typeof i.timelineHeight == "number" && Number.isFinite(i.timelineHeight) && i.timelineHeight > 0 ? Math.round(i.timelineHeight) : t.timelineHeight, y = Wa(i.trackDensity) ? i.trackDensity : t.trackDensity;
    return {
      leftHubWidth: o,
      rightDrawerWidth: d,
      timelineHeight: c,
      trackDensity: y
    };
  } catch {
    return t;
  }
}
function Ws(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Oa,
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
function Ca() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: n };
}
function On(t, n) {
  const s = n?.leftHubActive ?? !0, i = n?.rightDrawerOpen ?? !0, [o, d] = l.useState(
    () => Hs()
  ), [c, y] = l.useState(() => Ca()), [f, g] = l.useState("none"), [p, _] = l.useState(!1);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const W = () => {
      const Y = t.current?.getBoundingClientRect(), J = Ca(), ae = Y && Number.isFinite(Y.width) && Y.width > 0 ? Math.round(Y.width) : J.width, re = Y && Number.isFinite(Y.height) && Y.height > 0 ? Math.round(Y.height) : J.height;
      y(
        (ge) => ge.width === ae && ge.height === re ? ge : { width: ae, height: re }
      );
    };
    W(), window.addEventListener("resize", W);
    let z = null;
    return typeof ResizeObserver < "u" && t.current && (z = new ResizeObserver((H) => {
      const Y = H[0];
      if (!Y) return;
      const { width: J, height: ae } = Y.contentRect;
      if (J > 0 && ae > 0) {
        const re = Math.round(J), ge = Math.round(ae);
        y(
          (h) => h.width === re && h.height === ge ? h : { width: re, height: ge }
        );
      }
    }), z.observe(t.current)), () => {
      window.removeEventListener("resize", W), z?.disconnect();
    };
  }, [t]);
  const k = l.useMemo(
    () => sa(
      c.width,
      c.height,
      {
        leftHubWidth: o.leftHubWidth,
        rightDrawerWidth: o.rightDrawerWidth,
        timelineHeight: o.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: i }
    ),
    [
      c.width,
      c.height,
      o.leftHubWidth,
      o.rightDrawerWidth,
      o.timelineHeight,
      s,
      i
    ]
  ), { bounds: j, leftHubWidth: D, rightDrawerWidth: O, timelineHeight: $ } = k, A = o.trackDensity, U = Ha[A], B = l.useCallback(
    (W) => {
      d((z) => {
        const H = W(z);
        return Ws(H), H;
      });
    },
    []
  ), Z = l.useCallback(
    (W) => {
      Number.isFinite(W) && B((z) => {
        const H = sa(
          c.width,
          c.height,
          {
            leftHubWidth: z.leftHubWidth,
            rightDrawerWidth: z.rightDrawerWidth,
            timelineHeight: z.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: i }
        ), Y = Je(
          W,
          H.bounds.leftMin,
          H.bounds.leftMax
        ), J = s && i && z.rightDrawerWidth > H.rightDrawerWidth ? H.rightDrawerWidth : z.rightDrawerWidth;
        return z.leftHubWidth === Y && z.rightDrawerWidth === J ? z : { ...z, leftHubWidth: Y, rightDrawerWidth: J };
      });
    },
    [c.width, c.height, s, i, B]
  ), I = l.useCallback(() => {
    Z(za);
  }, [Z]), N = l.useCallback(
    (W) => {
      Number.isFinite(W) && B((z) => {
        const H = sa(
          c.width,
          c.height,
          {
            leftHubWidth: z.leftHubWidth,
            rightDrawerWidth: z.rightDrawerWidth,
            timelineHeight: z.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: i }
        ), Y = Je(
          W,
          H.bounds.rightMin,
          H.bounds.rightMax
        ), J = s && i && z.leftHubWidth > H.leftHubWidth ? H.leftHubWidth : z.leftHubWidth;
        return z.rightDrawerWidth === Y && z.leftHubWidth === J ? z : { ...z, leftHubWidth: J, rightDrawerWidth: Y };
      });
    },
    [c.width, c.height, s, i, B]
  ), R = l.useCallback(() => {
    N(Aa);
  }, [N]), K = l.useCallback(
    (W) => {
      if (!Number.isFinite(W)) return;
      const z = Je(
        W,
        j.timelineMin,
        j.timelineMax
      );
      B(
        (H) => H.timelineHeight === z ? H : { ...H, timelineHeight: z }
      );
    },
    [j.timelineMin, j.timelineMax, B]
  ), L = l.useCallback(() => {
    const W = Je(
      La,
      j.timelineMin,
      j.timelineMax
    );
    B((z) => ({ ...z, timelineHeight: W }));
  }, [j.timelineMin, j.timelineMax, B]), w = l.useCallback(
    (W) => {
      Wa(W) && B(
        (z) => z.trackDensity === W ? z : { ...z, trackDensity: W }
      );
    },
    [B]
  ), T = l.useCallback(() => {
    g((W) => W === "preview" ? "none" : "preview");
  }, []), ie = l.useCallback(() => {
    g((W) => W === "timeline" ? "none" : "timeline");
  }, []), ne = l.useCallback(() => {
    g("none");
  }, []), q = l.useMemo(
    () => ({
      "--aio-left-hub-width": `${D}px`,
      "--aio-right-drawer-width": `${O}px`,
      "--aio-timeline-height": `${$}px`,
      "--aio-track-row-height": `${U}px`
    }),
    [D, O, $, U]
  );
  return {
    leftHubWidth: D,
    rightDrawerWidth: O,
    timelineHeight: $,
    trackDensity: A,
    trackRowHeight: U,
    bounds: j,
    expandedZone: f,
    isResizing: p,
    layoutStyle: q,
    setLeftHubWidth: Z,
    resetLeftHubWidth: I,
    setRightDrawerWidth: N,
    resetRightDrawerWidth: R,
    setTimelineHeight: K,
    resetTimelineHeight: L,
    setTrackDensity: w,
    toggleExpandPreview: T,
    toggleExpandTimeline: ie,
    restoreExpandedZone: ne,
    setIsResizing: _
  };
}
const Vs = 16;
function zn({
  testId: t,
  orientation: n,
  ariaLabel: s,
  value: i,
  min: o,
  max: d,
  reverseDelta: c = !1,
  stepPx: y = Vs,
  title: f,
  onResizeStart: g,
  onResize: p,
  onResizeEnd: _,
  onReset: k
}) {
  const [j, D] = l.useState(!1), O = l.useRef(null), $ = l.useRef(null), A = l.useRef({
    min: o,
    max: d,
    reverseDelta: c,
    orientation: n,
    onResize: p,
    onResizeEnd: _
  });
  A.current = {
    min: o,
    max: d,
    reverseDelta: c,
    orientation: n,
    onResize: p,
    onResizeEnd: _
  };
  const U = l.useCallback(() => {
    const I = O.current;
    if (I) {
      if (O.current = null, $.current = null, I.cleanup(), I.captureElement && typeof I.captureElement.releasePointerCapture == "function")
        try {
          I.captureElement.releasePointerCapture(I.pointerId);
        } catch {
        }
      D(!1), A.current.onResizeEnd?.();
    }
  }, []);
  l.useEffect(() => () => {
    U();
  }, [U]);
  const B = (I) => {
    if (typeof I.button == "number" && I.button !== 0) return;
    I.preventDefault(), I.stopPropagation(), U();
    const N = I.currentTarget, R = I.pointerId;
    if ($.current = R, typeof N.setPointerCapture == "function")
      try {
        N.setPointerCapture(R);
      } catch {
      }
    const K = n === "vertical" ? I.clientX : I.clientY, L = i, w = (ie) => {
      const ne = ie;
      if ($.current !== null && typeof ne.pointerId == "number" && ne.pointerId !== $.current)
        return;
      const q = A.current, W = q.orientation === "vertical" ? ne.clientX : ne.clientY;
      if (!Number.isFinite(W)) return;
      const z = W - K, H = q.reverseDelta ? -z : z, Y = Math.max(
        q.min,
        Math.min(Math.max(q.min, q.max), Math.round(L + H))
      );
      q.onResize(Y);
    }, T = (ie) => {
      ie.type !== "blur" && $.current !== null && typeof ie.pointerId == "number" && ie.pointerId !== $.current || U();
    };
    typeof window < "u" && (window.addEventListener("pointermove", w), window.addEventListener("pointerup", T), window.addEventListener("pointercancel", T), window.addEventListener("blur", T)), O.current = {
      startPos: K,
      startValue: L,
      pointerId: I.pointerId,
      captureElement: N,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", T), window.removeEventListener("pointercancel", T), window.removeEventListener("blur", T));
      }
    }, D(!0), g?.();
  }, Z = (I) => {
    let N = 0;
    if (n === "vertical" ? I.key === "ArrowRight" ? N = 1 : I.key === "ArrowLeft" && (N = -1) : I.key === "ArrowDown" ? N = 1 : I.key === "ArrowUp" && (N = -1), N === 0) return;
    I.preventDefault();
    const R = (c ? -N : N) * y, K = Math.max(
      o,
      Math.min(Math.max(o, d), Math.round(i + R))
    );
    p(K);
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
      title: f ?? s,
      "data-testid": t,
      "data-dragging": j ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${j ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: B,
      onKeyDown: Z,
      onDoubleClick: (I) => {
        I.preventDefault(), I.stopPropagation(), k();
      }
    }
  );
}
function Us(t, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Zs(t, n, s, i, o, d) {
  if (d > 0)
    return `Orca Bots · Needs Me ${d}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const c = s?.liveSyncPhase;
  return c === "bots_active" || i > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(i, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(i, s?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Ks(t, n) {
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
function An({
  projectName: t,
  locale: n,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: o = null,
  splitCompareOpen: d = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: y,
  orcaHostProbe: f,
  activeBotCount: g,
  pendingProposalCount: p,
  pendingNeedsMeCount: _ = 0,
  githubBinding: k,
  orcaPopoverOpen: j,
  githubPopoverOpen: D,
  systemPopoverOpen: O,
  onRenameProject: $,
  onToggleOrcaPopover: A,
  onToggleGitHubPopover: U,
  onToggleSplitCompare: B,
  onTogglePluginProposals: Z,
  onOpenExportModal: I,
  onToggleLocale: N,
  onToggleSystemPopover: R
}) {
  const [K, L] = l.useState(!1), [w, T] = l.useState(t), ie = () => {
    L(!1);
    const H = w.trim();
    H && H !== t ? $(H) : T(t);
  }, ne = Us(f, y), q = Zs(
    n,
    f,
    y,
    g,
    p,
    _
  ), W = Ks(n, k), z = p + _;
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
              value: w,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (H) => T(H.target.value),
              onBlur: ie,
              onKeyDown: (H) => {
                H.key === "Enter" && ie(), H.key === "Escape" && (T(t), L(!1));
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
                T(t), L(!0);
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
              className: `aio-pill-btn ${c ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": c,
              "aria-haspopup": "dialog",
              onClick: Z,
              children: /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? `待采纳提案 / Needs Me (${z})` : `Proposals / Needs Me (${z})` })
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
              onClick: B,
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
              onClick: I,
              children: n === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${O ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": O,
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
              className: `aio-pill-btn ${j ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": j,
              "aria-haspopup": "dialog",
              onClick: A,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${ne}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: q })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${D ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": D,
              "aria-haspopup": "dialog",
              onClick: U,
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
              onClick: I,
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
              onClick: N,
              children: n === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${O ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": O,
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
const Gs = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Xs(t, n, s) {
  const i = s?.x ?? 0.5, o = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + n * 110 + i * 80),
      y: Math.round(555 + o * 24)
    };
  const d = Gs[t] ?? { x: 480 + n * 90, y: 260 };
  return {
    x: Math.round(d.x + (i - 0.5) * 90),
    y: Math.round(d.y + (o - 0.5) * 40)
  };
}
function qs(t, n, s) {
  if (t && typeof t.querySelector == "function") {
    const i = n.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (o) {
      const d = t.getBoundingClientRect(), c = o.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const y = n.relativeOffset?.x ?? 0.5, f = n.relativeOffset?.y ?? 0.5, g = c.left - d.left + c.width * y, p = c.top - d.top + c.height * f, _ = Math.max(24, d.width - 320), k = Math.max(24, d.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(_, g))),
          y: Math.round(Math.max(12, Math.min(k, p)))
        };
      }
    }
  }
  return Xs(n.targetAnchor, s, n.relativeOffset);
}
function Va(t, n) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const i = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return n - s <= i;
}
function Ln({
  presence: t,
  containerRef: n,
  hidden: s = !1,
  nowMs: i
}) {
  const [o, d] = l.useState(
    () => i ?? Date.now()
  ), [c, y] = l.useState(0), f = i ?? o;
  l.useEffect(() => {
    if (i !== void 0 || t.length === 0) return;
    d(Date.now());
    const p = setInterval(() => {
      d(Date.now());
    }, 1e3);
    return () => clearInterval(p);
  }, [i, t]), l.useEffect(() => {
    if (typeof window > "u") return;
    const p = () => y((k) => k + 1);
    window.addEventListener("resize", p);
    const _ = typeof requestAnimationFrame == "function" ? requestAnimationFrame(p) : null;
    return () => {
      window.removeEventListener("resize", p), _ !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(_);
    };
  }, [t, s]);
  const g = l.useMemo(
    () => t.filter((p) => Va(p, f)).map((p, _) => ({
      bot: p,
      point: qs(n?.current, p, _)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, f, n, c]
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
      children: g.map(({ bot: p, point: _ }) => /* @__PURE__ */ e.jsxs(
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
const Ys = 8, Lt = 0.05, Js = 184;
function ka(t) {
  let n = !0, s = !1;
  const i = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, o = (f) => {
    n && t.onMove(f);
  }, d = () => {
    t.windowTarget.removeEventListener("pointermove", o), t.windowTarget.removeEventListener("pointerup", y), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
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
      } catch (f) {
        t.onCommitError?.(f);
      } finally {
        i();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", o), t.windowTarget.addEventListener("pointerup", y), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => n,
    dispose: () => {
      c();
    }
  };
}
function Qs() {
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
function en(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const n = t.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function tn(t, n) {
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
      const c = `V${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? d === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (o.kind === "take-candidates") {
      const c = `T${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (o.kind === "audio") {
      const c = `A${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? d === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
      });
    }
  }
  return i;
}
function an(t) {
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
function sn(t, n) {
  const s = Math.max(1, yt(t, n)), o = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, c);
  }
  const d = t.metadata?.mediaDurationFrames;
  return typeof d == "number" && Number.isFinite(d) && d > 0 ? Math.max(o, Math.round(d)) : o;
}
function nn(t, n) {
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
function Bn({
  locale: t,
  project: n,
  tracks: s,
  playhead: i,
  selectedClipId: o,
  botPresence: d,
  botActions: c,
  canUndo: y = !1,
  canRedo: f = !1,
  lastTimelineError: g = null,
  nowMs: p,
  onSelectClip: _,
  onScrubPlayhead: k,
  onSplitAtPlayhead: j,
  onSplitClipAtFrame: D,
  onMoveClip: O,
  onTrimClip: $,
  onRippleDeleteClip: A,
  onCloseTrackGaps: U,
  onSnapCutsToBeats: B,
  onToggleTrackSolo: Z,
  onToggleTrackMute: I,
  onToggleTrackLock: N,
  onAddVideoTrack: R,
  onAddAudioTrack: K,
  onInsertMediaClip: L,
  onUpsertSubtitleCue: w,
  onUndo: T,
  onRedo: ie,
  onBeginTimelineTransaction: ne,
  onEndTimelineTransaction: q,
  trackDensity: W,
  onChangeTrackDensity: z,
  isExpanded: H = !1,
  onToggleExpand: Y
}) {
  const [J, ae] = l.useState("select"), [re, ge] = l.useState(!0), [h, Ne] = l.useState(1), [we, Re] = l.useState("standard"), Se = W ?? we, Oe = l.useCallback(
    (r) => {
      z ? z(r) : Re(r);
    },
    [z]
  ), pe = l.useCallback((r) => {
    if (!Number.isFinite(r)) return 1;
    const S = Math.max($t, Math.min(Ft, r)), a = Math.round(S / Lt) * Lt, m = Math.max($t, Math.min(Ft, a));
    return Number(m.toFixed(2));
  }, []), [Te, E] = l.useState(!1), [ce, Pe] = l.useState(null), [$e, Ce] = l.useState(
    null
  ), [be, Ie] = l.useState(null), [xe, ve] = l.useState(null), [He, ke] = l.useState(null), [Me, Ee] = l.useState(
    () => p ?? Date.now()
  ), Fe = l.useRef(null), Ue = l.useRef(null), ze = l.useRef(null), Le = l.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Be = l.useRef(null), x = l.useRef(null), te = l.useRef(null);
  te.current = be;
  const se = l.useRef(null);
  se.current = xe;
  const me = l.useRef(
    Qs()
  ), v = l.useRef(null), X = l.useRef(null), oe = p ?? Me;
  l.useEffect(() => {
    if (p !== void 0 || d.length === 0) return;
    Ee(Date.now());
    const r = setInterval(() => {
      Ee(Date.now());
    }, 1e3);
    return () => clearInterval(r);
  }, [p, d]), l.useEffect(() => () => {
    v.current?.dispose(), v.current = null, Be.current && clearTimeout(Be.current), x.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(x.current);
  }, []);
  const G = l.useCallback((r) => {
    ke(r), Be.current && clearTimeout(Be.current), Be.current = setTimeout(() => {
      ke(null);
    }, 3200);
  }, []);
  l.useEffect(() => {
    if (!g) {
      X.current = null;
      return;
    }
    g !== X.current && (X.current = g, G(g));
  }, [g, G]);
  const V = n.settings.fps, fe = Es(n, 15), Q = h < 1 ? Math.max(fe, Math.round(fe / h)) : fe, Xe = l.useMemo(
    () => s.reduce((r, S) => r + S.clips.length, 0),
    [s]
  ) === 0, We = l.useMemo(
    () => tn(s, t),
    [s, t]
  ), Ae = l.useMemo(() => $s(n), [n]), Ke = l.useMemo(
    () => Ae.filter((r) => r.isDownbeat).map((r) => r.frame),
    [Ae]
  ), tt = l.useMemo(
    () => es(n),
    [n]
  ), jt = l.useMemo(
    () => Fs(Q, V, h),
    [Q, V, h]
  ), pt = Math.min(
    100,
    Math.max(0, i.value / Math.max(1, Q) * 100)
  );
  Le.current = { zoom: h, displayTotalFrames: Q, playheadPct: pt };
  const qe = l.useCallback(
    (r, S) => {
      const a = r.getBoundingClientRect(), m = Fe.current?.getBoundingClientRect() ?? null, F = r.scrollLeft, M = r.clientWidth > 0 ? r.clientWidth : a.width, C = m && m.width > 0 ? Math.max(0, m.left - a.left + F) : Js, le = m && m.width > 0 ? m.width : r.scrollWidth > C ? r.scrollWidth - C : M > C ? Math.max(
        1,
        (S > 1 ? M * S : M) - C
      ) : 0, _e = r.scrollWidth > M ? r.scrollWidth - M : S > 1 && M > 0 ? Math.max(0, Math.round(M * S) - M) : 0;
      return {
        scrollRect: a,
        rulerRect: m,
        oldScrollLeft: F,
        viewportWidth: M,
        gutterWidth: C,
        trackWidth: le,
        maxScrollLeft: _e
      };
    },
    []
  ), lt = l.useCallback(
    (r) => {
      const S = Ue.current;
      if (!S) return;
      const a = Le.current, m = qe(S, a.zoom);
      if (m.trackWidth <= 0) return;
      let F;
      if (typeof r == "number" && Number.isFinite(r))
        F = r;
      else {
        const _e = m.scrollRect.left + m.gutterWidth - m.oldScrollLeft + a.playheadPct / 100 * m.trackWidth, Ze = m.scrollRect.left + m.gutterWidth, ot = m.scrollRect.left + m.viewportWidth;
        _e >= Ze && _e <= ot ? F = _e : F = Ze + Math.max(0, ot - Ze) / 2;
      }
      const M = F - m.scrollRect.left - m.gutterWidth, le = (m.oldScrollLeft + M) / m.trackWidth * Math.max(1, a.displayTotalFrames);
      ze.current = {
        anchorFrame: le,
        anchorViewportOffset: M,
        gutterWidth: m.gutterWidth
      };
    },
    [qe]
  ), Ge = l.useCallback(
    (r, S) => {
      ze.current || lt(S), Ne((a) => {
        const m = typeof r == "function" ? r(a) : r;
        return pe(m);
      });
    },
    [lt, pe]
  );
  l.useLayoutEffect(() => {
    const r = ze.current;
    if (!r) return;
    ze.current = null;
    const S = Ue.current;
    if (!S) return;
    const a = qe(S, h);
    if (a.trackWidth <= 0) return;
    const F = r.anchorFrame / Math.max(1, Q) * a.trackWidth - r.anchorViewportOffset, M = Math.max(
      0,
      Math.min(a.maxScrollLeft, Math.round(F))
    );
    S.scrollLeft = M;
  }, [h, Q, qe]), l.useEffect(() => {
    const r = Ue.current;
    if (!r) return;
    const S = (a) => {
      if (!(a.ctrlKey || a.metaKey)) return;
      a.preventDefault();
      const m = a.deltaY < 0, F = m ? 1.2 : 1 / 1.2;
      Ge((M) => {
        let C = pe(M * F);
        return m && C <= M && M < Ft ? C = pe(M + Lt) : !m && C >= M && M > $t && (C = pe(M - Lt)), C;
      }, a.clientX);
    };
    return r.addEventListener("wheel", S, { passive: !1 }), () => {
      r.removeEventListener("wheel", S);
    };
  }, [pe, Ge]);
  const ht = l.useCallback(
    (r) => {
      const S = r && r > 0 ? r : Fe.current?.getBoundingClientRect().width || 960, a = Math.max(1, Q / Math.max(1, V));
      return Math.max(10, S / a);
    },
    [Q, V]
  ), bt = l.useCallback(
    (r) => {
      const S = [];
      for (const a of s)
        for (const m of a.clips) {
          if (r && m.id === r) continue;
          const F = m.timelineStart.value, M = F + yt(m, V);
          S.push(F, M);
        }
      return S;
    },
    [s, V]
  ), Ye = l.useCallback(
    (r, S) => ts({
      rawFrame: r,
      snappingEnabled: re,
      snapTolerancePx: Ys,
      zoomPxPerSec: ht(S?.laneWidthPx),
      fps: V,
      playheadFrame: S?.excludePlayhead ? -1 : i.value,
      clipEdgeFrames: bt(S?.excludeClipId),
      downbeatFrames: Ke
    }),
    [
      re,
      ht,
      V,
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
      return G(
        t === "zh-CN" ? `「${a}」轨道已锁定，请先解锁后再编辑` : `Track "${a}" is locked. Unlock it before editing.`
      ), !0;
    },
    [We, G, t]
  ), at = l.useCallback(() => {
    if (!o) return;
    const r = Ve(o);
    je(r) || j(o);
  }, [o, Ve, je, j]), Ct = l.useCallback(() => {
    if (!o || !A) return;
    const r = Ve(o);
    je(r) || (A(o), G(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    A,
    Ve,
    je,
    G,
    t
  ]), xt = l.useCallback(() => {
    const r = Ve(o), S = r && r.kind === "video" ? r : s.find((a) => a.kind === "video") ?? s[0];
    S && (je(S) || U(S.id));
  }, [o, Ve, s, je, U]);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const r = (S) => {
      if (en(S.target)) return;
      const a = S.key.toLowerCase();
      if ((S.metaKey || S.ctrlKey) && a === "b") {
        S.preventDefault(), at();
        return;
      }
      if (!(S.metaKey || S.ctrlKey || S.altKey)) {
        if (S.shiftKey && a === "z") {
          S.preventDefault(), Ne(1);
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
          S.preventDefault(), ge((m) => !m);
          return;
        }
        (S.key === "Delete" || S.key === "Backspace") && o && A && (S.preventDefault(), Ct());
      }
    };
    return window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r);
  }, [
    at,
    Ct,
    o,
    A
  ]);
  const kt = l.useCallback(
    (r, S) => {
      const a = Math.max(1, S.width), m = Math.min(1, Math.max(0, (r - S.left) / a)), F = Math.min(fe, Math.round(m * Q)), M = Ye(F, {
        excludePlayhead: !0,
        laneWidthPx: a
      });
      Ce(M.guideFrame), k(it(M.frame, V));
    },
    [fe, Q, Ye, k, V]
  ), Rt = (r) => {
    if (r.button !== 0) return;
    const S = Fe.current;
    if (!S) return;
    r.preventDefault(), v.current?.dispose(), v.current = null;
    let a = null;
    const m = () => {
      x.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(x.current), x.current = null), a = null;
    }, F = () => {
      x.current = null, !(a === null || !Fe.current) && (kt(a, Fe.current.getBoundingClientRect()), a = null);
    }, M = ka({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: ne,
      onEndTransaction: () => {
        v.current = null, q?.();
      },
      onMove: (C) => {
        a = C.clientX, typeof requestAnimationFrame == "function" ? x.current === null && (x.current = requestAnimationFrame(F)) : F();
      },
      onCommit: () => {
        const C = a;
        m(), C !== null && Fe.current && kt(C, Fe.current.getBoundingClientRect()), Ce(null);
      },
      onAbort: () => {
        m(), Ce(null);
      },
      onCommitError: (C) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", C);
      }
    });
    v.current = M;
    try {
      const C = S.getBoundingClientRect();
      kt(r.clientX, C);
    } catch (C) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", C), M.dispose();
    }
  }, dt = (r, S, a, m) => {
    if (r.button !== 0 || J === "blade" && S === "move" || (r.stopPropagation(), je(a))) return;
    v.current?.dispose(), v.current = null;
    const M = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), C = Math.max(1, M?.width ?? 960), le = m.timelineStart.value, _e = Math.max(1, yt(m, V)), Ze = le + _e, ot = Math.max(0, m.sourceRange.startTime.value), zt = sn(m, V);
    let ct = 0, de;
    if (a.kind === "video" || a.kind === "subtitle")
      for (const he of a.clips) {
        if (he.id === m.id) continue;
        const ee = he.timelineStart.value, St = ee + yt(he, V);
        St <= le && St > ct && (ct = St), ee >= Ze && (de === void 0 || ee < de) && (de = ee);
      }
    _(m.id);
    const De = {
      kind: S,
      clipId: m.id,
      sourceTrackId: a.id,
      sourceTrackKind: a.kind,
      startClientX: r.clientX,
      origStartFrame: le,
      origDurationFrames: _e,
      origSourceInFrame: ot,
      mediaDurationFrames: zt,
      minNeighborStartFrame: ct,
      maxNeighborEndFrame: de,
      laneWidthPx: C,
      currentStartFrame: le,
      currentDurationFrames: _e,
      targetTrackId: a.id,
      targetTrackKind: a.kind,
      deltaFrames: 0
    };
    Ie(De), te.current = De;
    const ye = (he) => {
      const ee = te.current;
      if (!ee) return;
      const St = he.clientX - ee.startClientX, qt = Math.round(St / ee.laneWidthPx * Q);
      if (ee.kind === "move") {
        const It = Math.max(0, ee.origStartFrame + qt), ft = Ye(It, {
          excludeClipId: ee.clipId,
          laneWidthPx: ee.laneWidthPx
        });
        Ce(ft.guideFrame);
        let nt = ee.targetTrackId, rt = ee.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Ka = document.elementsFromPoint(
            he.clientX,
            he.clientY
          );
          for (const Ga of Ka) {
            const ca = Ga.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ca) {
              const Yt = s.find((Xa) => Xa.id === ca);
              Yt && (nt = Yt.id, rt = Yt.kind);
              break;
            }
          }
        }
        const At = {
          ...ee,
          currentStartFrame: ft.frame,
          targetTrackId: nt,
          targetTrackKind: rt,
          deltaFrames: ft.frame - ee.origStartFrame
        };
        te.current = At, Ie(At);
      } else if (ee.kind === "trim-in") {
        const It = ee.origStartFrame + qt, ft = Ye(It, {
          excludeClipId: ee.clipId,
          laneWidthPx: ee.laneWidthPx
        }), nt = pa({
          edge: "in",
          currentStartFrame: ee.origStartFrame,
          currentEndFrame: ee.origStartFrame + ee.origDurationFrames,
          currentSourceInFrame: ee.origSourceInFrame,
          currentSourceOutFrame: ee.origSourceInFrame + ee.origDurationFrames,
          mediaDurationFrames: ee.mediaDurationFrames,
          requestedFrame: ft.frame,
          fps: V,
          minStartFrame: ee.minNeighborStartFrame
        });
        Ce(ft.snapped ? nt.clampedFrame : null);
        const rt = {
          ...ee,
          currentStartFrame: nt.nextStartFrame,
          currentDurationFrames: nt.nextEndFrame - nt.nextStartFrame,
          deltaFrames: nt.nextStartFrame - ee.origStartFrame
        };
        te.current = rt, Ie(rt);
      } else {
        const It = ee.origStartFrame + ee.origDurationFrames, ft = It + qt, nt = Ye(ft, {
          excludeClipId: ee.clipId,
          laneWidthPx: ee.laneWidthPx
        }), rt = pa({
          edge: "out",
          currentStartFrame: ee.origStartFrame,
          currentEndFrame: It,
          currentSourceInFrame: ee.origSourceInFrame,
          currentSourceOutFrame: ee.origSourceInFrame + ee.origDurationFrames,
          mediaDurationFrames: ee.mediaDurationFrames,
          requestedFrame: nt.frame,
          fps: V,
          maxEndFrame: ee.maxNeighborEndFrame
        });
        Ce(nt.snapped ? rt.clampedFrame : null);
        const At = {
          ...ee,
          currentDurationFrames: rt.nextEndFrame - rt.nextStartFrame,
          deltaFrames: rt.nextEndFrame - It
        };
        te.current = At, Ie(At);
      }
    }, et = ka({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: ne,
      onEndTransaction: () => {
        v.current = null, q?.();
      },
      onMove: ye,
      onAbort: () => {
        te.current = null, Ie(null), Ce(null);
      },
      onCommit: () => {
        const he = te.current;
        if (te.current = null, Ie(null), Ce(null), !!he)
          if (he.kind === "move") {
            const ee = s.find(
              (St) => St.id === he.targetTrackId
            );
            ee && ee.kind !== he.sourceTrackKind ? G(
              t === "zh-CN" ? `「${wa(he.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${he.sourceTrackKind} clip onto ${ee.kind} track`
            ) : ee && ee.locked ? je(ee) : O && (he.currentStartFrame !== he.origStartFrame || he.targetTrackId !== he.sourceTrackId) && O(
              he.clipId,
              he.targetTrackId,
              it(he.currentStartFrame, V)
            );
          } else he.kind === "trim-in" && $ ? he.deltaFrames !== 0 && $(
            he.clipId,
            "in",
            it(he.deltaFrames, V)
          ) : he.kind === "trim-out" && $ && he.deltaFrames !== 0 && $(
            he.clipId,
            "out",
            it(he.deltaFrames, V)
          );
      },
      onCommitError: (he) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", he), G(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    v.current = et;
  }, wt = (r, S) => {
    const a = S.timelineStart.value, m = Math.max(1, yt(S, V)), F = a + m, C = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let le;
    if (C && C.width > 0) {
      const ot = Math.min(
        1,
        Math.max(0, (r.clientX - C.left) / C.width)
      );
      le = Math.round(ot * Q);
    } else
      le = Math.round(a + m / 2);
    const _e = Ye(le, {
      excludeClipId: S.id,
      laneWidthPx: C?.width
    }), Ze = ma(V);
    return m >= Ze * 2 ? Math.min(F - Ze, Math.max(a + Ze, _e.frame)) : Math.min(F - 1, Math.max(a + 1, _e.frame));
  }, Et = (r, S, a) => {
    if (J === "blade") {
      if (r.stopPropagation(), je(S)) return;
      const m = a.timelineStart.value, F = Math.max(1, yt(a, V)), M = m + F, C = ma(V), le = ce && ce.clipId === a.id ? ce.frame : wt(r, a);
      if (F < C * 2 || le - m < C || M - le < C) {
        G(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${C} 帧` : `Cannot split: both resulting segments must be at least ${C} frames`
        ), Pe(null);
        return;
      }
      D ? D(a.id, le) : (k(it(le, V)), j(a.id)), Pe(null);
      return;
    }
    _(a.id);
  }, u = (r, S, a) => {
    if (!L) return;
    const m = r.kind === "audio" ? "audio" : "video", F = S ? s.find((C) => C.id === S) : (() => {
      const C = s.filter((_e) => _e.kind === m);
      return C.find((_e) => !_e.locked) ?? C[0];
    })();
    if (!F) return;
    if (F.kind !== m) {
      G(
        t === "zh-CN" ? `「${r.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${wa(F.kind)}」轨道` : `Incompatible track kind for ${r.label}`
      );
      return;
    }
    if (je(F)) return;
    L(F.id, {
      mediaAssetId: r.mediaAssetId,
      label: r.label,
      kind: r.kind,
      atFrame: a ?? i.value,
      durationFrames: Math.min(r.durationFrames, Math.round(V * 4)),
      mode: "insert"
    });
    const M = We.get(F.id);
    G(
      t === "zh-CN" ? `已将素材插入到 ${M?.shortLabel ?? F.name}` : `Inserted media onto ${M?.shortLabel ?? F.name}`
    );
  }, b = (r, S) => {
    r.preventDefault();
    const a = r.dataTransfer?.getData("application/x-ovs-media");
    if (a)
      try {
        const m = JSON.parse(a), F = r.currentTarget.getBoundingClientRect(), M = F.width > 0 ? Math.min(1, Math.max(0, (r.clientX - F.left) / F.width)) : 0, C = Math.round(M * Q);
        u(m, S.id, C);
      } catch {
      }
  }, P = l.useCallback(() => {
    const r = se.current;
    if (!r || !w) {
      se.current = null, ve(null);
      return;
    }
    const S = r.text.trim();
    if (!S) {
      se.current = null, ve(null);
      return;
    }
    const a = Math.max(0, Math.round(r.startFrame)), m = Math.max(a + 1, Math.round(r.endFrame));
    se.current = null, ve(null), w(r.trackId, r.clipId, {
      id: r.cueId,
      range: ua(
        it(a, V),
        it(m - a, V)
      ),
      text: S
    });
  }, [w, V]), ue = l.useCallback(() => {
    se.current = null, ve(null);
  }, []), st = (r) => {
    if (je(r) || !w) return;
    const S = r.clips[0];
    if (!S) return;
    const a = Math.max(0, i.value), m = Math.max(12, Math.round(V * 2)), F = `cue_custom_${Date.now().toString(36).slice(-5)}`, M = {
      id: F,
      range: ua(
        it(a, V),
        it(m, V)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    w(r.id, S.id, M), me.current.open();
    const C = {
      trackId: r.id,
      clipId: S.id,
      cueId: F,
      text: M.text,
      startFrame: a,
      endFrame: a + m
    };
    se.current = C, ve(C);
  }, Pt = d.filter(
    (r) => Va(r, oe)
  ), Ot = c.slice(-3).reverse(), Wt = Ot.length > 0 ? Ot.map((r) => ({
    id: r.id,
    name: Tt[r.role].displayNameZh,
    color: Tt[r.role].colorHex,
    text: r.summaryZh
  })) : Pt.map((r) => ({
    id: r.botId,
    name: r.displayNameZh,
    color: r.colorHex,
    text: r.actionBubbleZh
  })), vt = (r) => Pt.find((S) => S.targetAnchor === r) ?? null, Xt = (r) => {
    const S = Ds(r.id, 36), a = S.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${a} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: S.map((m, F) => {
          const M = Math.max(2, m * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: F * 4 + 0.5,
              y: (14 - M) / 2,
              width: 2.5,
              height: M,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            F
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
      "data-track-density": Se,
      style: {
        "--aio-track-row-height": `${Ha[Se]}px`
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
                onClick: () => ge((r) => !r),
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
                disabled: Xe || !o || !A,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Ct,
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
                disabled: !y || !T,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => T?.(),
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !f || !ie,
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
                onClick: () => E((r) => !r),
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
                max: fe,
                step: 1,
                value: i.value,
                onChange: (r) => k(it(Number(r.target.value), V))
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
                    className: `aio-density-btn ${Se === r.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${r.id}`,
                    "aria-pressed": Se === r.id,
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
                  disabled: h <= $t,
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
                  value: h,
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
                  disabled: h >= Ft,
                  onClick: () => Ge((r) => ya(r, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(h * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Ne(1),
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${H ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": H,
                title: H ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Y?.(),
                children: H ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Te && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: t === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: tt.map((r) => {
            const S = Dt(r.label), a = (r.durationFrames / Math.max(1, V)).toFixed(1);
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
                      onClick: () => u(r),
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
            style: { width: h > 1 ? `${Math.round(h * 100)}%` : "100%" },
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
                      disabled: !K,
                      onClick: () => K?.(),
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
                    "aria-valuemax": fe,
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
                const S = We.get(r.id), a = S?.anchor ?? `track:${r.id}`, m = S?.shortLabel ?? r.name, F = vt(a), M = be !== null && be.kind === "move" && be.targetTrackId === r.id && be.sourceTrackId !== r.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${r.locked ? "aio-track-locked" : ""} ${M ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${r.id}`,
                    "data-track-id": r.id,
                    "data-track-kind": r.kind,
                    "data-track-locked": r.locked ? "true" : "false",
                    "data-ovs-target": a,
                    style: F ? {
                      boxShadow: `inset 0 0 0 1.5px ${F.colorHex}`,
                      background: `${F.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: m }),
                          F && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${a}`,
                              style: { background: F.colorHex },
                              children: F.displayNameZh.split(" ")[0]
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
                              onClick: () => Z?.(r.id),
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
                              onClick: () => N(r.id),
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
                          onDrop: (C) => b(C, r),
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
                            Ae.filter((C) => C.isDownbeat).map((C) => {
                              const le = Math.min(
                                100,
                                C.frame / Math.max(1, Q) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${le}%` },
                                  "aria-hidden": "true"
                                },
                                `${r.id}-${C.id}`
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
                              (C) => C.subtitleCues.map((le) => {
                                const _e = le.range.startTime.value, Ze = Math.max(1, le.range.duration.value), ot = _e / Math.max(1, Q) * 100, zt = Math.max(
                                  8,
                                  Ze / Math.max(1, Q) * 100
                                ), ct = xe !== null && xe.cueId === le.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${ct ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${le.id}`,
                                    style: {
                                      left: `${ot}%`,
                                      width: `${zt}%`,
                                      opacity: r.muted ? 0.45 : 1
                                    },
                                    onClick: () => _(C.id),
                                    onDoubleClick: (de) => {
                                      if (de.stopPropagation(), je(r)) return;
                                      me.current.open();
                                      const De = {
                                        trackId: r.id,
                                        clipId: C.id,
                                        cueId: le.id,
                                        text: le.text,
                                        startFrame: _e,
                                        endFrame: _e + Ze
                                      };
                                      se.current = De, ve(De);
                                    },
                                    children: ct ? /* @__PURE__ */ e.jsxs(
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
                                            P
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
                                                ve((ye) => {
                                                  const et = ye ? { ...ye, text: De } : null;
                                                  return se.current = et, et;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), me.current.handleKeyDown(
                                                  de.key,
                                                  P,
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
                                                ve((ye) => {
                                                  const et = ye ? { ...ye, startFrame: De } : null;
                                                  return se.current = et, et;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), me.current.handleKeyDown(
                                                  de.key,
                                                  P,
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
                                                ve((ye) => {
                                                  const et = ye ? { ...ye, endFrame: De } : null;
                                                  return se.current = et, et;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), me.current.handleKeyDown(
                                                  de.key,
                                                  P,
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
                                                  P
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
                            ) : r.clips.map((C) => {
                              const le = be?.clipId === C.id, _e = le ? be.currentStartFrame : C.timelineStart.value, Ze = le ? be.currentDurationFrames : Math.max(1, yt(C, V)), ot = _e / Math.max(1, Q) * 100, zt = Math.max(
                                4,
                                Ze / Math.max(1, Q) * 100
                              ), ct = C.id === o, de = `clip:${C.id}`, De = vt(de);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": ct,
                                  "data-testid": `timeline-clip-${C.id}`,
                                  "data-clip-start-frame": _e,
                                  "data-clip-duration-frames": Ze,
                                  "data-ovs-target": de,
                                  className: `timeline-clip ${an(r.kind)} ${ct ? "clip-selected" : ""} ${le ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${ot}%`,
                                    width: `${zt}%`,
                                    opacity: r.muted ? 0.45 : 1,
                                    ...De ? {
                                      borderColor: De.colorHex,
                                      boxShadow: `0 0 0 1.5px ${De.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (ye) => dt(ye, "move", r, C),
                                  onMouseMove: (ye) => {
                                    if (J !== "blade" || r.locked) return;
                                    const et = wt(ye, C);
                                    Pe({
                                      trackId: r.id,
                                      clipId: C.id,
                                      frame: et
                                    });
                                  },
                                  onClick: (ye) => Et(ye, r, C),
                                  onKeyDown: (ye) => {
                                    (ye.key === "Enter" || ye.key === " ") && (ye.preventDefault(), _(C.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${C.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ye) => dt(ye, "trim-in", r, C)
                                      }
                                    ),
                                    C.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${C.id}`,
                                        title: `入场转场 · ${C.transitionIn.presetId} (${C.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          C.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: C.name }),
                                      De && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${C.id}`,
                                          style: { background: De.colorHex },
                                          children: De.displayNameZh
                                        }
                                      )
                                    ] }),
                                    r.kind === "audio" && Xt(C),
                                    C.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${C.id}`,
                                        title: `出场转场 · ${C.transitionOut.presetId} (${C.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          C.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    le && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: nn(be.deltaFrames, V)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${C.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ye) => dt(ye, "trim-out", r, C)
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
const on = {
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
function rn(t, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Ua({
  locale: t,
  card: n,
  activePlan: s,
  conflictSession: i,
  autoApprovePolicy: o,
  conflictAuditLog: d,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: y,
  onSelectOption: f,
  onFreeformReply: g,
  onToggleSplitComparePatch: p,
  onToggleAutoApprovePolicy: _,
  onRollbackConflictAudit: k
}) {
  const [j, D] = l.useState(""), [O, $] = l.useState({}), A = on[n.triggerKind], U = o ?? as, B = [...n.options].sort((w, T) => w.recommended && !T.recommended ? -1 : !w.recommended && T.recommended ? 1 : 0), Z = s ? Math.round(
    s.steps.reduce((w, T) => {
      const ie = O[T.stepId], ne = ie?.enabledByUser ?? T.enabledByUser, q = !!ie?.downgradeToLocal;
      return !ne || q || T.routeTier !== "external_paid_hero" ? w : w + T.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, I = (w) => {
    w.preventDefault();
    const T = j.trim();
    T && (g(n, T), D(""));
  }, N = i?.candidates[0] ?? null, R = Dt(n.pausedNodeId), K = new Set(c), L = (d ?? []).filter(
    (w) => !K.has(w.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${A.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": A.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? A.badgeZh : A.badgeEn }),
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
                    (Z ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((w) => {
                const T = O[w.stepId], ie = T?.enabledByUser ?? w.enabledByUser, ne = !!T?.downgradeToLocal, q = rn(w, ne);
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
                            onChange: (W) => $((z) => ({
                              ...z,
                              [w.stepId]: {
                                ...z[w.stepId],
                                enabledByUser: W.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: w.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${q.cls}`, children: q.label }),
                        w.routeTier === "external_paid_hero" && !ne && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${w.stepId}`,
                            onClick: () => $((W) => ({
                              ...W,
                              [w.stepId]: {
                                ...W[w.stepId],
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
              N && i.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    N.score.weightedTotal,
                    " 分"
                  ] }),
                  p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${y === N.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => p(
                        N.candidateId,
                        N.patchPayload
                      ),
                      children: y === N.candidateId ? "退出分屏对比" : "分屏对比"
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: i.candidates.map((w, T) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      T + 1,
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
                        checked: U.mode === "authorized_bot_auto",
                        onChange: (w) => _(w.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      U.mode === "authorized_bot_auto" ? `开启 · >=${U.minOutcomeScore}分且领先+${U.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              L.length > 0 && k && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: L.slice(-2).map((w, T) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  T + 1,
                  " · ",
                  w.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${w.auditId}`,
                    onClick: () => k(w.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, w.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: B.map((w) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${w.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${w.optionId}`,
            "data-action-type": w.actionType,
            onClick: () => f(n, w, O),
            children: w.labelZh
          },
          w.optionId
        )) }),
        n.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: I, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: j,
              onChange: (w) => D(w.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
const ln = [
  "优化 15s 分镜节奏",
  "调暖电影色调",
  "对齐副歌节拍"
], dn = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function cn(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Sa(t) {
  const n = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(n) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(n) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(n) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(n) ? "project" : "file";
}
function un(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function Hn({
  locale: t,
  demoBusy: n,
  demoStatusMessage: s,
  pendingPatches: i,
  takeProposals: o,
  activeComparePatchId: d,
  activeCompareCandidateId: c = null,
  guardrailMessage: y,
  permissionMode: f = "ask_before_generating",
  budgetGuard: g = Fa,
  costLedger: p = [],
  activeExecutionPlan: _ = null,
  pendingNeedsMeCards: k = [],
  conflictSessions: j = [],
  autoApprovePolicy: D,
  conflictAuditLog: O = [],
  rolledBackAuditIds: $ = [],
  initialCostLedgerOpen: A = !1,
  roomTitle: U = null,
  roomMode: B = "local_builtin_studio",
  orcaConnected: Z = !1,
  discoveredBots: I,
  defaultResponderBotId: N = "director-bot",
  roomMessages: R = [],
  harnessManifest: K,
  continueInOrcaNote: L = null,
  queuedFollowUps: w = [],
  initialTeamMenuOpen: T = !1,
  initialMoreMenuOpen: ie = !1,
  initialMembersPopoverOpen: ne = !1,
  onSetDefaultResponderBotId: q,
  onOpenManageBotsDrawer: W,
  onOpenImportOrcaGroupWizard: z,
  onOpenCreateTeamTemplateWizard: H,
  onContinueInOrca: Y,
  onSendRoomMessage: J,
  onInterruptTurn: ae,
  onQueueFollowUp: re,
  onRunFourBotDemo: ge,
  onSendInstruction: h,
  onAcceptPatch: Ne,
  onRetryPatch: we,
  onRejectPatch: Re,
  onToggleComparePatch: Se,
  onPromoteTakeProposal: Oe,
  onChangePermissionMode: pe,
  onUpdateBudgetCap: Te,
  onSelectNeedsMeOption: E,
  onFreeformNeedsMeReply: ce,
  onToggleSplitCompareCandidate: Pe,
  onToggleAutoApprovePolicy: $e,
  onRollbackConflictAudit: Ce,
  shotRoutingPreview: be = null,
  onOpenModelSettings: Ie
}) {
  const [xe, ve] = l.useState(""), [He, ke] = l.useState(T), [Me, Ee] = l.useState(ie), [Fe, Ue] = l.useState(
    ne
  ), [ze, Le] = l.useState(A), [Be, x] = l.useState([]), [te, se] = l.useState(!1), [me, v] = l.useState(""), [X, oe] = l.useState(!1), [G, V] = l.useState(!1), [fe, Q] = l.useState(!1), [Qe, Xe] = l.useState({}), We = l.useRef(null), Ae = l.useRef(null), Ke = l.useRef(null), tt = l.useRef(null), jt = $a(p), pt = I && I.length > 0 ? I : ss(N), qe = B === "orca_linked_group" ? pt.filter(
    (a) => a.origin === "orca_real_bot" && (a.linkState === "linked_ready" || a.linkState === "needs_mcp_setup")
  ) : pt.filter((a) => a.origin === "builtin_local_perspective"), lt = qe.filter(
    (a) => a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused
  ).length, Ge = lt > 0 ? "orca_linked_group" : "local_builtin_studio", ht = qe.find((a) => a.botId === N) ?? qe[0] ?? null, bt = K ?? ns({
    roomMode: Ge,
    orcaConnected: Z,
    linkedBotCount: lt
  }), Ye = [...R].reverse().find(
    (a) => a.turnTrace && (a.turnTrace.state === "working" || a.turnTrace.state === "thinking" || a.turnTrace.state === "queued")
  ), Ve = () => {
    ke(!1), Ee(!1), Ue(!1);
  }, je = () => {
    se(!1), Q(!1), oe(!1), V(!1), Le(!1);
  }, at = He || Me || Fe || te || fe || X || G || ze;
  l.useEffect(() => {
    if (!at) return;
    const a = (F) => {
      F.key === "Escape" && (Ve(), je());
    }, m = (F) => {
      const M = F.target;
      if (M instanceof Node) {
        if (!We.current?.contains(M)) {
          Ve(), je();
          return;
        }
        Ae.current?.contains(M) || Ve(), Ke.current?.contains(M) || je();
      }
    };
    return document.addEventListener("keydown", a), document.addEventListener("mousedown", m), () => {
      document.removeEventListener("keydown", a), document.removeEventListener("mousedown", m);
    };
  }, [at]);
  const Ct = (a) => {
    a && (a.style.height = "auto", a.style.height = `${Math.min(120, Math.max(40, a.scrollHeight))}px`);
  }, xt = (a) => {
    ve(a), a.startsWith("/") ? (oe(!0), Q(!1), V(!1), Le(!1)) : oe(!1), /(?:^|\s)@[^\s"]*$/.test(a) ? (Q(!0), V(!1), Le(!1)) : Q(!1);
  }, kt = (a) => {
    const m = a.trim().replace(/^["']|["']$/g, "");
    if (!m) return;
    const F = m.split(/[/\\]/).pop() ?? m, M = {
      attachmentId: `att_${Date.now()}_${Be.length + 1}`,
      kind: Sa(F),
      filePath: m,
      displayName: F
    };
    x(
      (C) => C.some((le) => le.filePath === m) ? C : [...C, M]
    ), v(""), se(!1);
  }, Rt = (a) => {
    a.preventDefault();
    const m = Array.from(a.dataTransfer?.files ?? []);
    if (m.length === 0) return;
    const F = m.map((M, C) => ({
      attachmentId: `att_drop_${Date.now()}_${C}`,
      kind: Sa(M.name),
      filePath: M.path || `/dropped/${M.name}`,
      displayName: M.name,
      ...M.type ? { mimeType: M.type } : {},
      ...Number.isFinite(M.size) ? { sizeBytes: M.size } : {}
    }));
    x((M) => [...M, ...F]);
  }, dt = (a = !1) => {
    const m = xe.trim();
    if (!(!m && Be.length === 0)) {
      if (a && re) {
        re(m), ve(""), tt.current && (tt.current.style.height = "auto");
        return;
      }
      J ? J({
        content: m,
        ...Be.length > 0 ? { attachments: Be } : {}
      }) : h(m), ve(""), x([]), je(), tt.current && (tt.current.style.height = "auto");
    }
  }, wt = (a) => {
    a.preventDefault(), dt(!1);
  }, Et = (a) => {
    a.key === "Enter" && !a.shiftKey && !a.nativeEvent.isComposing && (a.preventDefault(), dt(!!Ye));
  }, u = (a) => {
    const m = a.displayName.replace(/\s+/g, ""), F = xe.replace(
      /(?:^|\s)@[^\s"]*$/,
      (M) => M.startsWith(" ") ? ` @${m} ` : `@${m} `
    );
    ve(
      F === xe ? `${xe}@${m} ` : F
    ), Q(!1);
  }, b = (a) => {
    Xe((m) => ({
      ...m,
      [a]: !m[a]
    }));
  }, P = () => {
    pe?.(f === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, ue = ht ? ht.displayName : "分镜导演", st = bt.mcpServers[0], Pt = U?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ot = Ge === "orca_linked_group" ? `${lt} 位真实 Bot 已连接 · 默认负责人：${ue}` : `本地协作模式 · 默认负责人：${ue}（连接 Orca 后可切换真实团队）`, Wt = new Set($), vt = [...O].reverse().find((a) => !Wt.has(a.auditId)), Xt = i.length > 0 || o.length > 0, r = R.length > 0 || k.length > 0 || !!(be && be.length > 0) || !!(vt && Ce), S = `$${jt.toFixed(2)}/$${un(
    g.projectCostCapUsd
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
            ref: Ae,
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
                k.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      k.length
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
                      Ve(), ke(a);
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
                      const a = !Me;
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
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Ge === "orca_linked_group" ? `${lt} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    qe.map((a) => {
                      const m = a.botId === ht?.botId, F = a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused, M = F ? "dot-ok" : a.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${m ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${a.botId}`,
                          "data-origin": a.origin,
                          "data-link-state": a.linkState,
                          "data-default-lead": String(m),
                          "data-online-dot": F ? "green" : "muted",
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
                                  q?.(a.botId), Ue(!1);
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
                          ke(!1), z?.();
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
                          ke(!1), H?.();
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
                          ke(!1), W?.();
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
                          ke(!1), Y?.();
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
                        disabled: n,
                        onClick: () => {
                          Ee(!1), ge("brand-15s-flagship");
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
                          Ee(!1), ge("tech-unboxing-15s");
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
                          Ee(!1), ge("mood-color-demo");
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
                    Ie && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          Ee(!1), Ie();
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
              L && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: L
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: ln.map((a) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      J ? J({ content: a }) : h(a);
                    },
                    children: a
                  },
                  a
                )) })
              ] }),
              R.map((a) => {
                const m = a.turnTrace, F = !!Qe[a.messageId];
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
                            children: dn[m.state]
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
                            "aria-expanded": F,
                            onClick: () => b(a.messageId),
                            children: [
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                "工具调用记录 (",
                                m.toolCalls.length,
                                ")"
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { children: F ? "收起 ▲" : "展开 ▼" })
                            ]
                          }
                        ),
                        F && /* @__PURE__ */ e.jsx(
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
                      const F = a.chosenChannel === "local_motion_graphic_ae";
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
                                className: F ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: F ? "本地动效 / AE · $0.00" : `${a.selectedModelIds.map((M) => Dt(M)).join(" + ")} · $${a.estimatedCostUsd.toFixed(2)}`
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
              k.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: k.map((a) => {
                const m = a.conflictId ? j.find(
                  (M) => M.conflictId === a.conflictId
                ) ?? null : null, F = (a.planId && _?.planId === a.planId, _);
                return /* @__PURE__ */ e.jsx(
                  Ua,
                  {
                    locale: t,
                    card: a,
                    activePlan: F,
                    conflictSession: m,
                    autoApprovePolicy: D,
                    conflictAuditLog: O,
                    rolledBackAuditIds: $,
                    activeCompareCandidateId: c,
                    onSelectOption: (M, C, le) => E?.(M, C, le),
                    onFreeformReply: (M, C) => ce?.(M, C),
                    onToggleSplitComparePatch: Pe,
                    onToggleAutoApprovePolicy: $e,
                    onRollbackConflictAudit: Ce
                  },
                  a.decisionId
                );
              }) }),
              vt && Ce && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      vt.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      vt.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Ce(vt.auditId),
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
                    const m = cn(a.authorBotId), F = d === a.patchId;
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
                                onClick: () => Ne(a.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${F ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${a.patchId}`,
                                onClick: () => Se(a.patchId),
                                children: F ? "退出对比" : "分屏对比"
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
              ze && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        g.runCostCapUsd.toFixed(2),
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
                          className: `aio-chip-btn ${g.runCostCapUsd === a.run ? "aio-btn-active" : ""}`,
                          onClick: () => Te(a.run, a.proj),
                          children: a.label
                        },
                        a.label
                      )),
                      Ie && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: Ie,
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
                        onChange: (a) => v(a.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "harness-attach-confirm-btn",
                        onClick: () => kt(me),
                        children: "添加"
                      }
                    )
                  ]
                }
              ),
              fe && /* @__PURE__ */ e.jsx(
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
                      onClick: () => u(a),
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
              X && /* @__PURE__ */ e.jsx(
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
                        ve(`${a.command} `), oe(!1);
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
              G && /* @__PURE__ */ e.jsx(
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
                        ve(a.triggerPromptZh), V(!1);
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
                              onClick: () => x(
                                (m) => m.filter(
                                  (F) => F.attachmentId !== a.attachmentId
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
                      xt(a.target.value), Ct(a.target);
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
                            className: `ovs-composer-icon-btn ${fe ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const a = !fe;
                              je(), Q(a);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${X ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const a = !X;
                              je(), oe(a);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${G ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const a = !G;
                              je(), V(a);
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
                            className: `ovs-composer-pill-btn ${f === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": f,
                            "aria-pressed": f === "generate_without_asking",
                            title: f === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: P,
                            children: f === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${ze ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": ze,
                            title: `点击展开费用账本（单次上限 $${g.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const a = !ze;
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
                              onClick: () => dt(!0),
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
function mn(t) {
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
  return s.num === i.num && s.den === i.den ? t.value : Ea(t, n, "nearest").value;
}
function pn(t, n, s) {
  const i = Number.isFinite(s) && s > 0 ? s : 24, o = Math.max(0, ia(n, i)), d = t.filter((g) => g.kind === "subtitle");
  if (d.length === 0) return [];
  const c = d.some((g) => g.solo), y = d.filter(
    (g) => !g.muted && (!c || g.solo)
  ), f = [];
  for (const g of y)
    for (const p of g.clips)
      if (p.enabled)
        for (const _ of p.subtitleCues) {
          if (!_.text || _.text.trim().length === 0) continue;
          const k = Math.max(0, ia(_.range.startTime, i)), j = Math.max(1, ia(_.range.duration, i)), D = k + j;
          k <= o && o < D && f.push(_);
        }
  return f;
}
function hn(t, n, s) {
  const i = Math.max(0, mt(s));
  let o = null;
  for (const j of t.tracks)
    if (!(j.kind !== "video" || j.muted)) {
      for (const D of j.clips) {
        if (!D.enabled) continue;
        const O = mt(D.timelineStart), $ = O + Math.max(0.04, mt(D.sourceRange.duration));
        if (i >= O - 1e-4 && i <= $ + 1e-4) {
          if (D.transitionIn || D.transitionOut) {
            o = D;
            break;
          }
          o || (o = D);
        }
      }
      if (o && (o.transitionIn || o.transitionOut))
        break;
    }
  if (o || (o = n), !o || !o.transitionIn && !o.transitionOut)
    return null;
  const d = mt(o.timelineStart), c = Math.max(0.04, mt(o.sourceRange.duration)), y = d + c;
  if (i < d - 1e-4 || i > y + 1e-4)
    return null;
  const f = t.tracks.find(
    (j) => j.clips.some((D) => D.id === o.id)
  ), g = f ? [...f.clips].sort(
    (j, D) => mt(j.timelineStart) - mt(D.timelineStart)
  ) : [], p = g.findIndex((j) => j.id === o.id), _ = p > 0 ? g[p - 1] ?? null : null, k = p >= 0 && p < g.length - 1 ? g[p + 1] ?? null : null;
  if (o.transitionIn) {
    const j = o.transitionIn, D = Math.max(0.04, Math.min(j.durationSec, c * 0.5)), O = i - d;
    if (O >= -1e-4 && O <= D + 1e-4) {
      const $ = Math.max(0.02, Math.min(0.98, O / D)), A = ha(j.presetId);
      return {
        edge: "in",
        clipId: o.id,
        transition: j,
        progress: $,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: j.presetId,
          progress: $,
          easing: j.easing,
          smoothness: j.params?.smoothness,
          strength: j.params?.strength,
          squaresX: j.params?.squaresX,
          squaresY: j.params?.squaresY,
          fromSeed: _?.id,
          toSeed: o.id,
          fadeFromBlack: _ === null
        }
      };
    }
  }
  if (o.transitionOut) {
    const j = o.transitionOut, D = Math.max(0.04, Math.min(j.durationSec, c * 0.5)), O = y - D;
    if (i >= O - 1e-4 && i <= y + 1e-4) {
      const $ = Math.max(0.02, Math.min(0.98, (i - O) / D)), A = ha(j.presetId);
      return {
        edge: "out",
        clipId: o.id,
        transition: j,
        progress: $,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: j.presetId,
          progress: $,
          easing: j.easing,
          smoothness: j.params?.smoothness,
          strength: j.params?.strength,
          squaresX: j.params?.squaresX,
          squaresY: j.params?.squaresY,
          fromSeed: o.id,
          toSeed: k?.id,
          fadeToBlack: k === null
        }
      };
    }
  }
  return null;
}
function bn(t) {
  const n = t?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, i = js.safeParse(s.templateId);
  if (!i.success) return null;
  const o = Da(i.data), d = Cs.safeParse({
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
function Wn({
  locale: t,
  project: n,
  activeClip: s,
  activeGraph: i,
  luts: o,
  playhead: d,
  isPlaying: c,
  canUndo: y,
  canRedo: f,
  cursorsHidden: g,
  splitCompareOpen: p,
  splitPositionPct: _,
  comparePatch: k,
  isExpanded: j = !1,
  onToggleExpand: D,
  onTogglePlay: O,
  onUndo: $,
  onRedo: A,
  onToggleCursorsHidden: U,
  onToggleSplitCompare: B,
  onChangeSplitPosition: Z
}) {
  const [I, N] = l.useState("16:9"), [R, K] = l.useState(!1), [L, w] = l.useState("fit"), [T, ie] = l.useState(1), [ne, q] = l.useState({
    x: 0,
    y: 0
  }), [W, z] = l.useState(!1), [H, Y] = l.useState({ width: 0, height: 0 }), J = l.useRef(null), ae = l.useRef(null), re = l.useRef(null), ge = l.useRef(null), h = l.useRef(null), Ne = l.useRef(null), we = l.useRef(null), Re = l.useRef(null), Se = l.useRef(null), Oe = l.useRef(null), [pe, Te] = l.useState(!1);
  l.useEffect(() => {
    const v = J.current;
    if (!v) return;
    (() => {
      const G = v.getBoundingClientRect();
      if (G.width > 0 && G.height > 0) {
        const V = Math.floor(G.width), fe = Math.floor(G.height);
        Y(
          (Q) => Q.width === V && Q.height === fe ? Q : { width: V, height: fe }
        );
      }
    })();
    let oe = null;
    return typeof ResizeObserver < "u" && (oe = new ResizeObserver((G) => {
      const V = G[0];
      if (!V) return;
      const fe = Math.floor(V.contentRect.width), Q = Math.floor(V.contentRect.height);
      fe > 0 && Q > 0 && Y(
        (Qe) => Qe.width === fe && Qe.height === Q ? Qe : { width: fe, height: Q }
      );
    }), oe.observe(v)), () => {
      oe?.disconnect();
    };
  }, []);
  const E = l.useMemo(() => {
    if (H.width <= 0 || H.height <= 0) return null;
    const v = mn(I), X = Math.max(1, H.width - 4), oe = Math.max(1, H.height - 4), G = Math.max(1, Math.floor(Math.min(X, oe * v))), V = Math.max(1, Math.floor(G / v));
    return { width: G, height: V };
  }, [H.width, H.height, I]), ce = L === "fit" ? 1 : T, Pe = L === "custom" && T > 1, $e = l.useMemo(() => {
    if (!Pe) return { maxX: 0, maxY: 0 };
    const v = E?.width ?? gt, X = E?.height ?? Nt, oe = H.width > 0 ? H.width : v, G = H.height > 0 ? H.height : X;
    return {
      maxX: Math.max(0, Math.round((v * T - oe) / 2)),
      maxY: Math.max(0, Math.round((X * T - G) / 2))
    };
  }, [Pe, E, H.width, H.height, T]), Ce = l.useCallback(
    (v, X) => ({
      x: Math.max(-$e.maxX, Math.min($e.maxX, Math.round(v))),
      y: Math.max(-$e.maxY, Math.min($e.maxY, Math.round(X)))
    }),
    [$e.maxX, $e.maxY]
  ), be = l.useMemo(
    () => Pe ? Ce(ne.x, ne.y) : { x: 0, y: 0 },
    [Pe, Ce, ne.x, ne.y]
  ), Ie = l.useCallback(() => {
    w("fit"), ie(1), q({ x: 0, y: 0 });
  }, []), xe = l.useCallback((v) => {
    const X = Ma(v);
    w("custom"), ie(X), X <= 1 && q({ x: 0, y: 0 });
  }, []);
  l.useEffect(() => {
    const v = J.current;
    if (!v) return;
    const X = (oe) => {
      if (!(oe.ctrlKey || oe.metaKey)) return;
      oe.preventDefault();
      const G = oe.deltaY < 0 ? 1.2 : 1 / 1.2;
      w("custom"), ie((V) => {
        const fe = Ma(V * G);
        return fe <= 1 && q({ x: 0, y: 0 }), fe;
      });
    };
    return v.addEventListener("wheel", X, { passive: !1 }), () => {
      v.removeEventListener("wheel", X);
    };
  }, []), l.useEffect(() => () => {
    Re.current?.(), Re.current = null;
  }, []);
  const ve = l.useMemo(() => Gt(o), [o]), He = l.useMemo(
    () => pn(
      n.tracks,
      d,
      n.settings.fps
    ),
    [n.tracks, d, n.settings.fps]
  ), ke = l.useMemo(
    () => hn(n, s, d),
    [n, s, d]
  ), Me = l.useMemo(
    () => bn(s),
    [s]
  ), Ee = l.useMemo(() => {
    if (!p || !i)
      return null;
    const v = k ?? {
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
      const X = is(n, {
        ...v,
        mode: "human_confirmed_apply",
        expectedRevision: n.revision
      });
      return {
        graph: X.nodeGraphs.find((G) => G.id === i.id) ?? X.nodeGraphs[0] ?? i,
        luts: Gt(X.luts),
        label: v.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: i,
        luts: ve,
        label: v.summaryZh ?? "Bot 新方案"
      };
    }
  }, [p, i, k, n, ve]);
  l.useEffect(() => {
    let v = !1;
    const X = fa(), oe = fa();
    return Ne.current = X, we.current = oe, Promise.all([
      X.initialize(re.current),
      oe.initialize(h.current)
    ]).then(() => {
      v || Te(!0);
    }), () => {
      v = !0, X.dispose(), oe.dispose(), Ne.current = null, we.current = null;
    };
  }, []), l.useEffect(() => {
    !pe || !i || !va(i)?.ok || (ga({
      graph: i,
      luts: ve,
      activeClip: s,
      playhead: d,
      width: gt,
      height: Nt,
      renderer: Ne.current ?? void 0,
      transitionBlend: ke?.blendOptions ?? null
    }), p && Ee && h.current && (we.current?.attachFallbackCanvas(h.current), va(Ee.graph)?.ok && ga({
      graph: Ee.graph,
      luts: Ee.luts,
      activeClip: s,
      playhead: d,
      width: gt,
      height: Nt,
      renderer: we.current ?? void 0,
      transitionBlend: ke?.blendOptions ?? null
    })));
  }, [
    pe,
    i,
    ve,
    s,
    d,
    p,
    Ee,
    ke
  ]), l.useEffect(() => {
    const v = ge.current;
    if (!v) return;
    const X = v.getContext("2d");
    if (!X) return;
    if (!Me || !s) {
      X.clearRect(0, 0, gt, Nt);
      return;
    }
    const oe = mt(s.timelineStart), G = mt(d), V = Math.max(
      0.35,
      Math.min(
        Me.params.durationSec,
        Math.max(0, G - oe) || 0.9
      )
    ), fe = ks({
      templateId: Me.templateId,
      timeSec: V,
      params: Me.params,
      width: gt,
      height: Nt
    });
    ws(X, fe);
  }, [Me, s, d]);
  const Fe = (v) => {
    const X = ae.current;
    if (!X) return;
    const oe = X.getBoundingClientRect();
    if (oe.width <= 0) return;
    const G = Math.round(
      Math.max(0, Math.min(100, (v - oe.left) / oe.width * 100))
    );
    Z(G);
  }, Ue = (v) => {
    if (v.stopPropagation(), v.preventDefault(), Oe.current = v.pointerId, K(!0), typeof v.currentTarget.setPointerCapture == "function")
      try {
        v.currentTarget.setPointerCapture(v.pointerId);
      } catch {
      }
    Fe(v.clientX);
  }, ze = (v) => {
    R && (Oe.current !== null && typeof v.pointerId == "number" && v.pointerId !== Oe.current || (v.stopPropagation(), Fe(v.clientX)));
  }, Le = (v) => {
    if (R && !(Oe.current !== null && typeof v.pointerId == "number" && v.pointerId !== Oe.current) && (v.stopPropagation(), Oe.current = null, K(!1), typeof v.currentTarget.releasePointerCapture == "function"))
      try {
        v.currentTarget.releasePointerCapture(v.pointerId);
      } catch {
      }
  }, Be = (v) => {
    if (!Pe || typeof v.button == "number" && v.button !== 0 || v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]'))
      return;
    v.preventDefault(), Re.current?.(), Re.current = null;
    const X = v.currentTarget, oe = v.pointerId;
    if (Se.current = oe, typeof X.setPointerCapture == "function")
      try {
        X.setPointerCapture(oe);
      } catch {
      }
    const G = v.clientX, V = v.clientY, fe = be.x, Q = be.y, Qe = (Ae) => {
      const Ke = Ae;
      if (Se.current !== null && typeof Ke.pointerId == "number" && Ke.pointerId !== Se.current || !Number.isFinite(Ke.clientX) || !Number.isFinite(Ke.clientY))
        return;
      const tt = Ke.clientX - G, jt = Ke.clientY - V;
      q(Ce(fe + tt, Q + jt));
    }, Xe = () => {
      if (Se.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Qe), window.removeEventListener("pointerup", We), window.removeEventListener("pointercancel", We), window.removeEventListener("blur", We)), typeof X.releasePointerCapture == "function")
        try {
          X.releasePointerCapture(oe);
        } catch {
        }
    }, We = (Ae) => {
      Ae.type !== "blur" && Se.current !== null && typeof Ae.pointerId == "number" && Ae.pointerId !== Se.current || (Re.current = null, Xe(), z(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Qe), window.addEventListener("pointerup", We), window.addEventListener("pointercancel", We), window.addEventListener("blur", We)), Re.current = Xe, z(!0);
  }, x = Math.max(0, Math.min(100, _)), te = L === "custom" && Ia.some((v) => Math.abs(v - T) < 1e-4), se = L === "fit" ? "fit" : String(T), me = {
    ...E ? {
      width: `${E.width}px`,
      height: `${E.height}px`
    } : {},
    ...L === "custom" ? {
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
                  disabled: L === "custom" && T <= la,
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
                  onChange: (v) => {
                    const X = v.target.value;
                    X === "fit" ? Ie() : xe(Number(X));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    L === "custom" && !te && /* @__PURE__ */ e.jsxs("option", { value: String(T), children: [
                      Math.round(T * 100),
                      "%"
                    ] }),
                    Ia.map((v) => /* @__PURE__ */ e.jsxs("option", { value: String(v), children: [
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
                  disabled: L === "custom" && T >= da,
                  onClick: () => xe(_a(ce, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${L === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Ie,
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
                onClick: B,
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
                onClick: U,
                children: g ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${j ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": j,
                title: j ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => D?.(),
                children: j ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: J,
              className: `aio-viewport-stage-box ${Pe ? "aio-viewport-pannable" : ""} ${W ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: ae,
                  className: `aio-viewport-frame aio-aspect-${I.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": L,
                  "data-preview-zoom-scale": ce.toFixed(2),
                  "data-preview-pan-x": String(be.x),
                  "data-preview-pan-y": String(be.y),
                  style: me,
                  onPointerDown: Be,
                  onDoubleClick: (v) => {
                    v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]') || Ie();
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
                        "data-active-transition-preset": ke?.transition.presetId ?? "",
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ge,
                        width: gt,
                        height: Nt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Me?.templateId ?? "",
                        "aria-hidden": "true"
                      }
                    ),
                    ke && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${ke.displayNameZh} ${Math.round(ke.progress * 100)}%` : `Transition · ${ke.displayNameEn} ${Math.round(ke.progress * 100)}%`
                      }
                    ),
                    !ke && Me && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Me.nameZh}` : `Motion · ${Me.nameEn}`
                      }
                    ),
                    He.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: He.map((v) => /* @__PURE__ */ e.jsx(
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
                              style: { clipPath: `inset(0 0 0 ${x}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: h,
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
                              "aria-valuenow": x,
                              tabIndex: 0,
                              style: { left: `${x}%` },
                              onMouseDown: (v) => v.stopPropagation(),
                              onDoubleClick: (v) => v.stopPropagation(),
                              onPointerDown: Ue,
                              onPointerMove: ze,
                              onPointerUp: Le,
                              onPointerCancel: Le,
                              onKeyDown: (v) => {
                                v.key === "ArrowLeft" ? (v.preventDefault(), Z(Math.max(0, x - 5))) : v.key === "ArrowRight" && (v.preventDefault(), Z(Math.min(100, x + 5)));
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
                value: x,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (v) => Z(Number(v.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              x,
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
                onClick: $,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !f,
                title: "重做 (Cmd+Shift+Z)",
                onClick: A,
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
                onClick: O,
                children: c ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Zt(d) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((v) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${I === v ? "aio-ratio-active" : ""}`,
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
function Vn({
  locale: t,
  open: n,
  project: s,
  activeClip: i,
  activeGraph: o,
  luts: d,
  onToggleOpen: c,
  onUpdateColorGrade: y,
  onUpdateLut3d: f,
  onUpdateAudioMix: g,
  onSnapCutsToBeats: p,
  onApplyMotionTemplate: _,
  onSetClipTransition: k,
  onApplyCommercialMotion: j,
  onClearCommercialMotion: D,
  onUpdateSubtitleCue: O
}) {
  const [$, A] = l.useState(
    ja[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [U, B] = l.useState("in"), [Z, I] = l.useState("circleopen"), [N, R] = l.useState(0.6), [K, L] = l.useState("kinetic_title"), [w, T] = l.useState(
    ea[0].defaultParams.title
  ), [ie, ne] = l.useState(
    ea[0].defaultParams.subtitle
  ), [q, W] = l.useState(320), [z, H] = l.useState("#38BDF8"), Y = (E) => {
    L(E);
    const ce = Da(E);
    T(ce.defaultParams.title), ne(ce.defaultParams.subtitle), W(ce.defaultParams.kpiValue), H(ce.defaultParams.accentColor);
  }, J = o?.nodes.find((E) => E.kind === "color_grade"), ae = o?.nodes.find((E) => E.kind === "lut_3d"), re = J && J.kind === "color_grade" ? J.params : os, ge = Gt(d), h = s.audioMixSpec, Ne = h && h.targetLufs <= -15 ? -16 : -14, we = h?.ducking.enabled ?? !0, Re = h?.ducking.attenuationDb ?? -8, Se = s.tracks.find((E) => E.kind === "subtitle"), Oe = Se?.clips[0] ?? null, pe = Oe?.subtitleCues[0] ?? null, Te = (E) => {
    !o || !J || J.kind !== "color_grade" || y(o.id, J.id, {
      ...re,
      ...E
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
                      onChange: (E) => Te({ exposure: Number(E.target.value) })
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
                      onChange: (E) => Te({ contrast: Number(E.target.value) })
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
                      onChange: (E) => Te({ saturation: Number(E.target.value) })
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
                      onChange: (E) => Te({ temperature: Number(E.target.value) })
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
                      onChange: (E) => {
                        const ce = Number(E.target.value);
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
                      onChange: (E) => {
                        const ce = Number(E.target.value);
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
                        onChange: (E) => f(
                          o.id,
                          ae.id,
                          E.target.value === "__none__" ? null : E.target.value,
                          ae.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          ge.map((E) => /* @__PURE__ */ e.jsx("option", { value: E.id, children: E.title }, E.id))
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
                        onChange: (E) => f(
                          o.id,
                          ae.id,
                          ae.params.lutId,
                          Number(E.target.value)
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
                      className: `btn btn-secondary btn-compact ${Ne === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => g(-14, we, Re),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ne === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => g(-16, we, Re),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: we,
                      onChange: (E) => g(
                        Ne,
                        E.target.checked,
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
                            className: `btn btn-secondary btn-compact ${U === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => B("in"),
                            children: t === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${U === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => B("out"),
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
                            value: Z,
                            onChange: (E) => I(
                              E.target.value
                            ),
                            children: rs.map((E) => /* @__PURE__ */ e.jsx("option", { value: E.presetId, children: t === "zh-CN" ? `${E.displayNameZh} (${E.presetId})` : E.displayNameEn }, E.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          N.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: N,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (E) => R(Number(E.target.value))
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
                              i && k?.(i.id, U, {
                                id: `tr_${i.id}_${U}`,
                                presetId: Z,
                                durationSec: N,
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
                            disabled: !i || !(U === "in" ? i.transitionIn : i.transitionOut),
                            onClick: () => {
                              i && k?.(i.id, U, null);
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
                          children: ea.map((E) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${K === E.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${E.id}`,
                              onClick: () => Y(E.id),
                              children: t === "zh-CN" ? E.nameZh : E.nameEn
                            },
                            E.id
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
                            onChange: (E) => T(E.target.value)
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
                            onChange: (E) => ne(E.target.value)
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
                              value: q,
                              onChange: (E) => W(Math.max(0, Number(E.target.value) || 0))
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
                              value: z,
                              onChange: (E) => H(E.target.value)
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
                              i && j?.(i.id, K, {
                                title: w.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ie,
                                kpiValue: q,
                                accentColor: z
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
                              i && D?.(i.id);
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
                          value: $,
                          onChange: (E) => A(E.target.value),
                          children: ja.map((E) => /* @__PURE__ */ e.jsx("option", { value: E.id, children: E.name }, E.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !i,
                          onClick: () => {
                            i && _(i.id, $);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    Se && Oe && pe && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: pe.text,
                          onChange: (E) => O(Se.id, Oe.id, {
                            ...pe,
                            text: E.target.value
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
const xn = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Un({
  open: t,
  locale: n,
  projectName: s,
  orcaHostProbe: i,
  orcaConnection: o,
  botPresence: d,
  boundProjectPath: c,
  probing: y,
  onClose: f,
  onRecheckHost: g,
  onOpenOrcaApp: p,
  onBindAndWatchProject: _,
  onCopyText: k
}) {
  const [j, D] = l.useState(null), [O, $] = l.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const A = i?.status ?? "not_installed", U = i?.installPluginCommand ?? ls, B = c ?? o?.boundProjectPath ?? null, Z = o?.liveSyncPhase ?? (B ? "watching" : "unbound"), I = async () => {
    const R = await k(U);
    D(
      R ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${U}`
    );
  }, N = async () => {
    let R = B;
    R || (R = await _());
    const K = R ?? "/Users/creator/Projects/brand-promo.ovs.json", L = ds({
      projectFilePath: K,
      projectName: s,
      userIntentZh: O.trim() || "请四位 Bot 协同优化当前视频工程"
    }), w = await k(L);
    D(
      w ? `已复制多 Bot 协作指令（已嵌入工程路径：${K}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": A,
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
              onClick: f,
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: U }),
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
              disabled: y,
              onClick: g,
              children: y ? "检测中…" : "安装好后重新检测"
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
                onClick: g,
                children: y ? "检测中…" : "重新检测"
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: U }),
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
              disabled: y,
              onClick: g,
              children: y ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        A === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: xn[Z] ?? Z })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: ["director-bot", "visual-grade-bot", "audio-beat-bot", "edit-export-bot"].map(
            (R) => {
              const K = Tt[R], L = d.find((w) => w.role === R);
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
                /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: L ? L.status === "waiting_approval" ? "待采纳" : L.status === "working" ? "协作中" : "待命" : "在线就绪" })
              ] }, R);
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
                value: O,
                onChange: (R) => $(R.target.value)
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
                  _().then((R) => {
                    R && D(`已绑定并开启 Live Sync：${R}`);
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
                onClick: () => void N(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        j && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: j })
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
}, Za = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function fn(t, n) {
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
  const c = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !c || Za.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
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
function Zn({
  open: t,
  locale: n,
  githubBinding: s,
  boundProjectPath: i,
  busy: o,
  statusMessage: d,
  onClose: c,
  onBindProject: y,
  onRunAction: f
}) {
  const [g, p] = l.useState(s?.repoFullName ?? ""), [_, k] = l.useState("variant/warm-cut"), [j, D] = l.useState("保存 15s 品牌大片剪辑版本"), O = l.useRef(s?.repoFullName);
  if (l.useEffect(() => {
    const I = s?.repoFullName;
    I && I !== O.current && (O.current = I, p((N) => N.trim().length === 0 ? I : N));
  }, [s?.repoFullName]), !t) return null;
  const $ = s?.status ?? "not_connected", A = s?.pendingChangeSummary ?? [], U = {
    repoSlug: g,
    commitMessage: j,
    branchName: _
  }, B = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, Z = d ? Za.test(d) ? fn(d) : d.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": n === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": $,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: n === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: vn[$] ?? $ })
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
              A.length,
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
                onChange: (I) => p(I.target.value)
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
                value: j,
                onChange: (I) => D(I.target.value)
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
                onChange: (I) => k(I.target.value)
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
              onClick: () => f(
                "init_backup",
                Bt("init_backup", U)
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
              onClick: () => f(
                "connect_repo",
                Bt("connect_repo", U)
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
              onClick: () => f(
                "commit_version",
                Bt("commit_version", U)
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
              onClick: () => f(
                "create_variant_branch",
                Bt("create_variant_branch", U)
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
              onClick: () => f(
                "open_review_pr",
                Bt("open_review_pr", U)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        Z && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: Z
          }
        )
      ]
    }
  );
}
function Kn({
  open: t,
  locale: n,
  revision: s,
  invariantsValid: i,
  boundProjectPath: o,
  diagnostics: d,
  statusNote: c,
  onClose: y,
  onOpenProjectFile: f,
  onSaveProjectFile: g,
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
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: f,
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
        c && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: c })
      ]
    }
  ) : null;
}
const gn = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function Gn({
  project: t,
  open: n,
  initialFormat: s = "otio",
  manifests: i = t.exportManifests,
  outputDir: o = ".work/renders",
  provider: d,
  onClose: c,
  onPlanExport: y
}) {
  const [f, g] = l.useState(s), [p, _] = l.useState(!0), [k, j] = l.useState(!0), [D, O] = l.useState(
    "relative"
  ), [$, A] = l.useState("h264_videotoolbox"), [U, B] = l.useState(!1), Z = $ === "prores_ks" && U, I = l.useMemo(
    () => _s(t, f, {
      otio: { includeTakeCandidates: p },
      fcpxml: { includeSubtitles: k, mediaPathMode: D },
      localRender: {
        videoCodec: $,
        container: $ === "prores_ks" ? "mov" : "mp4",
        audioCodec: $ === "prores_ks" ? "pcm_s16le" : "aac",
        outputFileName: `${t.id}-rev${t.revision}.${$ === "prores_ks" ? "mov" : "mp4"}`
      },
      alphaMode: Z ? "straight" : "none",
      outputDir: o,
      provider: d
    }),
    [
      t,
      f,
      p,
      k,
      D,
      $,
      Z,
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
                      i.length,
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
                children: Is.map((N) => {
                  const R = N.format === f;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": R,
                      className: `btn ${R ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => g(N.format),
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
                  f === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: p,
                        onChange: (N) => _(N.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  f === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: k,
                          onChange: (N) => j(N.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          value: D,
                          onChange: (N) => O(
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
                  f === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: $,
                          onChange: (N) => A(
                            N.target.value
                          ),
                          children: gn.map((N) => /* @__PURE__ */ e.jsx("option", { value: N.value, children: N.label }, N.value))
                        }
                      )
                    ] }),
                    $ === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: U,
                          onChange: (N) => B(N.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              I.metrics.map((N) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                N.label,
                ": ",
                N.value
              ] }, N.label)),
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
                children: I.warnings.map((N, R) => /* @__PURE__ */ e.jsx("div", { children: N }, R))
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
                children: I.validationIssues.map((N, R) => /* @__PURE__ */ e.jsx("div", { children: N }, R))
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
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: y && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !I.validationValid,
                      onClick: () => y(f),
                      children: [
                        "Queue ",
                        f.toUpperCase(),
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
const Nn = [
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
function yn(t) {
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
function Xn({
  open: t,
  locale: n,
  modelPoolConfig: s = us,
  budgetGuard: i = Fa,
  costLedger: o = [],
  cycleSpentUsd: d,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: y,
  initialEncryptionAvailable: f = !0,
  onClose: g,
  onUpdateModelPool: p,
  onUpdateBudgetGuard: _,
  onListVaultSecrets: k,
  onUpsertVaultSecret: j,
  onDeleteVaultSecret: D,
  onVerifyVaultSecret: O
}) {
  const [$, A] = l.useState("fal"), [U, B] = l.useState(y ?? []), [Z, I] = l.useState(
    f
  ), [N, R] = l.useState(""), [K, L] = l.useState(!1), [w, T] = l.useState(null), [ie, ne] = l.useState(!1), [q, W] = l.useState(""), [z, H] = l.useState(""), [Y, J] = l.useState(
    "video"
  ), [ae, re] = l.useState("0.28"), [ge, h] = l.useState(
    null
  ), [Ne, we] = l.useState(
    i.runCostCapUsd.toFixed(2)
  ), [Re, Se] = l.useState(
    i.projectCostCapUsd.toFixed(2)
  ), [Oe, pe] = l.useState(
    i.cycleCostCapUsd.toFixed(2)
  ), [Te, E] = l.useState(
    i.cyclePeriod
  ), [ce, Pe] = l.useState(null);
  l.useEffect(() => {
    we(i.runCostCapUsd.toFixed(2)), Se(i.projectCostCapUsd.toFixed(2)), pe(i.cycleCostCapUsd.toFixed(2)), E(i.cyclePeriod);
  }, [
    i.runCostCapUsd,
    i.projectCostCapUsd,
    i.cycleCostCapUsd,
    i.cyclePeriod
  ]), l.useEffect(() => {
    if (!t || !k) return;
    let x = !0;
    return k().then((te) => {
      x && (I(te.encryptionAvailable), B(te.records));
    }).catch(() => {
    }), () => {
      x = !1;
    };
  }, [t, k]);
  const $e = l.useMemo(
    () => cs(
      s.customFalEndpoints,
      ps
    ),
    [s.customFalEndpoints]
  ), Ce = l.useMemo(
    () => $a(o),
    [o]
  ), be = Math.max(d ?? 0, Ce), Ie = l.useMemo(
    () => ms({
      budgetGuard: i,
      runSpentUsd: c,
      projectSpentUsd: Ce,
      cycleSpentUsd: be
    }),
    [i, c, Ce, be]
  );
  if (!t) return null;
  const xe = U.find((x) => x.providerId === $) ?? null, ve = async () => {
    if (!k) return;
    const x = await k();
    I(x.encryptionAvailable), B(x.records);
  }, He = async () => {
    const x = N.trim();
    if (!x) {
      T("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    if (!j) {
      T("当前预览环境未连接桌面端加密密钥库。");
      return;
    }
    L(!0), T(null);
    try {
      const te = await j({
        providerId: $,
        rawApiKey: x
      });
      R(""), T(te.messageZh), te.ok && te.record ? B((se) => [
        ...se.filter((me) => me.providerId !== te.record.providerId),
        te.record
      ]) : await ve();
    } finally {
      L(!1);
    }
  }, ke = async () => {
    if (!O) {
      T("当前预览环境未连接连通性测试通道。");
      return;
    }
    L(!0), T(null);
    try {
      const x = await O($);
      T(x.messageZh), x.record ? B((te) => [
        ...te.filter((se) => se.providerId !== x.record.providerId),
        x.record
      ]) : await ve();
    } finally {
      L(!1);
    }
  }, Me = async () => {
    if (D) {
      L(!0), T(null);
      try {
        await D($), B(
          (x) => x.filter((te) => te.providerId !== $)
        ), R(""), T(`已清除 ${$} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        L(!1);
      }
    }
  }, Ee = (x) => {
    const se = s.enabledModelIds.includes(x) ? s.enabledModelIds.filter((me) => me !== x) : [...s.enabledModelIds, x];
    p({ enabledModelIds: se });
  }, Fe = () => {
    h(null);
    const x = q.trim().toLowerCase();
    if (!hs(x)) {
      h(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const te = Number(ae);
    if (!Number.isFinite(te) || te < 0 || te > 100) {
      h("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const se = bs.parse({
      modelId: x,
      displayName: z.trim() || `自定义 · ${x}`,
      modality: Y,
      isCustomEndpoint: !0,
      supportsImageToVideo: Y === "video",
      estimatedUnitCostUsd: te,
      typicalLatencySec: Y === "video" ? 30 : 6,
      strengthTags: Y === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), me = [
      ...s.customFalEndpoints.filter(
        (X) => X.modelId !== se.modelId
      ),
      se
    ], v = s.enabledModelIds.includes(se.modelId) ? s.enabledModelIds : [...s.enabledModelIds, se.modelId];
    p({
      customFalEndpoints: me,
      enabledModelIds: v
    }), W(""), H(""), ne(!1);
  }, Ue = (x) => {
    p(x === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : x === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, ze = () => {
    const x = Number(Ne), te = Number(Re), se = Number(Oe), me = xs.safeParse({
      ...i,
      runCostCapUsd: x,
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
    _(me.data), Pe({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${me.data.runCostCapUsd.toFixed(2)} / 工程 $${me.data.projectCostCapUsd.toFixed(2)} / ${oa[me.data.cyclePeriod]} $${me.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Le = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Be = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Ie.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Ie.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${oa[Ie.cyclePeriod]}）`,
      usage: Ie.cycle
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
                      className: `ovs-vault-hw-badge ${Z ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: Z ? "硬件钥匙串已启用" : "只读环境变量模式"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: Nn.map((x) => {
                  const te = U.find((se) => se.providerId === x.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": $ === x.id,
                      "data-testid": `vault-provider-tab-${x.id}`,
                      className: `ovs-provider-tab ${$ === x.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        A(x.id), R(""), T(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: x.labelZh }),
                        te && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    x.id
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
                        const x = yn(
                          xe.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${x.tone}`,
                            "data-testid": "vault-verify-status",
                            children: x.text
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
                      value: N,
                      onChange: (x) => R(x.target.value)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "vault-save-key-btn",
                      disabled: K,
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
                      disabled: K,
                      onClick: () => void ke(),
                      children: "测试连通"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "vault-delete-key-btn",
                      disabled: K || !xe,
                      onClick: () => void Me(),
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
                        onChange: (x) => p({
                          preferMotionGraphicForGraphics: x.target.checked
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
                      ].map((x) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${x.id}`,
                          className: `ovs-mode-pill ${Le === x.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ue(x.id),
                          children: x.label
                        },
                        x.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: $e.map((x) => {
                  const te = s.enabledModelIds.includes(
                    x.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${te ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${x.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: te,
                            onChange: () => Ee(x.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: x.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              x.modality === "image" ? "图像" : "视频",
                              x.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: x.modelId,
                                children: x.modelId
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              x.estimatedUnitCostUsd !== null ? `约 $${x.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              x.typicalLatencySec,
                              "s"
                            ] })
                          ] })
                        ] })
                      ]
                    },
                    x.modelId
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
                        ne((x) => !x), h(null);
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
                          value: q,
                          onChange: (x) => W(x.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: z,
                          onChange: (x) => H(x.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: Y,
                          onChange: (x) => J(x.target.value),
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
                          onChange: (x) => re(x.target.value)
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
                      ge && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: ge })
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
                      children: ["daily", "weekly", "monthly"].map((x) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${x}`,
                          className: `ovs-mode-pill ${Te === x ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => E(x),
                          children: oa[x]
                        },
                        x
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
                        value: Ne,
                        onChange: (x) => we(x.target.value)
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
                        onChange: (x) => Se(x.target.value)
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
                        onChange: (x) => pe(x.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: ze,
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Be.map(({ key: x, labelZh: te, usage: se }) => {
                  const me = Math.min(100, Math.round(se.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${x}`,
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
                    x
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
function qn({
  open: t,
  locale: n,
  discoveredBots: s,
  defaultResponderBotId: i,
  probeDurationMs: o,
  refreshing: d = !1,
  statusMessage: c = null,
  statusTone: y = "info",
  handoffPromptText: f = null,
  autoExpandPrompt: g = !1,
  onClose: p,
  onRefresh: _,
  onAuthorizeBot: k,
  onSetDefaultLead: j,
  onProposeNewBot: D,
  onCopyPrompt: O
}) {
  const [$, A] = l.useState(!1), [U, B] = l.useState(!1), [Z, I] = l.useState(g), [N, R] = l.useState(g);
  g && !N ? (R(!0), I(!0)) : !g && N && R(!1);
  const [K, L] = l.useState("idle"), [w, T] = l.useState("VideoDirectorBot"), [ie, ne] = l.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (l.useEffect(() => {
    L("idle");
  }, [f]), !t) return null;
  const q = Array.isArray(s) ? s : [], W = q.filter((h) => h.origin === "orca_real_bot"), z = W.filter(
    (h) => h.linkState === "linked_ready" || h.linkState === "needs_mcp_setup"
  ), H = W.filter(
    (h) => h.linkState === "capable_unbound"
  ), Y = W.filter(
    (h) => h.linkState === "unrelated_hidden"
  ), J = q.filter(
    (h) => h.origin === "builtin_local_perspective"
  ), ae = (h) => {
    h.preventDefault();
    const Ne = w.trim(), we = ie.trim();
    !Ne || !we || (L("idle"), D(Ne, we));
  }, re = async () => {
    if (!f || !O) return;
    let h = !1;
    try {
      h = !!await O(f);
    } catch {
      h = !1;
    }
    h ? L("copied") : (L("failed"), I(!0));
  }, ge = (h) => {
    const Ne = h.hostLabel ?? (h.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${h.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${h.botId}`,
        children: Ne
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
                onClick: _,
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
        c && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${y}`,
            role: y === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": y,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: c }),
              f && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": Z,
                    onClick: () => I((h) => !h),
                    children: Z ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Z && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: f
                    }
                  ),
                  O && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: K === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": K,
                      onClick: () => {
                        re();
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: z.length })
                ] }),
                z.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: J.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: z.map((h) => {
                  const Ne = h.botId === i, we = h.linkState === "linked_ready" && !h.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${h.botId}`,
                      "data-link-state": h.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${we ? "dot-ok" : h.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: h.displayName }),
                              ge(h),
                              Ne && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              h.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              h.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          h.linkState === "linked_ready" && !Ne && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${h.botId}`,
                              onClick: () => j(h.botId),
                              children: "设为默认"
                            }
                          ),
                          h.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${h.botId}`,
                              onClick: () => k(h.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${h.botId}`,
                              onClick: () => k(h.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    h.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: H.length })
                ] }),
                H.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: H.map((h) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${h.botId}`,
                    "data-link-state": h.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: h.displayName }),
                            ge(h),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: h.signals.hasVideoStudioMcp ? "视频工具已就绪" : h.signals.installedOvsSkills.length > 0 ? `含 ${h.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${h.botId}`,
                          onClick: () => k(
                            h.botId,
                            "bind",
                            !h.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  h.botId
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
                    onClick: () => A((h) => !h),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        Y.length,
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
                    children: Y.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Y.map((h) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${h.botId}`,
                        "data-link-state": h.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: h.displayName }),
                                ge(h),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: h.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${h.botId}`,
                              onClick: () => k(h.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      h.botId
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
                    onChange: (h) => T(h.target.value)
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
                    onChange: (h) => ne(h.target.value)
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
                    onClick: () => B(!1),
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
            onClick: () => B(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const jn = Object.freeze([]), Ta = Object.freeze({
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
function kn(t) {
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
function ut(t, n, s) {
  if (n.length === 0) return "";
  if (s && n.includes(s))
    return s;
  const i = new Set(n), o = t.filter((d) => i.has(d.botId));
  return o.find((d) => d.hasVideoStudioMcp)?.botId ?? o[0]?.botId ?? n[0] ?? "";
}
function Ut(t) {
  return t.filter((n) => !n.isRemoteHost && Cn(n)).map((n) => n.botId);
}
function Yn({
  open: t,
  initialTab: n = "import-group",
  locale: s,
  provisioningMode: i,
  existingGroups: o,
  discoveredBots: d = jn,
  loadingGroups: c = !1,
  busy: y = !1,
  provisioningResult: f = null,
  statusMessage: g = null,
  statusTone: p = "info",
  errorMessage: _ = null,
  autoExpandPrompt: k = !1,
  onClose: j,
  onRefreshGroups: D,
  onImportGroup: O,
  onProvisionTemplate: $,
  onRefreshTemplateStatus: A,
  onCopyGuidedSetup: U
}) {
  const B = l.useMemo(
    () => o.filter((u) => u.groupKind !== "custom_bots"),
    [o]
  ), Z = l.useMemo(() => {
    const u = /* @__PURE__ */ new Map();
    for (const b of d)
      b.origin === "orca_real_bot" && !u.has(b.botId) && u.set(b.botId, kn(b));
    for (const b of o)
      for (const P of b.members)
        u.has(P.botId) || u.set(P.botId, P);
    return Array.from(u.values());
  }, [d, o]), I = B.length > 0, N = B.find((u) => u.isVideoStudioCapable !== !1) ?? B[0] ?? null, [R, K] = l.useState(n), [L, w] = l.useState(
    () => I ? "orca-group" : "custom-bots"
  ), [T, ie] = l.useState(!1), [ne, q] = l.useState("all"), [W, z] = l.useState(
    () => N?.groupId ?? ""
  ), [H, Y] = l.useState(
    () => I && N ? N.members.map((u) => u.botId) : Ut(Z)
  ), [J, ae] = l.useState(() => {
    const u = I && N ? N.members.map((P) => P.botId) : Ut(Z), b = I && N ? N.members : Z;
    return ut(b, u, "");
  }), [re, ge] = l.useState(!0), [h, Ne] = l.useState(!1), [we, Re] = l.useState(""), [Se, Oe] = l.useState("ai-ad-4bot-crew"), pe = l.useMemo(
    () => Vt.find(
      (u) => u.templateId === Se
    ) ?? Vt[0],
    [Se]
  ), [Te, E] = l.useState(
    pe.defaultGroupName
  ), [ce, Pe] = l.useState(""), [$e, Ce] = l.useState(
    () => pe.members.map((u) => u.roleKey)
  ), [be, Ie] = l.useState(
    () => Object.fromEntries(
      pe.members.map((u) => [u.roleKey, u.defaultName])
    )
  ), [xe, ve] = l.useState(
    () => pe.members.find((u) => u.isDefaultLead)?.roleKey ?? pe.members[0].roleKey
  ), [He, ke] = l.useState(!1), [Me, Ee] = l.useState(k), [Fe, Ue] = l.useState(k);
  k && !Fe ? (Ue(!0), Ee(!0)) : !k && Fe && Ue(!1);
  const [ze, Le] = l.useState(
    "idle"
  );
  l.useEffect(() => {
    t && (K(n), ie(!1));
  }, [t, n]);
  const Be = l.useMemo(() => {
    const u = B.map((P) => `${P.groupId}:${P.members.map((ue) => ue.botId).join(",")}`).join("|"), b = Z.map((P) => P.botId).join(",");
    return `${u}::${b}`;
  }, [B, Z]);
  l.useEffect(() => {
    if (!T) {
      const u = B.length > 0 ? "orca-group" : "custom-bots";
      if (w(u), u === "orca-group") {
        const b = B.find((P) => P.groupId === W) ?? B.find((P) => P.isVideoStudioCapable !== !1) ?? B[0];
        if (b) {
          z(b.groupId);
          const P = b.members.map((ue) => ue.botId);
          Y(P), ae(
            (ue) => ut(b.members, P, ue)
          );
        }
      } else {
        const b = Ut(Z);
        Y(b), ae(
          (P) => ut(Z, b, P)
        );
      }
    }
  }, [Be, T]);
  const x = (u) => {
    const b = Vt.find(
      (P) => P.templateId === u
    );
    b && (Oe(b.templateId), E(b.defaultGroupName), Ce(b.members.map((P) => P.roleKey)), Ie(
      Object.fromEntries(b.members.map((P) => [P.roleKey, P.defaultName]))
    ), ve(
      b.members.find((P) => P.isDefaultLead)?.roleKey ?? b.members[0].roleKey
    ), Le("idle"));
  }, te = (u) => {
    Ce((b) => {
      if (b.includes(u)) {
        if (b.length <= 1) return b;
        const P = b.filter((ue) => ue !== u);
        return xe === u && P[0] && ve(P[0]), P;
      }
      return [...b, u];
    });
  };
  if (!t) return null;
  const se = B.filter(
    (u) => u.isVideoStudioCapable !== !1
  ), me = B.filter(
    (u) => u.isVideoStudioCapable === !1
  ), v = we.trim().toLowerCase(), X = v ? me.map((u) => ({
    ...u,
    members: u.members.filter(
      (b) => b.displayName.toLowerCase().includes(v) || b.specialtySummary.toLowerCase().includes(v)
    )
  })).filter(
    (u) => u.name.toLowerCase().includes(v) || u.members.length > 0
  ) : me, oe = se.length > 0 ? h ? [...se, ...X] : se : h ? X : [], G = oe.find((u) => u.groupId === W) ?? oe[0] ?? null, V = (u) => {
    if (ie(!0), w(u), u === "custom-bots") {
      const b = Ut(Z);
      Y(b), ae(ut(Z, b, ""));
    } else if (G) {
      const b = G.members.map((P) => P.botId);
      Y(b), ae(ut(G.members, b, ""));
    }
  }, fe = (u) => {
    z(u.groupId);
    const b = u.members.map((P) => P.botId);
    Y(b), ae(ut(u.members, b, ""));
  }, Q = L === "orca-group" ? G?.members ?? [] : Z, Qe = L === "custom-bots" && ne === "local" ? Z.filter((u) => !u.isRemoteHost) : Q, Xe = new Set(H), We = Q.filter(
    (u) => Xe.has(u.botId)
  ), Ae = We.length, Ke = Q.length, tt = Q.some((u) => !u.isRemoteHost), jt = Q.some((u) => u.isRemoteHost === !0), pt = tt && jt, qe = (u) => {
    Y((b) => {
      const P = b.includes(u), ue = P ? b.filter((st) => st !== u) : [...b, u];
      return P && J === u ? ae(ut(Q, ue, "")) : !P && !J && ae(u), ue;
    });
  }, lt = (u) => {
    Y((b) => b.includes(u) ? b : [...b, u]), ae(u);
  }, Ge = () => {
    const u = Qe.map((b) => b.botId);
    Y((b) => {
      const P = Array.from(/* @__PURE__ */ new Set([...b, ...u]));
      return ae(
        (ue) => ut(Q, P, ue)
      ), P;
    });
  }, ht = () => {
    Y([]), ae("");
  }, bt = () => {
    const u = Q.filter((b) => !b.isRemoteHost).map((b) => b.botId);
    Y(u), ae(
      (b) => ut(Q, u, b)
    );
  }, Ye = () => {
    if (Ae === 0) return;
    const u = We.map((P) => P.botId), b = J && u.includes(J) ? J : u[0] ?? null;
    if (L === "orca-group" && G) {
      O({
        groupId: G.groupId,
        groupName: G.name,
        memberBotIds: u,
        defaultResponderBotId: b,
        attachMissingMcp: re
      });
      return;
    }
    O({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: u,
      defaultResponderBotId: b,
      attachMissingMcp: re
    });
  }, Ve = () => {
    const u = {};
    for (const P of $e) {
      const ue = (be[P] ?? "").trim();
      ue && (u[P] = ue);
    }
    const b = ce.trim();
    Le("idle"), $({
      templateId: pe.templateId,
      groupName: Te.trim() || pe.defaultGroupName,
      selectedRoleKeys: [...$e],
      memberNameOverrides: u,
      defaultLeadRoleKey: xe,
      ...b ? { worktreeSelector: b } : {},
      attachMissingMcp: !0
    });
  }, je = () => {
    const u = pe.members.filter((b) => $e.includes(b.roleKey)).map((b) => ({
      roleKey: b.roleKey,
      requestedName: (be[b.roleKey] ?? b.defaultName).trim(),
      isDefaultLead: b.roleKey === xe
    }));
    A({
      templateId: pe.templateId,
      groupName: Te.trim() || pe.defaultGroupName,
      memberRequests: u,
      attachMissingMcp: !0
    });
  }, at = f?.botPromptText ?? f?.guidedGroupSetupPayload?.starterPromptZh ?? null, Ct = async () => {
    if (!at || !U) return;
    let u = !1;
    try {
      u = !!await U(at);
    } catch {
      u = !1;
    }
    u ? Le("copied") : (Le("failed"), Ee(!0));
  }, xt = f?.memberStatuses ?? [], kt = xt.filter(
    (u) => u.state === "ready_linked"
  ).length, Rt = xt.length, dt = B.length === 0 && Z.length === 0, wt = y ? "正在接入本工程…" : L === "orca-group" && G ? `导入「${G.name}」（${Ae} 位成员）` : `接入已选 ${Ae} 位 Bot`, Et = (u) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: u }),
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
            Ae,
            " / ",
            Ke,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Qe.map((b) => {
          const P = Xe.has(b.botId), ue = P && b.botId === J, st = b.hostLabel ?? (b.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${P ? "" : "ovs-bot-row-muted"}`,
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
                      checked: P,
                      onChange: () => qe(b.botId)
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
                          children: st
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
                    className: `ovs-crown-btn ${ue ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${b.botId}`,
                    "aria-pressed": ue,
                    onClick: () => lt(b.botId),
                    children: ue ? "★ 默认负责人" : "☆ 设为默认"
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
              checked: re,
              onChange: (b) => ge(b.target.checked)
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
              onClick: j,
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
              onClick: () => K("import-group"),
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
              onClick: () => K("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        g && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${p}`,
            role: p === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": p,
            children: g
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
                          className: `ovs-import-mode-btn ${L === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": L === "orca-group",
                          onClick: () => V("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${L === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": L === "custom-bots",
                          onClick: () => V("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  L === "orca-group" && me.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    h && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: we,
                        onChange: (u) => Re(u.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": h,
                        onClick: () => Ne((u) => !u),
                        children: h ? "收起其他项目群组" : `展开其他项目群组 (${me.length})`
                      }
                    )
                  ] }),
                  L === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            onClick: () => q("local"),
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
                      onClick: D,
                      children: c ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              dt ? /* @__PURE__ */ e.jsxs(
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
              ) : L === "orca-group" ? oe.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      Z.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => V("custom-bots"),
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
                    children: oe.map((u) => {
                      const b = G?.groupId === u.groupId, P = u.hostLabel ?? (u.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${b ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${u.groupId}`,
                          "aria-pressed": b,
                          onClick: () => fe(u),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: u.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${u.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${u.groupId}`,
                                    children: P
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  u.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: u.members.map((ue) => ue.displayName).join(" · ") })
                          ]
                        },
                        u.groupId
                      );
                    })
                  }
                ),
                G && Et(`成员勾选：${G.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: y || !G || Ae === 0,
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
                    disabled: y || Ae === 0,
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
                  children: Vt.map((u) => {
                    const b = u.templateId === pe.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${b ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${u.templateId}`,
                        "aria-pressed": b,
                        onClick: () => x(u.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: u.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              u.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: u.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: u.members.map((P) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: P.isDefaultLead ? `★ ${P.defaultName}` : P.defaultName }, P.roleKey)) })
                        ]
                      },
                      u.templateId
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
                  onClick: () => ke((u) => !u),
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
                            onChange: (u) => E(u.target.value),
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
                            onChange: (u) => Pe(u.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: pe.members.map((u) => {
                      const b = $e.includes(u.roleKey), P = u.roleKey === xe;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${b ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${u.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${u.roleKey}`,
                                checked: b,
                                onChange: () => te(u.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${u.roleKey}`,
                                    disabled: !b,
                                    value: be[u.roleKey] ?? u.defaultName,
                                    onChange: (ue) => Ie((st) => ({
                                      ...st,
                                      [u.roleKey]: ue.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !b,
                                    className: `ovs-crown-btn ${P ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${u.roleKey}`,
                                    onClick: () => ve(u.roleKey),
                                    children: P ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: u.purposeOneLine })
                            ] })
                          ] })
                        },
                        u.roleKey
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
                            kt,
                            " / ",
                            Rt
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: xt.map((u) => {
                      const b = Ta[u.state] ?? Ta.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${u.roleKey}`,
                          "data-approval-state": u.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: u.isDefaultLead ? `★ ${u.displayName}` : u.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${b.cls}`, children: b.label })
                          ]
                        },
                        u.roleKey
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
                    "aria-expanded": Me,
                    onClick: () => Ee((u) => !u),
                    children: Me ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Me && /* @__PURE__ */ e.jsxs(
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
                          className: ze === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": ze,
                          onClick: () => {
                            Ct();
                          },
                          children: ze === "copied" ? "已重新复制 ✓" : ze === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function wn(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Jn({
  open: t,
  locale: n,
  pendingPatches: s,
  pendingNeedsMeCards: i,
  activeExecutionPlan: o,
  conflictSessions: d,
  autoApprovePolicy: c,
  conflictAuditLog: y,
  rolledBackAuditIds: f,
  activeComparePatchId: g,
  activeCompareCandidateId: p,
  onClose: _,
  onAcceptPatch: k,
  onRejectPatch: j,
  onToggleComparePatch: D,
  onSelectNeedsMeOption: O,
  onFreeformNeedsMeReply: $,
  onToggleSplitCompareCandidate: A,
  onToggleAutoApprovePolicy: U,
  onRollbackConflictAudit: B
}) {
  if (!t) return null;
  const Z = new Set(f), I = [...y].reverse().find((N) => !Z.has(N.auditId));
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
            children: i.map((N) => {
              const R = N.conflictId ? d.find((K) => K.conflictId === N.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Ua,
                {
                  locale: n,
                  card: N,
                  activePlan: o,
                  conflictSession: R,
                  autoApprovePolicy: c,
                  conflictAuditLog: y,
                  rolledBackAuditIds: f,
                  activeCompareCandidateId: p,
                  onSelectOption: O,
                  onFreeformReply: $,
                  onToggleSplitComparePatch: A,
                  onToggleAutoApprovePolicy: U,
                  onRollbackConflictAudit: B
                },
                N.decisionId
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
                  onClick: () => B(I.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((N) => {
          const R = wn(N.authorBotId), K = g === N.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${N.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: N.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${N.patchId}`,
                      onClick: () => k(N.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${K ? "aio-btn-active" : ""}`,
                      onClick: () => D(N.patchId),
                      children: K ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => j(N.patchId),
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
  An as A,
  Ss as B,
  Rn as D,
  Gn as E,
  Zn as G,
  Dn as I,
  Ln as M,
  Un as O,
  Jn as P,
  Kn as S,
  Yn as T,
  ja as W,
  $n as a,
  _s as b,
  Na as c,
  Es as d,
  Fn as e,
  En as f,
  Hn as g,
  zn as h,
  Va as i,
  Wn as j,
  Vn as k,
  Bn as l,
  Xn as m,
  qn as n,
  fn as o,
  Tn as p,
  hn as q,
  ga as r,
  Pn as s,
  bn as t,
  On as u
};
