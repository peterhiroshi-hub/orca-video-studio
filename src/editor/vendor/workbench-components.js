/* Bundled offline from IcestoneTech/video-studio-core@8a637f23408fb2835ff134ffcc2b028fd93ed80c (@ovs/workbench-ui) */
import { N as Jt, n as Ya, q as Ja, Q as Zt, f as it, y as $a, u as Kt, U as Qa, X as es, Y as ts, Z as as, e as ua, _ as Tt, $ as Dt, a0 as ma, a1 as pa, a2 as ss, a3 as Fa, a4 as ns, a5 as is, a6 as Da, w as ot, x as ha, a7 as os, a8 as rs, M as ls, a9 as ds, aa as cs, ab as us, ac as ms, ad as ps, ae as hs, af as bs, ag as xs, ah as fs, ai as Vt } from "./core-schema.js";
import { r as l, j as e } from "./react-vendor.js";
import { c as vs, e as gs, N as Ns, g as Qt, a as ba, r as xa, W as ys, p as js, C as ks, b as Ra, d as Cs, f as ws, h as Ss, i as ea } from "./ovs-engines.js";
const Is = vs();
function Gt(t) {
  const s = /* @__PURE__ */ new Set(), n = [];
  for (const i of [...t, ...Is])
    s.has(i.id) || (s.add(i.id), n.push(i));
  return n;
}
function fa(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: gs(t) };
  } catch (s) {
    return s instanceof Ns ? {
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
function va() {
  return new ys();
}
function En(t) {
  return js(t);
}
function ga(t) {
  const s = t.width ?? 320, n = t.height ?? 180, i = Qt(s, n, {
    frameIndex: t.playhead.value,
    clipSeed: t.activeClip?.id ?? "empty_viewport"
  }), o = Gt(t.luts), d = t.transitionBlend;
  if (d) {
    const c = d.fadeFromBlack ? ba(s, n, [10, 14, 24, 255]) : d.fromSeed && d.fromSeed !== (t.activeClip?.id ?? "empty_viewport") ? Qt(s, n, {
      frameIndex: Math.max(0, t.playhead.value - 8),
      clipSeed: d.fromSeed
    }) : i, N = d.fadeToBlack ? ba(s, n, [10, 14, 24, 255]) : d.toSeed && d.toSeed !== (t.activeClip?.id ?? "empty_viewport") ? Qt(s, n, {
      frameIndex: t.playhead.value + 8,
      clipSeed: d.toSeed,
      includeChromaPatch: !0
    }) : i, h = t.graph.nodes.find((p) => p.kind === "output"), g = h ? t.graph.edges.find((p) => p.toNodeId === h.id) : void 0;
    if (h && g) {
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
            position: { x: h.position.x - 120, y: h.position.y },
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
          ...t.graph.edges.filter((S) => S.id !== g.id),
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
            toNodeId: h.id,
            toPort: g.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: p,
        sourceFrame: c,
        secondarySources: { secondary: N },
        luts: o
      }) : xa(
        {
          graph: p,
          sourceFrame: c,
          secondarySources: { secondary: N },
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
function Oa(t, s = {}) {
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
function _s(t, s, n) {
  const i = `${t.id}-rev${t.revision}`, o = t.tracks.filter(
    (S) => S.kind !== "take-candidates"
  ), d = t.tracks.length - o.length, c = o.reduce(
    (S, C) => S + C.clips.length,
    0
  ), N = t.tracks.reduce((S, C) => S + C.clips.length, 0);
  if (s === "otio") {
    const S = Na(t, "otio", n);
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
          manifest: S,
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
        { label: "Schema", value: `OTIO ${S.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (s === "fcpxml") {
    const S = Na(t, "fcpxml", n);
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
          manifest: S,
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
  const h = Oa(t, n.localRender), g = n.alphaMode ?? "none", p = n.outputDir ?? ".work/renders";
  return {
    format: s,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: h.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: p,
        alphaMode: g,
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
      { label: "Alpha", value: g }
    ]
  };
}
function Ts(t, s, n = {}) {
  const i = n.provider !== void 0 ? n.provider : Pa;
  if (!i)
    return _s(t, s, n);
  const o = `${t.id}-rev${t.revision}`;
  if (s === "otio") {
    const h = i.serializeProjectToOtio(t, {
      schemaVersion: n.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: n.otio?.includeTakeCandidates ?? !0,
      includeMarkers: n.otio?.includeMarkers ?? !0,
      prettyPrint: n.otio?.prettyPrint ?? !0
    }), g = i.validateOtioDocument(h.json);
    return {
      format: s,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${o}.otio`,
      mimeType: "application/json",
      content: h.json,
      validationValid: g.valid,
      validationIssues: g.issues.map((p) => `${p.path}: ${p.message}`),
      warnings: h.warnings,
      metrics: [
        { label: "Tracks", value: String(g.summary.trackCount) },
        { label: "Clips", value: String(g.summary.clipCount) },
        { label: "Gaps", value: String(g.summary.gapCount) },
        { label: "Markers", value: String(g.summary.markerCount) }
      ]
    };
  }
  if (s === "fcpxml") {
    const h = i.exportProjectToFcpxml(t, {
      version: n.fcpxml?.version ?? "1.10",
      targetApp: n.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: n.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: n.fcpxml?.includeSubtitles ?? !0
    }), g = i.validateFcpxmlDocument(
      h.xml,
      t
    );
    return {
      format: s,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${o}.fcpxml`,
      mimeType: "application/xml",
      content: h.xml,
      validationValid: g.valid,
      validationIssues: g.issues.map((p) => `${p.path}: ${p.message}`),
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
  const d = i.createDefaultLocalRenderSpec(
    t,
    n.localRender
  ), c = i.planFfmpegRender(t, d, {
    outputDir: n.outputDir ?? ".work/renders",
    alphaMode: n.alphaMode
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
    format: s,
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
function Na(t, s, n = {}) {
  const i = n.id ?? `exp_${s}_${t.exportManifests.length + 1}`, o = n.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (s === "otio")
    return Jt.parse({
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
    return Jt.parse({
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
  const d = n.provider !== void 0 ? n.provider : Pa, c = d ? d.createDefaultLocalRenderSpec(t, n.localRender) : Oa(t, n.localRender);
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
function Es(t, s) {
  const n = Kt(t), i = Kt(s);
  return n.num === i.num && n.den === i.den;
}
function ra(t, s) {
  return Es(t.rate, s) ? { value: t.value, rate: s } : $a(t, s, "nearest");
}
function $n(t) {
  if (!t.selectedClipId) return null;
  for (const s of t.tracks) {
    const n = s.clips.find((i) => i.id === t.selectedClipId);
    if (n) return n;
  }
  return null;
}
function yt(t, s) {
  return ra(t.sourceRange.duration, s).value;
}
function $s(t, s = 15) {
  const n = t.settings.fps, i = Math.max(1, Math.round(n));
  let o = i * s;
  for (const d of t.tracks)
    for (const c of d.clips) {
      const N = c.timelineStart.value + yt(c, n);
      N > o && (o = N);
    }
  return Math.max(i, o);
}
function ya(t, s) {
  if (s === "in")
    return ta.find((i) => i > t + 1e-6) ?? Ft;
  for (let n = ta.length - 1; n >= 0; n--) {
    const i = ta[n];
    if (i < t - 1e-6)
      return i;
  }
  return $t;
}
function Fs(t) {
  const s = t.settings.fps, n = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const o of i.markers)
        if (o.kind === "beat" && o.beat) {
          const d = ra(o.time, s);
          d.value >= 0 && n.push({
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
        const d = ra(o.sourceRange.duration, s);
        for (const c of o.beatMarkers) {
          if (c.time.value < 0 || Ya(c.time, d) > 0) continue;
          const N = Ja(o.timelineStart, c.time, s);
          N.value >= 0 && n.push({
            id: c.id,
            frame: N.value,
            time: N,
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
function Ds(t, s, n) {
  const i = Math.max(0, Math.floor(t)), o = Math.max(1, i), d = Math.max(1, Math.round(s)), c = n >= 4 ? 0.5 : n >= 2 ? 1 : n >= 1 ? 2 : n >= 0.5 ? 3 : 5, N = Math.max(1, Math.round(d * c)), h = [4, 5, 3, 2].find(
    (C) => N >= C && N % C === 0
  ), g = h ?? (N >= 4 ? 4 : Math.max(1, N)), p = [];
  let S = -1;
  for (let C = 0; C <= i; C += N) {
    C !== S && (p.push({
      frame: C,
      pct: Math.min(100, C / o * 100),
      label: Zt(it(C, s)),
      isMajor: !0
    }), S = C);
    for (let j = 1; j < g; j += 1) {
      const D = h ? C + N / h * j : C + Math.round(N * j / g);
      D <= S || D >= C + N || D > i || (p.push({
        frame: D,
        pct: Math.min(100, D / o * 100),
        label: "",
        isMajor: !1
      }), S = D);
    }
  }
  return p;
}
function Rs(t, s = 48) {
  let n = 2166136261;
  for (let d = 0; d < t.length; d++)
    n ^= t.charCodeAt(d), n = Math.imul(n, 16777619);
  const i = [], o = Math.max(8, s);
  for (let d = 0; d < o; d++) {
    n = Math.imul(n ^ d + 1, 1664525) + 1013904223;
    const c = (n >>> 0) % 1e3 / 1e3, N = 0.5 + 0.5 * Math.sin(d / o * Math.PI * 6), h = 0.2 + (0.45 * c + 0.3 * N);
    i.push(Number(Math.min(0.95, Math.max(0.18, h)).toFixed(3)));
  }
  return i;
}
function Fn(t) {
  return Qa(t);
}
function Dn(t, s) {
  return es(t, s);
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
function On(t, s = 120, n = 48e3) {
  const i = Math.max(1, Math.min(30, t)), o = Math.max(60, Math.min(200, s)), d = Math.round(i * n), c = new Float32Array(d), N = Math.round(60 / o * n), h = Math.round(0.025 * n);
  for (let g = 0; g < d; g += N) {
    const p = Math.min(d, g + h);
    for (let S = g; S < p; S += 1) {
      const C = 1 - (S - g) / h, j = (S - g) / n;
      c[S] = 0.85 * C * Math.sin(2 * Math.PI * 120 * j);
    }
  }
  return c;
}
const za = "ovs.workbench.layout.v1", Aa = 356, Mt = 304, Ps = 580, La = 312, _t = 240, Os = 540, Ba = 260, aa = 168, zs = 52, Ht = 8, Ha = 42, As = 360, Ls = 260, Bs = 300, Wa = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Je(t, s, n) {
  const i = Math.max(s, n), o = Math.round(t);
  return Math.max(s, Math.min(i, o));
}
function Va(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function Hs(t, s, n) {
  const i = (s ? Ht : 0) + (n ? Ht : 0), c = (s ? Mt : 0) + (n ? _t : Ha) + i, N = Math.min(
    As,
    Math.max(Ls, t - c)
  );
  return t < 480 ? Math.min(N, Math.max(180, Math.floor(t * 0.45))) : N;
}
function sa(t, s, n, i) {
  const o = Number.isFinite(t) && t > 0 ? t : 1440, d = Number.isFinite(s) && s > 0 ? s : 900, c = i?.leftHubActive ?? !0, N = i?.rightDrawerOpen ?? !0, h = (c ? Ht : 0) + (N ? Ht : 0), g = Hs(
    o,
    c,
    N
  ), p = Math.max(
    180,
    Math.min(Ps, Math.floor(o * 0.45))
  ), S = Math.max(
    180,
    Math.min(Os, Math.floor(o * 0.4))
  );
  let C, j, D, O, $, A;
  if (c && N) {
    const K = Math.max(
      0,
      Math.floor(o - h - g)
    ), L = Math.min(Mt, p), w = Math.min(_t, S);
    C = Je(n.leftHubWidth, L, p), j = Je(
      n.rightDrawerWidth,
      w,
      S
    );
    let T = C + j - K;
    if (T > 0) {
      const X = Math.max(0, j - w), W = Math.min(T, X);
      j -= W, T -= W;
    }
    if (T > 0) {
      const X = Math.max(0, C - L), W = Math.min(T, X);
      C -= W, T -= W;
    }
    if (T > 0) {
      const X = Math.min(T, Math.max(0, j - 160));
      j -= X, T -= X;
    }
    if (T > 0) {
      const X = Math.min(T, Math.max(0, C - 180));
      C -= X, T -= X;
    }
    if (T > 0) {
      const X = Math.min(T, j);
      j -= X, T -= X, C = Math.max(0, C - T);
    }
    const ie = Math.max(
      0,
      Math.floor(o - j - h - g)
    ), ne = Math.max(
      0,
      Math.floor(o - C - h - g)
    );
    O = Math.max(C, Math.min(p, ie)), D = Math.min(Mt, O), A = Math.max(j, Math.min(S, ne)), $ = Math.min(_t, A);
  } else if (c) {
    const K = Math.max(
      0,
      Math.floor(
        o - Ha - h - g
      )
    );
    O = Math.max(
      Math.min(Mt, K),
      Math.min(p, K)
    ), D = Math.min(Mt, O), C = Je(n.leftHubWidth, D, O), A = S, $ = Math.min(_t, A), j = Je(n.rightDrawerWidth, $, A);
  } else if (N) {
    const K = Math.max(
      0,
      Math.floor(o - h - g)
    );
    A = Math.max(
      Math.min(_t, K),
      Math.min(S, K)
    ), $ = Math.min(_t, A), j = Je(n.rightDrawerWidth, $, A), O = p, D = Math.min(Mt, O), C = Je(n.leftHubWidth, D, O);
  } else
    O = p, D = Math.min(Mt, O), C = Je(n.leftHubWidth, D, O), A = S, $ = Math.min(_t, A), j = Je(n.rightDrawerWidth, $, A);
  const U = zs + Ht, B = Math.max(
    0,
    Math.floor(d - U - aa)
  ), Z = Math.min(
    Bs,
    B
  ), M = Math.max(
    aa,
    Math.floor(d - U - Z)
  ), y = Math.min(aa, M), R = Je(
    n.timelineHeight,
    y,
    M
  );
  return {
    leftHubWidth: C,
    rightDrawerWidth: j,
    timelineHeight: R,
    bounds: {
      leftMin: D,
      leftMax: O,
      rightMin: $,
      rightMax: A,
      timelineMin: y,
      timelineMax: M
    }
  };
}
function Ws() {
  const t = {
    leftHubWidth: Aa,
    rightDrawerWidth: La,
    timelineHeight: Ba,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const s = window.localStorage.getItem(za);
    if (!s) return t;
    const n = JSON.parse(s);
    if (!n || typeof n != "object") return t;
    const i = n, o = typeof i.leftHubWidth == "number" && Number.isFinite(i.leftHubWidth) && i.leftHubWidth > 0 ? Math.round(i.leftHubWidth) : t.leftHubWidth, d = typeof i.rightDrawerWidth == "number" && Number.isFinite(i.rightDrawerWidth) && i.rightDrawerWidth > 0 ? Math.round(i.rightDrawerWidth) : t.rightDrawerWidth, c = typeof i.timelineHeight == "number" && Number.isFinite(i.timelineHeight) && i.timelineHeight > 0 ? Math.round(i.timelineHeight) : t.timelineHeight, N = Va(i.trackDensity) ? i.trackDensity : t.trackDensity;
    return {
      leftHubWidth: o,
      rightDrawerWidth: d,
      timelineHeight: c,
      trackDensity: N
    };
  } catch {
    return t;
  }
}
function Vs(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        za,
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
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, s = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: s };
}
function zn(t, s) {
  const n = s?.leftHubActive ?? !0, i = s?.rightDrawerOpen ?? !0, [o, d] = l.useState(
    () => Ws()
  ), [c, N] = l.useState(() => ka()), [h, g] = l.useState("none"), [p, S] = l.useState(!1);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const W = () => {
      const Y = t.current?.getBoundingClientRect(), J = ka(), ae = Y && Number.isFinite(Y.width) && Y.width > 0 ? Math.round(Y.width) : J.width, re = Y && Number.isFinite(Y.height) && Y.height > 0 ? Math.round(Y.height) : J.height;
      N(
        (ve) => ve.width === ae && ve.height === re ? ve : { width: ae, height: re }
      );
    };
    W(), window.addEventListener("resize", W);
    let z = null;
    return typeof ResizeObserver < "u" && t.current && (z = new ResizeObserver((H) => {
      const Y = H[0];
      if (!Y) return;
      const { width: J, height: ae } = Y.contentRect;
      if (J > 0 && ae > 0) {
        const re = Math.round(J), ve = Math.round(ae);
        N(
          (b) => b.width === re && b.height === ve ? b : { width: re, height: ve }
        );
      }
    }), z.observe(t.current)), () => {
      window.removeEventListener("resize", W), z?.disconnect();
    };
  }, [t]);
  const C = l.useMemo(
    () => sa(
      c.width,
      c.height,
      {
        leftHubWidth: o.leftHubWidth,
        rightDrawerWidth: o.rightDrawerWidth,
        timelineHeight: o.timelineHeight
      },
      { leftHubActive: n, rightDrawerOpen: i }
    ),
    [
      c.width,
      c.height,
      o.leftHubWidth,
      o.rightDrawerWidth,
      o.timelineHeight,
      n,
      i
    ]
  ), { bounds: j, leftHubWidth: D, rightDrawerWidth: O, timelineHeight: $ } = C, A = o.trackDensity, U = Wa[A], B = l.useCallback(
    (W) => {
      d((z) => {
        const H = W(z);
        return Vs(H), H;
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
          { leftHubActive: n, rightDrawerOpen: i }
        ), Y = Je(
          W,
          H.bounds.leftMin,
          H.bounds.leftMax
        ), J = n && i && z.rightDrawerWidth > H.rightDrawerWidth ? H.rightDrawerWidth : z.rightDrawerWidth;
        return z.leftHubWidth === Y && z.rightDrawerWidth === J ? z : { ...z, leftHubWidth: Y, rightDrawerWidth: J };
      });
    },
    [c.width, c.height, n, i, B]
  ), M = l.useCallback(() => {
    Z(Aa);
  }, [Z]), y = l.useCallback(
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
          { leftHubActive: n, rightDrawerOpen: i }
        ), Y = Je(
          W,
          H.bounds.rightMin,
          H.bounds.rightMax
        ), J = n && i && z.leftHubWidth > H.leftHubWidth ? H.leftHubWidth : z.leftHubWidth;
        return z.rightDrawerWidth === Y && z.leftHubWidth === J ? z : { ...z, leftHubWidth: J, rightDrawerWidth: Y };
      });
    },
    [c.width, c.height, n, i, B]
  ), R = l.useCallback(() => {
    y(La);
  }, [y]), K = l.useCallback(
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
      Ba,
      j.timelineMin,
      j.timelineMax
    );
    B((z) => ({ ...z, timelineHeight: W }));
  }, [j.timelineMin, j.timelineMax, B]), w = l.useCallback(
    (W) => {
      Va(W) && B(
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
  }, []), X = l.useMemo(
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
    expandedZone: h,
    isResizing: p,
    layoutStyle: X,
    setLeftHubWidth: Z,
    resetLeftHubWidth: M,
    setRightDrawerWidth: y,
    resetRightDrawerWidth: R,
    setTimelineHeight: K,
    resetTimelineHeight: L,
    setTrackDensity: w,
    toggleExpandPreview: T,
    toggleExpandTimeline: ie,
    restoreExpandedZone: ne,
    setIsResizing: S
  };
}
const Us = 16;
function An({
  testId: t,
  orientation: s,
  ariaLabel: n,
  value: i,
  min: o,
  max: d,
  reverseDelta: c = !1,
  stepPx: N = Us,
  title: h,
  onResizeStart: g,
  onResize: p,
  onResizeEnd: S,
  onReset: C
}) {
  const [j, D] = l.useState(!1), O = l.useRef(null), $ = l.useRef(null), A = l.useRef({
    min: o,
    max: d,
    reverseDelta: c,
    orientation: s,
    onResize: p,
    onResizeEnd: S
  });
  A.current = {
    min: o,
    max: d,
    reverseDelta: c,
    orientation: s,
    onResize: p,
    onResizeEnd: S
  };
  const U = l.useCallback(() => {
    const M = O.current;
    if (M) {
      if (O.current = null, $.current = null, M.cleanup(), M.captureElement && typeof M.captureElement.releasePointerCapture == "function")
        try {
          M.captureElement.releasePointerCapture(M.pointerId);
        } catch {
        }
      D(!1), A.current.onResizeEnd?.();
    }
  }, []);
  l.useEffect(() => () => {
    U();
  }, [U]);
  const B = (M) => {
    if (typeof M.button == "number" && M.button !== 0) return;
    M.preventDefault(), M.stopPropagation(), U();
    const y = M.currentTarget, R = M.pointerId;
    if ($.current = R, typeof y.setPointerCapture == "function")
      try {
        y.setPointerCapture(R);
      } catch {
      }
    const K = s === "vertical" ? M.clientX : M.clientY, L = i, w = (ie) => {
      const ne = ie;
      if ($.current !== null && typeof ne.pointerId == "number" && ne.pointerId !== $.current)
        return;
      const X = A.current, W = X.orientation === "vertical" ? ne.clientX : ne.clientY;
      if (!Number.isFinite(W)) return;
      const z = W - K, H = X.reverseDelta ? -z : z, Y = Math.max(
        X.min,
        Math.min(Math.max(X.min, X.max), Math.round(L + H))
      );
      X.onResize(Y);
    }, T = (ie) => {
      ie.type !== "blur" && $.current !== null && typeof ie.pointerId == "number" && ie.pointerId !== $.current || U();
    };
    typeof window < "u" && (window.addEventListener("pointermove", w), window.addEventListener("pointerup", T), window.addEventListener("pointercancel", T), window.addEventListener("blur", T)), O.current = {
      startPos: K,
      startValue: L,
      pointerId: M.pointerId,
      captureElement: y,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", T), window.removeEventListener("pointercancel", T), window.removeEventListener("blur", T));
      }
    }, D(!0), g?.();
  }, Z = (M) => {
    let y = 0;
    if (s === "vertical" ? M.key === "ArrowRight" ? y = 1 : M.key === "ArrowLeft" && (y = -1) : M.key === "ArrowDown" ? y = 1 : M.key === "ArrowUp" && (y = -1), y === 0) return;
    M.preventDefault();
    const R = (c ? -y : y) * N, K = Math.max(
      o,
      Math.min(Math.max(o, d), Math.round(i + R))
    );
    p(K);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": s,
      "aria-label": n,
      "aria-valuemin": o,
      "aria-valuemax": Math.max(o, d),
      "aria-valuenow": Math.round(i),
      tabIndex: 0,
      title: h ?? n,
      "data-testid": t,
      "data-dragging": j ? "true" : "false",
      className: `aio-split-resize-handle ${s === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${j ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: B,
      onKeyDown: Z,
      onDoubleClick: (M) => {
        M.preventDefault(), M.stopPropagation(), C();
      }
    }
  );
}
function Zs(t, s) {
  const n = s?.liveSyncPhase;
  return n === "sync_error" ? "dot-error" : n === "proposals_pending" || n === "bots_active" ? "dot-active" : n === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Ks(t, s, n, i, o, d) {
  if (d > 0)
    return `Orca Bots · Needs Me ${d}`;
  if (o > 0)
    return t === "zh-CN" ? `Orca Bots · ${o} 条待采纳` : `Orca Bots · ${o} pending`;
  const c = n?.liveSyncPhase;
  return c === "bots_active" || i > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(i, n?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(i, n?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : s?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : s?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : s?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Gs(t, s) {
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
function Ln({
  projectName: t,
  locale: s,
  carrierMode: n = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: o = null,
  splitCompareOpen: d = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: N,
  orcaHostProbe: h,
  activeBotCount: g,
  pendingProposalCount: p,
  pendingNeedsMeCount: S = 0,
  githubBinding: C,
  orcaPopoverOpen: j,
  githubPopoverOpen: D,
  systemPopoverOpen: O,
  onRenameProject: $,
  onToggleOrcaPopover: A,
  onToggleGitHubPopover: U,
  onToggleSplitCompare: B,
  onTogglePluginProposals: Z,
  onOpenExportModal: M,
  onToggleLocale: y,
  onToggleSystemPopover: R
}) {
  const [K, L] = l.useState(!1), [w, T] = l.useState(t), ie = () => {
    L(!1);
    const H = w.trim();
    H && H !== t ? $(H) : T(t);
  }, ne = Zs(h, N), X = Ks(
    s,
    h,
    N,
    g,
    p,
    S
  ), W = Gs(s, C), z = p + S;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": n,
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
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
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
              title: s === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
              onClick: () => {
                T(t), L(!0);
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
              children: /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${z})` : `Proposals / Needs Me (${z})` })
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
              className: `aio-icon-btn ${O ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": O,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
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
                /* @__PURE__ */ e.jsx("span", { children: X })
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
              onClick: y,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${O ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": O,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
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
function qs(t, s, n) {
  const i = n?.x ?? 0.5, o = n?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + s * 110 + i * 80),
      y: Math.round(555 + o * 24)
    };
  const d = Xs[t] ?? { x: 480 + s * 90, y: 260 };
  return {
    x: Math.round(d.x + (i - 0.5) * 90),
    y: Math.round(d.y + (o - 0.5) * 40)
  };
}
function Ys(t, s, n) {
  if (t && typeof t.querySelector == "function") {
    const i = s.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (o) {
      const d = t.getBoundingClientRect(), c = o.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const N = s.relativeOffset?.x ?? 0.5, h = s.relativeOffset?.y ?? 0.5, g = c.left - d.left + c.width * N, p = c.top - d.top + c.height * h, S = Math.max(24, d.width - 320), C = Math.max(24, d.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(S, g))),
          y: Math.round(Math.max(12, Math.min(C, p)))
        };
      }
    }
  }
  return qs(s.targetAnchor, n, s.relativeOffset);
}
function Ua(t, s) {
  const n = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(n))
    return !0;
  const i = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return s - n <= i;
}
function Bn({
  presence: t,
  containerRef: s,
  hidden: n = !1,
  nowMs: i
}) {
  const [o, d] = l.useState(
    () => i ?? Date.now()
  ), [c, N] = l.useState(0), h = i ?? o;
  l.useEffect(() => {
    if (i !== void 0 || t.length === 0) return;
    d(Date.now());
    const p = setInterval(() => {
      d(Date.now());
    }, 1e3);
    return () => clearInterval(p);
  }, [i, t]), l.useEffect(() => {
    if (typeof window > "u") return;
    const p = () => N((C) => C + 1);
    window.addEventListener("resize", p);
    const S = typeof requestAnimationFrame == "function" ? requestAnimationFrame(p) : null;
    return () => {
      window.removeEventListener("resize", p), S !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(S);
    };
  }, [t, n]);
  const g = l.useMemo(
    () => t.filter((p) => Ua(p, h)).map((p, S) => ({
      bot: p,
      point: Ys(s?.current, p, S)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, h, s, c]
  );
  return n || g.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: g.map(({ bot: p, point: S }) => /* @__PURE__ */ e.jsxs(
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
  let s = !0, n = !1;
  const i = () => {
    n || (n = !0, t.onEndTransaction?.());
  }, o = (h) => {
    s && t.onMove(h);
  }, d = () => {
    t.windowTarget.removeEventListener("pointermove", o), t.windowTarget.removeEventListener("pointerup", N), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (s) {
      s = !1, d();
      try {
        t.onAbort();
      } finally {
        i();
      }
    }
  }, N = () => {
    if (s) {
      s = !1, d();
      try {
        t.onCommit();
      } catch (h) {
        t.onCommitError?.(h);
      } finally {
        i();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", o), t.windowTarget.addEventListener("pointerup", N), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => s,
    dispose: () => {
      c();
    }
  };
}
function en() {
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
function tn(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const s = t.tagName;
  return s === "INPUT" || s === "TEXTAREA" || s === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function an(t, s) {
  const n = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, i = /* @__PURE__ */ new Map();
  for (const o of t) {
    n[o.kind] += 1;
    const d = n[o.kind];
    if (o.kind === "video") {
      const c = `V${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? d === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (o.kind === "take-candidates") {
      const c = `T${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (o.kind === "audio") {
      const c = `A${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? d === 1 ? "A1 音乐节拍" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${d}`;
      i.set(o.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: s === "zh-CN" ? `${c} 字幕轨` : `${c} Captions`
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
function nn(t, s) {
  const n = Math.max(1, yt(t, s)), o = Math.max(0, t.sourceRange.startTime.value) + n;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(o, c);
  }
  const d = t.metadata?.mediaDurationFrames;
  return typeof d == "number" && Number.isFinite(d) && d > 0 ? Math.max(o, Math.round(d)) : o;
}
function on(t, s) {
  const n = t >= 0 ? "+" : "", i = (t / Math.max(1, s)).toFixed(2);
  return `${n}${t}f / ${n}${i}s`;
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
  project: s,
  tracks: n,
  playhead: i,
  selectedClipId: o,
  botPresence: d,
  botActions: c,
  canUndo: N = !1,
  canRedo: h = !1,
  lastTimelineError: g = null,
  nowMs: p,
  onSelectClip: S,
  onScrubPlayhead: C,
  onSplitAtPlayhead: j,
  onSplitClipAtFrame: D,
  onMoveClip: O,
  onTrimClip: $,
  onRippleDeleteClip: A,
  onCloseTrackGaps: U,
  onSnapCutsToBeats: B,
  onToggleTrackSolo: Z,
  onToggleTrackMute: M,
  onToggleTrackLock: y,
  onAddVideoTrack: R,
  onAddAudioTrack: K,
  onInsertMediaClip: L,
  onUpsertSubtitleCue: w,
  onUndo: T,
  onRedo: ie,
  onBeginTimelineTransaction: ne,
  onEndTimelineTransaction: X,
  trackDensity: W,
  onChangeTrackDensity: z,
  isExpanded: H = !1,
  onToggleExpand: Y
}) {
  const [J, ae] = l.useState("select"), [re, ve] = l.useState(!0), [b, ge] = l.useState(1), [Se, Re] = l.useState("standard"), Ie = W ?? Se, Oe = l.useCallback(
    (r) => {
      z ? z(r) : Re(r);
    },
    [z]
  ), pe = l.useCallback((r) => {
    if (!Number.isFinite(r)) return 1;
    const I = Math.max($t, Math.min(Ft, r)), a = Math.round(I / Lt) * Lt, m = Math.max($t, Math.min(Ft, a));
    return Number(m.toFixed(2));
  }, []), [Te, E] = l.useState(!1), [ce, Pe] = l.useState(null), [$e, ke] = l.useState(
    null
  ), [be, Me] = l.useState(null), [xe, fe] = l.useState(null), [He, Ce] = l.useState(null), [we, Ee] = l.useState(
    () => p ?? Date.now()
  ), Fe = l.useRef(null), Ue = l.useRef(null), ze = l.useRef(null), Le = l.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Be = l.useRef(null), f = l.useRef(null), te = l.useRef(null);
  te.current = be;
  const se = l.useRef(null);
  se.current = xe;
  const me = l.useRef(
    en()
  ), v = l.useRef(null), G = l.useRef(null), oe = p ?? we;
  l.useEffect(() => {
    if (p !== void 0 || d.length === 0) return;
    Ee(Date.now());
    const r = setInterval(() => {
      Ee(Date.now());
    }, 1e3);
    return () => clearInterval(r);
  }, [p, d]), l.useEffect(() => () => {
    v.current?.dispose(), v.current = null, Be.current && clearTimeout(Be.current), f.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(f.current);
  }, []);
  const q = l.useCallback((r) => {
    Ce(r), Be.current && clearTimeout(Be.current), Be.current = setTimeout(() => {
      Ce(null);
    }, 3200);
  }, []);
  l.useEffect(() => {
    if (!g) {
      G.current = null;
      return;
    }
    g !== G.current && (G.current = g, q(g));
  }, [g, q]);
  const V = s.settings.fps, Ne = $s(s, 15), Q = b < 1 ? Math.max(Ne, Math.round(Ne / b)) : Ne, Xe = l.useMemo(
    () => n.reduce((r, I) => r + I.clips.length, 0),
    [n]
  ) === 0, We = l.useMemo(
    () => an(n, t),
    [n, t]
  ), Ae = l.useMemo(() => Fs(s), [s]), Ke = l.useMemo(
    () => Ae.filter((r) => r.isDownbeat).map((r) => r.frame),
    [Ae]
  ), tt = l.useMemo(
    () => ts(s),
    [s]
  ), jt = l.useMemo(
    () => Ds(Q, V, b),
    [Q, V, b]
  ), pt = Math.min(
    100,
    Math.max(0, i.value / Math.max(1, Q) * 100)
  );
  Le.current = { zoom: b, displayTotalFrames: Q, playheadPct: pt };
  const qe = l.useCallback(
    (r, I) => {
      const a = r.getBoundingClientRect(), m = Fe.current?.getBoundingClientRect() ?? null, F = r.scrollLeft, _ = r.clientWidth > 0 ? r.clientWidth : a.width, k = m && m.width > 0 ? Math.max(0, m.left - a.left + F) : Qs, le = m && m.width > 0 ? m.width : r.scrollWidth > k ? r.scrollWidth - k : _ > k ? Math.max(
        1,
        (I > 1 ? _ * I : _) - k
      ) : 0, _e = r.scrollWidth > _ ? r.scrollWidth - _ : I > 1 && _ > 0 ? Math.max(0, Math.round(_ * I) - _) : 0;
      return {
        scrollRect: a,
        rulerRect: m,
        oldScrollLeft: F,
        viewportWidth: _,
        gutterWidth: k,
        trackWidth: le,
        maxScrollLeft: _e
      };
    },
    []
  ), dt = l.useCallback(
    (r) => {
      const I = Ue.current;
      if (!I) return;
      const a = Le.current, m = qe(I, a.zoom);
      if (m.trackWidth <= 0) return;
      let F;
      if (typeof r == "number" && Number.isFinite(r))
        F = r;
      else {
        const _e = m.scrollRect.left + m.gutterWidth - m.oldScrollLeft + a.playheadPct / 100 * m.trackWidth, Ze = m.scrollRect.left + m.gutterWidth, rt = m.scrollRect.left + m.viewportWidth;
        _e >= Ze && _e <= rt ? F = _e : F = Ze + Math.max(0, rt - Ze) / 2;
      }
      const _ = F - m.scrollRect.left - m.gutterWidth, le = (m.oldScrollLeft + _) / m.trackWidth * Math.max(1, a.displayTotalFrames);
      ze.current = {
        anchorFrame: le,
        anchorViewportOffset: _,
        gutterWidth: m.gutterWidth
      };
    },
    [qe]
  ), Ge = l.useCallback(
    (r, I) => {
      ze.current || dt(I), ge((a) => {
        const m = typeof r == "function" ? r(a) : r;
        return pe(m);
      });
    },
    [dt, pe]
  );
  l.useLayoutEffect(() => {
    const r = ze.current;
    if (!r) return;
    ze.current = null;
    const I = Ue.current;
    if (!I) return;
    const a = qe(I, b);
    if (a.trackWidth <= 0) return;
    const F = r.anchorFrame / Math.max(1, Q) * a.trackWidth - r.anchorViewportOffset, _ = Math.max(
      0,
      Math.min(a.maxScrollLeft, Math.round(F))
    );
    I.scrollLeft = _;
  }, [b, Q, qe]), l.useEffect(() => {
    const r = Ue.current;
    if (!r) return;
    const I = (a) => {
      if (!(a.ctrlKey || a.metaKey)) return;
      a.preventDefault();
      const m = a.deltaY < 0, F = m ? 1.2 : 1 / 1.2;
      Ge((_) => {
        let k = pe(_ * F);
        return m && k <= _ && _ < Ft ? k = pe(_ + Lt) : !m && k >= _ && _ > $t && (k = pe(_ - Lt)), k;
      }, a.clientX);
    };
    return r.addEventListener("wheel", I, { passive: !1 }), () => {
      r.removeEventListener("wheel", I);
    };
  }, [pe, Ge]);
  const ht = l.useCallback(
    (r) => {
      const I = r && r > 0 ? r : Fe.current?.getBoundingClientRect().width || 960, a = Math.max(1, Q / Math.max(1, V));
      return Math.max(10, I / a);
    },
    [Q, V]
  ), bt = l.useCallback(
    (r) => {
      const I = [];
      for (const a of n)
        for (const m of a.clips) {
          if (r && m.id === r) continue;
          const F = m.timelineStart.value, _ = F + yt(m, V);
          I.push(F, _);
        }
      return I;
    },
    [n, V]
  ), Ye = l.useCallback(
    (r, I) => as({
      rawFrame: r,
      snappingEnabled: re,
      snapTolerancePx: Js,
      zoomPxPerSec: ht(I?.laneWidthPx),
      fps: V,
      playheadFrame: I?.excludePlayhead ? -1 : i.value,
      clipEdgeFrames: bt(I?.excludeClipId),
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
    (r) => r ? n.find((I) => I.clips.some((a) => a.id === r)) ?? null : null,
    [n]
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
    je(r) || j(o);
  }, [o, Ve, je, j]), kt = l.useCallback(() => {
    if (!o || !A) return;
    const r = Ve(o);
    je(r) || (A(o), q(
      t === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    o,
    A,
    Ve,
    je,
    q,
    t
  ]), xt = l.useCallback(() => {
    const r = Ve(o), I = r && r.kind === "video" ? r : n.find((a) => a.kind === "video") ?? n[0];
    I && (je(I) || U(I.id));
  }, [o, Ve, n, je, U]);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const r = (I) => {
      if (tn(I.target)) return;
      const a = I.key.toLowerCase();
      if ((I.metaKey || I.ctrlKey) && a === "b") {
        I.preventDefault(), at();
        return;
      }
      if (!(I.metaKey || I.ctrlKey || I.altKey)) {
        if (I.shiftKey && a === "z") {
          I.preventDefault(), ge(1);
          return;
        }
        if (a === "a" || a === "v") {
          I.preventDefault(), ae("select"), Pe(null);
          return;
        }
        if (a === "b") {
          I.preventDefault(), ae("blade");
          return;
        }
        if (a === "n") {
          I.preventDefault(), ve((m) => !m);
          return;
        }
        (I.key === "Delete" || I.key === "Backspace") && o && A && (I.preventDefault(), kt());
      }
    };
    return window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r);
  }, [
    at,
    kt,
    o,
    A
  ]);
  const Ct = l.useCallback(
    (r, I) => {
      const a = Math.max(1, I.width), m = Math.min(1, Math.max(0, (r - I.left) / a)), F = Math.min(Ne, Math.round(m * Q)), _ = Ye(F, {
        excludePlayhead: !0,
        laneWidthPx: a
      });
      ke(_.guideFrame), C(it(_.frame, V));
    },
    [Ne, Q, Ye, C, V]
  ), Rt = (r) => {
    if (r.button !== 0) return;
    const I = Fe.current;
    if (!I) return;
    r.preventDefault(), v.current?.dispose(), v.current = null;
    let a = null;
    const m = () => {
      f.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(f.current), f.current = null), a = null;
    }, F = () => {
      f.current = null, !(a === null || !Fe.current) && (Ct(a, Fe.current.getBoundingClientRect()), a = null);
    }, _ = Ca({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: ne,
      onEndTransaction: () => {
        v.current = null, X?.();
      },
      onMove: (k) => {
        a = k.clientX, typeof requestAnimationFrame == "function" ? f.current === null && (f.current = requestAnimationFrame(F)) : F();
      },
      onCommit: () => {
        const k = a;
        m(), k !== null && Fe.current && Ct(k, Fe.current.getBoundingClientRect()), ke(null);
      },
      onAbort: () => {
        m(), ke(null);
      },
      onCommitError: (k) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", k);
      }
    });
    v.current = _;
    try {
      const k = I.getBoundingClientRect();
      Ct(r.clientX, k);
    } catch (k) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", k), _.dispose();
    }
  }, ct = (r, I, a, m) => {
    if (r.button !== 0 || J === "blade" && I === "move" || (r.stopPropagation(), je(a))) return;
    v.current?.dispose(), v.current = null;
    const _ = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), k = Math.max(1, _?.width ?? 960), le = m.timelineStart.value, _e = Math.max(1, yt(m, V)), Ze = le + _e, rt = Math.max(0, m.sourceRange.startTime.value), zt = nn(m, V);
    let ut = 0, de;
    if (a.kind === "video" || a.kind === "subtitle")
      for (const he of a.clips) {
        if (he.id === m.id) continue;
        const ee = he.timelineStart.value, St = ee + yt(he, V);
        St <= le && St > ut && (ut = St), ee >= Ze && (de === void 0 || ee < de) && (de = ee);
      }
    S(m.id);
    const De = {
      kind: I,
      clipId: m.id,
      sourceTrackId: a.id,
      sourceTrackKind: a.kind,
      startClientX: r.clientX,
      origStartFrame: le,
      origDurationFrames: _e,
      origSourceInFrame: rt,
      mediaDurationFrames: zt,
      minNeighborStartFrame: ut,
      maxNeighborEndFrame: de,
      laneWidthPx: k,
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
              const Yt = n.find((qa) => qa.id === ca);
              Yt && (nt = Yt.id, lt = Yt.kind);
              break;
            }
          }
        }
        const At = {
          ...ee,
          currentStartFrame: vt.frame,
          targetTrackId: nt,
          targetTrackKind: lt,
          deltaFrames: vt.frame - ee.origStartFrame
        };
        te.current = At, Me(At);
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
          fps: V,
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
          fps: V,
          maxEndFrame: ee.maxNeighborEndFrame
        });
        ke(nt.snapped ? lt.clampedFrame : null);
        const At = {
          ...ee,
          currentDurationFrames: lt.nextEndFrame - lt.nextStartFrame,
          deltaFrames: lt.nextEndFrame - It
        };
        te.current = At, Me(At);
      }
    }, et = Ca({
      windowTarget: window,
      captureTarget: r.currentTarget,
      onBeginTransaction: ne,
      onEndTransaction: () => {
        v.current = null, X?.();
      },
      onMove: ye,
      onAbort: () => {
        te.current = null, Me(null), ke(null);
      },
      onCommit: () => {
        const he = te.current;
        if (te.current = null, Me(null), ke(null), !!he)
          if (he.kind === "move") {
            const ee = n.find(
              (St) => St.id === he.targetTrackId
            );
            ee && ee.kind !== he.sourceTrackKind ? q(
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
        console.error("[AllInOneTimeline] drag/trim commit failed:", he), q(
          t === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    v.current = et;
  }, wt = (r, I) => {
    const a = I.timelineStart.value, m = Math.max(1, yt(I, V)), F = a + m, k = r.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let le;
    if (k && k.width > 0) {
      const rt = Math.min(
        1,
        Math.max(0, (r.clientX - k.left) / k.width)
      );
      le = Math.round(rt * Q);
    } else
      le = Math.round(a + m / 2);
    const _e = Ye(le, {
      excludeClipId: I.id,
      laneWidthPx: k?.width
    }), Ze = ma(V);
    return m >= Ze * 2 ? Math.min(F - Ze, Math.max(a + Ze, _e.frame)) : Math.min(F - 1, Math.max(a + 1, _e.frame));
  }, Et = (r, I, a) => {
    if (J === "blade") {
      if (r.stopPropagation(), je(I)) return;
      const m = a.timelineStart.value, F = Math.max(1, yt(a, V)), _ = m + F, k = ma(V), le = ce && ce.clipId === a.id ? ce.frame : wt(r, a);
      if (F < k * 2 || le - m < k || _ - le < k) {
        q(
          t === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${k} 帧` : `Cannot split: both resulting segments must be at least ${k} frames`
        ), Pe(null);
        return;
      }
      D ? D(a.id, le) : (C(it(le, V)), j(a.id)), Pe(null);
      return;
    }
    S(a.id);
  }, u = (r, I, a) => {
    if (!L) return;
    const m = r.kind === "audio" ? "audio" : "video", F = I ? n.find((k) => k.id === I) : (() => {
      const k = n.filter((_e) => _e.kind === m);
      return k.find((_e) => !_e.locked) ?? k[0];
    })();
    if (!F) return;
    if (F.kind !== m) {
      q(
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
    const _ = We.get(F.id);
    q(
      t === "zh-CN" ? `已将素材插入到 ${_?.shortLabel ?? F.name}` : `Inserted media onto ${_?.shortLabel ?? F.name}`
    );
  }, x = (r, I) => {
    r.preventDefault();
    const a = r.dataTransfer?.getData("application/x-ovs-media");
    if (a)
      try {
        const m = JSON.parse(a), F = r.currentTarget.getBoundingClientRect(), _ = F.width > 0 ? Math.min(1, Math.max(0, (r.clientX - F.left) / F.width)) : 0, k = Math.round(_ * Q);
        u(m, I.id, k);
      } catch {
      }
  }, P = l.useCallback(() => {
    const r = se.current;
    if (!r || !w) {
      se.current = null, fe(null);
      return;
    }
    const I = r.text.trim();
    if (!I) {
      se.current = null, fe(null);
      return;
    }
    const a = Math.max(0, Math.round(r.startFrame)), m = Math.max(a + 1, Math.round(r.endFrame));
    se.current = null, fe(null), w(r.trackId, r.clipId, {
      id: r.cueId,
      range: ua(
        it(a, V),
        it(m - a, V)
      ),
      text: I
    });
  }, [w, V]), ue = l.useCallback(() => {
    se.current = null, fe(null);
  }, []), st = (r) => {
    if (je(r) || !w) return;
    const I = r.clips[0];
    if (!I) return;
    const a = Math.max(0, i.value), m = Math.max(12, Math.round(V * 2)), F = `cue_custom_${Date.now().toString(36).slice(-5)}`, _ = {
      id: F,
      range: ua(
        it(a, V),
        it(m, V)
      ),
      text: t === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    w(r.id, I.id, _), me.current.open();
    const k = {
      trackId: r.id,
      clipId: I.id,
      cueId: F,
      text: _.text,
      startFrame: a,
      endFrame: a + m
    };
    se.current = k, fe(k);
  }, Pt = d.filter(
    (r) => Ua(r, oe)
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
  })), ft = (r) => Pt.find((I) => I.targetAnchor === r) ?? null, Xt = (r) => {
    const I = Rs(r.id, 36), a = I.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${a} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: I.map((m, F) => {
          const _ = Math.max(2, m * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: F * 4 + 0.5,
              y: (14 - _) / 2,
              width: 2.5,
              height: _,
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
                disabled: Xe || !o || !A,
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
                disabled: !N || !T,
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
                disabled: !h || !ie,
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
                max: Ne,
                step: 1,
                value: i.value,
                onChange: (r) => C(it(Number(r.target.value), V))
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
                  disabled: b <= $t,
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
                  value: b,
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
                  disabled: b >= Ft,
                  onClick: () => Ge((r) => ya(r, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(b * 100),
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
            const I = Dt(r.label), a = (r.durationFrames / Math.max(1, V)).toFixed(1);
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: I }),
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
            style: { width: b > 1 ? `${Math.round(b * 100)}%` : "100%" },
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
              n.map((r) => {
                const I = We.get(r.id), a = I?.anchor ?? `track:${r.id}`, m = I?.shortLabel ?? r.name, F = ft(a), _ = be !== null && be.kind === "move" && be.targetTrackId === r.id && be.sourceTrackId !== r.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${r.locked ? "aio-track-locked" : ""} ${_ ? "aio-track-drop-target" : ""}`,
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
                              onClick: () => y(r.id),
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
                          onDragOver: (k) => k.preventDefault(),
                          onDrop: (k) => x(k, r),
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
                            Ae.filter((k) => k.isDownbeat).map((k) => {
                              const le = Math.min(
                                100,
                                k.frame / Math.max(1, Q) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${le}%` },
                                  "aria-hidden": "true"
                                },
                                `${r.id}-${k.id}`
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
                              (k) => k.subtitleCues.map((le) => {
                                const _e = le.range.startTime.value, Ze = Math.max(1, le.range.duration.value), rt = _e / Math.max(1, Q) * 100, zt = Math.max(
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
                                      width: `${zt}%`,
                                      opacity: r.muted ? 0.45 : 1
                                    },
                                    onClick: () => S(k.id),
                                    onDoubleClick: (de) => {
                                      if (de.stopPropagation(), je(r)) return;
                                      me.current.open();
                                      const De = {
                                        trackId: r.id,
                                        clipId: k.id,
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
                                                fe((ye) => {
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
                                                fe((ye) => {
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
                                                fe((ye) => {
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
                            ) : r.clips.map((k) => {
                              const le = be?.clipId === k.id, _e = le ? be.currentStartFrame : k.timelineStart.value, Ze = le ? be.currentDurationFrames : Math.max(1, yt(k, V)), rt = _e / Math.max(1, Q) * 100, zt = Math.max(
                                4,
                                Ze / Math.max(1, Q) * 100
                              ), ut = k.id === o, de = `clip:${k.id}`, De = ft(de);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": ut,
                                  "data-testid": `timeline-clip-${k.id}`,
                                  "data-clip-start-frame": _e,
                                  "data-clip-duration-frames": Ze,
                                  "data-ovs-target": de,
                                  className: `timeline-clip ${sn(r.kind)} ${ut ? "clip-selected" : ""} ${le ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${rt}%`,
                                    width: `${zt}%`,
                                    opacity: r.muted ? 0.45 : 1,
                                    ...De ? {
                                      borderColor: De.colorHex,
                                      boxShadow: `0 0 0 1.5px ${De.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (ye) => ct(ye, "move", r, k),
                                  onMouseMove: (ye) => {
                                    if (J !== "blade" || r.locked) return;
                                    const et = wt(ye, k);
                                    Pe({
                                      trackId: r.id,
                                      clipId: k.id,
                                      frame: et
                                    });
                                  },
                                  onClick: (ye) => Et(ye, r, k),
                                  onKeyDown: (ye) => {
                                    (ye.key === "Enter" || ye.key === " ") && (ye.preventDefault(), S(k.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${k.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ye) => ct(ye, "trim-in", r, k)
                                      }
                                    ),
                                    k.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${k.id}`,
                                        title: `入场转场 · ${k.transitionIn.presetId} (${k.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          k.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: k.name }),
                                      De && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${k.id}`,
                                          style: { background: De.colorHex },
                                          children: De.displayNameZh
                                        }
                                      )
                                    ] }),
                                    r.kind === "audio" && Xt(k),
                                    k.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${k.id}`,
                                        title: `出场转场 · ${k.transitionOut.presetId} (${k.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          k.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    le && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: on(be.deltaFrames, V)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${k.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ye) => ct(ye, "trim-out", r, k)
                                      }
                                    )
                                  ]
                                },
                                k.id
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
function ln(t, s) {
  return s ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Za({
  locale: t,
  card: s,
  activePlan: n,
  conflictSession: i,
  autoApprovePolicy: o,
  conflictAuditLog: d,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: N,
  onSelectOption: h,
  onFreeformReply: g,
  onToggleSplitComparePatch: p,
  onToggleAutoApprovePolicy: S,
  onRollbackConflictAudit: C
}) {
  const [j, D] = l.useState(""), [O, $] = l.useState({}), A = rn[s.triggerKind], U = o ?? ss, B = [...s.options].sort((w, T) => w.recommended && !T.recommended ? -1 : !w.recommended && T.recommended ? 1 : 0), Z = n ? Math.round(
    n.steps.reduce((w, T) => {
      const ie = O[T.stepId], ne = ie?.enabledByUser ?? T.enabledByUser, X = !!ie?.downgradeToLocal;
      return !ne || X || T.routeTier !== "external_paid_hero" ? w : w + T.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, M = (w) => {
    w.preventDefault();
    const T = j.trim();
    T && (g(s, T), D(""));
  }, y = i?.candidates[0] ?? null, R = Dt(s.pausedNodeId), K = new Set(c), L = (d ?? []).filter(
    (w) => !K.has(w.auditId)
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
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${R}` : `Paused: ${R}` })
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
                    (Z ?? n.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  n.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: n.steps.map((w) => {
                const T = O[w.stepId], ie = T?.enabledByUser ?? w.enabledByUser, ne = !!T?.downgradeToLocal, X = ln(w, ne);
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
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${X.cls}`, children: X.label }),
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
                /* @__PURE__ */ e.jsx("ul", { children: i.failingQcItemsZh.map((w) => /* @__PURE__ */ e.jsx("li", { children: w }, w)) })
              ] }),
              y && i.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    y.score.weightedTotal,
                    " 分"
                  ] }),
                  p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${N === y.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => p(
                        y.candidateId,
                        y.patchPayload
                      ),
                      children: N === y.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: y.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: y.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: y.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: y.score.narrativeIntegrityScore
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
                        checked: U.mode === "authorized_bot_auto",
                        onChange: (w) => S(w.target.checked)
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
              L.length > 0 && C && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: L.slice(-2).map((w, T) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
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
                    onClick: () => C(w.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, w.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: s.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: B.map((w) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${w.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${w.optionId}`,
            "data-action-type": w.actionType,
            onClick: () => h(s, w, O),
            children: w.labelZh
          },
          w.optionId
        )) }),
        s.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: M, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${s.decisionId}`,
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
  const s = t.toLowerCase();
  return /\.(png|jpg|jpeg|webp|gif)$/.test(s) ? "image" : /\.(mp4|mov|webm|mkv)$/.test(s) ? "video" : /\.(mp3|wav|m4a|aac)$/.test(s) ? "audio" : /\.(ovs\.json|ovs|otio)$/.test(s) ? "project" : "file";
}
function mn(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function Wn({
  locale: t,
  demoBusy: s,
  demoStatusMessage: n,
  pendingPatches: i,
  takeProposals: o,
  activeComparePatchId: d,
  activeCompareCandidateId: c = null,
  guardrailMessage: N,
  permissionMode: h = "ask_before_generating",
  budgetGuard: g = Da,
  costLedger: p = [],
  activeExecutionPlan: S = null,
  pendingNeedsMeCards: C = [],
  conflictSessions: j = [],
  autoApprovePolicy: D,
  conflictAuditLog: O = [],
  rolledBackAuditIds: $ = [],
  initialCostLedgerOpen: A = !1,
  roomTitle: U = null,
  roomMode: B = "local_builtin_studio",
  orcaConnected: Z = !1,
  discoveredBots: M,
  defaultResponderBotId: y = "director-bot",
  roomMessages: R = [],
  harnessManifest: K,
  continueInOrcaNote: L = null,
  queuedFollowUps: w = [],
  initialTeamMenuOpen: T = !1,
  initialMoreMenuOpen: ie = !1,
  initialMembersPopoverOpen: ne = !1,
  onSetDefaultResponderBotId: X,
  onOpenManageBotsDrawer: W,
  onOpenImportOrcaGroupWizard: z,
  onOpenCreateTeamTemplateWizard: H,
  onContinueInOrca: Y,
  onSendRoomMessage: J,
  onInterruptTurn: ae,
  onQueueFollowUp: re,
  onRunFourBotDemo: ve,
  onSendInstruction: b,
  onAcceptPatch: ge,
  onRetryPatch: Se,
  onRejectPatch: Re,
  onToggleComparePatch: Ie,
  onPromoteTakeProposal: Oe,
  onChangePermissionMode: pe,
  onUpdateBudgetCap: Te,
  onSelectNeedsMeOption: E,
  onFreeformNeedsMeReply: ce,
  onToggleSplitCompareCandidate: Pe,
  onToggleAutoApprovePolicy: $e,
  onRollbackConflictAudit: ke,
  shotRoutingPreview: be = null,
  onOpenModelSettings: Me
}) {
  const [xe, fe] = l.useState(""), [He, Ce] = l.useState(T), [we, Ee] = l.useState(ie), [Fe, Ue] = l.useState(
    ne
  ), [ze, Le] = l.useState(A), [Be, f] = l.useState([]), [te, se] = l.useState(!1), [me, v] = l.useState(""), [G, oe] = l.useState(!1), [q, V] = l.useState(!1), [Ne, Q] = l.useState(!1), [Qe, Xe] = l.useState({}), We = l.useRef(null), Ae = l.useRef(null), Ke = l.useRef(null), tt = l.useRef(null), jt = Fa(p), pt = M && M.length > 0 ? M : ns(y), qe = B === "orca_linked_group" ? pt.filter(
    (a) => a.origin === "orca_real_bot" && (a.linkState === "linked_ready" || a.linkState === "needs_mcp_setup")
  ) : pt.filter((a) => a.origin === "builtin_local_perspective"), dt = qe.filter(
    (a) => a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused
  ).length, Ge = dt > 0 ? "orca_linked_group" : "local_builtin_studio", ht = qe.find((a) => a.botId === y) ?? qe[0] ?? null, bt = K ?? is({
    roomMode: Ge,
    orcaConnected: Z,
    linkedBotCount: dt
  }), Ye = [...R].reverse().find(
    (a) => a.turnTrace && (a.turnTrace.state === "working" || a.turnTrace.state === "thinking" || a.turnTrace.state === "queued")
  ), Ve = () => {
    Ce(!1), Ee(!1), Ue(!1);
  }, je = () => {
    se(!1), Q(!1), oe(!1), V(!1), Le(!1);
  }, at = He || we || Fe || te || Ne || G || q || ze;
  l.useEffect(() => {
    if (!at) return;
    const a = (F) => {
      F.key === "Escape" && (Ve(), je());
    }, m = (F) => {
      const _ = F.target;
      if (_ instanceof Node) {
        if (!We.current?.contains(_)) {
          Ve(), je();
          return;
        }
        Ae.current?.contains(_) || Ve(), Ke.current?.contains(_) || je();
      }
    };
    return document.addEventListener("keydown", a), document.addEventListener("mousedown", m), () => {
      document.removeEventListener("keydown", a), document.removeEventListener("mousedown", m);
    };
  }, [at]);
  const kt = (a) => {
    a && (a.style.height = "auto", a.style.height = `${Math.min(120, Math.max(40, a.scrollHeight))}px`);
  }, xt = (a) => {
    fe(a), a.startsWith("/") ? (oe(!0), Q(!1), V(!1), Le(!1)) : oe(!1), /(?:^|\s)@[^\s"]*$/.test(a) ? (Q(!0), V(!1), Le(!1)) : Q(!1);
  }, Ct = (a) => {
    const m = a.trim().replace(/^["']|["']$/g, "");
    if (!m) return;
    const F = m.split(/[/\\]/).pop() ?? m, _ = {
      attachmentId: `att_${Date.now()}_${Be.length + 1}`,
      kind: Sa(F),
      filePath: m,
      displayName: F
    };
    f(
      (k) => k.some((le) => le.filePath === m) ? k : [...k, _]
    ), v(""), se(!1);
  }, Rt = (a) => {
    a.preventDefault();
    const m = Array.from(a.dataTransfer?.files ?? []);
    if (m.length === 0) return;
    const F = m.map((_, k) => ({
      attachmentId: `att_drop_${Date.now()}_${k}`,
      kind: Sa(_.name),
      filePath: _.path || `/dropped/${_.name}`,
      displayName: _.name,
      ..._.type ? { mimeType: _.type } : {},
      ...Number.isFinite(_.size) ? { sizeBytes: _.size } : {}
    }));
    f((_) => [..._, ...F]);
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
      }) : b(m), fe(""), f([]), je(), tt.current && (tt.current.style.height = "auto");
    }
  }, wt = (a) => {
    a.preventDefault(), ct(!1);
  }, Et = (a) => {
    a.key === "Enter" && !a.shiftKey && !a.nativeEvent.isComposing && (a.preventDefault(), ct(!!Ye));
  }, u = (a) => {
    const m = a.displayName.replace(/\s+/g, ""), F = xe.replace(
      /(?:^|\s)@[^\s"]*$/,
      (_) => _.startsWith(" ") ? ` @${m} ` : `@${m} `
    );
    fe(
      F === xe ? `${xe}@${m} ` : F
    ), Q(!1);
  }, x = (a) => {
    Xe((m) => ({
      ...m,
      [a]: !m[a]
    }));
  }, P = () => {
    pe?.(h === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, ue = ht ? ht.displayName : "分镜导演", st = bt.mcpServers[0], Pt = U?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ot = Ge === "orca_linked_group" ? `${dt} 位真实 Bot 已连接 · 默认负责人：${ue}` : `本地协作模式 · 默认负责人：${ue}（连接 Orca 后可切换真实团队）`, Wt = new Set($), ft = [...O].reverse().find((a) => !Wt.has(a.auditId)), Xt = i.length > 0 || o.length > 0, r = R.length > 0 || C.length > 0 || !!(be && be.length > 0) || !!(ft && ke), I = `$${jt.toFixed(2)}/$${mn(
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
                C.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      C.length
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
                      const m = a.botId === ht?.botId, F = a.origin === "orca_real_bot" && a.linkState === "linked_ready" && !a.paused, _ = F ? "dot-ok" : a.paused ? "dot-warn" : "dot-muted";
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
                                  className: `aio-status-dot ${_}`,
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
                          Ce(!1), z?.();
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
                          Ce(!1), H?.();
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
                          Ce(!1), W?.();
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
                        disabled: s,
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
                        disabled: s,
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
                        disabled: s,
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
                          I,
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
              N && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: N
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
                      J ? J({ content: a }) : b(a);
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
                            children: cn[m.state]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: a.content }),
                      a.attachments && a.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: a.attachments.map((_) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        _.displayName
                      ] }, _.attachmentId)) }),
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
                            onClick: () => x(a.messageId),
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
                            children: m.toolCalls.map((_) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-head", children: [
                                /* @__PURE__ */ e.jsx("code", { children: _.toolName }),
                                /* @__PURE__ */ e.jsxs("span", { children: [
                                  Math.round(_.durationMs),
                                  "ms"
                                ] })
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-args", children: [
                                "参数：",
                                _.argsPreview
                              ] }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-call-out", children: [
                                "结果：",
                                _.outputSummary
                              ] })
                            ] }, _.callId))
                          }
                        )
                      ] }),
                      m?.artifactLinks && m.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${a.messageId}`,
                          children: m.artifactLinks.map((_) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            _.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            _.labelZh
                          ] }, _.artifactId))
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
                                children: F ? "本地动效 / AE · $0.00" : `${a.selectedModelIds.map((_) => Dt(_)).join(" + ")} · $${a.estimatedCostUsd.toFixed(2)}`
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
              C.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: C.map((a) => {
                const m = a.conflictId ? j.find(
                  (_) => _.conflictId === a.conflictId
                ) ?? null : null, F = (a.planId && S?.planId === a.planId, S);
                return /* @__PURE__ */ e.jsx(
                  Za,
                  {
                    locale: t,
                    card: a,
                    activePlan: F,
                    conflictSession: m,
                    autoApprovePolicy: D,
                    conflictAuditLog: O,
                    rolledBackAuditIds: $,
                    activeCompareCandidateId: c,
                    onSelectOption: (_, k, le) => E?.(_, k, le),
                    onFreeformReply: (_, k) => ce?.(_, k),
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
                    const m = un(a.authorBotId), F = d === a.patchId;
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
                                className: `btn btn-secondary btn-compact ${F ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${a.patchId}`,
                                onClick: () => Ie(a.patchId),
                                children: F ? "退出对比" : "分屏对比"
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
                        I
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
                        onChange: (a) => v(a.target.value)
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
                        fe(a.triggerPromptZh), V(!1);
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
                              onClick: () => f(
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
                            className: `ovs-composer-pill-btn ${h === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": h,
                            "aria-pressed": h === "generate_without_asking",
                            title: h === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: P,
                            children: h === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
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
                            children: I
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
  const s = Math.max(la, Math.min(da, t));
  return Math.round(s * 100) / 100;
}
function _a(t, s) {
  if (s === "in")
    return na.find((i) => i > t + 1e-4) ?? da;
  for (let n = na.length - 1; n >= 0; n -= 1) {
    const i = na[n];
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
function ia(t, s) {
  const n = Kt(t.rate), i = Kt(s);
  return n.num === i.num && n.den === i.den ? t.value : $a(t, s, "nearest").value;
}
function hn(t, s, n) {
  const i = Number.isFinite(n) && n > 0 ? n : 24, o = Math.max(0, ia(s, i)), d = t.filter((g) => g.kind === "subtitle");
  if (d.length === 0) return [];
  const c = d.some((g) => g.solo), N = d.filter(
    (g) => !g.muted && (!c || g.solo)
  ), h = [];
  for (const g of N)
    for (const p of g.clips)
      if (p.enabled)
        for (const S of p.subtitleCues) {
          if (!S.text || S.text.trim().length === 0) continue;
          const C = Math.max(0, ia(S.range.startTime, i)), j = Math.max(1, ia(S.range.duration, i)), D = C + j;
          C <= o && o < D && h.push(S);
        }
  return h;
}
function bn(t, s, n) {
  const i = Math.max(0, ot(n));
  let o = null;
  for (const j of t.tracks)
    if (!(j.kind !== "video" || j.muted)) {
      for (const D of j.clips) {
        if (!D.enabled) continue;
        const O = ot(D.timelineStart), $ = O + Math.max(0.04, ot(D.sourceRange.duration));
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
  if (o || (o = s), !o || !o.transitionIn && !o.transitionOut)
    return null;
  const d = ot(o.timelineStart), c = Math.max(0.04, ot(o.sourceRange.duration)), N = d + c;
  if (i < d - 1e-4 || i > N + 1e-4)
    return null;
  const h = t.tracks.find(
    (j) => j.clips.some((D) => D.id === o.id)
  ), g = h ? [...h.clips].sort(
    (j, D) => ot(j.timelineStart) - ot(D.timelineStart)
  ) : [], p = g.findIndex((j) => j.id === o.id), S = p > 0 ? g[p - 1] ?? null : null, C = p >= 0 && p < g.length - 1 ? g[p + 1] ?? null : null;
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
          fromSeed: S?.id,
          toSeed: o.id,
          fadeFromBlack: S === null
        }
      };
    }
  }
  if (o.transitionOut) {
    const j = o.transitionOut, D = Math.max(0.04, Math.min(j.durationSec, c * 0.5)), O = N - D;
    if (i >= O - 1e-4 && i <= N + 1e-4) {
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
          toSeed: C?.id,
          fadeToBlack: C === null
        }
      };
    }
  }
  return null;
}
function Ta(t) {
  const s = t?.metadata?.commercialMotion;
  if (!s || typeof s != "object" || Array.isArray(s))
    return null;
  const n = s, i = ks.safeParse(n.templateId);
  if (!i.success) return null;
  const o = Ra(i.data), d = Cs.safeParse({
    ...o.defaultParams,
    ...typeof n.params == "object" && n.params !== null ? n.params : {}
  });
  return {
    templateId: i.data,
    nameZh: o.nameZh,
    nameEn: o.nameEn,
    params: d.success ? d.data : o.defaultParams
  };
}
function xn(t, s, n, i) {
  const o = Math.max(0, ot(n));
  let d = null, c = null;
  for (const g of t.tracks)
    if (!(g.kind !== "video" || g.muted)) {
      for (const p of g.clips) {
        if (!p.enabled) continue;
        const S = ot(p.timelineStart), C = Math.max(0.04, ot(p.sourceRange.duration)), j = S + C;
        if (o >= S - 1e-4 && o <= j + 1e-4) {
          const D = Ta(p);
          if (D) {
            d = p, c = D;
            break;
          }
        }
      }
      if (d && c)
        break;
    }
  if (d && c) {
    const g = ot(d.timelineStart), p = Math.max(0, o - g), S = Math.min(c.params.durationSec, p);
    return {
      ...c,
      clipId: d.id,
      mode: i ? "playback" : "scrub",
      localTimeSec: S
    };
  }
  if (i)
    return null;
  const N = Ta(s);
  if (!s || !N)
    return null;
  const h = Math.min(
    N.params.durationSec,
    Math.max(0.35, N.params.durationSec * 0.35)
  );
  return {
    ...N,
    clipId: s.id,
    mode: "audition",
    localTimeSec: h
  };
}
function Vn({
  locale: t,
  project: s,
  activeClip: n,
  activeGraph: i,
  luts: o,
  playhead: d,
  isPlaying: c,
  canUndo: N,
  canRedo: h,
  cursorsHidden: g,
  splitCompareOpen: p,
  splitPositionPct: S,
  comparePatch: C,
  isExpanded: j = !1,
  onToggleExpand: D,
  onTogglePlay: O,
  onUndo: $,
  onRedo: A,
  onToggleCursorsHidden: U,
  onToggleSplitCompare: B,
  onChangeSplitPosition: Z
}) {
  const [M, y] = l.useState("16:9"), [R, K] = l.useState(!1), [L, w] = l.useState("fit"), [T, ie] = l.useState(1), [ne, X] = l.useState({
    x: 0,
    y: 0
  }), [W, z] = l.useState(!1), [H, Y] = l.useState({ width: 0, height: 0 }), J = l.useRef(null), ae = l.useRef(null), re = l.useRef(null), ve = l.useRef(null), b = l.useRef(null), ge = l.useRef(null), Se = l.useRef(null), Re = l.useRef(null), Ie = l.useRef(null), Oe = l.useRef(null), [pe, Te] = l.useState(!1);
  l.useEffect(() => {
    const v = J.current;
    if (!v) return;
    (() => {
      const q = v.getBoundingClientRect();
      if (q.width > 0 && q.height > 0) {
        const V = Math.floor(q.width), Ne = Math.floor(q.height);
        Y(
          (Q) => Q.width === V && Q.height === Ne ? Q : { width: V, height: Ne }
        );
      }
    })();
    let oe = null;
    return typeof ResizeObserver < "u" && (oe = new ResizeObserver((q) => {
      const V = q[0];
      if (!V) return;
      const Ne = Math.floor(V.contentRect.width), Q = Math.floor(V.contentRect.height);
      Ne > 0 && Q > 0 && Y(
        (Qe) => Qe.width === Ne && Qe.height === Q ? Qe : { width: Ne, height: Q }
      );
    }), oe.observe(v)), () => {
      oe?.disconnect();
    };
  }, []);
  const E = l.useMemo(() => {
    if (H.width <= 0 || H.height <= 0) return null;
    const v = pn(M), G = Math.max(1, H.width - 4), oe = Math.max(1, H.height - 4), q = Math.max(1, Math.floor(Math.min(G, oe * v))), V = Math.max(1, Math.floor(q / v));
    return { width: q, height: V };
  }, [H.width, H.height, M]), ce = L === "fit" ? 1 : T, Pe = L === "custom" && T > 1, $e = l.useMemo(() => {
    if (!Pe) return { maxX: 0, maxY: 0 };
    const v = E?.width ?? gt, G = E?.height ?? Nt, oe = H.width > 0 ? H.width : v, q = H.height > 0 ? H.height : G;
    return {
      maxX: Math.max(0, Math.round((v * T - oe) / 2)),
      maxY: Math.max(0, Math.round((G * T - q) / 2))
    };
  }, [Pe, E, H.width, H.height, T]), ke = l.useCallback(
    (v, G) => ({
      x: Math.max(-$e.maxX, Math.min($e.maxX, Math.round(v))),
      y: Math.max(-$e.maxY, Math.min($e.maxY, Math.round(G)))
    }),
    [$e.maxX, $e.maxY]
  ), be = l.useMemo(
    () => Pe ? ke(ne.x, ne.y) : { x: 0, y: 0 },
    [Pe, ke, ne.x, ne.y]
  ), Me = l.useCallback(() => {
    w("fit"), ie(1), X({ x: 0, y: 0 });
  }, []), xe = l.useCallback((v) => {
    const G = Ma(v);
    w("custom"), ie(G), G <= 1 && X({ x: 0, y: 0 });
  }, []);
  l.useEffect(() => {
    const v = J.current;
    if (!v) return;
    const G = (oe) => {
      if (!(oe.ctrlKey || oe.metaKey)) return;
      oe.preventDefault();
      const q = oe.deltaY < 0 ? 1.2 : 1 / 1.2;
      w("custom"), ie((V) => {
        const Ne = Ma(V * q);
        return Ne <= 1 && X({ x: 0, y: 0 }), Ne;
      });
    };
    return v.addEventListener("wheel", G, { passive: !1 }), () => {
      v.removeEventListener("wheel", G);
    };
  }, []), l.useEffect(() => () => {
    Re.current?.(), Re.current = null;
  }, []);
  const fe = l.useMemo(() => Gt(o), [o]), He = l.useMemo(
    () => hn(
      s.tracks,
      d,
      s.settings.fps
    ),
    [s.tracks, d, s.settings.fps]
  ), Ce = l.useMemo(
    () => bn(s, n, d),
    [s, n, d]
  ), we = l.useMemo(
    () => xn(
      s,
      n,
      d,
      c
    ),
    [s, n, d, c]
  ), Ee = l.useMemo(() => {
    if (!p || !i)
      return null;
    const v = C ?? {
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
      const G = os(s, {
        ...v,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: G.nodeGraphs.find((q) => q.id === i.id) ?? G.nodeGraphs[0] ?? i,
        luts: Gt(G.luts),
        label: v.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: i,
        luts: fe,
        label: v.summaryZh ?? "Bot 新方案"
      };
    }
  }, [p, i, C, s, fe]);
  l.useEffect(() => {
    let v = !1;
    const G = va(), oe = va();
    return ge.current = G, Se.current = oe, Promise.all([
      G.initialize(re.current),
      oe.initialize(b.current)
    ]).then(() => {
      v || Te(!0);
    }), () => {
      v = !0, G.dispose(), oe.dispose(), ge.current = null, Se.current = null;
    };
  }, []), l.useEffect(() => {
    !pe || !i || !fa(i)?.ok || (ga({
      graph: i,
      luts: fe,
      activeClip: n,
      playhead: d,
      width: gt,
      height: Nt,
      renderer: ge.current ?? void 0,
      transitionBlend: Ce?.blendOptions ?? null
    }), p && Ee && b.current && (Se.current?.attachFallbackCanvas(b.current), fa(Ee.graph)?.ok && ga({
      graph: Ee.graph,
      luts: Ee.luts,
      activeClip: n,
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
    n,
    d,
    p,
    Ee,
    Ce
  ]), l.useEffect(() => {
    const v = ve.current;
    if (!v) return;
    const G = v.getContext("2d");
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
  const Fe = (v) => {
    const G = ae.current;
    if (!G) return;
    const oe = G.getBoundingClientRect();
    if (oe.width <= 0) return;
    const q = Math.round(
      Math.max(0, Math.min(100, (v - oe.left) / oe.width * 100))
    );
    Z(q);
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
    const G = v.currentTarget, oe = v.pointerId;
    if (Ie.current = oe, typeof G.setPointerCapture == "function")
      try {
        G.setPointerCapture(oe);
      } catch {
      }
    const q = v.clientX, V = v.clientY, Ne = be.x, Q = be.y, Qe = (Ae) => {
      const Ke = Ae;
      if (Ie.current !== null && typeof Ke.pointerId == "number" && Ke.pointerId !== Ie.current || !Number.isFinite(Ke.clientX) || !Number.isFinite(Ke.clientY))
        return;
      const tt = Ke.clientX - q, jt = Ke.clientY - V;
      X(ke(Ne + tt, Q + jt));
    }, Xe = () => {
      if (Ie.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Qe), window.removeEventListener("pointerup", We), window.removeEventListener("pointercancel", We), window.removeEventListener("blur", We)), typeof G.releasePointerCapture == "function")
        try {
          G.releasePointerCapture(oe);
        } catch {
        }
    }, We = (Ae) => {
      Ae.type !== "blur" && Ie.current !== null && typeof Ae.pointerId == "number" && Ae.pointerId !== Ie.current || (Re.current = null, Xe(), z(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Qe), window.addEventListener("pointerup", We), window.addEventListener("pointercancel", We), window.addEventListener("blur", We)), Re.current = Xe, z(!0);
  }, f = Math.max(0, Math.min(100, S)), te = L === "custom" && Ia.some((v) => Math.abs(v - T) < 1e-4), se = L === "fit" ? "fit" : String(T), me = {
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
                    const G = v.target.value;
                    G === "fit" ? Me() : xe(Number(G));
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
                  className: `aio-viewport-frame aio-aspect-${M.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": L,
                  "data-preview-zoom-scale": ce.toFixed(2),
                  "data-preview-pan-x": String(be.x),
                  "data-preview-pan-y": String(be.y),
                  style: me,
                  onPointerDown: Be,
                  onDoubleClick: (v) => {
                    v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]') || Me();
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
                              style: { clipPath: `inset(0 0 0 ${f}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: b,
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
                              "aria-valuenow": f,
                              tabIndex: 0,
                              style: { left: `${f}%` },
                              onMouseDown: (v) => v.stopPropagation(),
                              onDoubleClick: (v) => v.stopPropagation(),
                              onPointerDown: Ue,
                              onPointerMove: ze,
                              onPointerUp: Le,
                              onPointerCancel: Le,
                              onKeyDown: (v) => {
                                v.key === "ArrowLeft" ? (v.preventDefault(), Z(Math.max(0, f - 5))) : v.key === "ArrowRight" && (v.preventDefault(), Z(Math.min(100, f + 5)));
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
                value: f,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (v) => Z(Number(v.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              f,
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
                disabled: !h,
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
              className: `aio-ratio-btn ${M === v ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${v}`,
              onClick: () => y(v),
              children: v
            },
            v
          )) })
        ] })
      ]
    }
  );
}
function Un({
  locale: t,
  open: s,
  project: n,
  activeClip: i,
  activeGraph: o,
  luts: d,
  onToggleOpen: c,
  onUpdateColorGrade: N,
  onUpdateLut3d: h,
  onUpdateAudioMix: g,
  onSnapCutsToBeats: p,
  onApplyMotionTemplate: S,
  onSetClipTransition: C,
  onApplyCommercialMotion: j,
  onClearCommercialMotion: D,
  onUpdateSubtitleCue: O
}) {
  const [$, A] = l.useState(
    ja[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [U, B] = l.useState("in"), [Z, M] = l.useState("circleopen"), [y, R] = l.useState(0.6), [K, L] = l.useState("kinetic_title"), [w, T] = l.useState(
    ea[0].defaultParams.title
  ), [ie, ne] = l.useState(
    ea[0].defaultParams.subtitle
  ), [X, W] = l.useState(320), [z, H] = l.useState("#38BDF8"), Y = (E) => {
    L(E);
    const ce = Ra(E);
    T(ce.defaultParams.title), ne(ce.defaultParams.subtitle), W(ce.defaultParams.kpiValue), H(ce.defaultParams.accentColor);
  }, J = o?.nodes.find((E) => E.kind === "color_grade"), ae = o?.nodes.find((E) => E.kind === "lut_3d"), re = J && J.kind === "color_grade" ? J.params : rs, ve = Gt(d), b = n.audioMixSpec, ge = b && b.targetLufs <= -15 ? -16 : -14, Se = b?.ducking.enabled ?? !0, Re = b?.ducking.attenuationDb ?? -8, Ie = n.tracks.find((E) => E.kind === "subtitle"), Oe = Ie?.clips[0] ?? null, pe = Oe?.subtitleCues[0] ?? null, Te = (E) => {
    !o || !J || J.kind !== "color_grade" || N(o.id, J.id, {
      ...re,
      ...E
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
                        onChange: (E) => h(
                          o.id,
                          ae.id,
                          E.target.value === "__none__" ? null : E.target.value,
                          ae.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          ve.map((E) => /* @__PURE__ */ e.jsx("option", { value: E.id, children: E.title }, E.id))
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
                        onChange: (E) => h(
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
                      className: `btn btn-secondary btn-compact ${ge === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => g(-14, Se, Re),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${ge === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => g(-16, Se, Re),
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
                      onChange: (E) => g(
                        ge,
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
                            onChange: (E) => M(
                              E.target.value
                            ),
                            children: ls.map((E) => /* @__PURE__ */ e.jsx("option", { value: E.presetId, children: t === "zh-CN" ? `${E.displayNameZh} (${E.presetId})` : E.displayNameEn }, E.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          t === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          y.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: y,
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
                              i && C?.(i.id, U, {
                                id: `tr_${i.id}_${U}`,
                                presetId: Z,
                                durationSec: y,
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
                              i && C?.(i.id, U, null);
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
                              value: X,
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
                                kpiValue: X,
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
                            i && S(i.id, $);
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
                          onChange: (E) => O(Ie.id, Oe.id, {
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
  locale: s,
  projectName: n,
  orcaHostProbe: i,
  orcaConnection: o,
  botPresence: d,
  boundProjectPath: c,
  probing: N,
  onClose: h,
  onRecheckHost: g,
  onOpenOrcaApp: p,
  onBindAndWatchProject: S,
  onCopyText: C
}) {
  const [j, D] = l.useState(null), [O, $] = l.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const A = i?.status ?? "not_installed", U = i?.installPluginCommand ?? ds, B = c ?? o?.boundProjectPath ?? null, Z = o?.liveSyncPhase ?? (B ? "watching" : "unbound"), M = async () => {
    const R = await C(U);
    D(
      R ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${U}`
    );
  }, y = async () => {
    let R = B;
    R || (R = await S());
    const K = R ?? "/Users/creator/Projects/brand-promo.ovs.json", L = cs({
      projectFilePath: K,
      projectName: n,
      userIntentZh: O.trim() || "请四位 Bot 协同优化当前视频工程"
    }), w = await C(L);
    D(
      w ? `已复制多 Bot 协作指令（已嵌入工程路径：${K}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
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
              disabled: N,
              onClick: g,
              children: N ? "检测中…" : "安装好后重新检测"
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
                disabled: N,
                onClick: g,
                children: N ? "检测中…" : "重新检测"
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
              disabled: N,
              onClick: g,
              children: N ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        A === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-sync-banner", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx("span", { children: fn[Z] ?? Z })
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
                  S().then((R) => {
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
                onClick: () => void y(),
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
}, Ka = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function gn(t, s) {
  const n = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", i = `${s ?? ""} ${n}`.replace(/`/g, "").trim(), o = i.toUpperCase(), d = i.toLowerCase();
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
  const c = n.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !c || Ka.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
}
function Bt(t, s) {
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
function Kn({
  open: t,
  locale: s,
  githubBinding: n,
  boundProjectPath: i,
  busy: o,
  statusMessage: d,
  onClose: c,
  onBindProject: N,
  onRunAction: h
}) {
  const [g, p] = l.useState(n?.repoFullName ?? ""), [S, C] = l.useState("variant/warm-cut"), [j, D] = l.useState("保存 15s 品牌大片剪辑版本"), O = l.useRef(n?.repoFullName);
  if (l.useEffect(() => {
    const M = n?.repoFullName;
    M && M !== O.current && (O.current = M, p((y) => y.trim().length === 0 ? M : y));
  }, [n?.repoFullName]), !t) return null;
  const $ = n?.status ?? "not_connected", A = n?.pendingChangeSummary ?? [], U = {
    repoSlug: g,
    commitMessage: j,
    branchName: S
  }, B = n?.repoFullName ? `ovs-offline://github.com/${n.repoFullName}` : null, Z = d ? Ka.test(d) ? gn(d) : d.replace(/`/g, "") : null;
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
          B && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: B })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: n?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              A.length,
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
                value: g,
                onChange: (M) => p(M.target.value)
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
                onChange: (M) => D(M.target.value)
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
                onChange: (M) => C(M.target.value)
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
              onClick: () => h(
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
              onClick: () => h(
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
              onClick: () => h(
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
              onClick: () => h(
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
function Gn({
  open: t,
  locale: s,
  revision: n,
  invariantsValid: i,
  boundProjectPath: o,
  diagnostics: d,
  statusNote: c,
  onClose: N,
  onOpenProjectFile: h,
  onSaveProjectFile: g,
  onOpenModelSettings: p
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
              onClick: N,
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
                N(), p();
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
const Nn = [
  { value: "h264_videotoolbox", label: "H.264 VideoToolbox (Apple Silicon)" },
  { value: "hevc_videotoolbox", label: "HEVC VideoToolbox (Apple Silicon)" },
  { value: "libx264", label: "H.264 Software (libx264)" },
  { value: "prores_ks", label: "Apple ProRes (prores_ks)" }
];
function Xn({
  project: t,
  open: s,
  initialFormat: n = "otio",
  manifests: i = t.exportManifests,
  outputDir: o = ".work/renders",
  provider: d,
  onClose: c,
  onPlanExport: N
}) {
  const [h, g] = l.useState(n), [p, S] = l.useState(!0), [C, j] = l.useState(!0), [D, O] = l.useState(
    "relative"
  ), [$, A] = l.useState("h264_videotoolbox"), [U, B] = l.useState(!1), Z = $ === "prores_ks" && U, M = l.useMemo(
    () => Ts(t, h, {
      otio: { includeTakeCandidates: p },
      fcpxml: { includeSubtitles: C, mediaPathMode: D },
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
      h,
      p,
      C,
      D,
      $,
      Z,
      o,
      d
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
                        className: `badge ${M.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: M.validationValid ? "Validated" : "Validation Failed"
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
                children: Ms.map((y) => {
                  const R = y.format === h;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": R,
                      className: `btn ${R ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => g(y.format),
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
                  h === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: p,
                        onChange: (y) => S(y.target.checked)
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
                          checked: C,
                          onChange: (y) => j(y.target.checked)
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
                          onChange: (y) => O(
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
                  h === "local-render" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Video codec:",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: $,
                          onChange: (y) => A(
                            y.target.value
                          ),
                          children: Nn.map((y) => /* @__PURE__ */ e.jsx("option", { value: y.value, children: y.label }, y.value))
                        }
                      )
                    ] }),
                    $ === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: U,
                          onChange: (y) => B(y.target.checked)
                        }
                      ),
                      "ProRes 4444 Straight Alpha (yuva444p10le)"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              M.metrics.map((y) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                y.label,
                ": ",
                y.value
              ] }, y.label)),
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
                children: M.warnings.map((y, R) => /* @__PURE__ */ e.jsx("div", { children: y }, R))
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
                children: M.validationIssues.map((y, R) => /* @__PURE__ */ e.jsx("div", { children: y }, R))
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
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: N && /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !M.validationValid,
                      onClick: () => N(h),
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
  locale: s,
  modelPoolConfig: n = ms,
  budgetGuard: i = Da,
  costLedger: o = [],
  cycleSpentUsd: d,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: N,
  initialEncryptionAvailable: h = !0,
  onClose: g,
  onUpdateModelPool: p,
  onUpdateBudgetGuard: S,
  onListVaultSecrets: C,
  onUpsertVaultSecret: j,
  onDeleteVaultSecret: D,
  onVerifyVaultSecret: O
}) {
  const [$, A] = l.useState("fal"), [U, B] = l.useState(N ?? []), [Z, M] = l.useState(
    h
  ), [y, R] = l.useState(""), [K, L] = l.useState(!1), [w, T] = l.useState(null), [ie, ne] = l.useState(!1), [X, W] = l.useState(""), [z, H] = l.useState(""), [Y, J] = l.useState(
    "video"
  ), [ae, re] = l.useState("0.28"), [ve, b] = l.useState(
    null
  ), [ge, Se] = l.useState(
    i.runCostCapUsd.toFixed(2)
  ), [Re, Ie] = l.useState(
    i.projectCostCapUsd.toFixed(2)
  ), [Oe, pe] = l.useState(
    i.cycleCostCapUsd.toFixed(2)
  ), [Te, E] = l.useState(
    i.cyclePeriod
  ), [ce, Pe] = l.useState(null);
  l.useEffect(() => {
    Se(i.runCostCapUsd.toFixed(2)), Ie(i.projectCostCapUsd.toFixed(2)), pe(i.cycleCostCapUsd.toFixed(2)), E(i.cyclePeriod);
  }, [
    i.runCostCapUsd,
    i.projectCostCapUsd,
    i.cycleCostCapUsd,
    i.cyclePeriod
  ]), l.useEffect(() => {
    if (!t || !C) return;
    let f = !0;
    return C().then((te) => {
      f && (M(te.encryptionAvailable), B(te.records));
    }).catch(() => {
    }), () => {
      f = !1;
    };
  }, [t, C]);
  const $e = l.useMemo(
    () => us(
      n.customFalEndpoints,
      hs
    ),
    [n.customFalEndpoints]
  ), ke = l.useMemo(
    () => Fa(o),
    [o]
  ), be = Math.max(d ?? 0, ke), Me = l.useMemo(
    () => ps({
      budgetGuard: i,
      runSpentUsd: c,
      projectSpentUsd: ke,
      cycleSpentUsd: be
    }),
    [i, c, ke, be]
  );
  if (!t) return null;
  const xe = U.find((f) => f.providerId === $) ?? null, fe = async () => {
    if (!C) return;
    const f = await C();
    M(f.encryptionAvailable), B(f.records);
  }, He = async () => {
    const f = y.trim();
    if (!f) {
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
        rawApiKey: f
      });
      R(""), T(te.messageZh), te.ok && te.record ? B((se) => [
        ...se.filter((me) => me.providerId !== te.record.providerId),
        te.record
      ]) : await fe();
    } finally {
      L(!1);
    }
  }, Ce = async () => {
    if (!O) {
      T("当前预览环境未连接连通性测试通道。");
      return;
    }
    L(!0), T(null);
    try {
      const f = await O($);
      T(f.messageZh), f.record ? B((te) => [
        ...te.filter((se) => se.providerId !== f.record.providerId),
        f.record
      ]) : await fe();
    } finally {
      L(!1);
    }
  }, we = async () => {
    if (D) {
      L(!0), T(null);
      try {
        await D($), B(
          (f) => f.filter((te) => te.providerId !== $)
        ), R(""), T(`已清除 ${$} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        L(!1);
      }
    }
  }, Ee = (f) => {
    const se = n.enabledModelIds.includes(f) ? n.enabledModelIds.filter((me) => me !== f) : [...n.enabledModelIds, f];
    p({ enabledModelIds: se });
  }, Fe = () => {
    b(null);
    const f = X.trim().toLowerCase();
    if (!bs(f)) {
      b(
        "端点 ID 格式需为 owner/app（仅允许小写字母、数字、短横线、下划线与斜杠，例如 fal-ai/kling-video/v2）。"
      );
      return;
    }
    const te = Number(ae);
    if (!Number.isFinite(te) || te < 0 || te > 100) {
      b("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const se = xs.parse({
      modelId: f,
      displayName: z.trim() || `自定义 · ${f}`,
      modality: Y,
      isCustomEndpoint: !0,
      supportsImageToVideo: Y === "video",
      estimatedUnitCostUsd: te,
      typicalLatencySec: Y === "video" ? 30 : 6,
      strengthTags: Y === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), me = [
      ...n.customFalEndpoints.filter(
        (G) => G.modelId !== se.modelId
      ),
      se
    ], v = n.enabledModelIds.includes(se.modelId) ? n.enabledModelIds : [...n.enabledModelIds, se.modelId];
    p({
      customFalEndpoints: me,
      enabledModelIds: v
    }), W(""), H(""), ne(!1);
  }, Ue = (f) => {
    p(f === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : f === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, ze = () => {
    const f = Number(ge), te = Number(Re), se = Number(Oe), me = fs.safeParse({
      ...i,
      runCostCapUsd: f,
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
    S(me.data), Pe({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${me.data.runCostCapUsd.toFixed(2)} / 工程 $${me.data.projectCostCapUsd.toFixed(2)} / ${oa[me.data.cyclePeriod]} $${me.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Le = n.defaultDispatchMode === "single" ? "single" : n.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Be = [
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: yn.map((f) => {
                  const te = U.find((se) => se.providerId === f.id);
                  return /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": $ === f.id,
                      "data-testid": `vault-provider-tab-${f.id}`,
                      className: `ovs-provider-tab ${$ === f.id ? "ovs-provider-tab-active" : ""}`,
                      onClick: () => {
                        A(f.id), R(""), T(null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: f.labelZh }),
                        te && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                      ]
                    },
                    f.id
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
                        const f = jn(
                          xe.verifyStatus
                        );
                        return /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-verify-pill ovs-verify-${f.tone}`,
                            "data-testid": "vault-verify-status",
                            children: f.text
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
                      value: y,
                      onChange: (f) => R(f.target.value)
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
                      disabled: K || !xe,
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
                        checked: n.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (f) => p({
                          preferMotionGraphicForGraphics: f.target.checked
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
                      ].map((f) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${f.id}`,
                          className: `ovs-mode-pill ${Le === f.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ue(f.id),
                          children: f.label
                        },
                        f.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: $e.map((f) => {
                  const te = n.enabledModelIds.includes(
                    f.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${te ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${f.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: te,
                            onChange: () => Ee(f.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: f.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              f.modality === "image" ? "图像" : "视频",
                              f.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: f.modelId,
                                children: f.modelId
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              f.estimatedUnitCostUsd !== null ? `约 $${f.estimatedUnitCostUsd.toFixed(2)}/次` : "按量计费",
                              " ",
                              "· ~",
                              f.typicalLatencySec,
                              "s"
                            ] })
                          ] })
                        ] })
                      ]
                    },
                    f.modelId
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
                        ne((f) => !f), b(null);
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
                          onChange: (f) => W(f.target.value)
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
                          onChange: (f) => H(f.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: Y,
                          onChange: (f) => J(f.target.value),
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
                          onChange: (f) => re(f.target.value)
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
                      children: ["daily", "weekly", "monthly"].map((f) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${f}`,
                          className: `ovs-mode-pill ${Te === f ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => E(f),
                          children: oa[f]
                        },
                        f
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
                        onChange: (f) => Se(f.target.value)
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
                        onChange: (f) => Ie(f.target.value)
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
                        onChange: (f) => pe(f.target.value)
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
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Be.map(({ key: f, labelZh: te, usage: se }) => {
                  const me = Math.min(100, Math.round(se.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${f}`,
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
                    f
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
  locale: s,
  discoveredBots: n,
  defaultResponderBotId: i,
  probeDurationMs: o,
  refreshing: d = !1,
  statusMessage: c = null,
  statusTone: N = "info",
  handoffPromptText: h = null,
  autoExpandPrompt: g = !1,
  onClose: p,
  onRefresh: S,
  onAuthorizeBot: C,
  onSetDefaultLead: j,
  onProposeNewBot: D,
  onCopyPrompt: O
}) {
  const [$, A] = l.useState(!1), [U, B] = l.useState(!1), [Z, M] = l.useState(g), [y, R] = l.useState(g);
  g && !y ? (R(!0), M(!0)) : !g && y && R(!1);
  const [K, L] = l.useState("idle"), [w, T] = l.useState("VideoDirectorBot"), [ie, ne] = l.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (l.useEffect(() => {
    L("idle");
  }, [h]), !t) return null;
  const X = Array.isArray(n) ? n : [], W = X.filter((b) => b.origin === "orca_real_bot"), z = W.filter(
    (b) => b.linkState === "linked_ready" || b.linkState === "needs_mcp_setup"
  ), H = W.filter(
    (b) => b.linkState === "capable_unbound"
  ), Y = W.filter(
    (b) => b.linkState === "unrelated_hidden"
  ), J = X.filter(
    (b) => b.origin === "builtin_local_perspective"
  ), ae = (b) => {
    b.preventDefault();
    const ge = w.trim(), Se = ie.trim();
    !ge || !Se || (L("idle"), D(ge, Se));
  }, re = async () => {
    if (!h || !O) return;
    let b = !1;
    try {
      b = !!await O(h);
    } catch {
      b = !1;
    }
    b ? L("copied") : (L("failed"), M(!0));
  }, ve = (b) => {
    const ge = b.hostLabel ?? (b.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${b.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${b.botId}`,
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
                disabled: d,
                onClick: S,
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
            className: `aio-hub-banner aio-hub-banner-${N}`,
            role: N === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": N,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: c }),
              h && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": Z,
                    onClick: () => M((b) => !b),
                    children: Z ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                Z && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: h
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
                z.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: J.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: z.map((b) => {
                  const ge = b.botId === i, Se = b.linkState === "linked_ready" && !b.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${b.botId}`,
                      "data-link-state": b.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Se ? "dot-ok" : b.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
                              ve(b),
                              ge && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              b.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              b.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          b.linkState === "linked_ready" && !ge && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${b.botId}`,
                              onClick: () => j(b.botId),
                              children: "设为默认"
                            }
                          ),
                          b.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${b.botId}`,
                              onClick: () => C(b.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${b.botId}`,
                              onClick: () => C(b.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    b.botId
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
                H.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: H.map((b) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${b.botId}`,
                    "data-link-state": b.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
                            ve(b),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: b.signals.hasVideoStudioMcp ? "视频工具已就绪" : b.signals.installedOvsSkills.length > 0 ? `含 ${b.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${b.botId}`,
                          onClick: () => C(
                            b.botId,
                            "bind",
                            !b.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  b.botId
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
                    onClick: () => A((b) => !b),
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
                    children: Y.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : Y.map((b) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${b.botId}`,
                        "data-link-state": b.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
                                ve(b),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: b.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${b.botId}`,
                              onClick: () => C(b.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      b.botId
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
                    onChange: (b) => T(b.target.value)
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
                    onChange: (b) => ne(b.target.value)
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
function mt(t, s, n) {
  if (s.length === 0) return "";
  if (n && s.includes(n))
    return n;
  const i = new Set(s), o = t.filter((d) => i.has(d.botId));
  return o.find((d) => d.hasVideoStudioMcp)?.botId ?? o[0]?.botId ?? s[0] ?? "";
}
function Ut(t) {
  return t.filter((s) => !s.isRemoteHost && Cn(s)).map((s) => s.botId);
}
function Jn({
  open: t,
  initialTab: s = "import-group",
  locale: n,
  provisioningMode: i,
  existingGroups: o,
  discoveredBots: d = kn,
  loadingGroups: c = !1,
  busy: N = !1,
  provisioningResult: h = null,
  statusMessage: g = null,
  statusTone: p = "info",
  errorMessage: S = null,
  autoExpandPrompt: C = !1,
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
    for (const x of d)
      x.origin === "orca_real_bot" && !u.has(x.botId) && u.set(x.botId, wn(x));
    for (const x of o)
      for (const P of x.members)
        u.has(P.botId) || u.set(P.botId, P);
    return Array.from(u.values());
  }, [d, o]), M = B.length > 0, y = B.find((u) => u.isVideoStudioCapable !== !1) ?? B[0] ?? null, [R, K] = l.useState(s), [L, w] = l.useState(
    () => M ? "orca-group" : "custom-bots"
  ), [T, ie] = l.useState(!1), [ne, X] = l.useState("all"), [W, z] = l.useState(
    () => y?.groupId ?? ""
  ), [H, Y] = l.useState(
    () => M && y ? y.members.map((u) => u.botId) : Ut(Z)
  ), [J, ae] = l.useState(() => {
    const u = M && y ? y.members.map((P) => P.botId) : Ut(Z), x = M && y ? y.members : Z;
    return mt(x, u, "");
  }), [re, ve] = l.useState(!0), [b, ge] = l.useState(!1), [Se, Re] = l.useState(""), [Ie, Oe] = l.useState("ai-ad-4bot-crew"), pe = l.useMemo(
    () => Vt.find(
      (u) => u.templateId === Ie
    ) ?? Vt[0],
    [Ie]
  ), [Te, E] = l.useState(
    pe.defaultGroupName
  ), [ce, Pe] = l.useState(""), [$e, ke] = l.useState(
    () => pe.members.map((u) => u.roleKey)
  ), [be, Me] = l.useState(
    () => Object.fromEntries(
      pe.members.map((u) => [u.roleKey, u.defaultName])
    )
  ), [xe, fe] = l.useState(
    () => pe.members.find((u) => u.isDefaultLead)?.roleKey ?? pe.members[0].roleKey
  ), [He, Ce] = l.useState(!1), [we, Ee] = l.useState(C), [Fe, Ue] = l.useState(C);
  C && !Fe ? (Ue(!0), Ee(!0)) : !C && Fe && Ue(!1);
  const [ze, Le] = l.useState(
    "idle"
  );
  l.useEffect(() => {
    t && (K(s), ie(!1));
  }, [t, s]);
  const Be = l.useMemo(() => {
    const u = B.map((P) => `${P.groupId}:${P.members.map((ue) => ue.botId).join(",")}`).join("|"), x = Z.map((P) => P.botId).join(",");
    return `${u}::${x}`;
  }, [B, Z]);
  l.useEffect(() => {
    if (!T) {
      const u = B.length > 0 ? "orca-group" : "custom-bots";
      if (w(u), u === "orca-group") {
        const x = B.find((P) => P.groupId === W) ?? B.find((P) => P.isVideoStudioCapable !== !1) ?? B[0];
        if (x) {
          z(x.groupId);
          const P = x.members.map((ue) => ue.botId);
          Y(P), ae(
            (ue) => mt(x.members, P, ue)
          );
        }
      } else {
        const x = Ut(Z);
        Y(x), ae(
          (P) => mt(Z, x, P)
        );
      }
    }
  }, [Be, T]);
  const f = (u) => {
    const x = Vt.find(
      (P) => P.templateId === u
    );
    x && (Oe(x.templateId), E(x.defaultGroupName), ke(x.members.map((P) => P.roleKey)), Me(
      Object.fromEntries(x.members.map((P) => [P.roleKey, P.defaultName]))
    ), fe(
      x.members.find((P) => P.isDefaultLead)?.roleKey ?? x.members[0].roleKey
    ), Le("idle"));
  }, te = (u) => {
    ke((x) => {
      if (x.includes(u)) {
        if (x.length <= 1) return x;
        const P = x.filter((ue) => ue !== u);
        return xe === u && P[0] && fe(P[0]), P;
      }
      return [...x, u];
    });
  };
  if (!t) return null;
  const se = B.filter(
    (u) => u.isVideoStudioCapable !== !1
  ), me = B.filter(
    (u) => u.isVideoStudioCapable === !1
  ), v = Se.trim().toLowerCase(), G = v ? me.map((u) => ({
    ...u,
    members: u.members.filter(
      (x) => x.displayName.toLowerCase().includes(v) || x.specialtySummary.toLowerCase().includes(v)
    )
  })).filter(
    (u) => u.name.toLowerCase().includes(v) || u.members.length > 0
  ) : me, oe = se.length > 0 ? b ? [...se, ...G] : se : b ? G : [], q = oe.find((u) => u.groupId === W) ?? oe[0] ?? null, V = (u) => {
    if (ie(!0), w(u), u === "custom-bots") {
      const x = Ut(Z);
      Y(x), ae(mt(Z, x, ""));
    } else if (q) {
      const x = q.members.map((P) => P.botId);
      Y(x), ae(mt(q.members, x, ""));
    }
  }, Ne = (u) => {
    z(u.groupId);
    const x = u.members.map((P) => P.botId);
    Y(x), ae(mt(u.members, x, ""));
  }, Q = L === "orca-group" ? q?.members ?? [] : Z, Qe = L === "custom-bots" && ne === "local" ? Z.filter((u) => !u.isRemoteHost) : Q, Xe = new Set(H), We = Q.filter(
    (u) => Xe.has(u.botId)
  ), Ae = We.length, Ke = Q.length, tt = Q.some((u) => !u.isRemoteHost), jt = Q.some((u) => u.isRemoteHost === !0), pt = tt && jt, qe = (u) => {
    Y((x) => {
      const P = x.includes(u), ue = P ? x.filter((st) => st !== u) : [...x, u];
      return P && J === u ? ae(mt(Q, ue, "")) : !P && !J && ae(u), ue;
    });
  }, dt = (u) => {
    Y((x) => x.includes(u) ? x : [...x, u]), ae(u);
  }, Ge = () => {
    const u = Qe.map((x) => x.botId);
    Y((x) => {
      const P = Array.from(/* @__PURE__ */ new Set([...x, ...u]));
      return ae(
        (ue) => mt(Q, P, ue)
      ), P;
    });
  }, ht = () => {
    Y([]), ae("");
  }, bt = () => {
    const u = Q.filter((x) => !x.isRemoteHost).map((x) => x.botId);
    Y(u), ae(
      (x) => mt(Q, u, x)
    );
  }, Ye = () => {
    if (Ae === 0) return;
    const u = We.map((P) => P.botId), x = J && u.includes(J) ? J : u[0] ?? null;
    if (L === "orca-group" && q) {
      O({
        groupId: q.groupId,
        groupName: q.name,
        memberBotIds: u,
        defaultResponderBotId: x,
        attachMissingMcp: re
      });
      return;
    }
    O({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: u,
      defaultResponderBotId: x,
      attachMissingMcp: re
    });
  }, Ve = () => {
    const u = {};
    for (const P of $e) {
      const ue = (be[P] ?? "").trim();
      ue && (u[P] = ue);
    }
    const x = ce.trim();
    Le("idle"), $({
      templateId: pe.templateId,
      groupName: Te.trim() || pe.defaultGroupName,
      selectedRoleKeys: [...$e],
      memberNameOverrides: u,
      defaultLeadRoleKey: xe,
      ...x ? { worktreeSelector: x } : {},
      attachMissingMcp: !0
    });
  }, je = () => {
    const u = pe.members.filter((x) => $e.includes(x.roleKey)).map((x) => ({
      roleKey: x.roleKey,
      requestedName: (be[x.roleKey] ?? x.defaultName).trim(),
      isDefaultLead: x.roleKey === xe
    }));
    A({
      templateId: pe.templateId,
      groupName: Te.trim() || pe.defaultGroupName,
      memberRequests: u,
      attachMissingMcp: !0
    });
  }, at = h?.botPromptText ?? h?.guidedGroupSetupPayload?.starterPromptZh ?? null, kt = async () => {
    if (!at || !U) return;
    let u = !1;
    try {
      u = !!await U(at);
    } catch {
      u = !1;
    }
    u ? Le("copied") : (Le("failed"), Ee(!0));
  }, xt = h?.memberStatuses ?? [], Ct = xt.filter(
    (u) => u.state === "ready_linked"
  ).length, Rt = xt.length, ct = B.length === 0 && Z.length === 0, wt = N ? "正在接入本工程…" : L === "orca-group" && q ? `导入「${q.name}」（${Ae} 位成员）` : `接入已选 ${Ae} 位 Bot`, Et = (u) => /* @__PURE__ */ e.jsxs(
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
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Qe.map((x) => {
          const P = Xe.has(x.botId), ue = P && x.botId === J, st = x.hostLabel ?? (x.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${P ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${x.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${x.botId}`,
                      "aria-label": `选择 ${x.displayName}`,
                      checked: P,
                      onChange: () => qe(x.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${x.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: x.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${x.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${x.botId}`,
                          children: st
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${x.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: x.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: x.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ue ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${x.botId}`,
                    "aria-pressed": ue,
                    onClick: () => dt(x.botId),
                    children: ue ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            x.botId
          );
        }) }),
        /* @__PURE__ */ e.jsxs("label", { className: "ovs-wizard-checkbox-row", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              "data-testid": "team-wizard-attach-mcp-checkbox",
              checked: re,
              onChange: (x) => ve(x.target.checked)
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
                    b && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: Se,
                        onChange: (u) => Re(u.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": b,
                        onClick: () => ge((u) => !u),
                        children: b ? "收起其他项目群组" : `展开其他项目群组 (${me.length})`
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
                      disabled: c,
                      onClick: D,
                      children: c ? "刷新中…" : "刷新发现"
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
                      const x = q?.groupId === u.groupId, P = u.hostLabel ?? (u.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${x ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${u.groupId}`,
                          "aria-pressed": x,
                          onClick: () => Ne(u),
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
                q && Et(`成员勾选：${q.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: N || !q || Ae === 0,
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
                    disabled: N || Ae === 0,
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
                    const x = u.templateId === pe.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${x ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${u.templateId}`,
                        "aria-pressed": x,
                        onClick: () => f(u.templateId),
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
                  onClick: () => Ce((u) => !u),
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
                      const x = $e.includes(u.roleKey), P = u.roleKey === xe;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${x ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${u.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${u.roleKey}`,
                                checked: x,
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
                                    disabled: !x,
                                    value: be[u.roleKey] ?? u.defaultName,
                                    onChange: (ue) => Me((st) => ({
                                      ...st,
                                      [u.roleKey]: ue.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !x,
                                    className: `ovs-crown-btn ${P ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${u.roleKey}`,
                                    onClick: () => fe(u.roleKey),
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
                    disabled: N || $e.length === 0,
                    onClick: Ve,
                    children: N ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: N,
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
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: xt.map((u) => {
                      const x = Ea[u.state] ?? Ea.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${u.roleKey}`,
                          "data-approval-state": u.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: u.isDefaultLead ? `★ ${u.displayName}` : u.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${x.cls}`, children: x.label })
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
                    "aria-expanded": we,
                    onClick: () => Ee((u) => !u),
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
                          className: ze === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": ze,
                          onClick: () => {
                            kt();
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
function Sn(t) {
  return Tt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Qn({
  open: t,
  locale: s,
  pendingPatches: n,
  pendingNeedsMeCards: i,
  activeExecutionPlan: o,
  conflictSessions: d,
  autoApprovePolicy: c,
  conflictAuditLog: N,
  rolledBackAuditIds: h,
  activeComparePatchId: g,
  activeCompareCandidateId: p,
  onClose: S,
  onAcceptPatch: C,
  onRejectPatch: j,
  onToggleComparePatch: D,
  onSelectNeedsMeOption: O,
  onFreeformNeedsMeReply: $,
  onToggleSplitCompareCandidate: A,
  onToggleAutoApprovePolicy: U,
  onRollbackConflictAudit: B
}) {
  if (!t) return null;
  const Z = new Set(h), M = [...N].reverse().find((y) => !Z.has(y.auditId));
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
        i.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: i.map((y) => {
              const R = y.conflictId ? d.find((K) => K.conflictId === y.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Za,
                {
                  locale: s,
                  card: y,
                  activePlan: o,
                  conflictSession: R,
                  autoApprovePolicy: c,
                  conflictAuditLog: N,
                  rolledBackAuditIds: h,
                  activeCompareCandidateId: p,
                  onSelectOption: O,
                  onFreeformReply: $,
                  onToggleSplitComparePatch: A,
                  onToggleAutoApprovePolicy: U,
                  onRollbackConflictAudit: B
                },
                y.decisionId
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
                  onClick: () => B(M.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        n.length === 0 && i.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: n.map((y) => {
          const R = Sn(y.authorBotId), K = g === y.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${y.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: y.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${y.patchId}`,
                      onClick: () => C(y.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${K ? "aio-btn-active" : ""}`,
                      onClick: () => D(y.patchId),
                      children: K ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => j(y.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            y.patchId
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
  An as h,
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
  zn as u
};
